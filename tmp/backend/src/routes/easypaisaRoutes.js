const crypto = require("crypto");
const express = require("express");
const mongoose = require("mongoose");

const requireAuth = require("../middleware/auth");
const Payment = require("../models/payment.cjs");
const User = require("../models/User");
const { activateMonthlyPro } = require("../utils/activatePro");

const router = express.Router();

const EASYPAISA_SUCCESS_STATUSES = new Set([
  "paid",
  "success",
  "successful",
  "complete",
  "completed",
  "approved",
]);
const EASYPAISA_SUCCESS_CODES = new Set(["0000", "000", "00", "0"]);
const EASYPAISA_FAILURE_STATUSES = new Set([
  "failed",
  "failure",
  "rejected",
  "cancelled",
  "canceled",
  "expired",
]);
const EASYPAISA_FAILURE_CODES = new Set([
  "0014",
  "0020",
  "0021",
  "0022",
  "9999",
]);

function firstPresent(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== "");
}

function normalizeStatus(value) {
  return String(value || "").trim().toLowerCase();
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

function getNotification(req) {
  const body = req.body || {};
  const query = req.query || {};
  const metadata = firstPresent(
    body.metadata,
    body.meta,
    body.customData,
    body.custom_data,
    {}
  );
  const source = { ...query, ...body };

  const orderId = String(
    firstPresent(
      source.orderId,
      source.order_id,
      source.orderRefNumber,
      source.orderRefNum,
      source.pp_TxnRefNo
    ) || ""
  ).trim();
  const providerTransactionId = String(
    firstPresent(
      source.transactionId,
      source.transaction_id,
      source.transactionRef,
      source.transactionReference,
      source.txnId,
      source.txnRefNo
    ) || ""
  ).trim();
  const status = normalizeStatus(
    firstPresent(
      source.status,
      source.paymentStatus,
      source.transactionStatus,
      source.orderStatus,
      source.responseDesc,
      source.pp_ResponseMessage
    )
  );
  const responseCode = String(
    firstPresent(source.responseCode, source.transactionCode, source.pp_ResponseCode, "")
  ).trim();
  const userId = String(
    firstPresent(
      source.userId,
      source.user_id,
      source.customerId,
      source.customer_id,
      metadata.userId,
      metadata.user_id,
      metadata.user
    ) || ""
  ).trim();
  const amount = parseAmount(
    firstPresent(source.amount, source.transactionAmount, source.paidAmount, source.pp_Amount)
  );

  return {
    orderId,
    providerTransactionId,
    transactionId: firstPresent(providerTransactionId, orderId),
    userId,
    amount,
    status,
    responseCode,
    isPaid:
      EASYPAISA_SUCCESS_STATUSES.has(status) ||
      EASYPAISA_SUCCESS_CODES.has(responseCode),
    payload: { query, body },
  };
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
    requestBody,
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

  console.log("Easypaisa inquiry response", {
    orderId,
    httpStatus: inquiryResult.status,
    responseBody: inquiryResult.responseBody,
  });

  return inquiryResult;
}

async function findPayment(notification) {
  const ids = [
    notification.orderId,
    notification.providerTransactionId,
    notification.transactionId,
  ].filter(Boolean);

  if (ids.length === 0) {
    return null;
  }

  return Payment.findOne({
    method: "easypaisa",
    $or: [
      { transactionId: { $in: ids } },
      { providerOrderId: { $in: ids } },
      { providerTransactionId: { $in: ids } },
    ],
  });
}

async function findOrCreatePayment(notification) {
  const existing = await findPayment(notification);
  if (existing) {
    return existing;
  }

  if (!notification.userId || !mongoose.Types.ObjectId.isValid(notification.userId)) {
    return null;
  }

  return Payment.create({
    userId: notification.userId,
    amount: notification.amount || getEasypaisaConfig().premiumAmount,
    currency: "PKR",
    method: "easypaisa",
    transactionId: notification.orderId || notification.providerTransactionId,
    providerOrderId: notification.orderId || null,
    providerTransactionId: notification.providerTransactionId || null,
    status: "pending",
    ipnPayload: notification.payload,
  });
}

function isInquiryPaid(inquiry) {
  const body = inquiry?.responseBody || {};
  const transactionStatus = normalizeStatus(
    firstPresent(body.transactionStatus, body.paymentStatus, body.status)
  );

  return EASYPAISA_SUCCESS_STATUSES.has(transactionStatus);
}

function isFailedNotification(notification, inquiry = null) {
  if (EASYPAISA_FAILURE_STATUSES.has(notification.status)) {
    return true;
  }

  const inquiryBody = inquiry?.responseBody || {};
  const inquiryStatus = normalizeStatus(
    firstPresent(
      inquiryBody.status,
      inquiryBody.paymentStatus,
      inquiryBody.transactionStatus,
      inquiryBody.responseDesc
    )
  );

  return EASYPAISA_FAILURE_STATUSES.has(inquiryStatus);
}

function isExplicitProviderFailure(responseBody = {}) {
  const responseCode = String(
    firstPresent(responseBody.responseCode, responseBody.transactionCode, "")
  ).trim();
  const responseDesc = normalizeStatus(
    firstPresent(responseBody.responseDesc, responseBody.responseMessage, "")
  );

  return (
    EASYPAISA_FAILURE_CODES.has(responseCode) ||
    responseDesc.includes("does not exist") ||
    responseDesc.includes("invalid") ||
    responseDesc.includes("failed") ||
    responseDesc.includes("failure") ||
    responseDesc.includes("rejected")
  );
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

async function activatePayment(payment, notification, inquiry = null) {
  if (!payment || !mongoose.Types.ObjectId.isValid(payment.userId)) {
    return null;
  }

  const user = await User.findById(payment.userId);
  if (!user) {
    return null;
  }

  if (payment.status !== "paid") {
    await activateMonthlyPro(user);
  }

  payment.status = "paid";
  payment.ipnPayload = notification.payload;
  if (notification.amount !== null) {
    payment.amount = notification.amount;
  }
  if (notification.orderId) {
    payment.providerOrderId = notification.orderId;
  }
  if (notification.providerTransactionId) {
    payment.providerTransactionId = notification.providerTransactionId;
  }
  if (inquiry?.responseBody) {
    payment.providerResponse = inquiry.responseBody;
  }
  await payment.save();

  return user;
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
    } catch (providerErr) {
      console.error("Easypaisa create-payment provider request failed", {
        orderId,
        paymentId: String(payment._id),
        message: providerErr.message,
      });

      await payment.save();

      return res.status(201).json({
        success: true,
        message: "Easypaisa payment saved as pending",
        paymentId: payment._id,
        orderId,
        transactionId: null,
        amount: requestedAmount,
        currency: "PKR",
        status: "pending",
        providerPending: true,
      });
    }

    console.log("Easypaisa create-payment response", {
      orderId,
      paymentId: String(payment._id),
      httpStatus: easypaisaResult.status,
      requestBody: easypaisaResult.requestBody,
      responseBody: easypaisaResult.responseBody,
    });

    const providerTransactionId = getProviderTransactionId(easypaisaResult.responseBody);
    payment.providerResponse = easypaisaResult.responseBody;
    if (providerTransactionId) {
      payment.providerTransactionId = String(providerTransactionId);
    }

    if (isExplicitProviderFailure(easypaisaResult.responseBody)) {
      payment.status = "rejected";
      await payment.save();

      return res.status(502).json({
        success: false,
        message: "Easypaisa payment request was not accepted",
        orderId,
        paymentId: payment._id,
        easypaisa: easypaisaResult.responseBody,
      });
    }

    payment.status = "pending";
    await payment.save();

    return res.status(201).json({
      success: true,
      message: "Easypaisa payment initiated",
      paymentId: payment._id,
      orderId,
      transactionId: providerTransactionId || null,
      amount: requestedAmount,
      currency: "PKR",
      status: payment.status,
      easypaisa: easypaisaResult.responseBody,
    });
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

    console.error("Easypaisa create-payment failed:", err.message);
    return res.status(500).json({
      success: false,
      message: "Unable to create Easypaisa payment",
    });
  }
});

