const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Optional: used for resume templates etc
    templateId: {
      type: String,
      default: null,
    },

    amount: {
      type: Number,
      required: true,
    },

    currency: {
      type: String,
      default: "PKR",
      uppercase: true,
      trim: true,
    },

    // PAYMENT TYPE
    method: {
      type: String,
      enum: [
        "easypaisa",
        "jazzcash",
        "sadapay",
        "promo",
        "fake",
        "lemonsqueezy",
      ],
      required: true,
    },

    // Manual payment proof
    transactionId: {
      type: String,
      default: null,
      unique: true,
      sparse: true, // 🔥 allows null + unique
    },

    providerOrderId: {
      type: String,
      default: null,
      index: true,
    },

    providerTransactionId: {
      type: String,
      default: null,
      index: true,
    },

    jazzcashType: {
      type: String,
      enum: ["mwallet", "card", null],
      default: null,
    },

    jazzcashVersion: {
      type: String,
      enum: ["1.1", "2.0", null],
      default: null,
    },

    providerResponse: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },

    ipnPayload: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },

    // Promo support
    promoCode: {
      type: String,
      default: null,
    },

    // Payment lifecycle
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "paid"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Payment", paymentSchema);


