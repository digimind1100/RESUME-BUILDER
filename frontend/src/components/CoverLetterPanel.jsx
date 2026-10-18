import React, { useState, useRef, useEffect } from "react";
import "./CoverLetterPanel.css";
import { downloadCoverLetterPDF } from "./downloadCoverLetterPDF";
import { downloadCoverLetterDocx } from "./downloadCoverLetterDocx";
import PaymentModal from "../components/payment/PaymentModal";
import { useAuth } from "../context/AuthContext";
import { FaEnvelope, FaLock, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import ReviewPopup from "./review/ReviewPopup";
import SignupModal from "./auth/SignupModal";
import { hasReviewAccess } from "../utils/reviewAccess";
import API from "../api/authApi";

export default function CoverLetterPanel() {
  const { user, isEmailVerified, refreshUser } = useAuth();

  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [yourName, setYourName] = useState("");
  const [phone, setPhone] = useState("+1 (512) 555-0187");
  const [email, setEmail] = useState("michael.anderson@email.com");
  const [location, setLocation] = useState("Austin, Texas, USA");
  const [recipientName, setRecipientName] = useState("Hiring Manager");
  const [companyAddress, setCompanyAddress] = useState("");

  const [startGreeting, setStartGreeting] = useState("Dear Hiring Manager,");
  const [endGreeting, setEndGreeting] = useState("Sincerely,");

  const [selfIntro, setSelfIntro] = useState("");
  const [skillsInput, setSkillsInput] = useState("");
  const [experienceInput, setExperienceInput] = useState("");

  const [generatedText, setGeneratedText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showReviewPopup, setShowReviewPopup] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const previewRef = useRef(null);

  const isPremium =
    user?.isPaid &&
    user?.accessUntil &&
    new Date(user.accessUntil) > new Date();
  const hasReviewed = hasReviewAccess(user);
  const canUseCoverLetter = isPremium || hasReviewed;
  const coverLetterUsageKey = user
    ? `coverLetterGenerated:${user.id || user._id || user.email}`
    : null;
  const localCoverLetterUsed =
    coverLetterUsageKey && localStorage.getItem(coverLetterUsageKey) === "true";
  // 🔥 adjust if your field name differs

  const isMobile = window.innerWidth < 768;
const fullPreviewRef = useRef(null);
  const formattedDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const escapeHtml = (value) =>
    String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  const formatCoverLetterHtml = (text) => {
    if (!text) return "";

    const hasHtml = /<\/?[a-z][\s\S]*>/i.test(text);
    if (hasHtml) return text;

    const closingText = (endGreeting || "Sincerely,").trim();
    const applicantName = (yourName || "Michael Anderson").trim();
    const lines = String(text).replace(/\r\n/g, "\n").split("\n");
    let insertedSignatureGap = false;

    return lines
      .map((line, index) => {
        const trimmedLine = line.trim();
        const nextLine = lines[index + 1]?.trim();

        if (!trimmedLine) {
          return '<div class="cover-letter-spacer"></div>';
        }

        if (
          !insertedSignatureGap &&
          trimmedLine.toLowerCase() === closingText.toLowerCase() &&
          nextLine
        ) {
          insertedSignatureGap = true;
          return `<div>${escapeHtml(trimmedLine)}</div><div class="cover-signature-gap"></div>`;
        }

        if (
          insertedSignatureGap &&
          trimmedLine.toLowerCase() === applicantName.toLowerCase()
        ) {
          return `<div class="cover-signature-name">${escapeHtml(trimmedLine)}</div>`;
        }

        return `<div>${escapeHtml(trimmedLine)}</div>`;
      })
      .join("");
  };

  const execCommand = (command) => {
  document.execCommand(command, false, null);
};

  useEffect(() => {
    if (isMobile && previewRef.current) {
      previewRef.current.blur();
    }
  }, [isMobile]);

  useEffect(() => {
    refreshUser();
  }, []);

  console.log("USER AFTER LOGIN:", user);


  const validateCoverLetterInput = () => {
    if (!companyName || !jobTitle || !yourName) {
      alert("Please fill in Company Name, Job Title, and Your Name");
      return false;
    }

    return true;
  };

  const generateCoverLetter = async () => {
    setIsLoading(true);
    setGeneratedText("");

    const token = localStorage.getItem("token");

    try {
      const res = await API.post(
        "/cover-letter",
        {
          companyName,
          jobTitle,
          yourName,
          phone,
          email,
          location,
          recipientName,
          companyAddress,
          selfIntro,
          skillsInput,
          experienceInput,
          startGreeting,
          endGreeting,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setGeneratedText(
        res.data.coverLetter || "Error generating cover letter."
      );
    } catch (error) {
      console.error(
        "Cover letter generation error:",
        error.response?.data || error.message
      );
      setGeneratedText(
        error.response?.data?.message ||
          "Error generating cover letter. Please try again."
      );
      return false;
    } finally {
      setIsLoading(false);
    }

    return true;
  };

  const runGenerateWithAccess = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setPendingAction("generate");
      setShowSignupModal(true);
      return;
    }

    try {
      const accessRes = await API.get("/stats/cover-letter/access", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (
        accessRes.data.paymentRequired ||
        accessRes.data.canGenerateCoverLetter === false
      ) {
        setShowPayment(true);
        return;
      }
    } catch (err) {
      console.error(
        "Cover letter access check error:",
        err.response?.data || err.message
      );

      if (err.response?.status === 402 || err.response?.data?.paymentRequired) {
        setShowPayment(true);
        return;
      }

      const backendRouteMissing =
        err.response?.status === 404 || err.response?.status === 500;

      if (!backendRouteMissing || localCoverLetterUsed) {
        setShowPayment(true);
        return;
      }
    }

    const generated = await generateCoverLetter();
    if (!generated) return;

    try {
      await API.post(
        "/stats/cover-letter/generate",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      await refreshUser();
    } catch (err) {
      console.error(
        "Cover letter usage mark error:",
        err.response?.data || err.message
      );
      if (coverLetterUsageKey) {
        localStorage.setItem(coverLetterUsageKey, "true");
      }
    }
  };

  const trackCoverLetterDownload = async (format) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      await API.post(
        "/stats/cover-letter/download",
        { format },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (error) {
      console.error(
        "Cover letter download tracking error:",
        error.response?.data || error.message
      );
    }
  };

  const handleCoverLetterDownload = async (format) => {
    try {
      if (format === "pdf") {
        await downloadCoverLetterPDF({
          elementRef: fullPreviewRef,
          fileName: "Cover-Letter.pdf",
        });
      } else {
        await downloadCoverLetterDocx({
          previewElement: fullPreviewRef.current,
          contentElement: previewRef.current,
          fileName: "Cover-Letter.docx",
        });
      }
    } catch (error) {
      console.error("Cover letter download error:", error);
      alert("Cover letter download failed. Please try again.");
      return;
    }

    await trackCoverLetterDownload(format);
  };

  // ===============================
  // 🔒 GENERATE HANDLER WITH REVIEW + PAYMENT CHECK
  // ===============================
  const handleGenerate = async () => {
    if (!validateCoverLetterInput()) return;

    const token = localStorage.getItem("token");

    if (!token || !user) {
      setPendingAction("generate");
      setShowSignupModal(true);
      return;
    }

    if (!isEmailVerified) {
      setPendingAction("generate");
      setShowSignupModal(true);
      return;
    }

    if (!hasReviewed) {
      setPendingAction("generate");
      setShowReviewPopup(true);
      return;
    }

    await runGenerateWithAccess();
  };

  const handleReviewSuccess = async () => {
    setShowReviewPopup(false);

    if (pendingAction === "generate") {
      setPendingAction(null);
      await runGenerateWithAccess();
    }
  };

  const handleSignupSuccess = () => {
    setShowSignupModal(false);

    if (pendingAction === "generate") {
      setPendingAction(null);
      runGenerateWithAccess();
    }
  };

  // ===============================
  // 💳 AFTER PAYMENT SUCCESS
  // ===============================
  const handlePaymentSuccess = async () => {
    setShowPayment(false);
    await refreshUser(); // 🔥 refresh premium status
  };

  return (
    <div className="cover-letter-page">
      <div className="cover-letter-container">

        {/* LEFT FORM PANEL */}
        <div className={`form-panel ${isEditing ? "locked" : ""}`}>
          <h2>Cover Letter Details</h2>

          <label>Company Name:</label>
          <input value={companyName} onChange={e => setCompanyName(e.target.value)} />

          <label>Job Title:</label>
          <input value={jobTitle} onChange={e => setJobTitle(e.target.value)} />

          <label>Your Name:</label>
          <input value={yourName} onChange={e => setYourName(e.target.value)} />

          <label>Tel:</label>
          <input value={phone} onChange={e => setPhone(e.target.value)} />

          <label>Email:</label>
          <input value={email} onChange={e => setEmail(e.target.value)} />

          <label>Location:</label>
          <input value={location} onChange={e => setLocation(e.target.value)} />

          <label>Recipient Name:</label>
          <input value={recipientName} onChange={e => setRecipientName(e.target.value)} />

          <label>Company Address:</label>
          <textarea
            rows={3}
            value={companyAddress}
            onChange={e => setCompanyAddress(e.target.value)}
            placeholder="123 Innovation Drive&#10;Austin, Texas 78701&#10;USA"
          />

          <label>Start Greeting:</label>
          <input value={startGreeting} onChange={e => setStartGreeting(e.target.value)} />

          <label>End Greeting:</label>
          <input value={endGreeting} onChange={e => setEndGreeting(e.target.value)} />

          <label>Self Introduction:</label>
          <textarea rows={3} value={selfIntro} onChange={e => setSelfIntro(e.target.value)} />

          <label>Skills:</label>
          <input value={skillsInput} onChange={e => setSkillsInput(e.target.value)} />

          <label>Experience:</label>
          <input value={experienceInput} onChange={e => setExperienceInput(e.target.value)} />

          <button
            className={`generate-btn ${!canUseCoverLetter ? "locked-feature" : ""}`}
            onClick={handleGenerate}
          >
            {!canUseCoverLetter && <FaLock style={{ marginRight: "8px" }} />}
            {canUseCoverLetter ? "Generate Cover Letter" : "Unlock to Generate"}
          </button>
        </div>

        {/* RIGHT PREVIEW PANEL */}
        <div className="preview-panel">

          <div className="preview-buttons">
            {!isMobile && isEditing && (
              <div className="format-toolbar">
                <button onClick={() => execCommand("bold")}><b>B</b></button>
                <button onClick={() => execCommand("italic")}><i>I</i></button>
                <button onClick={() => execCommand("underline")}><u>U</u></button>
              </div>
            )}

            <button
              className="download-btn"
              onClick={() => handleCoverLetterDownload("pdf")}
            >
              Download PDF
            </button>

            <button
              className="download-btn word-download-btn"
              onClick={() => handleCoverLetterDownload("word")}
            >
              Download Word Doc
            </button>

            {!isMobile && (
              <button
                className="edit-lock-btn"
                onClick={() => setIsEditing(prev => !prev)}
              >
                {isEditing ? "Lock Cover Letter" : "Edit Cover Letter"}
              </button>
            )}
          </div>

          <div
          ref={fullPreviewRef}
            className={`cover-letter-preview premium-cover-letter ${isEditing ? "is-editing" : ""}`}
          >
            <header className="cover-letter-head">
              <h1>{yourName || "MICHAEL ANDERSON"}</h1>
              <p>{jobTitle || "SOFTWARE ENGINEER"}</p>
              <div className="cover-contact-row">
                <span>
                  <FaPhoneAlt className="cover-contact-icon" aria-hidden="true" />
                  <span className="cover-contact-text">{phone || "+1 (512) 555-0187"}</span>
                </span>
                <span>
                  <FaEnvelope className="cover-contact-icon" aria-hidden="true" />
                  <span className="cover-contact-text">{email || "michael.anderson@email.com"}</span>
                </span>
                <span>
                  <FaMapMarkerAlt className="cover-contact-icon" aria-hidden="true" />
                  <span className="cover-contact-text">{location || "Austin, Texas, USA"}</span>
                </span>
              </div>
            </header>

            <div className="cover-letter-date">{formattedDate}</div>

            <div className="cover-recipient-block">
              <div>{recipientName || "Hiring Manager"}</div>
              <div>{companyName || "Company Name"}</div>
              {(companyAddress || "123 Innovation Drive\nAustin, Texas 78701\nUSA")
                .split("\n")
                .filter(Boolean)
                .map((line, index) => (
                  <div key={`${line}-${index}`}>{line}</div>
                ))}
            </div>

            {/* Editable Letter Content */}
            <div
              ref={previewRef}
              className="cover-letter-body"
              contentEditable={isEditing}
              suppressContentEditableWarning={true}
              onInput={() => {
                if (isEditing && previewRef.current) {
                  setGeneratedText(previewRef.current.innerHTML);
                }
              }}
              dangerouslySetInnerHTML={{
                __html: isLoading
                  ? "Generating..."
                  : generatedText
                    ? formatCoverLetterHtml(generatedText)
                    : "Your generated cover letter will appear here..."
              }}
            />
          </div>
        </div>
      </div>

      {/* 💳 PAYMENT MODAL */}
      {showPayment && (
        <PaymentModal
          isOpen={showPayment}
          onClose={() => setShowPayment(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}

      {showReviewPopup && (
        <ReviewPopup
          templateId="cover-letter"
          onClose={() => setShowReviewPopup(false)}
          onSuccess={handleReviewSuccess}
        />
      )}

      {showSignupModal && (
        <SignupModal
          initialMode={user && !isEmailVerified ? "verify" : "signup"}
          onClose={() => setShowSignupModal(false)}
          onSuccess={handleSignupSuccess}
        />
      )}
    </div>
  );
}
