import React, { useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiEdit3,
  FiFileText,
  FiHelpCircle,
  FiLayers,
  FiPenTool,
  FiSliders,
  FiStar,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";
import "../resume-guides/ResumeGuide.css";

const cvMakerGuides = [
  {
    id: "free-cv-maker",
    tabTitle: "Free CV",
    tabNote: "Online maker",
    title: "Free CV Maker Online: Create a Professional CV in Minutes",
    slug: "free-cv-maker-online-create-a-professional-cv-in-minutes",
    category: "CV Maker",
    readTime: "12 min read",
    icon: FiPenTool,
    summary:
      "Learn how an online CV maker helps you choose a clean template, write each section, edit details, and download a professional CV quickly.",
    outcomes: ["Create faster", "Use guided sections", "Download clean CVs"],
  },
  {
    id: "online-vs-word",
    tabTitle: "CV vs Word",
    tabNote: "Comparison",
    title: "Online CV Maker vs Microsoft Word",
    slug: "online-cv-maker-vs-microsoft-word",
    category: "Comparison",
    readTime: "12 min read",
    icon: FiLayers,
    summary:
      "Compare online CV builders with Microsoft Word for formatting control, speed, ATS readability, template quality, and editing convenience.",
    outcomes: ["Compare options", "Avoid formatting issues", "Pick the right tool"],
  },
  {
    id: "why-online",
    tabTitle: "Why Online",
    tabNote: "Manual vs tool",
    title: "Why Use an Online CV Maker Instead of Creating a CV Manually?",
    slug: "why-use-an-online-cv-maker-instead-of-creating-a-cv-manually",
    category: "Workflow",
    readTime: "12 min read",
    icon: FiZap,
    summary:
      "Understand why job seekers use guided CV tools to save time, reduce layout mistakes, and create more consistent applications.",
    outcomes: ["Save time", "Reduce errors", "Improve consistency"],
  },
  {
    id: "ai-time",
    tabTitle: "AI CV",
    tabNote: "Saves time",
    title: "How an AI CV Maker Saves Time for Job Seekers",
    slug: "how-an-ai-cv-maker-saves-time-for-job-seekers",
    category: "AI Help",
    readTime: "12 min read",
    icon: FiClock,
    summary:
      "Explore how AI assistance can help draft summaries, suggest skills, improve wording, and speed up CV editing without replacing human review.",
    outcomes: ["Draft faster", "Improve wording", "Edit with control"],
  },
  {
    id: "features",
    tabTitle: "Features",
    tabNote: "Top 10",
    title: "10 Features to Look for in a Professional CV Maker",
    slug: "features-to-look-for-in-a-professional-cv-maker",
    category: "Features",
    readTime: "12 min read",
    icon: FiSliders,
    summary:
      "Review the most useful CV maker features: ATS-friendly templates, section editing, export quality, mobile support, privacy, and easy updates.",
    outcomes: ["Know features", "Judge quality", "Choose smarter"],
  },
  {
    id: "interviews",
    tabTitle: "Interviews",
    tabNote: "More calls",
    title: "Can a CV Maker Help You Get More Interviews?",
    slug: "can-a-cv-maker-help-you-get-more-interviews",
    category: "Applications",
    readTime: "12 min read",
    icon: FiTrendingUp,
    summary:
      "Learn where a CV maker can improve interview chances and where your own content, job targeting, and achievements still matter most.",
    outcomes: ["Improve clarity", "Target better", "Apply confidently"],
  },
  {
    id: "edit-cv",
    tabTitle: "Edit CV",
    tabNote: "After create",
    title: "How to Edit Your CV After Creating It Online",
    slug: "how-to-edit-your-cv-after-creating-it-online",
    category: "Editing",
    readTime: "12 min read",
    icon: FiEdit3,
    summary:
      "Use a practical editing process for updating your summary, skills, experience, design, file name, and job-specific keywords.",
    outcomes: ["Update sections", "Customize per job", "Review before sending"],
  },
  {
    id: "design-trends",
    tabTitle: "Design",
    tabNote: "2026 trends",
    title: "CV Design Trends for 2026",
    slug: "cv-design-trends-for-2026",
    category: "Design",
    readTime: "12 min read",
    icon: FiStar,
    summary:
      "See which CV design trends are useful in 2026: cleaner layouts, restrained color, readable spacing, ATS-friendly sections, and role-focused hierarchy.",
    outcomes: ["Modernize layout", "Keep readable", "Avoid over-design"],
  },
  {
    id: "faq",
    tabTitle: "FAQ",
    tabNote: "Questions",
    title: "Common CV Questions Answered (Complete FAQ Guide)",
    slug: "common-cv-questions-answered-complete-faq-guide",
    category: "FAQ",
    readTime: "12 min read",
    icon: FiHelpCircle,
    summary:
      "Get simple answers to common CV questions about length, format, photos, PDF downloads, ATS, templates, and job-specific editing.",
    outcomes: ["Answer doubts", "Fix basics", "Apply with clarity"],
  },
  {
    id: "students",
    tabTitle: "Students",
    tabNote: "No exp.",
    title: "Best CV for Students With No Experience",
    slug: "best-cv-for-students-with-no-experience",
    category: "Students",
    readTime: "12 min read",
    icon: FiFileText,
    summary:
      "Learn how students can build a credible CV using education, projects, coursework, skills, volunteering, internships, and achievements.",
    outcomes: ["Use projects", "Show skills", "Build first CV"],
  },
];

const guideStats = [
  ["10", "CV maker guides"],
  ["2026", "Design direction"],
  ["AI", "Faster editing"],
];

export default function CvMakerGuides() {
  const guideBasePath = "/content-categories/cv-maker-guides";
  const [activeGuideId, setActiveGuideId] = useState(cvMakerGuides[0].id);
  const activePanelRef = useRef(null);
  const activeGuide = useMemo(
    () => cvMakerGuides.find((guide) => guide.id === activeGuideId) || cvMakerGuides[0],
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
    <main className="rg-page cmg-page">
      <Helmet>
        <title>CV Maker Guides | Resume Builder</title>
        <meta
          name="description"
          content="Explore CV maker guides for online CV creation, AI CV makers, editing, design trends, student CVs, and professional CV maker features."
        />
      </Helmet>

      <section className="rg-top-tabs">
        <nav className="rg-tabs cmg-tabs" aria-label="CV maker guide topics">
          {cvMakerGuides.map((guide) => {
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
          <h1>CV Maker Guides</h1>
          <p>
            Learn how to use online CV tools, templates, AI assistance, editing
            workflows, and design choices to build a stronger professional CV.
          </p>
          <div className="rg-stats">
            {guideStats.map(([value, label]) => (
              <span key={label}>
                <strong>{value}</strong>
                {label}
              </span>
            ))}
          </div>
        </div>
        <figure className="rg-hero-image">
          <img src="/images/content-cv-maker-workspace.png" alt="Online CV maker workspace illustration" />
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
              <Link to={`${guideBasePath}/${activeGuide.slug}`} className="rg-primary-link">
                Read full guide
                <FiArrowRight aria-hidden="true" />
              </Link>
              <span>{activeGuide.readTime}</span>
            </div>
          </div>
          <figure className="rg-panel-image">
            <img src="/images/content-cv-maker-workspace.png" alt="" />
          </figure>
        </section>

        <section className="rg-learning-path" aria-labelledby="cv-maker-guides-articles-title">
          <div>
            <p className="rg-eyebrow">CV Maker Guide Library</p>
            <h2 id="cv-maker-guides-articles-title">Explore All Articles</h2>
          </div>
          <nav aria-label="All CV maker guide articles">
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
              {cvMakerGuides
                .filter((guide) => guide.slug !== activeGuide.slug)
                .map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      to={`${guideBasePath}/${guide.slug}`}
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
            <h2>Use the CV maker guides from setup to final edit</h2>
          </div>
          <div className="rg-path-grid">
            <article>
              <span>01</span>
              <h3>Choose the tool</h3>
              <p>Compare online CV makers, Word documents, templates, and AI support.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Create the first draft</h3>
              <p>Use guided sections, professional layouts, and role-focused content.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Edit before applying</h3>
              <p>Refine keywords, spacing, file format, design, and job-specific wording.</p>
            </article>
          </div>
          <div className="rg-panel-actions" style={{ marginTop: "28px" }}>
            <Link to="/cv-maker" className="rg-primary-link">
              Open CV Maker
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

