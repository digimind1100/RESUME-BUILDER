import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ButtonSection.css";
import { downloadResumeAndTriggerReview } from "./DownloadPDF";
import { useAuth } from "../context/AuthContext";
import { useReview } from "../context/ReviewContext";
import SignupModal from "./auth/SignupModal";
import PaymentModal from "./payment/PaymentModal";
import ReviewPopup from "./review/ReviewPopup";
import { hasReviewAccess } from "../utils/reviewAccess";
import API from "../api/authApi";
import { downloadResumeDocx } from "../Template/resumeDocx";
import usePakistanVisitor from "../hooks/usePakistanVisitor";

const hasActivePremium = (user) => Boolean(
  user?.isPaid && user?.accessUntil && new Date(user.accessUntil).getTime() > Date.now()
);

export default function ButtonSection({
  isEditing,
  setIsEditing,
  handleDeleteSelected,
  showSaveResume = false,
  saveTemplateId = "resume-builder",
  resumeData = null,
  showResetResume = false,
  onResetResume,
  canDownloadPremium = false,
}) {
  const { user, isEmailVerified, refreshUser } = useAuth();
  const { isPakistanVisitor } = usePakistanVisitor();
  const { triggerReview } = useReview();
  const navigate = useNavigate();
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [showReviewPopup, setShowReviewPopup] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const hasPremiumAccess = canDownloadPremium || paymentConfirmed || hasActivePremium(user);

  const requestDownload = (format) => {
    const token = localStorage.getItem("token");
    setPendingAction(format);

    if (!token || !user || !isEmailVerified) {
      setShowSignupModal(true);
      return;
    }

    if (!hasReviewAccess(user) && !hasPremiumAccess) {
      setShowReviewPopup(true);
      return;
    }

    runDownload(format);
  };

  const runDownload = async (format) => {
    const token = localStorage.getItem("token");
    if (!token) {
      setPendingAction(format);
      setShowSignupModal(true);
      return;
    }

    // Ask the server to enforce the account's remaining free downloads before
    // generating a file, including for international visitors.
    try {
      const accessRes = await API.get("/stats/download/access", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (accessRes.data.paymentRequired || accessRes.data.canDownloadPdf === false) {
        setPendingAction(format);
        if (isPakistanVisitor) {
          setShowPaymentModal(true);
        } else {
          alert("You have used all 3 free downloads available after submitting a review.");
          setPendingAction(null);
        }
        return;
      }
    } catch (err) {
      console.error("AI download access check error:", err.response?.data || err.message);
      if (err.response?.status === 402 || err.response?.data?.paymentRequired) {
        setPendingAction(format);
        if (isPakistanVisitor) {
          setShowPaymentModal(true);
        } else {
          alert(err.response?.data?.message || "You have used all 3 free downloads available after submitting a review.");
          setPendingAction(null);
        }
      } else {
        alert(err.response?.data?.message || "Download not allowed");
      }
      return;
    }

    try {
      if (format === "word") {
        const form = resumeData?.formData || {};
        const workItems = Array.isArray(resumeData?.workExperiences) ? resumeData.workExperiences : [];
        const skillItems = Array.isArray(resumeData?.skills) ? resumeData.skills : [];
        const wordData = {
          ...form,
          fullName: form.fullName || "Resume",
          jobTitle: resumeData?.jobTitle || form.jobTitle,
          summary: form.summary || form.profile || form.about,
          contact: {
            email: form.email,
            phone: form.phone,
            location: [form.address, form.city, form.country].filter(Boolean).join(", "),
            linkedin: form.linkedin,
          },
          skills: skillItems.map((item) => typeof item === "string" ? item : item.text || item.title || "").filter(Boolean),
          experience: workItems.map((item) => ({
            title: item.title || item.text || "",
            company: item.company || "",
            dates: item.years || item.duration || "",
            description: item.description || item.text || item.title || "",
          })),
          education: form.education || [],
        };
        await downloadResumeDocx(wordData, { templateId: saveTemplateId });
      } else {
        const downloaded = await downloadResumeAndTriggerReview({
          downloadType: "ai",
          templateId: saveTemplateId,
        });
        if (!downloaded) return;
      }

      try {
        await API.post(
          "/stats/download",
          { type: "ai", format },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch (err) {
        console.error("AI download tracking failed:", err.response?.data || err.message);
      }
      triggerReview?.();
      setPendingAction(null);
    } catch (err) {
      console.error("AI download failed:", err);
      alert("Could not create the download. Please try again.");
    }
  };

  const runSaveResume = async () => {
    if (!resumeData) {
      alert("Nothing to save yet");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setPendingAction("save");
        setShowSignupModal(true);
        return;
      }

      const response = await fetch(
        "https://resume-builder-backend-66wy.onrender.com/api/resume/save",
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ templateId: saveTemplateId, data: resumeData }),
        }
      );
      const result = await response.json();
      if (!response.ok) {
        alert(result.message || "Save failed");
        return;
      }
      alert("Resume saved to MongoDB successfully");
    } catch (err) {
      console.error("Save resume error:", err);
      alert("Save failed");
    }
  };

  const handleSignupSuccess = () => {
    setShowSignupModal(false);
    if (pendingAction === "save") {
      setPendingAction(null);
      runSaveResume();
      return;
    }
    if (!hasReviewAccess(user) && !hasPremiumAccess) {
      setShowReviewPopup(true);
      return;
    }
    if (pendingAction === "pdf" || pendingAction === "word") {
      runDownload(pendingAction);
    }
  };

  const handleReviewSuccess = () => {
    setShowReviewPopup(false);
    if (pendingAction === "pdf" || pendingAction === "word") {
      runDownload(pendingAction);
    }
  };

  const handlePaymentSuccess = async () => {
    const action = pendingAction;
    setPaymentConfirmed(true);
    setShowPaymentModal(false);
    await refreshUser();
    if (action === "pdf" || action === "word") {
      await runDownload(action);
    }
  };

  return (
    <div className="button-section-container button-section">
      <div className="button-section-inner">
        {showSaveResume && (
          <button className="common-btn" onClick={runSaveResume}>
            Save Resume in Database
          </button>
        )}

        {showResetResume && (
          <button className="common-btn" onClick={onResetResume}>Reset</button>
        )}

        <button className="common-btn" onClick={() => requestDownload("pdf")}>
          Download PDF
        </button>
        <button className="common-btn" onClick={() => requestDownload("word")}>
          Download Word Docx
        </button>

        <button className="common-btn" onClick={() => setIsEditing((prev) => !prev)}>
          {isEditing ? "Lock Preview" : "Edit Preview"}
        </button>
        <button className="common-btn" onClick={handleDeleteSelected}>Delete Selected</button>
        <button className="common-btn" onClick={() => navigate("/templates")}>Templates</button>
      </div>

      {showSignupModal && (
        <SignupModal
          initialMode={user && !isEmailVerified ? "verify" : "signup"}
          onClose={() => setShowSignupModal(false)}
          onSuccess={handleSignupSuccess}
        />
      )}

      {showReviewPopup && (
        <ReviewPopup
          templateId={saveTemplateId}
          onClose={() => setShowReviewPopup(false)}
          onSuccess={handleReviewSuccess}
        />
      )}

      {showPaymentModal && (
        <PaymentModal
          onClose={() => setShowPaymentModal(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}
