const crypto = require("crypto");
const express = require("express");
const requireAuth = require("../middleware/auth");
const Payment = require("../models/payment.cjs");
const User = require("../models/User");
const { activateMonthlyPro } = require("../utils/activatePro");

const router = express.Router();
const SUCCESS_RESPONSE_CODE = "000";

function getConfig() {
  const env = String(process.env.JAZZCASH_ENV || "sandbox").toLowerCase();
  return {
    env: env === "production" ? "production" : "sandbox",
    merchantId: process.env.JAZZCASH_MERCHANT_ID,
    password: process.env.JAZZCASH_PASSWORD,
    integritySalt: process.env.JAZZCASH_INTEGRITY_SALT,
    merchantMpin: process.env.JAZZCASH_MERCHANT_MPIN,
    returnUrl: process.env.JAZZCASH_RETURN_URL,
    frontendReturnUrl: process.env.JAZZCASH_FRONTEND_RETURN_URL,
    premiumAmount: Number(process.env.JAZZCASH_PREMIUM_AMOUNT || 299),
    apiBase: process.env.JAZZCASH_API_BASE_URL || "https://onlinepayments.jazzcash.com.pk/payment-orchestrator",
    checkoutUrl: process.env.JAZZCASH_CHECKOUT_URL || "https://onlinepayments.jazzcash.com.pk/payment-orchestrator/CustomerPortal/transactionmanagement/merchantform",
  };
}

