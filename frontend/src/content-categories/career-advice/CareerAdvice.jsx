import React, { useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiBriefcase,
  FiCheckCircle,
  FiClipboard,
  FiClock,
  FiGlobe,
  FiHome,
  FiRefreshCw,
  FiTarget,
  FiTrendingUp,
  FiUserCheck,
} from "react-icons/fi";
import "../resume-guides/ResumeGuide.css";

const careerAdviceGuides = [
  {
    id: "first-cv",
    tabTitle: "First CV",
    tabNote: "Graduate",
    title: "How to Create Your First CV After Graduation",
    slug: "how-to-create-your-first-cv-after-graduation",
    category: "First Job",
    readTime: "Coming soon",
    icon: FiUserCheck,
    summary:
      "Learn how fresh graduates can turn education, projects, internships, skills, and achievements into a confident first CV.",
    outcomes: ["Use education well", "Add projects", "Apply with confidence"],
  },
  {
    id: "career-change",
    tabTitle: "Change",
    tabNote: "Transfer skills",
    title: "Career Change CV: How to Highlight Transferable Skills",
    slug: "career-change-cv-how-to-highlight-transferable-skills",
    category: "Career Change",
    readTime: "Coming soon",
    icon: FiRefreshCw,
    summary:
      "Show employers how your previous experience, soft skills, tools, achievements, and industry exposure can support a new career direction.",
    outcomes: ["Reframe experience", "Show transferable skills", "Target new roles"],
  },
  {
    id: "career-break",
    tabTitle: "Career Break",
    tabNote: "Return",
    title: "How to Write a CV After a Career Break",
    slug: "how-to-write-a-cv-after-a-career-break",
    category: "Return to Work",
    readTime: "Coming soon",
    icon: FiClock,
    summary:
      "Build a practical CV after a career break by focusing on updated skills, relevant experience, learning, freelance work, and readiness.",
    outcomes: ["Handle gaps", "Show readiness", "Update skills"],
  },
  {
    id: "new-application",
    tabTitle: "Update CV",
    tabNote: "New job",
    title: "How to Update Your CV for a New Job Application",
    slug: "how-to-update-your-cv-for-a-new-job-application",
    category: "Job Application",
    readTime: "Coming soon",
    icon: FiClipboard,
    summary:
      "Use a simple update process to tailor your summary, skills, achievements, keywords, and file format before every serious application.",
    outcomes: ["Tailor faster", "Improve keywords", "Review before sending"],
  },
  {
    id: "internship",
    tabTitle: "Internship",
    tabNote: "Students",
    title: "How to Create a CV for an Internship",
    slug: "how-to-create-a-cv-for-an-internship",
    category: "Internship",
    readTime: "Coming soon",
    icon: FiTarget,
    summary:
      "Create an internship CV that highlights education, coursework, student projects, volunteering, technical tools, and learning potential.",
    outcomes: ["Show potential", "Use coursework", "Add projects"],
  },
  {
    id: "remote-jobs",
    tabTitle: "Remote",
    tabNote: "Online jobs",
    title: "How to Create a CV for Remote Jobs",
    slug: "how-to-create-a-cv-for-remote-jobs",
    category: "Remote Work",
    readTime: "Coming soon",
    icon: FiGlobe,
    summary:
      "Present remote-ready skills such as communication, self-management, tools, documentation, time zones, and online collaboration.",
    outcomes: ["Show remote skills", "List tools", "Build trust"],
  },
  {
    id: "government-job",
    tabTitle: "Govt Job",
    tabNote: "Public sector",
    title: "Government Job CV Guide",
    slug: "government-job-cv-guide",
    category: "Government Jobs",
    readTime: "Coming soon",
    icon: FiHome,
    summary:
      "Prepare a government job CV with clear education, documents, eligibility details, experience, skills, and formal presentation.",
    outcomes: ["Use formal format", "Show eligibility", "Organize documents"],
  },
  {
    id: "private-job",
    tabTitle: "Private Job",
    tabNote: "Companies",
    title: "Private Job CV Guide",
    slug: "private-job-cv-guide",
    category: "Private Sector",
    readTime: "Coming soon",
    icon: FiBriefcase,
    summary:
      "Create a private-sector CV focused on skills, achievements, role fit, keywords, experience, and a clean recruiter-friendly layout.",
    outcomes: ["Show role fit", "Lead with skills", "Use achievements"],
  },
];

const careerStats = [
  ["8", "Career guides"],
  ["2026", "Application focus"],
  ["Jobs", "Stage-specific"],
];

export default function CareerAdvice() {
  const [activeGuideId, setActiveGuideId] = useState(careerAdviceGuides[0].id);
  const activePanelRef = useRef(null);
  const activeGuide = useMemo(
    () => careerAdviceGuides.find((guide) => guide.id === activeGuideId) || careerAdviceGuides[0],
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
    <main className="rg-page ca-page">
      <Helmet>
        <title>Career Advice | Resume Builder</title>
        <meta
          name="description"
          content="Explore career advice guides for first CVs, career changes, career breaks, internships, remote jobs, government jobs, and private job applications."
        />
      </Helmet>

      <section className="rg-top-tabs">
        <nav className="rg-tabs ca-tabs" aria-label="Career advice topics">
          {careerAdviceGuides.map((guide) => {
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
          <h1>Career Advice</h1>
          <p>
            Get practical guidance for every career stage, from your first CV
            after graduation to career changes, remote jobs, internships, and
            formal job applications.
          </p>
          <div className="rg-stats">
            {careerStats.map(([value, label]) => (
              <span key={label}>
                <strong>{value}</strong>
                {label}
              </span>
            ))}
          </div>
        </div>
        <figure className="rg-hero-image">
          <img src="/images/content-career-pathway.png" alt="Career pathway illustration" />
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
              <Link to={`/content-categories/career-advice/${activeGuide.slug}`} className="rg-primary-link">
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

        <section className="rg-learning-path" aria-labelledby="career-advice-articles-title">
          <div>
            <p className="rg-eyebrow">Career Advice Library</p>
            <h2 id="career-advice-articles-title">Explore All Articles</h2>
          </div>
          <nav aria-label="All career advice articles">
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
              {careerAdviceGuides
                .filter((guide) => guide.slug !== activeGuide.slug)
                .map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      to={`/content-categories/career-advice/${guide.slug}`}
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
            <h2>Choose advice based on your next move</h2>
          </div>
          <div className="rg-path-grid">
            <article>
              <span>01</span>
              <h3>Define your stage</h3>
              <p>Fresh graduate, returning professional, career changer, intern, or remote applicant.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Shape the CV story</h3>
              <p>Connect your education, experience, skills, and goals to the role you want.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Apply with focus</h3>
              <p>Tailor the CV, update keywords, and check every detail before sending.</p>
            </article>
          </div>
          <div className="rg-panel-actions" style={{ marginTop: "28px" }}>
            <Link to="/content-categories/resume-guides" className="rg-primary-link">
              Resume Guides
              <FiArrowRight aria-hidden="true" />
            </Link>
            <Link to="/content-categories" className="rg-primary-link">
              Back to Resources
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}
