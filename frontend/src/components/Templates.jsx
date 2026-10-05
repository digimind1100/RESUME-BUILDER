import React, { useState, useRef, useEffect } from "react";
import "./Templates.css";
import { useNavigate, useLocation } from "react-router-dom";
import Footer from "./Footer";
import { useAuth } from "../context/AuthContext";
import SignupModal from "./auth/SignupModal";
import { DEV_MODE } from "../config/devMode";
import {
  NON_AI_TEMPLATE_GALLERY,
  TEMPLATE_META,
} from "../config/templateCatalog";

export default function Templates() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const isLocal =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  const [showSignup, setShowSignup] = useState(false);
  const pendingRouteRef = useRef(null);

  // 🔥 Detect Start Building flow
  const isStartBuildingFlow = Boolean(location.state?.startBuilding);

  // 🔥 Auto open signup when coming from Start Building
  useEffect(() => {
    if (isLocal) return;
    if (isStartBuildingFlow && !isAuthenticated) {
      setShowSignup(true);
    }
  }, [isStartBuildingFlow, isAuthenticated]);


  if (isLocal) {
  sessionStorage.removeItem("pendingTemplateRoute");
}


useEffect(() => {
  if (isLocal) {
    setShowSignup(false);
  }
}, [isLocal]);

useEffect(() => {
  if (!location.hash) return;

  const targetId = decodeURIComponent(location.hash.slice(1));
  let attempts = 0;

  const scrollToTemplateSection = () => {
    const target = document.getElementById(targetId);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    attempts += 1;

    if (attempts < 60) {
      window.setTimeout(scrollToTemplateSection, 100);
    }
  };

  window.setTimeout(scrollToTemplateSection, 0);
}, [location.hash]);


