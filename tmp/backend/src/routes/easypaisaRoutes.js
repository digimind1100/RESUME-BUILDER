const crypto = require("crypto");
const express = require("express");
const mongoose = require("mongoose");

const requireAuth = require("../middleware/auth");
const Payment = require("../models/payment.cjs");
const User = require("../models/User");
const { activateMonthlyPro } = require("../utils/activatePro");
const {
  acquireInitiationLease,
  classifyProviderError,
  inspectInquiry,
  paymentBelongsToUser,
  releaseInitiationLease,
  safeInquiryRecord,
  transitionableStatuses,
} = require("../utils/easypaisaSafety.cjs");

const router = express.Router();

const EASYPAISA_EXPLICIT_INITIATION_FAILURE_CODES = new Set([
  "0002", "0003", "0004", "0005", "0006", "0007", "0008", "0010",
  "0013", "0014", "0020", "0021", "0022", "9999",
]);
function firstPresent(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== "");
}

function parseAmount(value) {
  const numericValue = Number(String(value || "").replace(/,/g, ""));
  return Number.isFinite(numericValue) ? numericValue : null;
}

function getEasypaisaConfig() {
  const env = String(process.env.EASYPAISA_ENV || "sandbox").toLowerCase();
  const baseUrl =
    process.env.EASYPAISA_BASE_URL ||
    (env === "production"
      ? "https://easypay.easypaisa.com.pk/easypay-service/rest/v4"
      : "https://easypaystg.easypaisa.com.pk/easypay-service/rest/v4");

  return {
    env,
    baseUrl,
    storeId: process.env.EASYPAISA_STORE_ID,
    username: process.env.EASYPAISA_USERNAME,
    password: process.env.EASYPAISA_PASSWORD,
    accountNum: process.env.EASYPAISA_ACCOUNT_NUM,
    hashKey: process.env.EASYPAISA_HASH_KEY,
    premiumAmount: Number(process.env.EASYPAISA_PREMIUM_AMOUNT || 10),
    webhookToken: process.env.EASYPAISA_WEBHOOK_TOKEN,
  };
}

function getProviderHostname(config = getEasypaisaConfig()) {
  try {
    return new URL(config.baseUrl).hostname;
  } catch (_) {
    return "invalid-provider-url";
  }
}

function requireCreatePaymentConfig(config) {
  const missing = [];
  if (!config.storeId) missing.push("EASYPAISA_STORE_ID");
  if (!config.username) missing.push("EASYPAISA_USERNAME");
  if (!config.password) missing.push("EASYPAISA_PASSWORD");

  if (missing.length > 0) {
    const error = new Error(`Missing Easypaisa configuration: ${missing.join(", ")}`);
    error.code = "EASYPAISA_CONFIG_MISSING";
    error.missing = missing;
    throw error;
  }
}

function buildCredentialsHeader(config) {
  return Buffer.from(`${config.username}:${config.password}`).toString("base64");
}

function createOrderId(userId) {
  const userPart = String(userId).slice(-6);
  const randomPart = crypto.randomBytes(4).toString("hex");
  return `RB${Date.now()}${userPart}${randomPart}`.slice(0, 48);
}

function isValidPakistaniMobile(value) {
  return /^03\d{9}$/.test(String(value || "").trim());
}

function verifyWebhookToken(req, config) {
  if (!config.webhookToken) {
    return true;
  }

  const received =
    req.get("X-Easypaisa-Token") ||
    req.get("X-Webhook-Token") ||
    req.query.token;

  return received === config.webhookToken;
}

function callbackOrderId(req) {
  const source = { ...(req.query || {}), ...(req.body || {}) };
  return String(firstPresent(
    source.orderId,
    source.order_id,
    source.orderRefNumber,
    source.orderRefNum,
    source.pp_TxnRefNo
  ) || "").trim();
}

async function initiateMobileAccountTransaction({ orderId, amount, mobileAccountNo, email }) {
  const config = getEasypaisaConfig();
  requireCreatePaymentConfig(config);

  const requestBody = {
    orderId,
    storeId: config.storeId,
    transactionAmount: Number(amount).toFixed(2),
    transactionType: "MA",
    mobileAccountNo,
    emailAddress: email,
  };

  const response = await fetch(`${config.baseUrl}/initiate-ma-transaction`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Credentials: buildCredentialsHeader(config),
    },
    body: JSON.stringify(requestBody),
    signal: AbortSignal.timeout(20000),
  });

  let responseBody = null;
  const responseText = await response.text();
  try {
    responseBody = responseText ? JSON.parse(responseText) : null;
  } catch (_) {
    responseBody = { raw: responseText };
  }

  return {
    ok: response.ok,
    status: response.status,
    responseBody,
  };
}

