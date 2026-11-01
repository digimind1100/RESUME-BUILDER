const express = require("express");
const mongoose = require("mongoose");
const User = require("../models/User"); // assume User model already CommonJS
const requireAuth = require("../middleware/auth");
const { requireAdmin } = require("../middleware/auth");
const Payment = require("../models/payment.cjs");
const Review = require("../models/Review");
const { activateMonthlyPro } = require("../utils/activatePro");
const { syncPendingJazzCashPayment } = require("./jazzcashRoutes");
const {
  getCoverLetterState,
  getPdfDownloadState,
  hasActivePaidAccess,
} = require("../utils/access");

const router = express.Router();

const EASYPAISA_SUCCESS_STATUSES = new Set([
  "paid",
  "success",
  "successful",
  "complete",
  "completed",
  "approved",
]);

const EASYPAISA_SUCCESS_CODES = new Set(["000", "00", "0"]);
const EASYPAISA_INQUIRY_SUCCESS_CODES = new Set(["0000", "000", "00", "0"]);
const MANUAL_PAYMENT_METHODS = ["easypaisa", "jazzcash", "sadapay"];

function firstPresent(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== "");
}

function normalizeStatus(value) {
  return String(value || "").trim().toLowerCase();
}

function parseWebhookAmount(value) {
  const numericValue = Number(String(value || "").replace(/,/g, ""));
  return Number.isFinite(numericValue) ? numericValue : null;
}

function isInstantGatewayPayment(payment) {
  return Boolean(
    ((payment?.method === "easypaisa" || payment?.method === "jazzcash") &&
      (payment.providerOrderId || payment.providerTransactionId || payment.providerResponse))
  );
}

function getEasypaisaConfig() {
  const env = String(process.env.EASYPAISA_ENV || "sandbox").toLowerCase();
  const baseUrl =
    process.env.EASYPAISA_BASE_URL ||
    (env === "production"
      ? "https://easypay.easypaisa.com.pk/easypay-service/rest/v4"
      : "https://easypaystg.easypaisa.com.pk/easypay-service/rest/v4");

  return {
    baseUrl,
    storeId: process.env.EASYPAISA_STORE_ID,
    username: process.env.EASYPAISA_USERNAME,
    password: process.env.EASYPAISA_PASSWORD,
    accountNum: process.env.EASYPAISA_ACCOUNT_NUM,
  };
}

function buildEasypaisaCredentialsHeader(config) {
  return Buffer.from(`${config.username}:${config.password}`).toString("base64");
}

function canInquireEasypaisa(config) {
  return Boolean(
    config.storeId &&
      config.username &&
      config.password &&
      config.accountNum
  );
}

async function inquireEasypaisaPayment(payment) {
  const config = getEasypaisaConfig();
  const orderId = payment.providerOrderId || payment.transactionId;

  if (!orderId || !canInquireEasypaisa(config)) {
    return null;
  }

  const response = await fetch(`${config.baseUrl}/inquire-transaction`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Credentials: buildEasypaisaCredentialsHeader(config),
    },
    body: JSON.stringify({
      orderId,
      storeId: config.storeId,
      accountNum: config.accountNum,
    }),
  });

  const responseText = await response.text();
  let responseBody = null;
  try {
    responseBody = responseText ? JSON.parse(responseText) : null;
  } catch (_) {
    responseBody = { raw: responseText };
  }

  const inquiry = {
    ok: response.ok,
    status: response.status,
    responseBody,
  };

  console.log("Easypaisa /payments/check inquiry response", {
    paymentId: String(payment._id),
    orderId,
    httpStatus: inquiry.status,
    responseBody: inquiry.responseBody,
  });

  return inquiry;
}

function isPaidEasypaisaInquiry(inquiry) {
  const body = inquiry?.responseBody || {};
  const transactionStatus = normalizeStatus(
    firstPresent(body.transactionStatus, body.paymentStatus, body.status)
  );

  return EASYPAISA_SUCCESS_STATUSES.has(transactionStatus);
}

