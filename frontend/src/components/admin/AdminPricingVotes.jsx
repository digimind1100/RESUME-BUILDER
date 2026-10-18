import { useEffect, useState } from "react";
import { PRICE_CHOICES, PRICING_CAMPAIGN, pricingRequest } from "../../services/pricingVoteService";
import "./adminTable.css";

export default function AdminPricingVotes() {
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const data = await pricingRequest(`/admin/pricing-votes?campaignId=${encodeURIComponent(PRICING_CAMPAIGN)}`);
        if (active) { setResults(data); setError(""); }
      } catch (err) { if (active) setError(err.message); }
      finally { if (active) setLoading(false); }
    };
    load();
    const timer = setInterval(load, 30000);
    const refresh = () => { if (!document.hidden) load(); };
    document.addEventListener("visibilitychange", refresh);
    return () => { active = false; clearInterval(timer); document.removeEventListener("visibilitychange", refresh); };
  }, []);
  const total = PRICE_CHOICES.reduce((sum, price) => sum + Number(results?.counts?.[price] || 0), 0);
  return <div className="admin-reviews-page embedded">
    <h2 className="admin-reviews-title">Pricing votes</h2>
    <p>One vote per account. Results refresh every 30 seconds.</p>
    {loading && <p role="status">Loading votes...</p>}
    {error && <p role="alert">{error} {results ? "Showing previously loaded totals." : "Results are unavailable."}</p>}
    {results && <>
      <p><strong>Total votes: {total}</strong></p>
      {results.startsAt && results.endsAt && <p>Campaign: {new Date(results.startsAt).toLocaleDateString()} to {new Date(results.endsAt).toLocaleDateString()}</p>}
      <div className="admin-card"><table className="admin-table">
        <thead><tr><th>PRICE</th><th>VOTES</th><th>PERCENTAGE</th></tr></thead>
        <tbody>{PRICE_CHOICES.map((price) => {
          const count = Number(results.counts?.[price] || 0);
          const percent = total ? (count / total * 100).toFixed(1) : "0.0";
          return <tr key={price}><td>Rs {price}</td><td>{count}</td><td><progress value={count} max={total || 1} aria-label={`Rs ${price}: ${percent}%`} /> {percent}%</td></tr>;
        })}</tbody>
      </table></div>
    </>}
  </div>;
}
