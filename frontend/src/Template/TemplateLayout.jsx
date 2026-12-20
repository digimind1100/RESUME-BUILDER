import { useAuth } from "../context/AuthContext";
import React, { useEffect, useState, useRef } from "react";

import SignupModal from "../components/auth/SignupModal";
import ReviewPopup from "../components/review/ReviewPopup";
import PaymentModal from "../components/payment/PaymentModal";
import { useReview } from "../context/ReviewContext";
import "./TemplateLayout.css";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../api/authApi";
import { NON_AI_TEMPLATE_GALLERY } from "../config/templateCatalog";
import { hasReviewAccess } from "../utils/reviewAccess";
import usePakistanVisitor from "../hooks/usePakistanVisitor";
import { downloadResumeDocx } from "./resumeDocx";
import { downloadTemplateDocx } from "./templateDocxRegistry";

const TEMPLATE_PICKER_SCROLL_KEY = "templatePickerScrollPosition";

const REFERENCE_DOCUMENT_PICKER_ITEM = {
  id: "ReferenceDocument",
  name: "Reference Document",
  route: "/reference-document",
  thumbnail: null,
};

const TemplateLayout = ({
  templateId,
  children,
  onPreview,
  handleSaveResume,
  resumeData,
  saveButtonLabel = "Save Resume in Database",
  checkPaymentStatus,
   onReset,
    onDownloadPDF,
    onDownloadWordDocx,
    wordDownloadButtonLabel = "Download Word Docx",
}) => {

  const [pendingAction, setPendingAction] = useState(null);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [showReviewPopup, setShowReviewPopup] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const resumeRef = React.useRef(null);
  const templatePickerRef = useRef(null);
  const layoutRef = useRef(null);
  const previewStageRef = useRef(null);

  useEffect(() => {
    const layout = layoutRef.current;
    const preview = previewStageRef.current;
    if (!layout || !preview) return;

    let frame = 0;
    let releaseAt = 0;

    const updateToolbar = () => {
      frame = 0;
      // After 30%, move both bars one pixel per pixel of page scroll.
      // Keeping their reserved space avoids a jump at the release point.
      const offset = Math.max(0, window.scrollY - releaseAt);
      layout.style.setProperty("--template-toolbar-scroll-offset", `${offset}px`);
    };

    const measure = () => {
      // Use the resume's scroll range, excluding the mobile template gallery.
      const previewBottom = preview.getBoundingClientRect().bottom + window.scrollY;
      releaseAt = Math.max(0, previewBottom - window.innerHeight) * 0.3;
      updateToolbar();
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateToolbar);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(preview);
    observer.observe(layout);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.cancelAnimationFrame(frame);
      layout.style.removeProperty("--template-toolbar-scroll-offset");
    };
  }, [templateId]);
  
  const { isAuthenticated, isEmailVerified, user } = useAuth();
  const { isPakistanVisitor } = usePakistanVisitor();
  const { triggerReview } = useReview();
  const navigate = useNavigate();
  const location = useLocation();
  const canDownloadWordDocx = Boolean(onDownloadWordDocx || resumeData);

  const handleReset = () => {
    localStorage.removeItem("FlorenceClassic");
    alert("Saved data removed");
    window.location.reload();
  };

  const runDownload = async (format = "pdf") => {
    const token = localStorage.getItem("token");
    setPendingAction(format === "word" ? "downloadWord" : "download");

    if (!token) {
      setPendingAction(format === "word" ? "downloadWord" : "download");
      window.dispatchEvent(new Event("openSignupModal"));
      return;
    }

    // Ask the server to enforce the account's remaining free downloads before
    // generating a file, including for international visitors.
    try {
      const accessRes = await API.get(
        "/stats/download/access",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (
        accessRes.data.paymentRequired ||
        accessRes.data.canDownloadPdf === false
      ) {
        setPendingAction(format === "word" ? "downloadWord" : "download");
        if (isPakistanVisitor) {
          setShowPaymentModal(true);
        } else {
          alert("You have used your 1 free download available after submitting a review.");
          setPendingAction(null);
        }
        return false;
      }
    } catch (err) {
      console.error("Download access check error:", err.response?.data || err.message);

      if (err.response?.status === 402 || err.response?.data?.paymentRequired) {
        setPendingAction(format === "word" ? "downloadWord" : "download");
        if (isPakistanVisitor) {
          setShowPaymentModal(true);
        } else {
          alert(err.response?.data?.message || "You have used your 1 free download available after submitting a review.");
          setPendingAction(null);
        }
        return false;
      }

      alert(err.response?.data?.message || "Download not allowed");
      return false;
    }

    if (format === "word") {
      if (onDownloadWordDocx) {
        await onDownloadWordDocx();
      } else {
        const templateDownload = downloadTemplateDocx(templateId, resumeData);
        if (templateDownload) {
          await templateDownload;
        } else {
          await downloadResumeDocx(resumeData, { templateId });
        }
      }
    } else {
      await onDownloadPDF();
    }

    try {
      await API.post(
        "/stats/download",
        { type: "nonAi", format },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (err) {
      console.error("Download mark error:", err.response?.data || err.message);
    }

    setPendingAction(null);
    return true;
  };



  useEffect(() => {

    const openSignup = (event) => {
      if (event?.detail?.pendingAction) {
        setPendingAction(event.detail.pendingAction);
      }
      setShowSignupModal(true);
    };

    window.addEventListener(
      "openSignupModal",
      openSignup
    );

    return () => {

      window.removeEventListener(
        "openSignupModal",
        openSignup
      );

    };

  }, []);

  const handleDownload = async (format = "pdf") => {
    const token = localStorage.getItem("token");
    const action = format === "word" ? "downloadWord" : "download";
    setPendingAction(action);

    if (!token || !isAuthenticated || !isEmailVerified) {
      window.dispatchEvent(new Event("openSignupModal"));
      return;
    }

    if (!hasReviewAccess(user)) {
      setShowReviewPopup(true);
      return;
    }

    await runDownload(format);
  };

  const continuePendingAction = async () => {
    if (pendingAction === "download") {
      setPendingAction(null);
      await runDownload("pdf");
      return;
    }

    if (pendingAction === "downloadWord") {
      setPendingAction(null);
      await runDownload("word");
      return;
    }

    if (pendingAction === "profileImage") {
      setPendingAction(null);
      window.dispatchEvent(new Event("openProfileImagePicker"));
    }
  };

  const handleSignupSuccess = async () => {
    setShowSignupModal(false);

    if (pendingAction === "download" || pendingAction === "downloadWord" || pendingAction === "profileImage") {
      setTimeout(async () => {
        if (pendingAction === "profileImage") {
          continuePendingAction();
          return;
        }

        if (hasReviewAccess(user)) {
          continuePendingAction();
        } else {
          setShowReviewPopup(true);
        }
      }, 500);
    }
  };

  const handleReviewSuccess = () => {
    setShowReviewPopup(false);
    continuePendingAction();
  };

  const handlePaymentSuccess = async () => {
    const action = pendingAction;
    setShowPaymentModal(false);
    setPendingAction(null);

    if (action === "download" || action === "downloadWord") {
      const downloaded = await runDownload(action === "downloadWord" ? "word" : "pdf");
      if (downloaded) triggerReview?.();
    }
  };

  const templatePickerItems = [
    ...NON_AI_TEMPLATE_GALLERY,
    REFERENCE_DOCUMENT_PICKER_ITEM,
  ];

  const activeTemplate = templatePickerItems.find(
    (template) =>
      template.id === templateId || template.route === location.pathname
  );

  useEffect(() => {
    const savedPosition = sessionStorage.getItem(TEMPLATE_PICKER_SCROLL_KEY);

    if (!savedPosition || !templatePickerRef.current) {
      return;
    }

    try {
      const { scrollTop = 0, scrollLeft = 0 } = JSON.parse(savedPosition);

      requestAnimationFrame(() => {
        if (templatePickerRef.current) {
          templatePickerRef.current.scrollTop = scrollTop;
          templatePickerRef.current.scrollLeft = scrollLeft;
        }
      });
    } catch {
      sessionStorage.removeItem(TEMPLATE_PICKER_SCROLL_KEY);
    }
  }, [location.pathname]);

  const handleTemplateSelect = (route) => {
    if (templatePickerRef.current) {
      sessionStorage.setItem(
        TEMPLATE_PICKER_SCROLL_KEY,
        JSON.stringify({
          scrollTop: templatePickerRef.current.scrollTop,
          scrollLeft: templatePickerRef.current.scrollLeft,
        })
      );
    }

    navigate(route, { state: { preserveTemplateScroll: true } });
  };

  const layoutTemplateClass = templateId
    ? `template-layout--${templateId.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()}`
    : "";

  return (
    <div ref={layoutRef} className={`template-layout template-layout--browser ${layoutTemplateClass}`}>
      {/* Top Bar */}
      <div className="toolbar no-pdf">

        <button className="toolbar-save-btn" onClick={handleSaveResume}>
          {saveButtonLabel}
        </button>


        <button
          className="toolbar-templates-btn"
          onClick={() => navigate("/templates")}
        >
          Templates
        </button>

        <button className="toolbar-reset-btn" onClick={onReset}>
          Reset
        </button>

        <button className="toolbar-download-btn" onClick={() => handleDownload("pdf")}>
          Download PDF
        </button>

        {canDownloadWordDocx && (
          <button className="toolbar-download-btn" onClick={() => handleDownload("word")}>
            {wordDownloadButtonLabel}
          </button>
        )}

      </div>

      {/* Resume Content */}
      <div className="content">
        <div className="template-workspace">
          <aside
            className="template-picker no-pdf"
            aria-label="Resume templates"
          >
            <div className="template-picker-panel" ref={templatePickerRef}>
            <div className="template-picker-heading no-pdf">
              Explore Premium Template
            </div>

            <div className="template-picker-list">
              {templatePickerItems.map((template) => {
                const pickerName =
                  template.id === "BankJobCleanNoPhoto"
                    ? "Bank Job Clean"
                    : template.name;

                return (
                <button
                  key={template.id}
                  type="button"
                  className={`template-picker-item${
                    activeTemplate?.id === template.id ? " active" : ""
                  }`}
                  onClick={() => handleTemplateSelect(template.route)}
                  aria-current={activeTemplate?.id === template.id ? "page" : undefined}
                >
                  {template.thumbnail ? (
                    <img src={template.thumbnail} alt="" loading="lazy" />
                  ) : (
                    <span className="template-picker-reference-thumb" aria-hidden="true">
                      REF
                    </span>
                  )}
                  <span className="template-picker-copy">
                    <span className="template-picker-name">{pickerName}</span>
                    {template.id === "BankJob" && (
                      <span className="template-picker-page-badge">2 Page CV</span>
                    )}
                    {template.id === "BankJobCleanNoPhoto" && (
                      <span className="template-picker-page-badge template-picker-page-badge--no-photo">
                        No profile Image required
                      </span>
                    )}
                  </span>
                </button>
                );
              })}
            </div>
            </div>
          </aside>

          <main ref={previewStageRef} className="template-preview-stage">
            {children}
          </main>
        </div>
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
          templateId={templateId}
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
};

export default TemplateLayout;
