import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
import SignupModal from "./auth/SignupModal";
import { useAuth } from "../context/AuthContext";
import {
  FiAward,
  FiBookOpen,
  FiChevronDown,
  FiClock,
  FiCpu,
  FiDollarSign,
  FiDownload,
  FiEdit3,
  FiFileText,
  FiHelpCircle,
  FiImage,
  FiLayers,
  FiLogOut,
  FiMessageCircle,
  FiPlayCircle,
  FiShield,
  FiSearch,
  FiStar,
  FiTarget,
  FiUserCheck,
  FiUserPlus,
} from "react-icons/fi";

export default function Navbar() {
  const location = useLocation();
  const isCvMakerFlow = location.pathname === "/cv-maker" || location.pathname.startsWith("/cv-maker/");
  const isAiResumeBuilderFlow =
    location.pathname === "/ai-resume-builder" ||
    location.pathname.startsWith("/ai-resume-builder/");
  const isResumeBuilderFlow =
    location.pathname === "/resume-builder" ||
    location.pathname.startsWith("/resume-builder/");
  const isCoverLetterBuilderFlow =
    location.pathname === "/cover-letter-builder" ||
    location.pathname.startsWith("/cover-letter-builder/");
  const flowBasePath = isCoverLetterBuilderFlow
    ? "/cover-letter-builder"
    : isResumeBuilderFlow
    ? "/resume-builder"
    : isAiResumeBuilderFlow
    ? "/ai-resume-builder"
    : isCvMakerFlow
    ? "/cv-maker"
    : "";
  const homePath = flowBasePath || "/";
  const templatesPath = `${flowBasePath}/templates`;
  const featuresPath = `${flowBasePath}/features`;
  const coverLetterPath = `${flowBasePath}/coverletter`;
  const policiesPath = `${flowBasePath}/policies`;
  const blogPath = `${flowBasePath}/blog`;
  const contentCategoriesPath = "/content-categories";
  const resumeGuidesPath = "/content-categories/resume-guides";
  const resumeExamplesPath = "/content-categories/resume-examples";
  const cvMakerGuidesPath = "/content-categories/cv-maker-guides";
  const careerAdvicePath = "/content-categories/career-advice";
  const internationalCareerPath = "/content-categories/international-career";
  const coverLetterGuidesPath = "/content-categories/cover-letter";
  const contactPath = `${flowBasePath}/contact`;

  const [showMenu, setShowMenu] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeMegaMenuOpen, setResumeMegaMenuOpen] = useState(false);
  const [resumeMegaMenuSuppressed, setResumeMegaMenuSuppressed] = useState(false);
  const [templatesMegaMenuOpen, setTemplatesMegaMenuOpen] = useState(false);
  const [templatesMegaMenuSuppressed, setTemplatesMegaMenuSuppressed] = useState(false);
  const [resourcesMegaMenuOpen, setResourcesMegaMenuOpen] = useState(false);
  const [resourcesMegaMenuSuppressed, setResourcesMegaMenuSuppressed] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const megaMenuOpenTimer = useRef(null);
  const megaMenuCloseTimer = useRef(null);

  const { user, isAuthenticated, logout, initializing } = useAuth();

  console.log("NAVBAR USER:", user);

  /* Keep navigation visible while authentication initializes. */
  /* ✅ SAFE INITIALS */
  function safeInitials(name) {
    if (!name || typeof name !== "string") return "?";

    const words = name.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return "?";

    return words
      .slice(0, 2)
      .map(word => word[0].toUpperCase())
      .join("");
  }

  const avatarLetter = safeInitials(
    user?.fullName || user?.email || ""
  );

  const clearMegaMenuTimers = () => {
    window.clearTimeout(megaMenuOpenTimer.current);
    window.clearTimeout(megaMenuCloseTimer.current);
  };

  useEffect(() => () => clearMegaMenuTimers(), []);

  const openMegaMenu = (menu) => {
    setResumeMegaMenuOpen(menu === "resume");
    setTemplatesMegaMenuOpen(menu === "templates");
    setResourcesMegaMenuOpen(menu === "resources");
  };

  const scheduleMegaMenuOpen = (menu) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    clearMegaMenuTimers();
    megaMenuOpenTimer.current = window.setTimeout(() => {
      openMegaMenu(menu);
    }, 1000);
  };

  const scheduleMegaMenuClose = () => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    clearMegaMenuTimers();
    megaMenuCloseTimer.current = window.setTimeout(() => {
      openMegaMenu(null);
    }, 200);
  };

  const suppressMegaMenus = () => {
    setResumeMegaMenuSuppressed(true);
    setTemplatesMegaMenuSuppressed(true);
    setResourcesMegaMenuSuppressed(true);
    window.setTimeout(() => setResumeMegaMenuSuppressed(false), 1200);
    window.setTimeout(() => setTemplatesMegaMenuSuppressed(false), 1200);
    window.setTimeout(() => setResourcesMegaMenuSuppressed(false), 1200);
  };

  const handleLinkClick = (event) => {
    clearMegaMenuTimers();
    event?.currentTarget?.blur?.();
    setMenuOpen(false);
    setResumeMegaMenuOpen(false);
    setTemplatesMegaMenuOpen(false);
    setResourcesMegaMenuOpen(false);
    suppressMegaMenus();
  };

  const handleHomeClick = (event) => {
    event?.currentTarget?.blur?.();
    setMenuOpen(false);
    setResumeMegaMenuOpen(false);
    setTemplatesMegaMenuOpen(false);
    setResourcesMegaMenuOpen(false);
    suppressMegaMenus();

    if (
      isCvMakerFlow ||
      isAiResumeBuilderFlow ||
      isResumeBuilderFlow ||
      isCoverLetterBuilderFlow
    ) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSectionScroll = (sectionId) => {
    setMenuOpen(false);
    setResumeMegaMenuOpen(false);
    setTemplatesMegaMenuOpen(false);
    setResourcesMegaMenuOpen(false);
    suppressMegaMenus();

    let attempts = 0;

    const scrollToSection = () => {
      const target = document.getElementById(sectionId);

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        return;
      }

      attempts += 1;

      if (attempts < 40) {
        window.setTimeout(scrollToSection, 100);
      }
    };

    scrollToSection();
  };

  const handleTemplateSectionClick = (sectionId, event) => {
    handleLinkClick();

    if (location.pathname !== templatesPath) {
      return;
    }

    event.preventDefault();
    window.history.pushState(null, "", `${templatesPath}#${sectionId}`);

    let attempts = 0;

    const scrollToTemplateSection = () => {
      const target = document.getElementById(sectionId);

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

    scrollToTemplateSection();
  };

  return (
    <>
      <nav className="navbar fixed-nav">
        {/* LOGO */}
        <div className="navbar-logo">
  <Link to={homePath} className="logo-link" onClick={handleHomeClick}>
    <img
      src="/logo.png"
      alt="ResumeBuilder.pk Logo"
      className="navbar-logo-img"
    />
  </Link>
</div>

        {/* NAV LINKS */}
        <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <li
            className={`mega-menu-parent ${resumeMegaMenuOpen ? "mega-menu-open" : ""} ${resumeMegaMenuSuppressed ? "mega-menu-suppressed" : ""}`}
            onMouseEnter={() => scheduleMegaMenuOpen("resume")}
            onMouseLeave={scheduleMegaMenuClose}
          >
            <div className="mega-menu-trigger-wrap">
              <Link to={homePath} className="mega-menu-trigger" onClick={handleHomeClick}>
                Resume Builder
              </Link>
              <button
                type="button"
                className="mega-menu-toggle"
                aria-label={resumeMegaMenuOpen ? "Close Resume Builder menu" : "Open Resume Builder menu"}
                aria-expanded={resumeMegaMenuOpen}
                onClick={() => {
                  clearMegaMenuTimers();
                  setResumeMegaMenuSuppressed(false);
                  setTemplatesMegaMenuOpen(false);
                  setResourcesMegaMenuOpen(false);
                  setResumeMegaMenuOpen((open) => !open);
                }}
              >
                <FiChevronDown className="mega-menu-arrow" aria-hidden="true" />
              </button>
            </div>

            <div className="resume-mega-menu">
              <div className="resume-mega-hero">
                <span className="resume-premium-icon">
                  <FiAward aria-hidden="true" />
                </span>
                <div>
                  <p className="resume-mega-kicker">Premium resume builder</p>
                  <h3>Create a professional CV with smart guidance</h3>
                  <p>
                    Build, edit, and improve your resume with free access,
                    AI-powered suggestions, trust signals, and helpful career tools.
                  </p>
                </div>
              </div>

              <div className="resume-mega-grid">
              <button
                type="button"
                className="resume-mega-card"
                onClick={() => {
                  setShowSignup(true);
                  setMenuOpen(false);
                  setResumeMegaMenuOpen(false);
                  setTemplatesMegaMenuOpen(false);
                  setResourcesMegaMenuOpen(false);
                  setResumeMegaMenuSuppressed(true);
                  window.setTimeout(() => setResumeMegaMenuSuppressed(false), 450);
                }}
              >
                <span>
                  <FiUserPlus aria-hidden="true" />
                </span>
                <strong>Sign Up / Login</strong>
                <p>Sign up free to access templates and enjoy 100% free editing.</p>
              </button>

              <button
                type="button"
                className="resume-mega-card"
                onClick={() => handleSectionScroll("what-our-users-say")}
              >
                <span>
                  <FiMessageCircle aria-hidden="true" />
                </span>
                <strong>What our users say</strong>
                <p>Read current user reviews and build confidence before starting.</p>
              </button>

              <button
                type="button"
                className="resume-mega-card"
                onClick={() => handleSectionScroll("frequently-asked-questions")}
              >
                <span>
                  <FiHelpCircle aria-hidden="true" />
                </span>
                <strong>Frequently ask question</strong>
                <p>Get quick answers about resumes, CVs, templates, and editing.</p>
              </button>

              <Link to={featuresPath} className="resume-mega-card" onClick={handleLinkClick}>
                <span>
                  <FiSearch aria-hidden="true" />
                </span>
                <strong>Why us</strong>
                <p>Free access, unique templates, AI suggestions, and nominal pricing.</p>
              </Link>

              <Link to={templatesPath} className="resume-mega-card" onClick={handleLinkClick}>
                <span>
                  <FiFileText aria-hidden="true" />
                </span>
                <strong>Resume templates</strong>
                <p>Choose modern layouts made to impress hiring teams quickly.</p>
              </Link>

              <Link to={featuresPath} className="resume-mega-card" onClick={handleLinkClick}>
                <span>
                  <FiShield aria-hidden="true" />
                </span>
                <strong>ATS-friendly support</strong>
                <p>Create clean, readable resumes that work better for job applications.</p>
              </Link>

              <Link to={templatesPath} className="resume-mega-card resume-mega-card-wide" onClick={handleLinkClick}>
                <span>
                  <FiStar aria-hidden="true" />
                </span>
                <strong>Professional impression</strong>
                <p>Present your skills clearly and give recruiters a polished first impression.</p>
              </Link>
              </div>
            </div>
          </li>
          <li
            className={`mega-menu-parent templates-menu-parent ${templatesMegaMenuOpen ? "mega-menu-open" : ""} ${templatesMegaMenuSuppressed ? "mega-menu-suppressed" : ""}`}
            onMouseEnter={() => scheduleMegaMenuOpen("templates")}
            onMouseLeave={scheduleMegaMenuClose}
          >
            <div className="mega-menu-trigger-wrap">
              <Link to={templatesPath} className="mega-menu-trigger" onClick={handleLinkClick}>
                Templates
              </Link>
              <button
                type="button"
                className="mega-menu-toggle"
                aria-label={templatesMegaMenuOpen ? "Close Templates menu" : "Open Templates menu"}
                aria-expanded={templatesMegaMenuOpen}
                onClick={() => {
                  clearMegaMenuTimers();
                  setTemplatesMegaMenuSuppressed(false);
                  setResumeMegaMenuOpen(false);
                  setResourcesMegaMenuOpen(false);
                  setTemplatesMegaMenuOpen((open) => !open);
                }}
              >
                <FiChevronDown className="mega-menu-arrow" aria-hidden="true" />
              </button>
            </div>

            <div className="templates-mega-menu">
              <div className="templates-mega-hero">
                <span className="templates-premium-icon">
                  <FiAward aria-hidden="true" />
                </span>
                <div>
                  <p className="templates-mega-kicker">Premium template library</p>
                  <h3>AI templates built for a professional first impression</h3>
                  <p>
                    Choose smart, modern resume designs that help your CV look sharp,
                    readable, and ready for hiring teams.
                  </p>
                </div>
              </div>

              <div className="templates-mega-grid">
                <Link
                  to={`${templatesPath}#ai-templates`}
                  className="templates-mega-card"
                  onClick={(event) => handleTemplateSectionClick("ai-templates", event)}
                >
                  <span><FiCpu aria-hidden="true" /></span>
                  <strong>AI Templates</strong>
                  <p>Start with AI-friendly layouts and premium guidance for faster resume creation.</p>
                </Link>
                <Link
                  to={`${templatesPath}#modern-templates`}
                  className="templates-mega-card"
                  onClick={(event) => handleTemplateSectionClick("modern-templates", event)}
                >
                  <span><FiImage aria-hidden="true" /></span>
                  <strong>Modern Templates</strong>
                  <p>Unique designs with QR code, profile image, clean sections, and polished spacing.</p>
                </Link>
                <Link
                  to={`${templatesPath}#modern-templates`}
                  className="templates-mega-card"
                  onClick={(event) => handleTemplateSectionClick("modern-templates", event)}
                >
                  <span><FiLayers aria-hidden="true" /></span>
                  <strong>Job Specific Templates</strong>
                  <p>Pick resume styles shaped for different industries, roles, and career levels.</p>
                </Link>
                <Link to={templatesPath} className="templates-mega-card" onClick={handleLinkClick}>
                  <span><FiDownload aria-hidden="true" /></span>
                  <strong>PDF Download</strong>
                  <p>Prepare templates for clean PDF export that keeps formatting consistent.</p>
                </Link>
                <button
                  type="button"
                  className="templates-mega-card"
                  onClick={() => {
                    setShowSignup(true);
                    setMenuOpen(false);
                    setResumeMegaMenuOpen(false);
                    setTemplatesMegaMenuOpen(false);
                    setResourcesMegaMenuOpen(false);
                    setTemplatesMegaMenuSuppressed(true);
                    window.setTimeout(() => setTemplatesMegaMenuSuppressed(false), 450);
                  }}
                >
                  <span><FiEdit3 aria-hidden="true" /></span>
                  <strong>Free Editing Access</strong>
                  <p>Edit templates freely and adjust your content before finalizing your resume.</p>
                </button>
                <Link to="/pricing" className="templates-mega-card" onClick={handleLinkClick}>
                  <span><FiDollarSign aria-hidden="true" /></span>
                  <strong>Competitive Prices</strong>
                  <p>Get premium resume support with market competitive pricing.</p>
                </Link>
                <Link to={featuresPath} className="templates-mega-card" onClick={handleLinkClick}>
                  <span><FiTarget aria-hidden="true" /></span>
                  <strong>Search Suitable Jobs</strong>
                  <p>Use a focused CV style that helps match your strengths to suitable job paths.</p>
                </Link>
                <Link to={templatesPath} className="templates-mega-card" onClick={handleLinkClick}>
                  <span><FiUserCheck aria-hidden="true" /></span>
                  <strong>Professional Look</strong>
                  <p>Drop a confident impression on the hiring person with a clean CV presentation.</p>
                </Link>
                <Link to={templatesPath} className="templates-mega-card templates-mega-card-wide" onClick={handleLinkClick}>
                  <span><FiClock aria-hidden="true" /></span>
                  <strong>Interview Call Faster</strong>
                  <p>Our templates help present your skills clearly, increasing your chance to get interview calls in a short time.</p>
                </Link>
              </div>
            </div>
          </li>
          <li><Link to={coverLetterPath} onClick={handleLinkClick}>Cover Letter</Link></li>
          <li><Link to={policiesPath} onClick={handleLinkClick}>Policies</Link></li>
          {/* Pricing is hidden from the navbar. Restore this line to show it again. */}
          <li><Link to="/pricing" onClick={handleLinkClick}>Pricing</Link></li>
          <li
            className={`mega-menu-parent resources-menu-parent ${resourcesMegaMenuOpen ? "mega-menu-open" : ""} ${resourcesMegaMenuSuppressed ? "mega-menu-suppressed" : ""}`}
            onMouseEnter={() => scheduleMegaMenuOpen("resources")}
            onMouseLeave={scheduleMegaMenuClose}
          >
            <div className="mega-menu-trigger-wrap">
              <Link to={contentCategoriesPath} className="mega-menu-trigger" onClick={handleLinkClick}>
                Resources
              </Link>
              <button
                type="button"
                className="mega-menu-toggle"
                aria-label={resourcesMegaMenuOpen ? "Close Resources menu" : "Open Resources menu"}
                aria-expanded={resourcesMegaMenuOpen}
                onClick={() => {
                  clearMegaMenuTimers();
                  setResourcesMegaMenuSuppressed(false);
                  setResumeMegaMenuOpen(false);
                  setTemplatesMegaMenuOpen(false);
                  setResourcesMegaMenuOpen((open) => !open);
                }}
              >
                <FiChevronDown className="mega-menu-arrow" aria-hidden="true" />
              </button>
            </div>

            <div className="resources-mega-menu">
              <div className="resources-menu-section resources-menu-main">
                <div className="resources-menu-heading-row">
                  <h3>Resources</h3>
                  <Link to={contentCategoriesPath} onClick={handleLinkClick}>View all</Link>
                </div>
                <Link to={`${blogPath}#videos`} className="resources-feature-link" onClick={handleLinkClick}>
                  <span className="resources-feature-icon resources-feature-video"><FiPlayCircle aria-hidden="true" /></span>
                  <div>
                    <strong>Videos</strong>
                    <p>Video guides for better resumes and interview prep.</p>
                  </div>
                </Link>
                <Link to={`${blogPath}#tutorials`} className="resources-feature-link" onClick={handleLinkClick}>
                  <span className="resources-feature-icon resources-feature-tutorial"><FiBookOpen aria-hidden="true" /></span>
                  <div>
                    <strong>Tutorials</strong>
                    <p>Step-by-step lessons for CV writing and ATS formatting.</p>
                  </div>
                </Link>
              </div>

              <div className="resources-menu-section resources-menu-categories">
                <div className="resources-menu-heading-row">
                  <h3>Content & Categories</h3>
                </div>
                <div className="resources-category-list">
                  <Link to={resumeGuidesPath} onClick={handleLinkClick}>Resume Guides</Link>
                  <Link to={resumeExamplesPath} onClick={handleLinkClick}>Resume Examples</Link>
                  <Link to={cvMakerGuidesPath} onClick={handleLinkClick}>CV Maker Guides</Link>
                  <Link to={careerAdvicePath} onClick={handleLinkClick}>Career Advice</Link>
                  <Link to={internationalCareerPath} onClick={handleLinkClick}>International Careers</Link>
                  <Link to={coverLetterGuidesPath} onClick={handleLinkClick}>Cover Letter</Link>
                </div>
              </div>

              <div className="resources-menu-section resources-menu-latest">
                <div className="resources-menu-heading-row">
                  <h3>Latest</h3>
                </div>
                <Link to="/content-categories/resume-guides/best-cv-format-for-freshers-in-pakistan-2026" className="resources-latest-card" onClick={handleLinkClick}>
                  <span className="resources-latest-art" aria-hidden="true">
                    <img src="/images/resources-career-clarity.png" alt="" loading="lazy" />
                  </span>
                  <small>Resume Tips • 13 min read</small>
                  <strong>Best CV Format for Freshers (2026 Guide)</strong>
                  <p>Learn the clean format fresh graduates need for a stronger first CV.</p>
                </Link>
                <div className="resources-trust-row">
                  <span><FiStar aria-hidden="true" /></span>
                  <p>Fresh guides for smarter applications.</p>
                </div>
              </div>
            </div>
          </li>
          <li><Link to={contactPath} onClick={handleLinkClick}>Contact</Link></li>


          {/* MOBILE AUTH */}
          <li className="mobile-auth">
            {initializing ? (
              <button className="mobile-signin-btn" type="button" disabled>
                Checking session...
              </button>
            ) : !isAuthenticated ? (
              <button
                className="mobile-signin-btn"
                onClick={() => {
                  setShowSignup(true);
                  setMenuOpen(false);
                  setResumeMegaMenuOpen(false);
                  setTemplatesMegaMenuOpen(false);
                  setResourcesMegaMenuOpen(false);
                }}
              >
                Sign In
              </button>
            ) : (
              <>
                <div
                  className="mobile-avatar"
                  style={{
                    background: "#111",
                    color: "#fff",
                    fontWeight: "700",
                  }}
                >
                  {avatarLetter}
                </div>
                <button
                  className="mobile-logout-btn"
                  onClick={() => {
                    logout();
                    setMenuOpen(false);
                    setResumeMegaMenuOpen(false);
                    setTemplatesMegaMenuOpen(false);
                    setResourcesMegaMenuOpen(false);
                  }}
                >
                  <FiLogOut size={16} />
                  Logout
                </button>
              </>
            )}
          </li>
        </ul>

        {/* HAMBURGER */}
        <div
          className="hamburger"
          onClick={() => {
            setMenuOpen((open) => {
              if (open) {
                setResumeMegaMenuOpen(false);
                setTemplatesMegaMenuOpen(false);
                setResourcesMegaMenuOpen(false);
              }
              return !open;
            });
          }}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        {/* RIGHT AVATAR */}
        {!menuOpen && (
          <div className="avatar-wrapper">
            <div
              className={`avatar-circle ${!isAuthenticated ? "guest" : ""} ${initializing ? "initializing" : ""}`}
              aria-busy={initializing}
              aria-label={initializing ? "Checking account session" : "Account menu"}
              style={{
                backgroundColor: "#111",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "700",
                fontSize: "14px",
              }}
              onClick={() => {
                if (initializing) return;
                if (!isAuthenticated) setShowSignup(true);
                else setShowMenu(p => !p);
              }}
            >
              {isAuthenticated ? avatarLetter : <span className="live-ring" />}
            </div>

            {isAuthenticated && showMenu && (
              <div className="avatar-dropdown">
                <button
                  className="avatar-logout-btn"
                  onClick={() => {
                    logout();
                    setShowMenu(false);
                  }}
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        )}
      </nav>

      {showSignup && <SignupModal onClose={() => setShowSignup(false)} />}
    </>
  );
}

