import React, { useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheckCircle,
  FiFileText,
  FiLayers,
  FiSearch,
  FiShield,
  FiTarget,
  FiTrendingUp,
} from "react-icons/fi";
import "./ResumeGuide.css";

const resumeGuides = [
  {
    id: "cv-format",
    tabTitle: "CV Format",
    tabNote: "Freshers guide",
    title: "Best CV Format for Freshers (2026 Guide)",
    slug: "best-cv-format-for-freshers-in-pakistan-2026",
    category: "Foundation",
    readTime: "13 min read",
    icon: FiFileText,
    summary:
      "Start with the right format for a first CV. This guide helps fresh graduates choose a clean structure, avoid heavy layouts, and present education, skills, projects, internships, and achievements clearly.",
    outcomes: ["Choose a fresher-friendly CV structure", "Arrange education, skills, and projects", "Avoid design mistakes that weaken readability"],
  },
  {
    id: "ats-friendly",
    tabTitle: "ATS Resume",
    tabNote: "Readable format",
    title: "How to Make an ATS Friendly Resume",
    slug: "how-to-make-ats-friendly-resume-in-pakistan-2026",
    category: "ATS",
    readTime: "8 min read",
    icon: FiShield,
    summary:
      "Learn how applicant tracking systems scan resumes and how to create a simple, keyword-aware, recruiter-friendly document without over-designing it.",
    outcomes: ["Use simple headings and formatting", "Add keywords naturally", "Keep the resume machine-readable"],
  },
  {
    id: "work-experience",
    tabTitle: "Experience",
    tabNote: "Work history",
    title: "How to Write Work Experience on a Resume",
    slug: "how-to-write-work-experience-on-a-resume",
    category: "Writing",
    readTime: "10 min read",
    icon: FiLayers,
    summary:
      "Turn job duties into strong experience bullets. This guide shows how to explain responsibilities, achievements, tools, results, and promotions in a way employers can scan quickly.",
    outcomes: ["Write stronger bullet points", "Show measurable outcomes", "Match experience to the target role"],
  },
  {
    id: "resume-skills",
    tabTitle: "Skills",
    tabNote: "2026 keywords",
    title: "Best Skills for a Resume in 2026",
    slug: "best-skills-for-a-resume-2026",
    category: "Skills",
    readTime: "9 min read",
    icon: FiTarget,
    summary:
      "Choose skills that support the job you want. Learn how to balance technical skills, soft skills, tools, languages, and job-specific keywords.",
    outcomes: ["Pick relevant hard and soft skills", "Avoid generic skill lists", "Align skills with job descriptions"],
  },
  {
    id: "professional-summary",
    tabTitle: "Summary",
    tabNote: "Profile intro",
    title: "How to Write a Professional Summary",
    slug: "how-to-write-a-professional-summary",
    category: "Profile",
    readTime: "7 min read",
    icon: FiTrendingUp,
    summary:
      "Write a short opening section that explains your value clearly. This guide helps you summarize experience, strengths, career direction, and role fit in a few polished lines.",
    outcomes: ["Create a clear profile snapshot", "Avoid weak objective statements", "Lead with role-relevant value"],
  },
  {
    id: "ats-guide",
    tabTitle: "ATS Guide",
    tabNote: "Full system",
    title: "ATS Resume Guide",
    slug: "ats-resume-guide",
    category: "ATS",
    readTime: "11 min read",
    icon: FiSearch,
    summary:
      "Go deeper into ATS strategy: structure, keyword placement, file formats, section headings, and the practical balance between software screening and human recruiters.",
    outcomes: ["Understand ATS screening basics", "Optimize important resume sections", "Prepare a recruiter-friendly final file"],
  },
  {
    id: "mistakes",
    tabTitle: "Mistakes",
    tabNote: "Avoid errors",
    title: "Resume Mistakes to Avoid",
    slug: "resume-mistakes-to-avoid",
    category: "Checklist",
    readTime: "8 min read",
    icon: FiCheckCircle,
    summary:
      "Spot common resume problems before they cost you interviews. Review layout, spelling, irrelevant details, weak bullets, missing keywords, and overlong content.",
    outcomes: ["Fix weak formatting", "Remove irrelevant information", "Improve recruiter scan time"],
  },
  {
    id: "achievements",
    tabTitle: "Achievements",
    tabNote: "Impact proof",
    title: "How to Write Achievements on a Resume",
    slug: "how-to-write-achievements-on-a-resume",
    category: "Writing",
    readTime: "9 min read",
    icon: FiTrendingUp,
    summary:
      "Achievements make a resume stronger than a list of duties. Learn how to write proof-driven bullets using numbers, outcomes, improvements, and clear action verbs.",
    outcomes: ["Turn duties into impact", "Use numbers and outcomes", "Show value without exaggeration"],
  },
  {
    id: "one-two-page",
    tabTitle: "Length",
    tabNote: "1 or 2 pages",
    title: "One Page vs Two Page Resume",
    slug: "one-page-vs-two-page-resume",
    category: "Structure",
    readTime: "7 min read",
    icon: FiFileText,
    summary:
      "Decide the right resume length based on your experience level, industry, job target, and content quality. Learn when one page is enough and when two pages make sense.",
    outcomes: ["Choose the right resume length", "Prioritize important content", "Avoid cramped or padded resumes"],
  },
  {
    id: "checklist",
    tabTitle: "Checklist",
    tabNote: "Before apply",
    title: "Resume Checklist Before Applying",
    slug: "resume-checklist-before-applying",
    category: "Review",
    readTime: "8 min read",
    icon: FiCheckCircle,
    summary:
      "Use this final review before sending your resume. Check contact details, formatting, keywords, bullet strength, file type, spelling, and role alignment.",
    outcomes: ["Review the resume before sending", "Catch small errors", "Improve application confidence"],
  },
  {
    id: "ats-keywords",
    tabTitle: "Keywords",
    tabNote: "ATS terms",
    title: "ATS Keywords for Resumes",
    slug: "ats-keywords-for-resumes",
    category: "ATS",
    readTime: "10 min read",
    icon: FiSearch,
    summary:
      "Understand how to identify the right keywords from job descriptions and include them naturally in your summary, skills, experience, education, and projects.",
    outcomes: ["Find job-specific keywords", "Place keywords naturally", "Avoid keyword stuffing"],
  },
  {
    id: "resume-vs-cv",
    tabTitle: "Resume vs CV",
    tabNote: "Pakistan guide",
    title: "Resume vs CV - What's the Difference in Pakistan? (2026 Guide)",
    slug: "resume-vs-cv-difference-in-pakistan-2026",
    category: "Basics",
    readTime: "9 min read",
    icon: FiFileText,
    summary:
      "Clarify when employers say resume, CV, biodata, or profile in Pakistan. This guide explains practical differences and helps you choose the right document for local applications.",
    outcomes: ["Understand resume vs CV usage", "Choose the right document type", "Avoid confusing application material"],
  },
];

