import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiAward, FiCheckCircle, FiClock, FiCreditCard, FiShield, FiTag, FiZap } from "react-icons/fi";
import "./PaymentModal.css";

import easypaisaLogo from "../../assets/payments/easypaisa.png";
import jazzcashLogo from "../../assets/payments/jazzcash.png";
import hblLogo from "../../assets/payments/hbl-logo.png";
import hblQrCode from "../../assets/payments/hbl-qr-rs10.jpeg";

import { useAuth } from "../../context/AuthContext";
import { apiUrl } from "../../api/apiBase";

function waitForPollingDelay(signal) {
  return new Promise((resolve) => {
    if (signal.aborted) {
      resolve(false);
      return;
    }

    const finish = (continuePolling) => {
      window.clearTimeout(timer);
      signal.removeEventListener("abort", handleAbort);
      resolve(continuePolling);
    };
    const handleAbort = () => finish(false);
    const timer = window.setTimeout(() => finish(true), 3000);
    signal.addEventListener("abort", handleAbort, { once: true });
  });
}


export default function PaymentModal({ onClose, onSuccess }) {
  const modalRoot = document.getElementById("modal-root");
  const { refreshUser } = useAuth();

  const [countryCode, setCountryCode] = useState("PK");
  const [method, setMethod] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [easypaisaMobile, setEasypaisaMobile] = useState("");
  const [jazzcashMobile, setJazzcashMobile] = useState("");
  const [jazzcashCnic, setJazzcashCnic] = useState("");
  const pollingControllerRef = useRef(null);
  const modalActiveRef = useRef(true);
  const [instantPaymentLoadingProvider, setInstantPaymentLoadingProvider] = useState(null);
  const instantPaymentLoading = Boolean(instantPaymentLoadingProvider);
  const [instantPaymentStatusMessage, setInstantPaymentStatusMessage] = useState("");
  const [instantPaymentDetails, setInstantPaymentDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [lemonLoading, setLemonLoading] = useState(false);
  const [status, setStatus] = useState("idle");

  const [showPromo, setShowPromo] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [promoLoading, setPromoLoading] = useState(false);

  const [showPendingPopup, setShowPendingPopup] = useState(false);

  const isPakistanVisitor = countryCode === "PK";
  const originalPaymentPrice = "Rs 20";
  const discountLabel = "50% OFF";
  const easypaisaPaymentAmount = 10;
  const easypaisaPaymentPrice = "Rs 10";
  const paymentAmount = isPakistanVisitor ? 10 : 2.55;
  const paymentCurrency = isPakistanVisitor ? "PKR" : "USD";
  const paymentPrice = isPakistanVisitor ? "Rs 10" : "$2.55";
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

  useEffect(() => {
    modalActiveRef.current = true;
    return () => {
      modalActiveRef.current = false;
      pollingControllerRef.current?.abort();
      pollingControllerRef.current = null;
    };
  }, []);

  if (!modalRoot) return null;

  /* ===============================
     💳 PAYMENT ACCOUNTS
     =============================== */
  const INTERNATIONAL_PAYMENT_ACCOUNTS = {
    payoneer: {
      name: "Payoneer",
      number: payoneerAccountEmail,
      detailLabel: "Payoneer Email",
    },
  };

  const MANUAL_PAYMENT_ACCOUNTS = isPakistanVisitor
    ? {}
    : INTERNATIONAL_PAYMENT_ACCOUNTS;

  /* ===============================
     EASYPAISA - INSTANT PAYMENT
     =============================== */
  const closeModal = () => {
    modalActiveRef.current = false;
    pollingControllerRef.current?.abort();
    onClose();
  };

  const pollPremiumAccess = async (provider, orderId = null, attempts = 20) => {
    if (!modalActiveRef.current || pollingControllerRef.current) return "cancelled";
    const token = localStorage.getItem("token");
    if (!token) return "failed";

    const controller = new AbortController();
    pollingControllerRef.current = controller;

    try {
      for (let attempt = 0; attempt < attempts; attempt += 1) {
        if (attempt > 0 && !(await waitForPollingDelay(controller.signal))) {
          return "cancelled";
        }
        if (!modalActiveRef.current || controller.signal.aborted) return "cancelled";

        setInstantPaymentStatusMessage(
          attempt === 0
            ? `Payment request sent. Check the ${provider === "jazzcash" ? "JazzCash" : "Easypaisa"} app for this payment.`
            : `Checking ${provider === "jazzcash" ? "JazzCash" : "Easypaisa"} payment status...`
        );

        try {
          const statusUrl = provider === "jazzcash" && orderId
            ? apiUrl(`jazzcash/return-status/${encodeURIComponent(orderId)}`)
            : apiUrl("payments/check");
          const res = await fetch(statusUrl, {
            method: "GET",
            headers: { Authorization: `Bearer ${token}` },
            signal: controller.signal,
          });

          const data = await res.json();
          if (res.status === 400 || res.status === 404) return "failed";
          if (!res.ok) throw new Error(data?.message || "Payment status check failed.");
          if (provider === "jazzcash" && orderId) {
            if (data?.status === "success") return "paid";
            if (data?.status === "failed") return "failed";
          }
          if (
            data?.isPaid === true ||
            data?.hasPaidAccess === true ||
            data?.canAccessPremium === true
          ) {
            return "paid";
          }
        } catch (error) {
          if (controller.signal.aborted || error?.name === "AbortError") return "cancelled";
          console.warn("Payment status polling failed:", error);
        }

        if (!modalActiveRef.current || controller.signal.aborted) return "cancelled";
      }

      if (modalActiveRef.current && !controller.signal.aborted) {
        setInstantPaymentStatusMessage(
          `Payment is still pending. We will unlock premium when ${provider === "jazzcash" ? "JazzCash" : "Easypaisa"} confirms it.`
        );
      }
      return "pending";
    } finally {
      if (pollingControllerRef.current === controller) pollingControllerRef.current = null;
    }
  };

  const startEasyPaisaPayment = async () => {
    if (instantPaymentLoading) return;

    const mobileAccountNo = easypaisaMobile.trim();

    if (!/^03\d{9}$/.test(mobileAccountNo)) {
      alert("Enter a valid Easypaisa mobile number, e.g. 03XXXXXXXXX");
      return;
    }

    setInstantPaymentLoadingProvider("easypaisa");
    setInstantPaymentStatusMessage("");
    setInstantPaymentDetails(null);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login again");
        setInstantPaymentLoadingProvider(null);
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
      if (!modalActiveRef.current) return;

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
        setInstantPaymentLoadingProvider(null);
        return;
      }
      if (!data?.orderId) throw new Error("Easypaisa did not return a payment reference.");

      setStatus("pending");
      setInstantPaymentDetails({
        provider: "easypaisa",
        orderId: data?.orderId,
        transactionId: data?.transactionId,
        providerPending: data?.providerPending === true,
        existingOrder: data?.existingOrder === true,
      });

      setInstantPaymentStatusMessage(
        data?.existingOrder
          ? "An Easypaisa payment is already pending. Check its status before starting another payment."
          : data?.providerPending
            ? "We could not confirm whether Easypaisa received the request. This payment is being checked; do not start another payment while it is pending."
          : "Payment request sent. Open the Easypaisa app for this mobile number and approve the payment."
      );

      const pollResult = await pollPremiumAccess("easypaisa");
      if (pollResult === "cancelled" || !modalActiveRef.current) return;
      setInstantPaymentLoadingProvider(null);

      if (pollResult === "paid") {
        setInstantPaymentStatusMessage("");
        await refreshUser();
        if (!modalActiveRef.current) return;
        if (typeof onSuccess === "function") {
          onSuccess();
        }
        closeModal();
        return;
      }

      if (pollResult === "failed") {
        setStatus("idle");
        setInstantPaymentDetails(null);
        setInstantPaymentStatusMessage("Easypaisa payment failed. You can try again.");
        return;
      }

      setInstantPaymentStatusMessage("");
      setShowPendingPopup(true);
    } catch (err) {
      if (!modalActiveRef.current) return;
      setInstantPaymentLoadingProvider(null);
      setInstantPaymentStatusMessage("");
      console.error("Easypaisa error:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  const startJazzCashWalletPayment = async () => {
    if (instantPaymentLoading) return;
    const mobileNumber = jazzcashMobile.trim();
    const cnicLast6 = jazzcashCnic.trim();
    if (!/^03\d{9}$/.test(mobileNumber)) {
      alert("Enter the JazzCash mobile number in 03XXXXXXXXX format.");
      return;
    }
    if (!/^\d{6}$/.test(cnicLast6)) {
      alert("Enter the last 6 digits of the CNIC linked to the JazzCash account.");
      return;
    }
    const token = localStorage.getItem("token");
    if (!token) return alert("Please login again.");
    setInstantPaymentLoadingProvider("jazzcash-wallet");
    setInstantPaymentStatusMessage("");
    setInstantPaymentDetails(null);
    setStatus("idle");
    setShowPendingPopup(false);
    try {
      const response = await fetch(apiUrl("jazzcash/mwallet/create-payment"), {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ mobileNumber, cnicLast6 }),
      });
      if (!modalActiveRef.current) return;
      const data = await response.json();
      if (!response.ok || !data?.success) throw new Error(data?.message || "Unable to start JazzCash wallet payment.");
      if (!data?.orderId) throw new Error("JazzCash did not return a payment reference.");
      setStatus("pending");
      setInstantPaymentDetails({ provider: "jazzcash", orderId: data.orderId });
      const pollResult = await pollPremiumAccess("jazzcash", data.orderId);
      if (pollResult === "cancelled" || !modalActiveRef.current) return;
      setInstantPaymentLoadingProvider(null);
      if (pollResult === "paid") {
        setInstantPaymentStatusMessage("");
        window.dispatchEvent(new CustomEvent("payment-result", {
          detail: { provider: "jazzcash", status: "success" },
        }));
        await refreshUser();
        if (!modalActiveRef.current) return;
        onSuccess?.();
        closeModal();
        return;
      }

      if (pollResult === "failed") {
        setStatus("idle");
        setInstantPaymentDetails(null);
        setInstantPaymentStatusMessage("JazzCash payment failed. You can try again.");
        window.dispatchEvent(new CustomEvent("payment-result", {
          detail: { provider: "jazzcash", status: "failed" },
        }));
        return;
      }

      setInstantPaymentStatusMessage("");
      setShowPendingPopup(true);
    } catch (error) {
      if (!modalActiveRef.current) return;
      setInstantPaymentLoadingProvider(null);
      setInstantPaymentStatusMessage("");
      alert(error.message || "Unable to start JazzCash wallet payment.");
    }
  };

  const startJazzCashCardPayment = async () => {
    if (instantPaymentLoading) return;
    const token = localStorage.getItem("token");
    if (!token) return alert("Please login again.");
    setInstantPaymentLoadingProvider("jazzcash-card");
    try {
      const response = await fetch(apiUrl("jazzcash/card/create-payment"), {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ returnUrl: window.location.href }),
      });
      const data = await response.json();
      if (!response.ok || !data?.success || !data?.action || !data?.fields) {
        throw new Error(data?.message || "Unable to start JazzCash card checkout.");
      }
      const form = document.createElement("form");
      form.method = "POST";
      form.action = data.action;
      Object.entries(data.fields).forEach(([name, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = String(value ?? "");
        form.appendChild(input);
      });
      document.body.appendChild(form);
      form.submit();
    } catch (error) {
      setInstantPaymentLoadingProvider(null);
      alert(error.message || "Unable to start JazzCash card checkout.");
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
     🐢 MANUAL PAYMENT SUBMIT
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

      // ✅ ONLY THIS FOR MANUAL PAYMENT
      setStatus("pending");
      setShowPendingPopup(true);

      // ❌ DO NOT CALL onSuccess / handlePaymentSuccess here

    } catch {
      setLoading(false);
      alert("Network error. Try again.");
    }
  };


  /* ===============================
     🎟 PROMO CODE (INSTANT UNLOCK)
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
      alert("🎉 Premium unlocked!");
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
     🧱 RENDER
     =============================== */
  return createPortal(
    <div className="payment-overlay">
      <div className="payment-modal premium">
        <div className="payment-info-panel">
          <span className="payment-premium-icon">
            <FiAward aria-hidden="true" />
          </span>
          <p className="payment-info-kicker">Premium access</p>
          <h2>Unlock your professional resume toolkit</h2>
          <p className="payment-info-lead">
            Get full editing access, premium templates, and export-ready resume
            tools for a focused 30-day career push.
          </p>

          <div className="payment-benefit-list">
            <div className="payment-benefit-item">
              <span><FiZap aria-hidden="true" /></span>
              <p>
                Instant access through {isPakistanVisitor ? "Easypaisa, JazzCash Wallet, or card" : "Lemon Squeezy"} after successful payment.
              </p>
            </div>
            <div className="payment-benefit-item">
              <span><FiCheckCircle aria-hidden="true" /></span>
              <p>Unlock editing, templates, and download-ready resume features.</p>
            </div>
            {isPakistanVisitor ? (
              <div className="payment-benefit-item">
                <span><FiShield aria-hidden="true" /></span>
                <p>JazzCash manual verification remains available as an admin-reviewed fallback.</p>
              </div>
            ) : (
              <div className="payment-benefit-item">
                <span><FiShield aria-hidden="true" /></span>
                <p>International payments are available through Lemon Squeezy and Payoneer.</p>
              </div>
            )}
            <div className="payment-benefit-item">
              <span><FiClock aria-hidden="true" /></span>
              <p>Premium access remains active for 30 days after successful payment.</p>
            </div>
          </div>

          <div className="payment-trust-strip">
            <FiCreditCard aria-hidden="true" />
            <span>Simple payment. Clear access. No subscription.</span>
          </div>
        </div>

        <div className="payment-action-panel">
        <h2 className="payment-title">Unlock Resume</h2>
        <p className="payment-subtitle">
          One-time payment to unlock full editing
        </p>

        {isPakistanVisitor ? (
          <div className="payment-price-card" aria-label="50 percent discounted price">
            <div className="payment-offer-row">
              <span className="payment-original-price">{originalPaymentPrice}</span>
              <span className="payment-discount-badge">
                <FiTag aria-hidden="true" />
                {discountLabel}
              </span>
            </div>
            <div className="payment-sale-row">
              <span className="payment-sale-price">
                {method !== "jazzcash" ? easypaisaPaymentPrice : paymentPrice}
              </span>
              <span className="payment-price-caption">one-time payment</span>
            </div>
          </div>
        ) : (
          <div className="payment-price">{paymentPrice}</div>
        )}
        <div className="payment-note">
          {isPakistanVisitor
            ? "Valid for 30 days - access after provider confirmation"
            : "Valid for 30 days - Lemon Squeezy instant access or Payoneer manual review"}
        </div>

        {status === "idle" && isPakistanVisitor && (
          <div className="instant-payment-box">
            <div className="instant-payment-heading">
              <img src={easypaisaLogo} alt="Easypaisa" />
              <strong>Easypaisa App Payment</strong>
            </div>
            <input
              type="tel"
              className="promo-input"
              placeholder="Easypaisa mobile number, e.g. 03XXXXXXXXX"
              value={easypaisaMobile}
              onChange={(e) => setEasypaisaMobile(e.target.value)}
              inputMode="numeric"
            />
            <button
              className="unlock-btn"
              type="button"
              disabled={instantPaymentLoading || !easypaisaMobile.trim()}
              onClick={startEasyPaisaPayment}
            >
              {instantPaymentLoadingProvider === "easypaisa"
                ? "Waiting for Easypaisa approval..."
                : `Pay ${easypaisaPaymentPrice} with Easypaisa App`}
            </button>
            {instantPaymentStatusMessage && (
              <p className="instant-payment-status">{instantPaymentStatusMessage}</p>
            )}
          </div>
        )}

        {status === "idle" && isPakistanVisitor && (
          <div className="instant-payment-box">
            <div className="instant-payment-heading">
              <img src={jazzcashLogo} alt="JazzCash" />
              <strong>JazzCash Wallet</strong>
            </div>
            <input
              type="tel"
              className="promo-input"
              placeholder="JazzCash mobile number, e.g. 03XXXXXXXXX"
              value={jazzcashMobile}
              onChange={(e) => setJazzcashMobile(e.target.value)}
              inputMode="numeric"
            />
            <input
              type="text"
              className="promo-input"
              placeholder="Last 6 digits of linked CNIC"
              value={jazzcashCnic}
              onChange={(e) => setJazzcashCnic(e.target.value.replace(/\D/g, "").slice(0, 6))}
              inputMode="numeric"
              maxLength={6}
            />
            <button
              className="unlock-btn"
              type="button"
              disabled={instantPaymentLoading || !jazzcashMobile.trim() || jazzcashCnic.length !== 6}
              onClick={startJazzCashWalletPayment}
            >
              {instantPaymentLoadingProvider === "jazzcash-wallet" ? "Connecting to JazzCash..." : `Pay ${paymentPrice} with JazzCash Wallet`}
            </button>
            <button
              type="button"
              className="payment-option payment-option-button"
              disabled={instantPaymentLoading}
              onClick={startJazzCashCardPayment}
            >
              <FiCreditCard aria-hidden="true" />
              <span>{instantPaymentLoadingProvider === "jazzcash-card" ? "Opening JazzCash..." : "Credit / Debit Card"}</span>
              <small>Secure JazzCash hosted checkout</small>
            </button>
            {instantPaymentStatusMessage && (
              <p className="instant-payment-status">{instantPaymentStatusMessage}</p>
            )}
          </div>
        )}

        {status === "idle" && isPakistanVisitor && (
          <section className="hbl-payment-card" aria-labelledby="hbl-payment-title">
            <div className="hbl-payment-header">
              <img src={hblLogo} alt="HBL" />
              <div>
                <span className="hbl-payment-eyebrow">Scan &amp; pay</span>
                <h3 id="hbl-payment-title">HBL Payment QR</h3>
              </div>
              <span className="hbl-payment-amount">PKR 10</span>
            </div>
            <div className="hbl-payment-content">
              <img className="hbl-payment-qr" src={hblQrCode} alt="HBL payment QR code for PKR 10" />
              <div className="hbl-payment-details">
                <p>Open your banking app, scan this QR code, and complete the PKR 10 payment.</p>
                <ol>
                  <li>Scan the QR with your banking app.</li>
                  <li>Confirm the amount is PKR 10 and pay.</li>
                  <li>Email your transaction reference and payment proof for manual verification.</li>
                </ol>
                <a
                  className="hbl-payment-support"
                  href="mailto:contact@resumebuilder.pk?subject=HBL%20QR%20payment%20verification"
                >
                  Send payment proof
                </a>
                <p className="hbl-payment-expiry">QR code expires on 20 December 2026.</p>
              </div>
            </div>
          </section>
        )}

        {status === "idle" && !isPakistanVisitor && (
          <button
            type="button"
            className="payment-option payment-option-button lemon-payment-option"
            disabled={lemonLoading}
            onClick={startLemonSqueezyPayment}
          >
            <FiZap aria-hidden="true" />
            <span>{lemonLoading ? "Starting Lemon Squeezy..." : "Lemon Squeezy"}</span>
            <small>Instant secure checkout</small>
          </button>
        )}

        {status === "idle" && !isPakistanVisitor && (
          <div style={{ textAlign: "center", margin: "10px 0", color: "#777" }}>
            or pay with Payoneer
          </div>
        )}

        {status === "idle" && (
          <div className="payment-methods">
            {Object.keys(MANUAL_PAYMENT_ACCOUNTS).map((p) => (
              <label
                key={p}
                className={`payment-option ${method === p ? "active" : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleMethodToggle(p);
                }}
              >
                <input
                  type="radio"
                  name="payment"
                  value={p}
                  disabled={loading}
                  checked={method === p}
                  readOnly
                />
                {MANUAL_PAYMENT_ACCOUNTS[p].logo ? (
                  <img
                    src={MANUAL_PAYMENT_ACCOUNTS[p].logo}
                    alt={MANUAL_PAYMENT_ACCOUNTS[p].name}
                    style={{ width: 28, height: 28, marginRight: 8 }}
                  />
                ) : (
                  <FiCreditCard
                    aria-hidden="true"
                    style={{ width: 24, height: 24, marginRight: 8 }}
                  />
                )}
                <span>{MANUAL_PAYMENT_ACCOUNTS[p].name}</span>
              </label>
            ))}
          </div>
        )}

        {status === "idle" && selectedAccount && (
          <div className="payment-instructions">
            <strong>{selectedAccount.name} Payment</strong>
            <p>Send <b>{paymentPrice}</b> to:</p>
            <p>
              <b>{selectedAccount.detailLabel || "Account"}:</b> {selectedAccount.number}<br />
              <b></b> {selectedAccount.holder}
            </p>
            <p>
              After payment, enter your {isPakistanVisitor ? "JazzCash" : "Payoneer"} transaction/reference ID below.
            </p>
          </div>
        )}


        {status === "idle" && method && (
          <input
            type="text"
            className="promo-input"
            placeholder={
              method === "payoneer"
                ? "Enter Payoneer Transaction / Reference ID"
                : "Enter Transaction ID"
            }
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
          />
        )}

        {status === "idle" && method && (
          <button
            className="unlock-btn"
            disabled={!transactionId || loading}
            onClick={handlePayment}
          >
            {loading ? "Submitting..." : "Submit Manual Payment"}
          </button>
        )}

        {status === "pending" && (
          <div className="payment-success">
            {instantPaymentDetails
              ? instantPaymentDetails.existingOrder
                ? `A ${instantPaymentDetails.provider === "jazzcash" ? "JazzCash" : "Easypaisa"} payment is already pending. Check its status before starting another payment.`
                : instantPaymentDetails.providerPending
                  ? `We could not confirm whether ${instantPaymentDetails.provider === "jazzcash" ? "JazzCash" : "Easypaisa"} received this request. Its status is being checked. Do not start another payment while it is pending.`
                  : `Payment request sent. Check the ${instantPaymentDetails.provider === "jazzcash" ? "JazzCash" : "Easypaisa"} app on the entered number and approve the payment. Premium will unlock after confirmation.`
              : "Payment submitted. Manual verification is in progress."}
            {instantPaymentDetails?.orderId && (
              <small>Order ID: {instantPaymentDetails.orderId}</small>
            )}
          </div>
        )}

        {status === "idle" && (
          <button
            className="promo-toggle-btn"
            onClick={() => setShowPromo(!showPromo)}
          >
            I have a promo code
          </button>
        )}

        {showPendingPopup && (
          <div className="pending-popup-overlay">
            <div className="pending-popup">
              <h3>⏳ Payment Submitted</h3>
              {instantPaymentDetails ? (
                <>
                  <p>
                    {instantPaymentDetails.existingOrder
                      ? `A ${instantPaymentDetails.provider === "jazzcash" ? "JazzCash" : "Easypaisa"} payment is already pending. Check its status before starting another payment.`
                      : instantPaymentDetails.providerPending
                        ? `We could not confirm whether ${instantPaymentDetails.provider === "jazzcash" ? "JazzCash" : "Easypaisa"} received this request. Its status is being checked. Do not start another payment while it is pending.`
                        : instantPaymentDetails.provider === "jazzcash"
                          ? "Check the JazzCash app on the entered number and approve the payment."
                          : "Check the Easypaisa app on the entered number and approve the payment."}
                  </p>
                  <p>
                    Premium unlocks after {instantPaymentDetails.provider === "jazzcash" ? "JazzCash" : "Easypaisa"} confirms your payment.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Your manual payment has been received and is pending admin approval.
                  </p>
                  <p>
                    Approval usually takes <b>5-30 minutes</b>.
                  </p>
                </>
              )}

              <button
                className="unlock-btn"
                onClick={() => {
                  setShowPendingPopup(false);
                  closeModal();
                }}
              >
                OK
              </button>
            </div>
          </div>
        )}


        {showPromo && status === "idle" && (
          <div className="promo-container">
            <input
              type="text"
              placeholder="Enter promo code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="promo-input"
            />
            <button
              className="promo-redeem-btn"
              onClick={redeemPromo}
              disabled={promoLoading}
            >
              {promoLoading ? "Checking..." : "Redeem Code"}
            </button>
          </div>
        )}

        {!loading && status === "idle" && (
          <button className="close-btn-1" onClick={closeModal}>
            Cancel
          </button>
        )}
        </div>
      </div>
    </div>,
    modalRoot
  );
}