async function syncPendingEasypaisaPayment(user) {
  const payment = await Payment.findOne({
    userId: user._id,
    method: "easypaisa",
    status: "pending",
    providerOrderId: { $ne: null },
  }).sort({ createdAt: -1 });

  if (!payment) {
    return false;
  }

  let inquiry = null;
  try {
    inquiry = await inquireEasypaisaPayment(payment);
  } catch (err) {
    console.error("Easypaisa /payments/check inquiry failed:", {
      paymentId: String(payment._id),
      message: err.message,
    });
    return false;
  }

  if (!isPaidEasypaisaInquiry(inquiry)) {
    if (inquiry?.responseBody) {
      payment.providerResponse = inquiry.responseBody;
      await payment.save();
    }
    return false;
  }

  await activateMonthlyPro(user);
  payment.status = "paid";
  if (inquiry?.responseBody) {
    payment.providerResponse = inquiry.responseBody;
  }
  await payment.save();

  console.log("Easypaisa payment activated from /payments/check inquiry", {
    userId: String(user._id),
    paymentId: String(payment._id),
    accessUntil: user.accessUntil,
  });

  return true;
}

function verifyEasypaisaWebhook(req) {
  const token = process.env.EASYPAISA_WEBHOOK_TOKEN;

  if (!token) {
    return true;
  }

  const received =
    req.get("X-Easypaisa-Token") ||
    req.get("X-Webhook-Token") ||
    req.query.token;

  return received === token;
}

function getEasypaisaNotification(body = {}) {
  const metadata = body.metadata || body.meta || body.customData || body.custom_data || {};
  const status = normalizeStatus(
    firstPresent(
      body.status,
      body.paymentStatus,
      body.transactionStatus,
      body.orderStatus,
      body.pp_ResponseMessage
    )
  );
  const responseCode = String(
    firstPresent(body.responseCode, body.transactionCode, body.pp_ResponseCode, "")
  ).trim();
  const transactionId = String(
    firstPresent(
      body.transactionId,
      body.transaction_id,
      body.transactionRef,
      body.transactionReference,
      body.orderRefNumber,
      body.orderId,
      body.order_id,
      body.txnRefNo,
      body.pp_TxnRefNo
    ) || ""
  ).trim();
  const userId = String(
    firstPresent(
      body.userId,
      body.user_id,
      body.customerId,
      body.customer_id,
      metadata.userId,
      metadata.user_id,
      metadata.user
    ) || ""
  ).trim();
  const amount = parseWebhookAmount(
    firstPresent(body.amount, body.transactionAmount, body.paidAmount, body.pp_Amount)
  );

  return {
    transactionId,
    userId,
    amount,
    status,
    responseCode,
    isPaid:
      EASYPAISA_SUCCESS_STATUSES.has(status) ||
      EASYPAISA_SUCCESS_CODES.has(responseCode),
  };
}

async function findOrCreateEasypaisaPayment(notification) {
  let payment = await Payment.findOne({
    method: "easypaisa",
    transactionId: notification.transactionId,
  });

  if (payment) {
    return payment;
  }

  if (
    !notification.userId ||
    !mongoose.Types.ObjectId.isValid(notification.userId)
  ) {
    return null;
  }

  try {
    return await Payment.create({
      userId: notification.userId,
      amount:
        notification.amount ??
        Number(process.env.EASYPAISA_PREMIUM_AMOUNT || 0),
      method: "easypaisa",
      transactionId: notification.transactionId,
      status: "pending",
    });
  } catch (err) {
    if (err?.code === 11000) {
      return Payment.findOne({
        method: "easypaisa",
        transactionId: notification.transactionId,
      });
    }
    throw err;
  }
}

