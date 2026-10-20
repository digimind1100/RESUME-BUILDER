const express = require("express");
const mongoose = require("mongoose");
const auth = require("../middleware/auth");
const CAMPAIGN = "launch-pricing-2026";
const CHOICES = [199, 399, 599];
const voteSchema = new mongoose.Schema({
  campaignId: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  price: { type: Number, enum: CHOICES, required: true },
  templateId: { type: String, maxlength: 150, default: "general" },
}, { timestamps: true });
voteSchema.index({ campaignId: 1, userId: 1 }, { unique: true });
const Vote = mongoose.models.PricingVote || mongoose.model("PricingVote", voteSchema);
const Campaign = mongoose.models.PricingCampaign || mongoose.model("PricingCampaign", new mongoose.Schema({
  _id: String, startsAt: Date, endsAt: Date,
}));
const router = express.Router();

// Await index creation before accepting votes, including concurrent first requests.
let indexes;
async function ready() { if (!indexes) indexes = Vote.init().catch((err) => { indexes = null; throw err; }); await indexes; }
async function getCampaign() {
  const startsAt = new Date();
  const endsAt = new Date(startsAt);
  endsAt.setUTCMonth(endsAt.getUTCMonth() + 1);
  try {
    return await Campaign.findOneAndUpdate({ _id: CAMPAIGN }, { $setOnInsert: { startsAt, endsAt } }, { upsert: true, new: true });
  } catch (err) { if (err.code === 11000) return Campaign.findById(CAMPAIGN); throw err; }
}
router.get("/pricing-votes/status", auth, async (req, res, next) => {
  try {
    const [campaign, vote] = await Promise.all([Campaign.findById(CAMPAIGN), Vote.findOne({ campaignId: CAMPAIGN, userId: req.user._id })]);
    res.json({ success: true, hasVoted: Boolean(vote), closed: Boolean(campaign && Date.now() >= campaign.endsAt.getTime()) });
  } catch (err) { next(err); }
});
router.post("/pricing-votes", auth, async (req, res, next) => {
  try {
    if (req.body.campaignId !== CAMPAIGN || !CHOICES.includes(req.body.price)) return res.status(400).json({ success: false, message: "Choose Rs 199, Rs 399 or Rs 599." });
    await ready();
    const campaign = await getCampaign();
    if (Date.now() >= campaign.endsAt.getTime()) return res.json({ success: true, closed: true });
    const filter = { campaignId: CAMPAIGN, userId: req.user._id };
    try {
      await Vote.updateOne(filter, { $setOnInsert: { ...filter, price: req.body.price, templateId: typeof req.body.templateId === "string" ? req.body.templateId.slice(0, 150) : "general" } }, { upsert: true, runValidators: true });
    } catch (err) { if (err.code !== 11000) throw err; }
    res.json({ success: true });
  } catch (err) { next(err); }
});
router.get("/admin/pricing-votes", auth, auth.requireAdmin, async (req, res, next) => {
  try {
    const [campaign, rows] = await Promise.all([Campaign.findById(CAMPAIGN), Vote.aggregate([{ $match: { campaignId: CAMPAIGN } }, { $group: { _id: "$price", count: { $sum: 1 } } }])]);
    const counts = { 199: 0, 399: 0, 599: 0 };
    for (const row of rows) counts[row._id] = row.count;
    res.json({ success: true, campaignId: CAMPAIGN, startsAt: campaign?.startsAt || null, endsAt: campaign?.endsAt || null, counts });
  } catch (err) { next(err); }
});
module.exports = router;
