import React, { useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiBriefcase,
  FiCheckCircle,
  FiFileText,
  FiGlobe,
  FiMapPin,
  FiNavigation,
} from "react-icons/fi";
import "../resume-guides/ResumeGuide.css";

const internationalGuides = [
  {
    id: "dubai",
    tabTitle: "Dubai",
    tabNote: "UAE jobs",
    title: "How to Create a CV for Jobs in Dubai",
    slug: "how-to-create-a-cv-for-jobs-in-dubai",
    category: "UAE Careers",
    icon: FiNavigation,
    summary:
      "Prepare a Dubai-focused CV with clear experience, target role, UAE-ready keywords, visa-friendly details, and recruiter-friendly formatting.",
    outcomes: ["Show Gulf fit", "Use clear keywords", "Target UAE roles"],
  },
  {
    id: "saudi-arabia",
    tabTitle: "Saudi",
    tabNote: "KSA jobs",
    title: "How to Create a CV for Jobs in Saudi Arabia",
    slug: "how-to-create-a-cv-for-jobs-in-saudi-arabia",
    category: "Saudi Careers",
    icon: FiMapPin,
    summary:
      "Build a Saudi Arabia CV that highlights role fit, industry experience, certifications, project exposure, and practical work history.",
    outcomes: ["Formal structure", "Industry focus", "Certification clarity"],
  },
  {
    id: "qatar",
    tabTitle: "Qatar",
    tabNote: "Doha roles",
    title: "How to Create a CV for Jobs in Qatar",
    slug: "how-to-create-a-cv-for-jobs-in-qatar",
    category: "Qatar Careers",
    icon: FiBriefcase,
    summary:
      "Create a Qatar-ready CV for corporate, construction, healthcare, hospitality, education, and service-sector applications.",
    outcomes: ["Match sectors", "Show documents", "Keep CV concise"],
  },
  {
    id: "canada",
    tabTitle: "Canada",
    tabNote: "Global format",
    title: "How to Create a CV for Jobs in Canada",
    slug: "how-to-create-a-cv-for-jobs-in-canada",
    category: "Canada Careers",
    icon: FiGlobe,
    summary:
      "Understand Canada-style resume expectations, cleaner personal details, achievement-focused bullets, and ATS-friendly formatting.",
    outcomes: ["Canada format", "Achievement bullets", "ATS-ready layout"],
  },
];

const internationalStats = [
  ["4", "Country guides"],
  ["2026", "Overseas focus"],
  ["Global", "CV strategy"],
];

