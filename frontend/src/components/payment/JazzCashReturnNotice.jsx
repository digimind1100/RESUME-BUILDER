import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { apiUrl } from "../../api/apiBase";
import "./JazzCashReturnNotice.css";

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

export default function JazzCashReturnNotice() {
  const location = useLocation();
  const { refreshUser } = useAuth();
  const refreshUserRef = useRef(refreshUser);
  const [result, setResult] = useState(null);

  useEffect(() => {
    refreshUserRef.current = refreshUser;
  }, [refreshUser]);

  useEffect(() => {
    const handlePaymentResult = (event) => {
      if (event.detail?.provider === "jazzcash") {
        setResult(event.detail.status === "success" ? "success" : "failed");
      }
    };
    window.addEventListener("payment-result", handlePaymentResult);
    return () => window.removeEventListener("payment-result", handlePaymentResult);
  }, []);

  useEffect(() => {
    const returnParams = new URLSearchParams(location.search);
    if (returnParams.get("provider") !== "jazzcash") return;

    const currentUrl = new URL(window.location.href);
    const reference = returnParams.get("reference") || "";
    const hintedStatus = returnParams.get("status") || "pending";
    currentUrl.searchParams.delete("provider");
    currentUrl.searchParams.delete("status");
    currentUrl.searchParams.delete("reference");
    window.history.replaceState(
      window.history.state,
      "",
      `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`
    );

    let cancelled = false;
    const confirmReturn = async () => {
      const token = localStorage.getItem("token");
      if (!reference || !token) {
        setResult("failed");
        return;
      }

      for (let attempt = 0; attempt < 10 && !cancelled; attempt += 1) {
        try {
          const response = await fetch(
            apiUrl(`jazzcash/return-status/${encodeURIComponent(reference)}`),
            { headers: { Authorization: `Bearer ${token}` } }
          );
          const data = await response.json();
          if (response.ok && data?.status === "success") {
            await refreshUserRef.current();
            if (!cancelled) setResult("success");
            return;
          }
          if (response.ok && data?.status === "failed") {
            if (!cancelled) setResult("failed");
            return;
          }
          if (response.status === 401 || response.status === 404) {
            if (!cancelled) setResult("failed");
            return;
          }
        } catch (error) {
          console.warn("JazzCash return status check failed:", error);
        }
        if (attempt < 9) await wait(3000);
      }

      if (!cancelled) {
        if (hintedStatus === "success") {
          await refreshUserRef.current();
          if (!cancelled) setResult("success");
        } else {
          setResult(hintedStatus === "failure" || hintedStatus === "failed" ? "failed" : "pending");
        }
      }
    };

    confirmReturn();
    return () => {
      cancelled = true;
    };
  }, [location.key, location.search]);

  if (!result) return null;

  const successful = result === "success";
  return (
    <div className="jazzcash-result-overlay" role="presentation">
      <section
        className="jazzcash-result-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="jazzcash-result-title"
      >
        <div className={`jazzcash-result-icon ${successful ? "is-success" : "is-failure"}`}>
          {successful ? "✓" : result === "pending" ? "…" : "!"}
        </div>
        <h2 id="jazzcash-result-title">
          {successful ? "Payment successful" : result === "pending" ? "Payment processing" : "Payment failed"}
        </h2>
        <p>
          {successful
            ? "Your JazzCash payment is confirmed. Premium downloads are now unlocked."
            : result === "pending"
              ? "JazzCash has not confirmed the final result yet. Your payment status is still being checked."
              : "JazzCash could not complete the payment. No premium access was added. You can try again."}
        </p>
        <button type="button" onClick={() => setResult(null)}>
          Continue
        </button>
      </section>
    </div>
  );
}
