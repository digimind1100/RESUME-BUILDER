import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useAuth } from "../../context/AuthContext";
import { PRICE_CHOICES, PRICING_CAMPAIGN, pricingRequest, rememberPricingVote } from "../../services/pricingVoteService";
import "./ReviewPopup.css";

export default function PricingVotePopup({ templateId, onClose, onSuccess }) {
  const { user } = useAuth();
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef(null);
  const busy = useRef(false);
  useEffect(() => {
    const previous = document.activeElement;
    formRef.current?.querySelector("input")?.focus();
    const handleKey = (event) => {
      if (event.key === "Escape" && !busy.current) onClose();
      if (event.key === "Tab") {
        const items = [...formRef.current.querySelectorAll("button:not(:disabled), input:not(:disabled)")];
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => { document.removeEventListener("keydown", handleKey); previous?.focus(); };
  }, [onClose]);
  useEffect(() => {
    let active = true;
    pricingRequest("/pricing-votes/status").then(async (data) => {
      if (active && (data.hasVoted || data.closed) && !busy.current) {
        busy.current = true;
        setLoading(true);
        rememberPricingVote(user);
        try { await onSuccess?.(); onClose(); }
        catch { if (active) setError("Please retry your download."); }
        finally { busy.current = false; if (active) setLoading(false); }
      }
    }).catch(() => {});
    return () => { active = false; };
  }, [user, onSuccess, onClose]);
  const submit = async (event) => {
    event.preventDefault();
    if (busy.current || !PRICE_CHOICES.includes(Number(price))) return;
    busy.current = true;
    setLoading(true);
    setError("");
    try {
      await pricingRequest("/pricing-votes", { method: "POST", body: JSON.stringify({ campaignId: PRICING_CAMPAIGN, price: Number(price), templateId }) });
      rememberPricingVote(user);
    } catch (err) {
      setError(err.message);
      busy.current = false;
      setLoading(false);
      return;
    }
    try { await onSuccess?.(); onClose(); }
    catch { setError("Your vote is saved. Please close this window and retry your download."); }
    finally { busy.current = false; setLoading(false); }
  };
  return createPortal(
    <div className="review-gate-overlay">
      <form ref={formRef} onSubmit={submit} className="review-gate-modal" role="dialog" aria-modal="true" aria-labelledby="pricing-vote-title" aria-describedby="pricing-vote-description">
        <button type="button" className="review-gate-close" aria-label="Close pricing vote" onClick={onClose} disabled={loading}>&times;</button>
        <h2 id="pricing-vote-title" className="review-gate-title">What price does this app deserve?</h2>
        <p id="pricing-vote-description" className="review-gate-subtitle">Help us choose our future price. Cast your vote to download your resume for free. No payment is required.</p>
        <fieldset className="pricing-vote-options" disabled={loading}>
          <legend>Choose a price</legend>
          {PRICE_CHOICES.map((choice) => <label key={choice} className={Number(price) === choice ? "pricing-vote-choice selected" : "pricing-vote-choice"}>
            <input type="radio" name="price" value={choice} checked={Number(price) === choice} onChange={(event) => setPrice(event.target.value)} required />
            <strong>Rs {choice}</strong>
          </label>)}
        </fieldset>
        <p className="review-gate-subtitle">One vote per account in our one-month pricing poll.</p>
        {error && <p className="review-gate-error" role="alert">{error}</p>}
        <button className="review-gate-submit" type="submit" disabled={loading || !price}>{loading ? "Saving vote & preparing download..." : "Submit Vote & Download Free"}</button>
        <button className="review-gate-cancel" type="button" onClick={onClose} disabled={loading}>Cancel</button>
      </form>
    </div>, document.getElementById("modal-root") || document.body
  );
}
