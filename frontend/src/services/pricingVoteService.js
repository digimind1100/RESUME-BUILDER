export const PRICING_CAMPAIGN = "launch-pricing-2026";
export const PRICE_CHOICES = [199, 399, 599];
const base = (import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || "https://resume-builder-backend-66wy.onrender.com/api").replace(/\/$/, "");
const api = base.endsWith("/api") ? base : base + "/api";
export async function pricingRequest(path, options = {}) {
  const response = await fetch(api + path, { ...options, headers: { "Content-Type": "application/json", Authorization: "Bearer " + localStorage.getItem("token"), ...options.headers } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.success === false) throw new Error(data.message || "Could not save or load pricing votes. Please try again.");
  return data;
}
const key = (user) => PRICING_CAMPAIGN + ":" + (user?._id || user?.id || user?.email || "");
export const hasPricingVote = (user) => Boolean(user && (user.pricingVoteCampaign === PRICING_CAMPAIGN || localStorage.getItem(key(user)) === "true"));
export const rememberPricingVote = (user) => { try { if (user) localStorage.setItem(key(user), "true"); } catch { /* Server remains the source of truth if storage is unavailable. */ } };
