const express = require("express");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");
const User = require("../models/User");
const { getCountryFields } = require("../utils/country");
const Review = require("../models/Review");
const requireAuth = require("../middleware/auth");
const sendVerificationEmail = require("../utils/sendVerificationEmail");
const {
  getCoverLetterState,
  getPdfDownloadState,
  hasActivePaidAccess,
} = require("../utils/access");

const router = express.Router();
const googleClient = new OAuth2Client();

function signToken(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
}

function reviewAllowsAccess(review) {
  return ["pending", "approved"].includes(review?.status);
}

async function getReviewGate(userId) {
  const review = await Review.findOne({ userId }).select("status");

  return {
    hasSubmittedReview: Boolean(review),
    reviewStatus: review?.status || null,
    hasReviewAccess: reviewAllowsAccess(review),
  };
}

function buildAuthUser(user, reviewGate) {
  const hasPaidAccess = hasActivePaidAccess(user);
  const downloadState = getPdfDownloadState(user);
  const coverLetterState = getCoverLetterState(user);

  return {
    id: user._id,
    fullName: user.fullName,
    country: user.country || null,
    countryCode: user.countryCode || null,
    email: user.email,
    picture: user.picture || null,
    emailVerified: user.emailVerified === true,
    role: user.role,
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
    hasSubmittedReview: reviewGate.hasSubmittedReview,
    reviewStatus: reviewGate.reviewStatus,
    hasReviewAccess: reviewGate.hasReviewAccess,
    plan: user.plan,
    accessUntil: user.accessUntil,
  };
}

async function recordLogin(user) {
  const now = new Date();
  const update = {
    $inc: { loginCount: 1 },
    $set: { lastLoginAt: now },
  };

  if (!user.firstLoginAt) {
    update.$set.firstLoginAt = now;
  }

  return User.findByIdAndUpdate(user._id, update, { new: true });
}

function generateVerificationCode() {
  return crypto.randomInt(100000, 1000000).toString();
}

async function saveAndSendVerificationCode(user) {
  const code = generateVerificationCode();

  user.emailVerificationCodeHash = await bcrypt.hash(code, 10);
  user.emailVerificationExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await user.save();

  await sendVerificationEmail(user, code);
}

function isEmailConfigError(err) {
  return err?.code === "EMAIL_CONFIG_MISSING";
}

async function verifyGoogleCredential(credential) {
  const clientId = process.env.GOOGLE_CLIENT_ID;

  if (!clientId) {
    const err = new Error("GOOGLE_CLIENT_ID is missing");
    err.code = "GOOGLE_CONFIG_MISSING";
    throw err;
  }

  const ticket = await googleClient.verifyIdToken({
    idToken: credential,
    audience: clientId,
  });

  return ticket.getPayload();
}

function getGoogleDisplayName(profile) {
  return profile.name || profile.given_name || profile.email?.split("@")[0];
}

/*
 * POST /api/auth/signup
 */
router.post("/signup", async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    const countryFields = getCountryFields(req.body.countryCode);

    if (!fullName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      ...countryFields,
      fullName,
      email: email.toLowerCase(),
      passwordHash,
      emailVerified: false,
    });

    return res.status(201).json({
      success: true,
      token: signToken(user),
      user: buildAuthUser(user, {
        hasSubmittedReview: false,
        reviewStatus: null,
        hasReviewAccess: false,
      }),
    });
  } catch (err) {
    console.error("SIGNUP ERROR:", err);
    if (err.code === "INVALID_COUNTRY") {
      return res.status(400).json({ success: false, message: err.message });
    }
    return res.status(500).json({
      success: false,
      message: "Signup failed",
    });
  }
});

/*
 * POST /api/auth/send-verification-code
 */
