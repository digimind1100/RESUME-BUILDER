const express = require("express");
const User = require("../models/User"); // assume User model already CommonJS
const requireAuth = require("../middleware/auth");
const { requireAdmin } = require("../middleware/auth");
const Payment = require("../models/payment.cjs");
const Review = require("../models/Review");
const { activateMonthlyPro } = require("../utils/activatePro");
const { syncPendingJazzCashPayment } = require("./jazzcashRoutes");
const {
  handleIpn: handleEasypaisaWebhook,
  reconcilePendingEasypaisaPayment: syncPendingEasypaisaPayment,
} = require("./easypaisaRoutes");
const {
  getCoverLetterState,
  getPdfDownloadState,
  hasActivePaidAccess,
} = require("../utils/access");

const router = express.Router();

const MANUAL_PAYMENT_METHODS = ["easypaisa", "jazzcash", "sadapay"];

function isInstantGatewayPayment(payment) {
  return Boolean(
    ((payment?.method === "easypaisa" || payment?.method === "jazzcash") &&
      (payment.providerOrderId || payment.providerTransactionId || payment.providerResponse))
  );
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
    let user = await User.findById(req.user.id).select(
      "isPaid plan accessUntil pdfDownloadCount firstPdfDownloadedAt lastPdfDownloadedAt coverLetterGenerateCount firstCoverLetterGeneratedAt lastCoverLetterGeneratedAt"
    );

    if (user && !hasActivePaidAccess(user)) {
      await syncPendingEasypaisaPayment(user);
      await syncPendingJazzCashPayment(user);
      user = await User.findById(req.user.id).select(
        "isPaid plan accessUntil pdfDownloadCount firstPdfDownloadedAt lastPdfDownloadedAt coverLetterGenerateCount firstCoverLetterGeneratedAt lastCoverLetterGeneratedAt"
      );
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