const guideStats = [
  ["12", "Focused guides"],
  ["2026", "Updated direction"],
  ["ATS", "Readable structure"],
];

export default function ResumeGuide() {
  const guideBasePath = "/content-categories/resume-guides";
  const [activeGuideId, setActiveGuideId] = useState(resumeGuides[0].id);
  const activePanelRef = useRef(null);
  const activeGuide = useMemo(
    () => resumeGuides.find((guide) => guide.id === activeGuideId) || resumeGuides[0],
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
    <main className="rg-page">
      <Helmet>
        <title>Resume Guides | Resume Builder</title>
        <meta
          name="description"
          content="Explore resume writing guides for CV format, ATS resumes, work experience, skills, summaries, achievements, checklists, and resume vs CV guidance."
        />
      </Helmet>

      <section className="rg-top-tabs">
        <nav className="rg-tabs" aria-label="Resume guide topics">
          {resumeGuides.map((guide) => {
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
          <h1>Resume Guides</h1>
          <p>
            Learn how to write, structure, review, and improve your resume or CV
            with focused guides for every important section.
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
          <img src="/images/content-journey-roadmap.png" alt="Resume guide roadmap illustration" />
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
            <img src="/images/content-journey-roadmap.png" alt="" />
          </figure>
        </section>

        <section className="rg-learning-path">
          <div>
            <p className="rg-eyebrow">Suggested Path</p>
            <h2>Use the guides in a practical order</h2>
          </div>
          <div className="rg-path-grid">
            <article>
              <span>01</span>
              <h3>Start with format</h3>
              <p>Choose the right layout, length, and section order before polishing details.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Improve the content</h3>
              <p>Write summaries, skills, experience, achievements, and keywords with purpose.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Review before applying</h3>
              <p>Use the checklist and mistakes guide before sending the final resume.</p>
            </article>
          </div>
        </section>
      </section>
    </main>
  );
}