router.post("/send-verification-code", requireAuth, async (req, res) => {
  try {
    if (req.user.emailVerified === true) {
      return res.status(400).json({
        success: false,
        message: "Email is already verified",
      });
    }

    await saveAndSendVerificationCode(req.user);

    return res.json({
      success: true,
      message: "Verification code sent",
    });
  } catch (err) {
    console.error("Send verification code error:", err.message);
    if (isEmailConfigError(err)) {
      return res.status(500).json({
        success: false,
        message: "Email service is not configured",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to send verification code",
    });
  }
});

/*
 * POST /api/auth/verify-email
 */
router.post("/verify-email", requireAuth, async (req, res) => {
  try {
    const code = String(req.body?.code || "").replace(/\D/g, "");

    if (req.user.emailVerified === true) {
      return res.status(400).json({
        success: false,
        message: "Email is already verified",
      });
    }

    if (!/^\d{6}$/.test(code) || !req.user.emailVerificationCodeHash) {
      return res.status(400).json({
        success: false,
        message: "Invalid verification code",
      });
    }

    if (
      !req.user.emailVerificationExpiresAt ||
      req.user.emailVerificationExpiresAt.getTime() < Date.now()
    ) {
      req.user.emailVerificationCodeHash = null;
      req.user.emailVerificationExpiresAt = null;
      await req.user.save();

      return res.status(400).json({
        success: false,
        message: "Verification code expired",
      });
    }

    const codeMatches = await bcrypt.compare(
      code,
      req.user.emailVerificationCodeHash
    );

    if (!codeMatches) {
      return res.status(400).json({
        success: false,
        message: "Invalid verification code",
      });
    }

    req.user.emailVerified = true;
    req.user.emailVerificationCodeHash = null;
    req.user.emailVerificationExpiresAt = null;
    await req.user.save();

    const reviewGate = await getReviewGate(req.user._id);

    return res.json({
      success: true,
      message: "Email verified",
      user: buildAuthUser(req.user, reviewGate),
    });
  } catch (err) {
    console.error("Verify email error:", err.message);
    return res.status(500).json({
      success: false,
      message: "Failed to verify email",
    });
  }
});

/*
 * POST /api/auth/login
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const loggedInUser = await recordLogin(user);
    const reviewGate = await getReviewGate(loggedInUser._id);

    res.json({
      success: true,
      token: signToken(loggedInUser),
      user: buildAuthUser(loggedInUser, reviewGate),
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
});

/*
 * POST /api/auth/google
 */
router.post("/google", async (req, res) => {
  try {
    const { credential, mode } = req.body;
    const countryFields = getCountryFields(req.body.countryCode);

    if (!credential || !["signup", "login"].includes(mode)) {
      return res.status(400).json({
        success: false,
        message: "Google credential and valid mode are required",
      });
    }

    const profile = await verifyGoogleCredential(credential);
    const email = profile?.email?.toLowerCase();
    const fullName = getGoogleDisplayName(profile);

    if (!email || !profile?.sub || !fullName) {
      return res.status(400).json({
        success: false,
        message: "Google profile is missing required fields",
      });
    }

    if (profile.email_verified !== true) {
      return res.status(400).json({
        success: false,
        message: "Google email is not verified",
      });
    }

    let user = await User.findOne({ email });
    let created = false;

    if (user) {
      let shouldSave = false;
      if (!user.countryCode && countryFields.countryCode) {
        Object.assign(user, countryFields);
        shouldSave = true;
      }

      if (user.emailVerified !== true) {
        user.emailVerified = true;
        user.emailVerificationCodeHash = null;
        user.emailVerificationExpiresAt = null;
        shouldSave = true;
      }

      if (!user.googleId) {
        user.googleId = profile.sub;
        shouldSave = true;
      }

      if (profile.picture && user.picture !== profile.picture) {
        user.picture = profile.picture;
        shouldSave = true;
      }

      if (shouldSave) {
        await user.save();
      }
    } else {
      const passwordHash = await bcrypt.hash(
        `${profile.sub}:${crypto.randomBytes(32).toString("hex")}`,
        10
      );

      user = await User.create({
        ...countryFields,
        fullName,
        email,
        passwordHash,
        emailVerified: true,
        emailVerificationCodeHash: null,
        emailVerificationExpiresAt: null,
        authProvider: "google",
        googleId: profile.sub,
        picture: profile.picture || null,
      });
      created = true;
    }

    if (!created) {
      user = await recordLogin(user);
    }

    const reviewGate = created
      ? {
          hasSubmittedReview: false,
          reviewStatus: null,
          hasReviewAccess: false,
        }
      : await getReviewGate(user._id);

    return res.status(created ? 201 : 200).json({
      success: true,
      token: signToken(user),
      user: buildAuthUser(user, reviewGate),
      message: created
        ? "Google signup successful"
        : "Google login successful",
    });
  } catch (err) {
    console.error("Google auth error:", err);
    if (err.code === "INVALID_COUNTRY") {
      return res.status(400).json({ success: false, message: err.message });
    }

    if (err.code === "GOOGLE_CONFIG_MISSING") {
      return res.status(500).json({
        success: false,
        message: "Google authentication is not configured",
      });
    }

    return res.status(401).json({
      success: false,
      message: "Invalid Google credential",
    });
  }
});

/*
 * GET /api/auth/me
 */
router.get("/me", async (req, res) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Bearer ")) {
      return res.status(401).json({ success: false });
    }

    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ success: false });
    }

    const reviewGate = await getReviewGate(user._id);

    res.json({
      success: true,
      user: buildAuthUser(user, reviewGate),
    });
  } catch (err) {
    res.status(401).json({ success: false });
  }
});

module.exports = router;
