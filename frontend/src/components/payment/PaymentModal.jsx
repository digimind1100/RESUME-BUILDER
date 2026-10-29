import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FiArrowRight, FiAward, FiCreditCard, FiShield, FiX } from "react-icons/fi";
import "./PaymentModal.css";

import easypaisaLogo from "../../assets/payments/easypaisa.png";
import jazzcashLogo from "../../assets/payments/jazzcash.png";

import { useAuth } from "../../context/AuthContext";
import { apiUrl } from "../../api/apiBase";


export default function PaymentModal({ onClose, onSuccess }) {
  const modalRoot = document.getElementById("modal-root");
  const { refreshUser } = useAuth();

  const [countryCode, setCountryCode] = useState("PK");
  const [method, setMethod] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [easypaisaMobile, setEasypaisaMobile] = useState("");
  const [easypaisaLoading, setEasypaisaLoading] = useState(false);
  const [easypaisaStatusMessage, setEasypaisaStatusMessage] = useState("");
  const [instantPaymentDetails, setInstantPaymentDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [lemonLoading, setLemonLoading] = useState(false);
  const [status, setStatus] = useState("idle");

  const [showPromo, setShowPromo] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [promoLoading, setPromoLoading] = useState(false);

  const [showPendingPopup, setShowPendingPopup] = useState(false);
  const isPaymentBusy = easypaisaLoading || loading || lemonLoading || promoLoading;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !isPaymentBusy && status !== "pending" && !showPendingPopup) onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPaymentBusy, status, showPendingPopup, onClose]);

  const isPakistanVisitor = countryCode === "PK";
  const easypaisaPaymentAmount = 299;
  const easypaisaPaymentPrice = "Rs 299";
  const paymentAmount = isPakistanVisitor ? 299 : 2.55;
  const paymentCurrency = isPakistanVisitor ? "PKR" : "USD";
  const paymentPrice = isPakistanVisitor ? "Rs 299" : "$2.55";
  const payoneerAccountEmail =
    import.meta.env.VITE_PAYONEER_ACCOUNT_EMAIL || "Add Payoneer email in VITE_PAYONEER_ACCOUNT_EMAIL";
  const lemonSqueezyCheckoutEndpoint =
    import.meta.env.VITE_LEMONSQUEEZY_CHECKOUT_ENDPOINT ||
    apiUrl("lemonsqueezy/create-checkout");

  useEffect(() => {
    const controller = new AbortController();

    const detectCountry = async () => {
      try {
        const res = await fetch("https://ipapi.co/json/", {
          signal: controller.signal,
        });

        if (!res.ok) return;

        const data = await res.json();
        const detectedCountry = data?.country_code || data?.country;

        if (detectedCountry) {
          setCountryCode(String(detectedCountry).toUpperCase());
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.warn("Country detection failed:", error);
        }
      }
    };

    detectCountry();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!isPakistanVisitor && ["easypaisa", "jazzcash"].includes(method)) {
      setMethod("");
      setTransactionId("");
    }

    if (isPakistanVisitor && method === "payoneer") {
      setMethod("");
      setTransactionId("");
    }
  }, [isPakistanVisitor, method]);

  if (!modalRoot) return null;

  /* ===============================
     ðŸ’³ PAYMENT ACCOUNTS
     =============================== */
  const LOCAL_PAYMENT_ACCOUNTS = {
    easypaisa: {
      name: "EasyPaisa",
      number: "0300-2463822",
      logo: easypaisaLogo,
    },
    jazzcash: {
      name: "JazzCash",
      number: "0300-2463822",
      logo: jazzcashLogo,
    },
  };

  const INTERNATIONAL_PAYMENT_ACCOUNTS = {
    payoneer: {
      name: "Payoneer",
      number: payoneerAccountEmail,
      detailLabel: "Payoneer Email",
    },
  };

  const MANUAL_PAYMENT_ACCOUNTS = isPakistanVisitor
    ? { jazzcash: LOCAL_PAYMENT_ACCOUNTS.jazzcash }
    : INTERNATIONAL_PAYMENT_ACCOUNTS;

  /* ===============================
     EASYPAISA - INSTANT PAYMENT
     =============================== */
  const pollPremiumAccess = async (attempts = 20) => {
    const token = localStorage.getItem("token");
    if (!token) return false;

    for (let attempt = 0; attempt < attempts; attempt += 1) {
      if (attempt > 0) {
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }

      setEasypaisaStatusMessage(
        attempt === 0
          ? "Payment request sent. Approve it in your Easypaisa app."
          : "Checking Easypaisa payment status..."
      );
      await refreshUser();

      try {
        const res = await fetch(apiUrl("payments/check"), {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (data?.isPaid === true || data?.canAccessPremium === true) {
          return true;
        }
      } catch (error) {
        console.warn("Payment status polling failed:", error);
      }
    }

    setEasypaisaStatusMessage(
      "Payment is still pending. We will unlock premium when Easypaisa confirms it."
    );
    return false;
  };

  const startEasyPaisaPayment = async () => {
    if (easypaisaLoading) return;

    const mobileAccountNo = easypaisaMobile.trim();

    if (!/^03\d{9}$/.test(mobileAccountNo)) {
      alert("Enter a valid Easypaisa mobile number, e.g. 03XXXXXXXXX");
      return;
    }

    setEasypaisaLoading(true);
    setEasypaisaStatusMessage("");
    setInstantPaymentDetails(null);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login again");
        setEasypaisaLoading(false);
        return;
      }

      const res = await fetch(apiUrl("easypaisa/create-payment"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          mobileAccountNo,
          amount: easypaisaPaymentAmount,
          currency: paymentCurrency,
        }),
      });

      const responseText = await res.text();
      let data = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        data = { message: responseText };
      }

      if (!res.ok || data?.success === false) {
        if (res.status === 404) {
          alert("Easypaisa instant payment is not configured on the backend yet.");
        } else {
          alert(data?.message || "Unable to start Easypaisa payment");
        }
        setEasypaisaLoading(false);
        return;
      }

      setStatus("pending");
      setInstantPaymentDetails({
        orderId: data?.orderId,
        transactionId: data?.transactionId,
      });

      const unlocked = await pollPremiumAccess();
      setEasypaisaLoading(false);
      setEasypaisaStatusMessage("");

      if (unlocked) {
        await refreshUser();
        if (typeof onSuccess === "function") {
          onSuccess();
        }
        onClose();
        return;
      }

      setShowPendingPopup(true);
    } catch (err) {
      setEasypaisaLoading(false);
      setEasypaisaStatusMessage("");
      console.error("Easypaisa error:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  /* ===============================
     LEMON SQUEEZY - INSTANT PAYMENT
     =============================== */
  const startLemonSqueezyPayment = async () => {
    if (lemonLoading) return;

    setLemonLoading(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login again");
        setLemonLoading(false);
        return;
      }

      const res = await fetch(lemonSqueezyCheckoutEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          amount: paymentAmount,
          currency: paymentCurrency,
        }),
      });

      const responseText = await res.text();
      let data = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        data = { message: responseText };
      }

      setLemonLoading(false);

      const checkoutUrl =
        data?.checkoutUrl ||
        data?.url ||
        data?.data?.attributes?.url;

      if (!res.ok || !checkoutUrl) {
        if (res.status === 404) {
          alert("Lemon Squeezy checkout is not configured on the backend yet.");
          return;
        }

        alert(data?.message || "Unable to start Lemon Squeezy payment");
        return;
      }

      window.location.href = checkoutUrl;
    } catch (err) {
      setLemonLoading(false);
      console.error("Lemon Squeezy error:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  /* ===============================
     ðŸ¢ MANUAL PAYMENT SUBMIT
     =============================== */
  const handlePayment = async () => {
    if (!method || !transactionId || loading) {
      alert("Please select payment method and enter transaction ID");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(apiUrl("payments/submit"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          method,
          amount: paymentAmount,
          currency: paymentCurrency,
          transactionId,
        }),
      });

      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        alert(data.message || "Payment submission failed");
        return;
      }

      // âœ… ONLY THIS FOR MANUAL PAYMENT
      setStatus("pending");
      setShowPendingPopup(true);

      // âŒ DO NOT CALL onSuccess / handlePaymentSuccess here

    } catch {
      setLoading(false);
      alert("Network error. Try again.");
    }
  };


  /* ===============================
     ðŸŽŸ PROMO CODE (INSTANT UNLOCK)
     =============================== */
  const redeemPromo = async () => {
    if (!promoCode || promoLoading) return;

    setPromoLoading(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login again");
        setPromoLoading(false);
        return;
      }
      console.log("Redeeming promo:", promoCode);

      const res = await fetch(apiUrl("promo/redeem"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ code: promoCode }),
      });

      const data = await res.json();
      setPromoLoading(false);

      if (!res.ok) {
        alert(data.message || "Invalid promo code");
        return;
      }

      await refreshUser();
      alert("ðŸŽ‰ Premium unlocked!");
      if (typeof onSuccess === "function") {
        onSuccess();
      }

    } catch (err) {
      setPromoLoading(false);
      console.error("PROMO ERROR:", err);
      alert(err?.message || "Promo redeem failed");
    }

  };

  const selectedAccount = method ? MANUAL_PAYMENT_ACCOUNTS[method] : null;

  const handleMethodToggle = (paymentMethod) => {
    if (loading) return;

    if (method === paymentMethod) {
      setMethod("");
      setTransactionId("");
      return;
    }

    setMethod(paymentMethod);
  };

  /* ===============================
     ðŸ§± RENDER
     =============================== */
  const paymentRows = [
    { id: "easypaisa", name: "EasyPaisa", detail: "Approve in the EasyPaisa app", logo: easypaisaLogo, available: isPakistanVisitor },
    { id: "jazzcash", name: "JazzCash", detail: "Manual payment with admin verification", logo: jazzcashLogo, available: isPakistanVisitor },
    { id: "hbl", name: "HBL", detail: "Coming soon", available: false },
    { id: "card", name: "Debit and Credit Card", detail: isPakistanVisitor ? "Card checkout unavailable in Pakistan" : "Hosted Lemon Squeezy checkout", available: !isPakistanVisitor },
  ];
  const selectPaymentRow = (id) => {
    if (isPaymentBusy) return;
    if (id === "easypaisa") setMethod(method === id ? "" : id);
    if (id === "jazzcash") handleMethodToggle(id);
    if (id === "card" && !isPakistanVisitor) startLemonSqueezyPayment();
  };
  return createPortal(
    <div className="payment-overlay" onMouseDown={(event) => event.stopPropagation()}>
      <section className="payment-modal premium" role="dialog" aria-modal="true" aria-labelledby="payment-dialog-title">
        <header className="payment-dialog-header"><div className="payment-summary"><span className="payment-summary-icon"><FiAward aria-hidden="true" /></span><div><p className="payment-info-kicker">ResumeBuilder.pk - Secure checkout</p><h2 id="payment-dialog-title">Premium access</h2><p className="payment-summary-subtitle">Your selected premium package - 30 days access</p></div></div><div className="payment-summary-price"><span>{paymentPrice}</span><small>one-time payment</small></div>{!isPaymentBusy && status !== "pending" && <button type="button" className="payment-close" aria-label="Close payment dialog" onClick={onClose}><FiX aria-hidden="true" /></button>}</header>
        <div className="payment-dialog-content"><div className="payment-method-heading"><h3>Choose a payment method</h3><p>Select an option to continue with your payment.</p></div>
          <div className="payment-methods" role="group" aria-label="Payment methods">{paymentRows.map((row) => { const selected = (row.id === "easypaisa" && method === "easypaisa") || (row.id === "jazzcash" && method === "jazzcash"); return <button key={row.id} type="button" className={"payment-option payment-method-row " + (selected ? "active" : "")} disabled={!row.available || isPaymentBusy} onClick={() => selectPaymentRow(row.id)} aria-pressed={selected}><span className="payment-method-icon">{row.logo ? <img src={row.logo} alt="" /> : <FiCreditCard aria-hidden="true" />}</span><span className="payment-method-copy"><strong>{row.name}</strong><small>{row.detail}</small></span>{!row.available ? <span className="payment-unavailable">Unavailable</span> : <FiArrowRight className="payment-chevron" aria-hidden="true" />}</button>; })}</div>
          {status === "idle" && method === "easypaisa" && isPakistanVisitor && <div className="payment-method-detail"><label htmlFor="easypaisa-mobile">EasyPaisa mobile number</label><input id="easypaisa-mobile" type="tel" className="promo-input" placeholder="03XXXXXXXXX" value={easypaisaMobile} onChange={(e) => setEasypaisaMobile(e.target.value)} inputMode="numeric" autoComplete="tel" /><button className="unlock-btn" disabled={easypaisaLoading || !easypaisaMobile.trim()} onClick={startEasyPaisaPayment}>{easypaisaLoading ? "Waiting for EasyPaisa approval?" : "Continue ? " + easypaisaPaymentPrice}</button>{easypaisaStatusMessage && <p className="instant-payment-status" role="status">{easypaisaStatusMessage}</p>}</div>}
          {status === "idle" && selectedAccount && method === "jazzcash" && <div className="payment-method-detail payment-instructions"><strong>Pay with JazzCash</strong><p>Send <b>{paymentPrice}</b> to <b>{selectedAccount.number}</b>.</p><p>Access unlocks after admin verification.</p><label htmlFor="payment-transaction-id">Transaction / reference ID</label><input id="payment-transaction-id" className="promo-input" placeholder="Enter transaction ID" value={transactionId} onChange={(e) => setTransactionId(e.target.value)} /><button className="unlock-btn" disabled={!transactionId || loading} onClick={handlePayment}>{loading ? "Submitting?" : "Submit for verification"}</button></div>}
          {status === "idle" && method === "payoneer" && <div className="payment-method-detail payment-instructions"><strong>Payoneer manual payment</strong><p>Send payment to {payoneerAccountEmail}, then enter your reference ID.</p><input className="promo-input" placeholder="Transaction / reference ID" value={transactionId} onChange={(e) => setTransactionId(e.target.value)} /><button className="unlock-btn" disabled={!transactionId || loading} onClick={handlePayment}>{loading ? "Submitting?" : "Submit for verification"}</button></div>}
          {status === "pending" && <div className="payment-success" role="status">{instantPaymentDetails ? "EasyPaisa payment is being confirmed automatically." : "Payment submitted. Manual verification is in progress."}{instantPaymentDetails?.orderId && <small>Order ID: {instantPaymentDetails.orderId}</small>}</div>}
          {status === "idle" && <div className="payment-secondary-actions">{!isPakistanVisitor && <button type="button" className="payment-text-button" onClick={() => handleMethodToggle("payoneer")}>Pay with Payoneer instead</button>}<button type="button" className="payment-text-button" onClick={() => setShowPromo(!showPromo)}>I have a promo code</button></div>}
          {showPromo && status === "idle" && <div className="promo-container"><input aria-label="Promo code" placeholder="Enter promo code" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} className="promo-input" /><button className="promo-redeem-btn" onClick={redeemPromo} disabled={promoLoading}>{promoLoading ? "Checking?" : "Redeem code"}</button></div>}
          <div className="payment-security"><FiShield aria-hidden="true" /><span>Payment verification follows your selected method</span></div>{status === "idle" && !isPaymentBusy && <button className="close-btn-1" onClick={onClose}>Cancel</button>}
        </div>
        {showPendingPopup && <div className="pending-popup-overlay"><div className="pending-popup" role="alertdialog" aria-modal="true" aria-labelledby="pending-payment-title"><h3 id="pending-payment-title">Payment submitted</h3>{instantPaymentDetails ? <p>EasyPaisa payment is pending automatic confirmation.</p> : <p>Your manual payment is pending admin approval (usually 5?30 minutes).</p>}<button className="unlock-btn" onClick={() => { setShowPendingPopup(false); onClose?.(); }}>Close</button></div></div>}
      </section>
    </div>, modalRoot
  );
}