async function inquireTransaction(orderId) {
  const config = getEasypaisaConfig();
  requireCreatePaymentConfig(config);

  if (!config.accountNum) {
    return null;
  }

  const response = await fetch(`${config.baseUrl}/inquire-transaction`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Credentials: buildCredentialsHeader(config),
    },
    body: JSON.stringify({
      orderId,
      storeId: config.storeId,
      accountNum: config.accountNum,
    }),
    signal: AbortSignal.timeout(20000),
  });

  let responseBody = null;
  const responseText = await response.text();
  try {
    responseBody = responseText ? JSON.parse(responseText) : null;
  } catch (_) {
    responseBody = { raw: responseText };
  }

  const inquiryResult = {
    ok: response.ok,
    status: response.status,
    responseBody,
  };

  console.log("Easypaisa inquiry response received", {
    host: getProviderHostname(config),
    httpStatus: inquiryResult.status,
  });

  return inquiryResult;
}

async function reconcilePayment(payment) {
  if (payment.status === "paid") return "paid";
  const config = getEasypaisaConfig();
  let inquiry;
  try {
    inquiry = await inquireTransaction(payment.providerOrderId);
  } catch (error) {
    const diagnostic = classifyProviderError(error);
    console.error("Easypaisa inquiry failed", {
      paymentId: String(payment._id),
      host: getProviderHostname(config),
      phase: diagnostic.phase,
      errorCode: diagnostic.code,
    });
    return "unknown";
  }

  const providerState = inspectInquiry(
    inquiry,
    payment,
    config.storeId,
    config.accountNum
  );
  if (providerState === "unknown") return providerState;

  const responseBody = inquiry.responseBody;
  const safeResponse = safeInquiryRecord(responseBody);
  if (providerState === "failed") {
    await Payment.updateOne(
      {
        _id: payment._id,
        method: "easypaisa",
        status: { $in: transitionableStatuses("rejected") },
      },
      { $set: { status: "rejected", providerResponse: safeResponse } }
    );
    const latest = await Payment.findById(payment._id);
    return latest?.status === "paid" ? "paid" : latest?.status === "rejected" ? "failed" : "unknown";
  }

  if (providerState === "pending") {
    await Payment.updateOne(
      { _id: payment._id, method: "easypaisa", status: "pending" },
      { $set: {
        providerResponse: safeResponse,
        ...(safeResponse.transactionId ? { providerTransactionId: safeResponse.transactionId } : {}),
      } }
    );
    const latest = await Payment.findById(payment._id);
    return latest?.status === "paid" ? "paid" : latest?.status === "rejected" ? "failed" : "pending";
  }

  // Entitlement and payment state commit together. Concurrent callbacks retry
  // the transaction and observe the already-paid record, so only one extends access.
  const session = await mongoose.startSession();
  let reconciliationResult = "paid";
  try {
    await session.withTransaction(async () => {
      reconciliationResult = "paid";
      const currentPayment = await Payment.findOne({
        _id: payment._id,
        method: "easypaisa",
        status: { $in: transitionableStatuses("paid") },
        userId: payment.userId,
      }).session(session);

      if (!currentPayment) {
        const latest = await Payment.findById(payment._id).session(session);
        reconciliationResult = latest?.status === "paid" ? "paid" : "unknown";
        return;
      }

      const user = await User.findById(currentPayment.userId).session(session);
      if (!user) throw new Error("Easypaisa payment owner not found");

      await activateMonthlyPro(user);
      currentPayment.status = "paid";
      currentPayment.providerResponse = safeResponse;
      if (safeResponse.transactionId) {
        currentPayment.providerTransactionId = safeResponse.transactionId;
      }
      await currentPayment.save({ session });
    });
  } finally {
    await session.endSession();
  }

  return reconciliationResult;
}

async function reconcilePendingEasypaisaPayment(user) {
  const payment = await Payment.findOne({
    userId: user._id,
    method: "easypaisa",
    status: "pending",
    providerOrderId: { $ne: null },
  }).sort({ createdAt: -1 });
  if (!payment || !paymentBelongsToUser(payment, user._id)) return false;

  const state = await reconcilePayment(payment);
  return state === "paid";
}

function getProviderTransactionId(responseBody = {}) {
  return String(
    firstPresent(
      responseBody.transactionId,
      responseBody.transaction_id,
      responseBody.txnId,
      responseBody.receiptId,
      responseBody.receiptID
    ) || ""
  ).trim();
}