function datePKT(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}${values.month}${values.day}${values.hour}${values.minute}${values.second}`;
}

function newReference() {
  return `RES${datePKT()}${crypto.randomBytes(2).toString("hex").slice(0, 3).toUpperCase()}`;
}

function signParams(params, salt) {
  const values = Object.keys(params)
    .filter((key) => key !== "pp_SecureHash" && params[key] !== null && params[key] !== undefined && String(params[key]) !== "")
    .sort()
    .map((key) => String(params[key]));
  const message = [salt, ...values].join("&");
  return crypto.createHmac("sha256", salt).update(message, "utf8").digest("hex").toUpperCase();
}

function addHash(params, salt) {
  return { ...params, pp_SecureHash: signParams(params, salt) };
}

function validHash(params, salt) {
  const supplied = String(params.pp_SecureHash || "").trim().toUpperCase();
  const expected = signParams(params, salt);
  return supplied.length === expected.length && crypto.timingSafeEqual(Buffer.from(supplied), Buffer.from(expected));
}

function requireConfig(config, fields) {
  const missing = fields.filter((name) => !config[name]);
  if (missing.length) {
    const error = new Error(`JazzCash is not configured: ${missing.join(", ")}`);
    error.missing = missing;
    throw error;
  }
}

function transactionUrl(version, type) {
  const config = getConfig();
  const root = `${config.apiBase}/api`;
  if (type === "wallet") return `${root}/v2/rest/payments/m-wallet`;
  return config.checkoutUrl;
}

function inquiryPayload(ref, version, config) {
  return addHash({
    pp_TxnRefNo: ref,
    pp_MerchantID: config.merchantId,
    pp_Password: config.password,
  }, config.integritySalt);
}

async function requestJson(url, payload) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20000),
  });
  const raw = await response.text();
  let body;
  try { body = raw ? JSON.parse(raw) : {}; } catch (_) { body = { raw }; }
  return { ok: response.ok, status: response.status, body };
}

async function inquirePayment(payment) {
  const config = getConfig();
  requireConfig(config, ["merchantId", "password", "integritySalt"]);
  const version = payment.jazzcashVersion || (payment.jazzcashType === "card" ? "1.1" : "2.0");
  const url = `${config.apiBase}/api/v${version === "1.1" ? "v1/rest" : "v2/rest"}/payments/status/inquiry`;
  const result = await requestJson(url, inquiryPayload(payment.providerOrderId, version, config));
  return result.body || {};
}

function inquiryConfirmsPaid(body, payment, config) {
  if (!body || String(body.pp_Status || "").toLowerCase() !== "completed") return false;
  if (String(body.pp_PaymentResponseCode || "") !== "121") return false;
  if (body.pp_TxnRefNo && body.pp_TxnRefNo !== payment.providerOrderId) return false;
  if (body.pp_MerchantID && body.pp_MerchantID !== config.merchantId) return false;
  if (body.pp_TxnCurrency && body.pp_TxnCurrency !== "PKR") return false;
  if (!validHash(body, config.integritySalt)) return false;
  const amount = Number(body.pp_Amount);
  const expectedAmount = Math.round(Number(payment.amount) * 100);
  if (Number.isFinite(amount) && amount !== expectedAmount) return false;
  const notificationAmount = Number(payment.ipnPayload?.pp_Amount);
  if (Number.isFinite(notificationAmount) && notificationAmount !== expectedAmount) return false;
  // The v1.1 inquiry sample omits amount and transaction reference fields;
  // its signed completed status is linked to our locally stored unique ref.
  return Number.isFinite(amount) || payment.jazzcashVersion === "1.1";
}

async function markPaid(payment, providerResponse) {
  if (!payment || payment.status === "paid") return;
  const user = await User.findById(payment.userId);
  if (!user) return;
  await activateMonthlyPro(user);
  payment.status = "paid";
  payment.providerResponse = providerResponse;
  await payment.save();
}

async function createPaymentRecord(user, type, ref, version, config) {
  return Payment.create({
    userId: user._id,
    amount: config.premiumAmount,
    currency: "PKR",
    method: "jazzcash",
    transactionId: ref,
    providerOrderId: ref,
    status: "pending",
    jazzcashType: type,
    jazzcashVersion: version,
  });
}

router.post("/mwallet/create-payment", requireAuth, async (req, res) => {
  try {
    const config = getConfig();
    requireConfig(config, ["merchantId", "password", "integritySalt"]);
    const mobile = String(req.body?.mobileNumber || "").trim();
    const cnic = String(req.body?.cnicLast6 || "").trim();
    if (!/^03\d{9}$/.test(mobile)) return res.status(400).json({ success: false, message: "Enter a valid JazzCash mobile number." });
    if (!/^\d{6}$/.test(cnic)) return res.status(400).json({ success: false, message: "Enter the last 6 digits of the CNIC for this JazzCash account." });
    if (!(config.premiumAmount > 0)) return res.status(500).json({ success: false, message: "JazzCash amount is not configured." });

    const ref = newReference();
    const txnDateTime = datePKT();
    const expiry = datePKT(new Date(Date.now() + 24 * 60 * 60 * 1000));
    const payment = await createPaymentRecord(req.user, "mwallet", ref, "2.0", config);
    const params = addHash({
      pp_Amount: String(Math.round(config.premiumAmount * 100)),
      pp_BankID: "",
      pp_BillReference: ref.replace(/[^a-z0-9]/gi, "").slice(0, 20),
      pp_CNIC: cnic,
      pp_Description: "Resume Builder Premium",
      pp_Language: "EN",
      pp_MerchantID: config.merchantId,
      pp_MobileNumber: mobile,
      pp_Password: config.password,
      pp_ProductID: "",
      pp_SubMerchantID: "",
      pp_TxnCurrency: "PKR",
      pp_TxnDateTime: txnDateTime,
      pp_TxnExpiryDateTime: expiry,
      pp_TxnRefNo: ref,
      pp_TxnType: "MWALLET",
      pp_Version: "2.0",
      ppmpf_1: "", ppmpf_2: "", ppmpf_3: "", ppmpf_4: "", ppmpf_5: "",
    }, config.integritySalt);
    const result = await requestJson(transactionUrl("2.0", "wallet"), params);
    payment.providerResponse = result.body;
    const responseCode = String(result.body?.pp_ResponseCode || "");
    if (!result.ok || (responseCode && responseCode !== SUCCESS_RESPONSE_CODE)) {
      payment.status = "rejected";
    }
    await payment.save();
    if (payment.status === "rejected") return res.status(502).json({ success: false, message: "JazzCash did not accept the wallet request.", paymentId: payment._id });
    return res.status(201).json({ success: true, paymentId: payment._id, orderId: ref, status: "pending", jazzcash: result.body });
  } catch (error) {
    console.error("JazzCash MWallet request failed:", error.message);
    return res.status(error.missing ? 503 : 502).json({ success: false, message: error.message, missing: error.missing });
  }
});

router.post("/card/create-payment", requireAuth, async (req, res) => {
  try {
    const config = getConfig();
    requireConfig(config, ["merchantId", "password", "integritySalt", "returnUrl"]);
    if (!(config.premiumAmount > 0)) return res.status(500).json({ success: false, message: "JazzCash amount is not configured." });
    const ref = newReference();
    const now = new Date();
    const params = addHash({
      pp_Version: "1.1", pp_TxnType: "MPAY", pp_Language: "EN",
      pp_MerchantID: config.merchantId, pp_Password: config.password,
      pp_TxnRefNo: ref, pp_Amount: String(Math.round(config.premiumAmount * 100)),
      pp_TxnCurrency: "PKR", pp_TxnDateTime: datePKT(now),
      pp_BillReference: ref, pp_Description: "Resume Builder Premium",
      pp_TxnExpiryDateTime: datePKT(new Date(now.getTime() + 24 * 60 * 60 * 1000)),
      pp_ReturnURL: config.returnUrl, pp_BankID: "", pp_ProductID: "",
      pp_SubMerchantID: "", ppmpf_1: "", ppmpf_2: "", ppmpf_3: "", ppmpf_4: "", ppmpf_5: "",
    }, config.integritySalt);
    const payment = await createPaymentRecord(req.user, "card", ref, "1.1", config);
    return res.status(201).json({ success: true, paymentId: payment._id, orderId: ref, status: "pending", action: config.checkoutUrl, fields: params });
  } catch (error) {
    console.error("JazzCash card checkout setup failed:", error.message);
    return res.status(error.missing ? 503 : 500).json({ success: false, message: error.message, missing: error.missing });
  }
});

async function processNotification(req, res) {
  try {
    const body = req.method === "GET" ? (req.query || {}) : (req.body || {});
    const config = getConfig();
    requireConfig(config, ["merchantId", "password", "integritySalt"]);
    const ref = String(body.pp_TxnRefNo || "");
    if (!ref || !validHash(body, config.integritySalt)) return res.status(400).json({ success: false, message: "Invalid JazzCash notification hash or reference." });
    const payment = await Payment.findOne({ method: "jazzcash", providerOrderId: ref });
    if (!payment) return res.status(404).json({ success: false, message: "Payment not found." });
    payment.ipnPayload = body;
    await payment.save();
    const inquiry = await inquirePayment(payment);
    payment.providerResponse = inquiry;
    await payment.save();
    if (inquiryConfirmsPaid(inquiry, payment, config)) await markPaid(payment, inquiry);
    if (req.path.endsWith("callback")) {
      const target = new URL(config.frontendReturnUrl || "https://resumebuilder.pk/payment-result");
      target.searchParams.set("provider", "jazzcash");
      target.searchParams.set("status", payment.status === "paid" ? "success" : "pending");
      target.searchParams.set("reference", ref);
      return res.redirect(303, target.toString());
    }
    return res.status(200).json({ pp_ResponseCode: SUCCESS_RESPONSE_CODE, pp_ResponseMessage: "IPN received successfully", pp_SecureHash: "" });
  } catch (error) {
    console.error("JazzCash IPN/callback failed:", error.message);
    return res.status(500).json({ success: false, message: "Unable to process JazzCash notification." });
  }
}

router.post("/ipn", processNotification);
router.get("/ipn", processNotification);
router.post("/callback", processNotification);
router.get("/callback", processNotification);

async function syncPendingJazzCashPayment(user) {
  const config = getConfig();
  if (!config.merchantId || !config.password || !config.integritySalt) return false;
  const payment = await Payment.findOne({
    userId: user._id, method: "jazzcash", status: "pending",
    providerOrderId: { $ne: null }, jazzcashType: { $in: ["mwallet", "card"] },
  }).sort({ createdAt: -1 });
  if (!payment) return false;
  try {
    const inquiry = await inquirePayment(payment);
    payment.providerResponse = inquiry;
    await payment.save();
    if (!inquiryConfirmsPaid(inquiry, payment, config)) return false;
    await markPaid(payment, inquiry);
    return true;
  } catch (error) {
    console.error("JazzCash status inquiry failed:", error.message);
    return false;
  }
}

module.exports = router;
module.exports.syncPendingJazzCashPayment = syncPendingJazzCashPayment;