const handleUseTemplate = (route) => {
  if (route === "/free-basic") { navigate(route); return; }

  // 🔥 DEV MODE BYPASS (CRITICAL)
  if (DEV_MODE.enabled) {
    navigate(route);
    return;
  }

  if (!isAuthenticated) {
    pendingRouteRef.current = route;
    sessionStorage.setItem("pendingTemplateRoute", route);

    setShowSignup(true);
    return;
  }

  navigate(route);
};


  // 🔥 After signup success (FIXED)
  const handleSignupSuccess = () => {
    // Case 1: Start Building flow
    if (isStartBuildingFlow) {
      sessionStorage.removeItem("pendingTemplateRoute");
      pendingRouteRef.current = null;
      navigate("/resume/professional");
      return;
    }

    // Case 2: Normal template click flow
    const pendingRoute =
      pendingRouteRef.current ||
      sessionStorage.getItem("pendingTemplateRoute");

    if (pendingRoute) {
      sessionStorage.removeItem("pendingTemplateRoute");
      pendingRouteRef.current = null;
      navigate(pendingRoute);
    }
  };

  return (
   
    <>
      <section className="templates-page">

        {/* ===== SEO HEADER ===== */}
        <div className="templates-seo-header">
          <h1>Resume Templates in Pakistan – Professional & ATS-Friendly Formats</h1>

          <p className="templates-seo-intro">
            Explore professionally designed resume templates tailored for students,
            fresh graduates, and experienced professionals in Pakistan. Our AI-powered
            resume builder offers ATS-friendly CV templates that help you stand out
            in corporate, government, and international job applications.
          </p>
        </div>

        {/* =================== PREMIUM TEMPLATES =================== */}
        <section id="ai-templates" className="templates-section templates-section--premium">
          <div className="section-heading">
            <div>
              <h2 className="section-title">Premium interactive templates</h2>
              <p className="section-subtitle">
                High-impact resume layouts with strong visual hierarchy. Ideal when
                you want a polished, modern look that still stays professional.
              </p>
            </div>
            <p className="section-note">
              💡 Perfect for experienced candidates, portfolio resumes, and standout profiles.
            </p>
          </div>

          <div className="premium-grid">
            {/* Classic Template */}
            <article className="template-block classic-template">
              <div className="template-chip-row">
                <span className="template-chip">Most Popular</span>
                <span className="template-label">Classic</span>
              </div>

              <video
                className="template-video"
                src="/demo/mockup.mp4"
                onClick={() => handleUseTemplate("/resume-classic")}
                autoPlay
                loop
                muted
                playsInline
                aria-label="Use Classic Resume template"
              />

              <div className="template-footer">
                <div className="template-footer-text">
                  <h3 className="template-name">Classic Resume</h3>
                  <p className="template-tagline">
                    Timeless layout with clean sections and easy scanability.
                  </p>
                </div>
                <button
                  onClick={() => handleUseTemplate("/resume-classic")}
                  className="template-btn template-btn--primary"
                >
                  Use Classic
                </button>
              </div>
            </article>

            {/* Professional Template */}
            <article className="template-block professional-template">
              <div className="template-chip-row">
                <span className="template-chip">New</span>
                <span className="template-label">Clean Professional</span>
              </div>

              <video
                className="template-video"
                src="/demo/mockup.mp4"
                onClick={() => handleUseTemplate("/resume/professional")}
                autoPlay
                loop
                muted
                playsInline
                aria-label="Use Clean Professional template"
              />

              <div className="template-footer">
                <div className="template-footer-text">
                  <h3 className="template-name">Clean Professional</h3>
                  <p className="template-tagline">
                    Subtle accents with a structured, corporate-friendly layout.
                  </p>
                </div>
                <button
                  onClick={() => handleUseTemplate("/resume/professional")}
                  className="template-btn template-btn--primary"
                >
                  Use Clean Professional
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* ===== SEO CONTENT BLOCK ===== */}
        <section className="templates-seo-content">
          <div className="templates-seo-container">
            <h2>Choose the Best Resume Template for Your Career</h2>

            <p>
              Selecting the right resume template is essential when applying for jobs
              in Pakistan. Recruiters often spend only a few seconds reviewing each CV,
              so a clean and structured layout can significantly improve your chances
              of getting shortlisted. Our resume templates are designed with clarity,
              readability, and ATS compatibility in mind.
            </p>

            <p>
              Whether you are applying for a banking position, software engineering
              role, healthcare job, aviation industry opportunity, or government
              department vacancy, ResumeBuilder.pk provides modern resume formats
              tailored to different industries.
            </p>

            <h2>ATS-Friendly Resume Templates</h2>

            <p>
              Many companies in Pakistan use Applicant Tracking Systems (ATS) to filter
              resumes automatically. Our professional CV templates are structured to
              meet ATS standards, ensuring your skills, education, and work experience
              are properly recognized by automated systems.
            </p>

            <p>
              With our AI resume builder, you can customize any template, adjust
              sections, and download your professional resume within minutes. No
              design experience required.
            </p>
          </div>
        </section>


        {/* ================= SIMPLE ================= */}
        <section id="modern-templates" className="templates-section templates-section--simple">
          <h2 className="section-title">Simple Templates</h2>

          <div className="template-list">
            {NON_AI_TEMPLATE_GALLERY.map((template) => {
              const num = Number(
                Object.keys(TEMPLATE_META).find(
                  (key) => TEMPLATE_META[key]?.name === template.name
                )
              );

              return (
              <article
                key={template.id}
                className={`template-card ${num === 12 ? "free-template-card" : ""}`}
                onClick={() => handleUseTemplate(template.route)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    handleUseTemplate(template.route);
                  }
                }}
              >
                {num === 12 && (
                  <div className="free-badge">FREE</div>
                )}
                {template.id === "BankJob" && (
                  <div className="template-page-badge">2 Page CV</div>
                )}
                {template.id === "ProductionManager" && (
                  <div className="template-new-badge">NEW</div>
                )}
                <img
                  src={template.thumbnail}
                  alt={template.name}
                  className="template-thumbnail"
                />

                <h3>{template.name}</h3>

                <button
                  className="template-btn template-btn--outline"
                  onClick={(event) => {
                    event.stopPropagation();
                    handleUseTemplate(template.route);
                  }}
                >
                  Use {template.name}
                </button>
              </article>
              );
            })}
          </div>
        </section>

        <section className="templates-section reference-doc-section">
          <div className="reference-doc-content">
            <div className="reference-doc-copy">
              <span className="template-pill">Etsy-ready add-on</span>
              <h2 className="section-title">Premium Reference Page</h2>
              <p className="section-subtitle">
                A polished editable reference document designed for digital resume
                bundles, client downloads, and matching career stationery sets.
              </p>
              <div className="reference-doc-features">
                <span>Editable</span>
                <span>PDF</span>
                <span>Word Doc</span>
              </div>
              <button
                className="template-btn template-btn--primary reference-doc-btn"
                onClick={() => handleUseTemplate("/reference-document")}
              >
                Reference Doc
              </button>
            </div>

            <div className="reference-doc-preview" aria-hidden="true">
              <div className="reference-doc-paper">
                <div className="reference-doc-paper-inner">
                  <i />
                  <strong>MICHAEL ANDERSON</strong>
                  <span>REFERENCE PAGE</span>
                  <p>01</p>
                  <b>John Smith</b>
                  <small>Senior Engineering Manager</small>
                  <small>TechNova Solutions</small>
                  <small>Austin, Texas</small>
                  <em>Relationship Direct Manager</em>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SIGNUP MODAL ================= */}
        {showSignup && (
          <SignupModal
            isOpen={showSignup}
            onClose={() => setShowSignup(false)}
            onSuccess={handleSignupSuccess}
          />
        )}
      </section>

      <Footer />
    </>

    
  );
}