function isExplicitInitiationFailure(responseBody = {}) {
  return EASYPAISA_EXPLICIT_INITIATION_FAILURE_CODES.has(
    String(responseBody.responseCode ?? "").trim()
  );
}

function safeInitiationRecord(body = {}, orderId, storeId) {
  return {
    orderId,
    storeId: String(storeId),
    responseCode: String(body.responseCode ?? ""),
  };
}

async function findPendingPayment(userId) {
  return Payment.findOne({
    userId,
    method: "easypaisa",
    status: "pending",
    providerOrderId: { $ne: null },
  }).sort({ createdAt: -1 });
}

async function respondForExistingPayment(res, payment) {
  const state = await reconcilePayment(payment);
  const latest = await Payment.findById(payment._id);
  if (!latest) return null;

  if (latest.status === "paid") {
    return res.status(200).json({
      success: true,
      message: "Easypaisa confirmed this payment",
      paymentId: latest._id,
      orderId: latest.providerOrderId,
      amount: latest.amount,
      currency: latest.currency,
      status: "paid",
    });
  }

  if (latest.status !== "pending") return null;

  return res.status(200).json({
    success: true,
    message: "An Easypaisa payment is still being confirmed. Check its status before starting another payment.",
    paymentId: latest._id,
    orderId: latest.providerOrderId,
    transactionId: latest.providerTransactionId || null,
    amount: latest.amount,
    currency: latest.currency,
    status: "pending",
    providerPending: state === "unknown",
    existingOrder: true,
  });
}

router.post("/create-payment", requireAuth, async (req, res) => {
  try {
    const { mobileAccountNo, amount, currency = "PKR" } = req.body || {};
    const config = getEasypaisaConfig();
    const requestedAmount = parseAmount(amount);

    requireCreatePaymentConfig(config);

    if (!isValidPakistaniMobile(mobileAccountNo)) {
      return res.status(400).json({
        success: false,
        message: "mobileAccountNo must be an 11 digit Pakistani mobile number starting with 03",
      });
    }

    if (String(currency).toUpperCase() !== "PKR") {
      return res.status(400).json({
        success: false,
        message: "Only PKR payments are supported",
      });
    }

    if (!requestedAmount || requestedAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "A valid payment amount is required",
      });
    }

    if (Number(config.premiumAmount) > 0 && requestedAmount !== config.premiumAmount) {
      return res.status(400).json({
        success: false,
        message: `Premium payment amount must be ${config.premiumAmount} PKR`,
      });
    }

    const existingPending = await findPendingPayment(req.user._id);
    if (existingPending) {
      const existingResult = await respondForExistingPayment(res, existingPending);
      if (existingResult) return existingResult;
    }

    const lockId = crypto.randomUUID();
    const lockAcquired = await acquireInitiationLease(
      User.collection,
      req.user._id,
      lockId
    );
    if (!lockAcquired) {
      const concurrentPending = await findPendingPayment(req.user._id);
      if (concurrentPending) {
        const existingResult = await respondForExistingPayment(res, concurrentPending);
        if (existingResult) return existingResult;
      }
      return res.status(409).json({
        success: false,
        message: "An Easypaisa request is being started. Check payment status before retrying.",
        providerPending: true,
      });
    }

    try {
      // Recheck after acquiring the cross-instance lease.
      const lockedPending = await findPendingPayment(req.user._id);
      if (lockedPending) {
        const existingResult = await respondForExistingPayment(res, lockedPending);
        if (existingResult) return existingResult;
      }

      const orderId = createOrderId(req.user._id);
      const payment = await Payment.create({
        userId: req.user._id,
        amount: requestedAmount,
        currency: "PKR",
        method: "easypaisa",
        transactionId: orderId,
        providerOrderId: orderId,
        status: "pending",
      });

      let easypaisaResult;
      try {
        easypaisaResult = await initiateMobileAccountTransaction({
        orderId,
        amount: requestedAmount,
        mobileAccountNo: String(mobileAccountNo).trim(),
        email: req.user.email,
        });
      } catch (providerError) {
        const diagnostic = classifyProviderError(providerError);
        console.error("Easypaisa initiation failed", {
          paymentId: String(payment._id),
          host: getProviderHostname(config),
          phase: diagnostic.phase,
          errorCode: diagnostic.code,
        });

        return res.status(201).json({
          success: true,
          message: "We could not confirm whether Easypaisa received the request. The payment will remain pending while its status is checked.",
          paymentId: payment._id,
          orderId,
          transactionId: null,
          amount: requestedAmount,
          currency: "PKR",
          status: "pending",
          providerPending: true,
        });
      }

      console.log("Easypaisa initiation response received", {
        paymentId: String(payment._id),
        host: getProviderHostname(config),
        httpStatus: easypaisaResult.status,
      });

      const providerTransactionId = getProviderTransactionId(easypaisaResult.responseBody);
      const safeResponse = safeInitiationRecord(
        easypaisaResult.responseBody,
        orderId,
        config.storeId
      );
      const initiationCode = String(easypaisaResult.responseBody?.responseCode ?? "").trim();

      if (isExplicitInitiationFailure(easypaisaResult.responseBody)) {
        await Payment.updateOne(
          { _id: payment._id, status: "pending" },
          { $set: { status: "rejected", providerResponse: safeResponse } }
        );

        return res.status(502).json({
          success: false,
          message: "Easypaisa payment request was not accepted",
          orderId,
          paymentId: payment._id,
        });
      }

      const initiationConfirmed = Boolean(
        easypaisaResult.ok &&
        initiationCode === "0000" &&
        String(easypaisaResult.responseBody?.orderId ?? "") === orderId &&
        String(easypaisaResult.responseBody?.storeId ?? "") === String(config.storeId)
      );

      await Payment.updateOne(
        { _id: payment._id, status: "pending" },
        { $set: {
          ...(initiationConfirmed && providerTransactionId ? { providerTransactionId } : {}),
          providerResponse: safeResponse,
        } }
      );

      return res.status(201).json({
        success: true,
        message: initiationConfirmed
          ? "Easypaisa payment initiated"
          : "We could not confirm whether Easypaisa received the request. The payment will remain pending while its status is checked.",
        paymentId: payment._id,
        orderId,
        transactionId: initiationConfirmed ? providerTransactionId || null : null,
        amount: requestedAmount,
        currency: "PKR",
        status: "pending",
        ...(!initiationConfirmed ? { providerPending: true } : {}),
      });
    } finally {
      await releaseInitiationLease(User.collection, req.user._id, lockId);
    }
  } catch (err) {
    if (err.code === "EASYPAISA_CONFIG_MISSING") {
      console.error("Easypaisa configuration missing:", err.missing);
      return res.status(500).json({
        success: false,
        message: "Easypaisa is not configured",
        missing: err.missing,
      });
    }

    if (err?.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Duplicate Easypaisa order reference, please retry",
      });
    }

    console.error("Easypaisa create-payment failed", {
      errorCode: String(err?.code || err?.name || "INTERNAL_ERROR"),
    });
    return res.status(500).json({
      success: false,
      message: "Unable to create Easypaisa payment",
    });
  }
});