async function handleIpn(req, res) {
  try {
    const config = getEasypaisaConfig();

    console.log("Easypaisa IPN request", {
      method: req.method,
      query: req.query,
      body: req.body,
      headers: {
        "x-easypaisa-token": req.get("X-Easypaisa-Token") ? "[present]" : undefined,
        "x-webhook-token": req.get("X-Webhook-Token") ? "[present]" : undefined,
      },
    });

    if (!verifyWebhookToken(req, config)) {
      console.error("Easypaisa IPN token verification failed");
      return res.status(401).json({ success: false, message: "Invalid IPN token" });
    }

    const notification = getNotification(req);
    if (!notification.transactionId) {
      console.error("Easypaisa IPN missing order/transaction id", notification.payload);
      return res.status(400).json({
        success: false,
        message: "Missing order or transaction id",
      });
    }

    const payment = await findOrCreatePayment(notification);
    if (!payment) {
      console.error("Easypaisa IPN could not be linked to a user", {
        orderId: notification.orderId,
        providerTransactionId: notification.providerTransactionId,
        hasUserId: Boolean(notification.userId),
      });
      return res.status(200).json({
        success: true,
        message: "Payment received but no matching user/payment was found",
      });
    }

    let inquiry = null;
    if (!notification.isPaid && notification.orderId) {
      try {
        inquiry = await inquireTransaction(notification.orderId);
      } catch (err) {
        console.error("Easypaisa inquiry failed:", err.message);
      }
    }

    const paid = notification.isPaid || isInquiryPaid(inquiry);

    payment.ipnPayload = notification.payload;
    if (notification.providerTransactionId) {
      payment.providerTransactionId = notification.providerTransactionId;
    }
    if (inquiry?.responseBody) {
      payment.providerResponse = inquiry.responseBody;
    }

    if (!paid) {
      if (payment.status === "pending" && isFailedNotification(notification, inquiry)) {
        payment.status = "rejected";
      }
      await payment.save();

      console.log("Easypaisa IPN ignored unpaid status", {
        paymentId: String(payment._id),
        orderId: notification.orderId,
        providerTransactionId: notification.providerTransactionId,
        status: notification.status,
        responseCode: notification.responseCode,
      });
      return res.status(200).json({ success: true, message: "Payment not completed" });
    }

    const user = await activatePayment(payment, notification, inquiry);
    if (!user) {
      console.error("Easypaisa IPN payment user not found", {
        paymentId: String(payment._id),
        userId: payment.userId,
      });
      return res.status(200).json({ success: true, message: "User not found" });
    }

    console.log("Easypaisa payment processed", {
      userId: String(user._id),
      paymentId: String(payment._id),
      orderId: payment.providerOrderId,
      providerTransactionId: payment.providerTransactionId,
      accessUntil: user.accessUntil,
    });

    return res.status(200).json({
      success: true,
      message: "Payment processed",
      paymentId: payment._id,
      accessUntil: user.accessUntil,
    });
  } catch (err) {
    console.error("Easypaisa IPN processing failed:", err.message);
    return res.status(500).json({
      success: false,
      message: "IPN processing failed",
    });
  }
}

router.get("/ipn", handleIpn);
router.post("/ipn", handleIpn);

module.exports = router;