async function handleEasypaisaWebhook(req, res) {
  try {
    if (!verifyEasypaisaWebhook(req)) {
      console.error("Easypaisa webhook token verification failed");
      return res.status(401).json({ success: false, message: "Invalid webhook token" });
    }

    const notification = getEasypaisaNotification(req.body);

    if (!notification.transactionId) {
      console.error("Easypaisa webhook missing transaction id", req.body);
      return res.status(400).json({
        success: false,
        message: "Missing transaction id",
      });
    }

    const payment = await findOrCreateEasypaisaPayment(notification);

    if (!notification.isPaid) {
      if (payment && payment.status === "pending") {
        payment.status = "rejected";
        await payment.save();
      }

      console.log("Easypaisa webhook ignored unpaid status", {
        transactionId: notification.transactionId,
        status: notification.status,
        responseCode: notification.responseCode,
      });
      return res.status(200).json({ success: true, message: "Payment not completed" });
    }

    if (!payment) {
      console.error("Easypaisa webhook could not be linked to a user", {
        transactionId: notification.transactionId,
        hasUserId: Boolean(notification.userId),
      });
      return res.status(200).json({
        success: true,
        message: "Payment received but user was not found",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(payment.userId)) {
      console.error("Easypaisa webhook invalid payment user id", {
        transactionId: notification.transactionId,
        userId: payment.userId,
      });
      return res.status(200).json({ success: true, message: "Invalid user" });
    }

    const user = await User.findById(payment.userId);
    if (!user) {
      console.error("Easypaisa webhook user not found", {
        transactionId: notification.transactionId,
        userId: payment.userId,
      });
      return res.status(200).json({ success: true, message: "User not found" });
    }

    if (payment.status !== "paid") {
      await activateMonthlyPro(user);
      payment.status = "paid";
      if (notification.amount !== null) {
        payment.amount = notification.amount;
      }
      await payment.save();
    }

    console.log("Easypaisa payment processed", {
      userId: String(user._id),
      paymentId: String(payment._id),
      transactionId: notification.transactionId,
      accessUntil: user.accessUntil,
    });

    return res.status(200).json({
      success: true,
      message: "Payment processed",
      paymentId: payment._id,
      accessUntil: user.accessUntil,
    });
  } catch (err) {
    console.error("Easypaisa webhook processing failed:", err.message);
    return res.status(500).json({
      success: false,
      message: "Webhook processing failed",
    });
  }
}

/**
 * =================================================
 * USER: SUBMIT PAYMENT (EasyPaisa / JazzCash etc)
 * =================================================
 */
router.post("/submit", requireAuth, async (req, res) => {
  try {
    const { method, amount, transactionId } = req.body;

    if (!method || !amount || !transactionId) {
      return res.status(400).json({
        success: false,
        message: "Missing payment details",
      });
    }

    // prevent duplicate pending payment
    const existing = await Payment.findOne({
      userId: req.user.id,
      status: "pending",
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Payment already pending approval",
      });
    }

    const payment = await Payment.create({
      userId: req.user.id,
      amount,
      method,
      transactionId,
      status: "pending",
    });

    return res.json({
      success: true,
      message: "Payment submitted for verification",
      paymentId: payment._id,
    });
  } catch (err) {
    console.error("payment submit error:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

router.post("/easypaisa/webhook", handleEasypaisaWebhook);
router.post("/easypaisa/callback", handleEasypaisaWebhook);

/**
 * =================================================
 * USER: CHECK PAYMENT STATUS (after refresh/login)
 * =================================================
 */
router.get("/check", requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select(
      "isPaid plan accessUntil pdfDownloadCount firstPdfDownloadedAt lastPdfDownloadedAt coverLetterGenerateCount firstCoverLetterGeneratedAt lastCoverLetterGeneratedAt"
    );

    if (user && !hasActivePaidAccess(user)) {
      await syncPendingEasypaisaPayment(user);
      await syncPendingJazzCashPayment(user);
    }

    const review = await Review.findOne({ userId: req.user._id }).select(
      "status"
    );
    const hasReviewAccess = ["pending", "approved"].includes(review?.status);
    const hasPaidAccess = hasActivePaidAccess(user);
    const downloadState = getPdfDownloadState(user);
    const coverLetterState = getCoverLetterState(user);

    return res.json({
      success: true,
      isPaid: hasPaidAccess,
      canAccessPremium: hasPaidAccess,
      hasPaidAccess,
      canDownloadPdf: downloadState.canDownloadPdf,
      paymentRequired: downloadState.paymentRequired,
      pdfDownloadCount: downloadState.pdfDownloadCount,
      remainingFreePdfDownloads: downloadState.remainingFreePdfDownloads,
      canGenerateCoverLetter: coverLetterState.canGenerateCoverLetter,
      coverLetterPaymentRequired: coverLetterState.paymentRequired,
      coverLetterGenerateCount: coverLetterState.coverLetterGenerateCount,
      remainingFreeCoverLetters: coverLetterState.remainingFreeCoverLetters,
      hasSubmittedReview: Boolean(review),
      reviewStatus: review?.status || null,
      hasReviewAccess,
      plan: user?.plan || null,
      accessUntil: user?.accessUntil || null,
    });
  } catch (err) {
    console.error("check payment error:", err);
    res.status(500).json({ success: false });
  }
});

/**
 * =================================================
 * ADMIN: GET ALL PENDING PAYMENTS
 * =================================================
 */
router.get(
  "/admin/pending",
  requireAuth,
  requireAdmin,
  async (req, res) => {
    try {
      const payments = await Payment.find({
        status: "pending",
        method: { $in: MANUAL_PAYMENT_METHODS },
        providerOrderId: null,
        providerTransactionId: null,
        providerResponse: null,
      })
        .populate("userId", "email fullName")
        .sort({ createdAt: -1 });

      res.json({
        success: true,
        payments,
      });
    } catch (err) {
      console.error("pending payments error:", err);
      res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }
);

/**
 * =================================================
 * ADMIN: APPROVE PAYMENT (MANUAL)
 * =================================================
 */
router.post(
  "/admin/approve",
  requireAuth,
  requireAdmin,
  async (req, res) => {
    try {
      const { paymentId } = req.body;

      if (!paymentId) {
        return res.status(400).json({
          success: false,
          message: "Payment ID required",
        });
      }

      const payment = await Payment.findById(paymentId);
      if (!payment) {
        return res.status(404).json({
          success: false,
          message: "Payment not found",
        });
      }

      if (payment.status !== "pending") {
        return res.status(400).json({
          success: false,
          message: "Payment already processed",
        });
      }

      if (isInstantGatewayPayment(payment)) {
        return res.status(400).json({
          success: false,
          message:
            "Instant gateway payments are confirmed automatically by inquiry/IPN",
        });
      }

      const user = await User.findById(payment.userId);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      // ✅ activate pro safely
      await activateMonthlyPro(user);

      // ✅ mark payment approved
      payment.status = "approved";
      await payment.save();

      return res.json({
        success: true,
        message: "Payment approved & Pro activated",
      });
    } catch (err) {
      console.error("approve payment error:", err);
      res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }
);

/**
 * ADMIN: REJECT PAYMENT
 */
router.post(
  "/admin/reject",
  requireAuth,
  requireAdmin,
  async (req, res) => {
    try {
      const { paymentId } = req.body;

      if (!paymentId) {
        return res.status(400).json({
          success: false,
          message: "Payment ID required",
        });
      }

      const payment = await Payment.findById(paymentId);
      if (!payment) {
        return res.status(404).json({
          success: false,
          message: "Payment not found",
        });
      }

      if (payment.status !== "pending") {
        return res.status(400).json({
          success: false,
          message: "Payment already processed",
        });
      }

      if (isInstantGatewayPayment(payment)) {
        return res.status(400).json({
          success: false,
          message:
            "Instant gateway payments are confirmed automatically by inquiry/IPN",
        });
      }

      payment.status = "rejected";
      await payment.save();

      return res.json({
        success: true,
        message: "Payment rejected",
      });
    } catch (err) {
      console.error("reject payment error:", err);
      res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }
);


module.exports = router;