async function handleIpn(req, res) {
  try {
    const config = getEasypaisaConfig();

    console.log("Easypaisa IPN received", { method: req.method });

    if (!verifyWebhookToken(req, config)) {
      console.error("Easypaisa IPN token verification failed");
      return res.status(401).json({ success: false, message: "Invalid IPN token" });
    }

    const orderId = callbackOrderId(req);
    if (!orderId) {
      console.error("Easypaisa IPN missing order/transaction id");
      return res.status(400).json({
        success: false,
        message: "Missing order id",
      });
    }

    // Callback data is only a prompt to reconcile. Never create or locate a
    // payment from callback-supplied user, amount, or provider transaction IDs.
    const payment = await Payment.findOne({
      method: "easypaisa",
      providerOrderId: orderId,
    });
    if (!payment) {
      return res.status(404).json({ success: false, message: "Payment order not found" });
    }

    const state = await reconcilePayment(payment);
    return res.status(state === "unknown" ? 503 : 200).json({
      success: state !== "unknown",
      message: state === "paid"
        ? "Payment processed"
        : state === "failed"
          ? "Payment was not completed"
          : state === "pending"
            ? "Payment is still pending"
            : "Payment status could not be confirmed",
      paymentId: payment._id,
      status: state,
    });
  } catch (err) {
    console.error("Easypaisa IPN processing failed", {
      errorCode: String(err?.code || err?.name || "INTERNAL_ERROR"),
    });
    return res.status(500).json({
      success: false,
      message: "IPN processing failed",
    });
  }
}

router.get("/ipn", handleIpn);
router.post("/ipn", handleIpn);

module.exports = router;
module.exports.handleIpn = handleIpn;
module.exports.reconcilePendingEasypaisaPayment = reconcilePendingEasypaisaPayment;