export default function InternationalCareer() {
  const [activeGuideId, setActiveGuideId] = useState(internationalGuides[0].id);
  const activePanelRef = useRef(null);
  const activeGuide = useMemo(
    () => internationalGuides.find((guide) => guide.id === activeGuideId) || internationalGuides[0],
    [activeGuideId]
  );
  const ActiveIcon = activeGuide.icon;

  const bringActivePanelIntoView = () => {
    window.setTimeout(() => {
      const panel = activePanelRef.current;
      if (!panel) return;

      const navbarHeight =
        document.querySelector(".navbar")?.getBoundingClientRect().height || 70;
      const tabsHeight =
        document.querySelector(".rg-top-tabs")?.getBoundingClientRect().height || 0;
      const panelTop = panel.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: Math.max(0, panelTop - navbarHeight - tabsHeight - 14),
        behavior: "smooth",
      });
    }, 0);
  };

  const handleTabClick = (guideId) => {
    setActiveGuideId(guideId);
    bringActivePanelIntoView();
  };

  return (
    <main className="rg-page ic-page">
      <Helmet>
        <title>International Career | Resume Builder</title>
        <meta
          name="description"
          content="Explore international career CV guides for Dubai, Saudi Arabia, Qatar, and Canada job applications."
        />
      </Helmet>

      <section className="rg-top-tabs">
        <nav className="rg-tabs ic-tabs" aria-label="International career topics">
          {internationalGuides.map((guide) => {
            const Icon = guide.icon;
            const isActive = activeGuide.id === guide.id;

            return (
              <button
                type="button"
                className={`rg-tab ${isActive ? "rg-tab-active" : ""}`}
                key={guide.id}
                onClick={() => handleTabClick(guide.id)}
                aria-pressed={isActive}
              >
                <Icon aria-hidden="true" />
                <span>{guide.tabTitle}</span>
                <small>{guide.tabNote}</small>
              </button>
            );
          })}
        </nav>
      </section>

      <section className="rg-hero">
        <div className="rg-hero-copy">
          <p className="rg-eyebrow">Resume Builder Library</p>
          <h1>International Career</h1>
          <p>
            Prepare overseas job applications with country-specific CV guidance
            for Dubai, Saudi Arabia, Qatar, and Canada.
          </p>
          <div className="rg-stats">
            {internationalStats.map(([value, label]) => (
              <span key={label}>
                <strong>{value}</strong>
                {label}
              </span>
            ))}
          </div>
        </div>
        <figure className="rg-hero-image">
          <img src="/images/content-career-pathway.png" alt="International career pathway illustration" />
        </figure>
      </section>

      <section className="rg-shell">
        <section className="rg-active-panel" ref={activePanelRef}>
          <div className="rg-panel-copy">
            <span className="rg-panel-badge">
              <ActiveIcon aria-hidden="true" />
              {activeGuide.category}
            </span>
            <h2>{activeGuide.title}</h2>
            <p>{activeGuide.summary}</p>
            <div className="rg-outcomes">
              {activeGuide.outcomes.map((outcome) => (
                <span key={outcome}>
                  <FiCheckCircle aria-hidden="true" />
                  {outcome}
                </span>
              ))}
            </div>
            <div className="rg-panel-actions">
              <Link to={`/content-categories/international-career/${activeGuide.slug}`} className="rg-primary-link">
                Read Full Guide
                <FiArrowRight aria-hidden="true" />
              </Link>
              <span>13 min read</span>
            </div>
          </div>
          <figure className="rg-panel-image">
            <img src="/images/content-career-pathway.png" alt="" />
          </figure>
        </section>

        <section className="rg-learning-path" aria-labelledby="international-career-articles-title">
          <div>
            <p className="rg-eyebrow">International Career Library</p>
            <h2 id="international-career-articles-title">Explore All Articles</h2>
          </div>
          <nav aria-label="All international career articles">
            <ul
              style={{
                listStyle: "none",
                margin: "24px 0 0",
                padding: 0,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                gap: "12px",
              }}
            >
              {internationalGuides
                .filter((guide) => guide.slug !== activeGuide.slug)
                .map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      to={`/content-categories/international-career/${guide.slug}`}
                      style={{
                        display: "block",
                        minHeight: "48px",
                        padding: "12px 14px",
                        border: "1px solid #e6edf7",
                        borderRadius: "12px",
                        background: "#f9fcff",
                        color: "#1646c8",
                        fontWeight: 750,
                        lineHeight: 1.4,
                        textDecoration: "underline",
                      }}
                    >
                      {guide.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </section>

        <section className="rg-learning-path">
          <div>
            <p className="rg-eyebrow">Suggested Path</p>
            <h2>Build your overseas application in stages</h2>
          </div>
          <div className="rg-path-grid">
            <article>
              <span>01</span>
              <h3>Choose the country</h3>
              <p>Start with the destination so your CV format, details, and wording fit local expectations.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Match the role</h3>
              <p>Adjust your summary, skills, certifications, and experience to the job market and industry.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Prepare documents</h3>
              <p>Keep certificates, experience letters, portfolio links, and contact details consistent.</p>
            </article>
          </div>
          <div className="rg-panel-actions" style={{ marginTop: "28px" }}>
            <Link to="/content-categories/career-advice" className="rg-primary-link">
              Career Advice
              <FiArrowRight aria-hidden="true" />
            </Link>
            <Link to="/content-categories/resume-guides" className="rg-primary-link">
              Resume Guides
              <FiFileText aria-hidden="true" />
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}
