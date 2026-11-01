const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const { requestContext } = require("./context");

const app = express();

/* ===============================
   🔐 CORS (PRODUCTION SAFE)
================================ */
const allowedOrigins = [
  "https://www.resumebuilder.pk",
  "https://resumebuilder.pk",
  "http://localhost:5173",
  "http://localhost:3000",
    // ✅ mobile testing on same WiFi
  "http://192.168.10.160:5173",
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);

    if (
  allowedOrigins.includes(origin) ||
  /^http:\/\/192\.168\.\d+\.\d+:5173$/.test(origin)
) {
  return callback(null, true);
}

    console.log("❌ CORS BLOCKED:", origin);
    return callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
/* ===============================
   🧠 MIDDLEWARE
================================ */
// WhatsApp verifies original bytes locally, before shared body parsers.
app.use("/api/whatsapp", require("./routes/whatsappWebhookRoutes"));
app.use("/api/social-approval", require("./routes/socialApprovalRoutes"));
app.use(
  express.json({
    limit: "2mb",
    verify: (req, res, buf) => {
      if (req.originalUrl === "/api/lemonsqueezy/webhook") {
        req.rawBody = Buffer.from(buf);
      }
    },
  })
);
app.use(express.urlencoded({ extended: true, limit: "2mb" }));
app.use(requestContext);

/* ===============================
   🗄️ DATABASE
================================ */
connectDB();

/* ===============================
   ❤️ HEALTH CHECK (FOR RENDER)
================================ */
app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "Server running" });
});

/* ===============================
   🔐 AUTH ROUTES
================================ */
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));

/* ===============================
  job search
================================ */

app.use("/api/jobs", require("./routes/jobRoutes"));
app.use(
  "/api/employer/jobs",
  require("./middleware/auth"),
  require("./routes/employerJobRoutes")
);

/* ===============================
   💼 EMPLOYER JOB POSTING
================================ */

app.use("/api/employer/jobs", require("./routes/employerJobRoutes"));


/* ===============================
   📝 RESUME ROUTES
================================ */
app.use("/api/resume", require("./routes/resumeRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));
app.use("/api", require("./routes/pricingVoteRoutes"));
app.use("/api/stats", require("./routes/statsRoutes"));

/* ===============================
   💳 PAYMENT ROUTES
================================ */

app.use("/api/payments", require("./routes/paymentRoutes.cjs"));
app.use("/api/lemonsqueezy", require("./routes/lemonSqueezyRoutes"));
app.use("/api/easypaisa", require("./routes/easypaisaRoutes"));
app.use("/api/jazzcash", require("./routes/jazzcashRoutes"));


/* ===============================
   🎟 PROMO ROUTES (optional)
================================ */
app.use("/api/promo", require("./routes/promoRoutes"));

/* ===============================
   👑 ADMIN ROUTES (optional)
================================ */
app.use("/api/admin", require("./routes/adminPromoRoutes"));
app.use(
  "/api/admin/analytics",
  require("./middleware/auth"),
  require("./middleware/auth").requireAdmin,
  require("./routes/adminAnalyticsRoutes")
);
app.use(
  "/api/admin/reviews",
  require("./middleware/auth"),
  require("./middleware/auth").requireAdmin,
  require("./routes/adminReviews")
);
app.use(
  "/api/admin/jobs",
  require("./middleware/auth"),
  require("./middleware/auth").requireAdmin,
  require("./routes/adminJobRoutes")
);
app.use(
  "/api/admin/review",
  require("./middleware/auth"),
  require("./middleware/auth").requireAdmin,
  require("./routes/adminReviews")
);

/* ===============================
   🤖 AI ROUTES
================================ */
app.use("/api", require("./routes/aiTestRoutes"));

/* ===============================
   ❌ GLOBAL ERROR HANDLER
================================ */
app.use((err, req, res, next) => {
  console.error("🔥 ERROR:", err.message);

  res.status(500).json({
    success: false,
    message: err.message || "Server error",
  });
});

/* ===============================
   🚀 START SERVER (RENDER READY)
================================ */
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("🚀 Server running on port:", PORT);
});
// Cloud Run deployment pipeline test
