import React, { useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheckCircle,
  FiEdit3,
  FiFileText,
  FiMail,
  FiPenTool,
} from "react-icons/fi";
import "../resume-guides/ResumeGuide.css";

const coverLetterGuides = [
  {
    id: "write-cover-letter",
    tabTitle: "Write",
    tabNote: "Guide",
    title: "How to Write a Cover Letter in 2026",
    slug: "how-to-write-a-cover-letter",
    category: "Cover Letter Guide",
    icon: FiEdit3,
    summary:
      "Learn how to write a focused cover letter that connects your resume, role fit, motivation, and proof in a clear application message.",
    outcomes: ["Open clearly", "Match the role", "Close with confidence"],
  },
  {
    id: "cover-letter-length",
    tabTitle: "Length",
    tabNote: "Words",
    title: "How Long Should a Cover Letter Be?",
    slug: "how-long-should-a-cover-letter-be",
    category: "Cover Letter Length",
    icon: FiFileText,
    summary:
      "Learn the ideal cover letter length for 2026, including word count, paragraph count, page length, and when a shorter letter works better.",
    outcomes: ["Use the right length", "Avoid long letters", "Keep proof focused"],
  },
  {
    id: "cover-letter-start",
    tabTitle: "Start",
    tabNote: "Opening",
    title: "How to Start a Cover Letter That Gets Attention",
    slug: "how-to-start-a-cover-letter-that-gets-attention",
    category: "Cover Letter Opening",
    icon: FiPenTool,
    summary:
      "Write a strong opening paragraph that names the role, shows immediate relevance, and gives recruiters a reason to keep reading.",
    outcomes: ["Open with purpose", "Show role fit", "Avoid weak intros"],
  },
  {
    id: "cover-letter-ending",
    tabTitle: "End",
    tabNote: "Closing",
    title: "How to End a Cover Letter Professionally",
    slug: "how-to-end-a-cover-letter-professionally",
    category: "Cover Letter Closing",
    icon: FiMail,
    summary:
      "Close your cover letter with confidence, gratitude, availability, and a professional next-step message.",
    outcomes: ["Close clearly", "Sound confident", "Invite next steps"],
  },
  {
    id: "cover-letter-format-2026",
    tabTitle: "Format",
    tabNote: "2026",
    title: "The Best Cover Letter Format for 2026",
    slug: "best-cover-letter-format-for-2026",
    category: "Cover Letter Format",
    icon: FiFileText,
    summary:
      "Use a modern cover letter format with clean spacing, clear sections, ATS-friendly text, and a professional application layout.",
    outcomes: ["Format cleanly", "Use sections", "Stay ATS-friendly"],
  },
  {
    id: "interview-costing-mistakes",
    tabTitle: "Top Errors",
    tabNote: "Interviews",
    title: "Top Cover Letter Mistakes That Cost You Interviews",
    slug: "top-cover-letter-mistakes-that-cost-you-interviews",
    category: "Cover Letter Mistakes",
    icon: FiEdit3,
    summary:
      "Avoid the cover letter mistakes that make recruiters lose trust before they review your resume.",
    outcomes: ["Fix weak proof", "Remove generic lines", "Protect interviews"],
  },
  {
    id: "teacher-cover-letter",
    tabTitle: "Teacher",
    tabNote: "2026",
    title: "Teacher Cover Letter Example (2026)",
    slug: "teacher-cover-letter-example",
    category: "Teacher Cover Letter",
    icon: FiPenTool,
    summary:
      "Prepare a teacher cover letter that highlights classroom skills, lesson planning, student support, communication, and school fit.",
    outcomes: ["Show classroom value", "Use education proof", "Match school needs"],
  },
  {
    id: "accountant-cover-letter",
    tabTitle: "Accountant",
    tabNote: "2026",
    title: "Accountant Cover Letter Example (2026)",
    slug: "accountant-cover-letter-example",
    category: "Accountant Cover Letter",
    icon: FiFileText,
    summary:
      "Write an accountant cover letter focused on reporting, reconciliation, tax support, Excel, accuracy, and finance team reliability.",
    outcomes: ["Show accuracy", "Mention tools", "Use finance proof"],
  },
  {
    id: "software-engineer-cover-letter",
    tabTitle: "Software",
    tabNote: "2026",
    title: "Software Engineer Cover Letter Example (2026)",
    slug: "software-engineer-cover-letter-example",
    category: "Software Engineer Cover Letter",
    icon: FiFileText,
    summary:
      "Write a software engineer cover letter that connects projects, tools, debugging, product impact, and team collaboration.",
    outcomes: ["Show projects", "Mention stack", "Prove impact"],
  },
  {
    id: "graphic-designer-cover-letter",
    tabTitle: "Designer",
    tabNote: "2026",
    title: "Graphic Designer Cover Letter Example (2026)",
    slug: "graphic-designer-cover-letter-example",
    category: "Graphic Designer Cover Letter",
    icon: FiPenTool,
    summary:
      "Write a graphic designer cover letter that connects portfolio work, design tools, branding, campaign visuals, and client communication.",
    outcomes: ["Show portfolio", "Mention tools", "Prove design value"],
  },
  {
    id: "customer-service-cover-letter",
    tabTitle: "Customer",
    tabNote: "2026",
    title: "Customer Service Cover Letter Example (2026)",
    slug: "customer-service-cover-letter-example",
    category: "Customer Service Cover Letter",
    icon: FiMail,
    summary:
      "Create a customer service cover letter focused on communication, complaint handling, CRM records, empathy, and service quality.",
    outcomes: ["Show empathy", "Use CRM proof", "Resolve issues"],
  },
  {
    id: "sales-executive-cover-letter",
    tabTitle: "Sales",
    tabNote: "2026",
    title: "Sales Executive Cover Letter Example (2026)",
    slug: "sales-executive-cover-letter-example",
    category: "Sales Executive Cover Letter",
    icon: FiFileText,
    summary:
      "Create a sales executive cover letter focused on targets, lead generation, CRM follow-up, negotiation, and customer relationships.",
    outcomes: ["Show targets", "Use sales proof", "Close confidently"],
  },
  {
    id: "hr-manager-cover-letter",
    tabTitle: "HR",
    tabNote: "2026",
    title: "HR Manager Cover Letter Example (2026)",
    slug: "hr-manager-cover-letter-example",
    category: "HR Manager Cover Letter",
    icon: FiEdit3,
    summary:
      "Write an HR manager cover letter that shows recruitment, employee relations, policy work, onboarding, and leadership impact.",
    outcomes: ["Show HR scope", "Use people proof", "Mention systems"],
  },
  {
    id: "nurse-cover-letter",
    tabTitle: "Nurse",
    tabNote: "2026",
    title: "Nurse Cover Letter Example (2026)",
    slug: "nurse-cover-letter-example",
    category: "Nurse Cover Letter",
    icon: FiMail,
    summary:
      "Prepare a nurse cover letter focused on patient care, clinical accuracy, shift reliability, communication, and healthcare teamwork.",
    outcomes: ["Show patient care", "Mention clinical skills", "Build trust"],
  },
  {
    id: "cover-letter-mistakes",
    tabTitle: "Mistakes",
    tabNote: "Avoid",
    title: "Cover Letter Mistakes to Avoid",
    slug: "cover-letter-mistakes-to-avoid",
    category: "Cover Letter Mistakes",
    icon: FiEdit3,
    summary:
      "Fix common cover letter problems such as generic wording, weak openings, long paragraphs, and missing role-specific proof.",
    outcomes: ["Remove generic text", "Tighten structure", "Improve proof"],
  },
  {
    id: "email-cover-letter",
    tabTitle: "Email",
    tabNote: "Guide",
    title: "Email Cover Letter Guide",
    slug: "email-cover-letter-guide",
    category: "Email Cover Letter",
    icon: FiMail,
    summary:
      "Learn how to write a professional job application email with subject line, message body, attachments, and signature.",
    outcomes: ["Write subject", "Attach files", "Send clearly"],
  },
  {
    id: "cv-and-cover-letter",
    tabTitle: "CV + Letter",
    tabNote: "Compare",
    title: "CV and Cover Letter: How They Work Together",
    slug: "cv-and-cover-letter",
    category: "CV and Cover Letter",
    icon: FiFileText,
    summary:
      "Understand how your CV and cover letter work together, what each document should include, and how to use both in job applications.",
    outcomes: ["Know purpose", "Avoid repetition", "Use both well"],
  },
  {
    id: "fresh-graduate-cover-letter",
    tabTitle: "Fresh Grad",
    tabNote: "Entry",
    title: "Cover Letter for Fresh Graduates",
    slug: "cover-letter-for-fresh-graduates",
    category: "Fresh Graduate Cover Letter",
    icon: FiMail,
    summary:
      "Create a cover letter when you have limited work experience by using education, projects, internships, skills, and motivation.",
    outcomes: ["Use projects", "Show potential", "Apply confidently"],
  },
];

const coverLetterStats = [
  ["18", "Starter articles"],
  ["2026", "Application focus"],
  ["Letters", "Role-matched"],
];

export default function CoverLetterCategory() {
  const [activeGuideId, setActiveGuideId] = useState(coverLetterGuides[0].id);
  const activePanelRef = useRef(null);
  const activeGuide = useMemo(
    () => coverLetterGuides.find((guide) => guide.id === activeGuideId) || coverLetterGuides[0],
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
    <main className="rg-page cl-page">
      <Helmet>
        <title>Cover Letter Guides | Resume Builder</title>
        <meta
          name="description"
          content="Explore cover letter guides and examples for job applications, fresh graduates, teachers, accountants, and professional cover letter writing."
        />
      </Helmet>

      <section className="rg-top-tabs">
        <nav className="rg-tabs cl-tabs" aria-label="Cover letter topics">
          {coverLetterGuides.map((guide) => {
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
          <h1>Cover Letter</h1>
          <p>
            Learn how to turn your resume into a stronger application with
            concise, role-matched cover letters and practical examples.
          </p>
          <div className="rg-stats">
            {coverLetterStats.map(([value, label]) => (
              <span key={label}>
                <strong>{value}</strong>
                {label}
              </span>
            ))}
          </div>
        </div>
        <figure className="rg-hero-image">
          <img src="/images/content-journey-roadmap.png" alt="Cover letter writing roadmap illustration" />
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
              <Link to={`/content-categories/cover-letter/${activeGuide.slug}`} className="rg-primary-link">
                Read Full Guide
                <FiArrowRight aria-hidden="true" />
              </Link>
              <span>12 min read</span>
            </div>
          </div>
          <figure className="rg-panel-image">
            <img src="/images/content-journey-roadmap.png" alt="" />
          </figure>
        </section>

        <section className="rg-learning-path" aria-labelledby="cover-letter-articles-title">
          <div>
            <p className="rg-eyebrow">Cover Letter Library</p>
            <h2 id="cover-letter-articles-title">Explore All Articles</h2>
          </div>
          <nav aria-label="All cover letter articles">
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
              {coverLetterGuides
                .filter((guide) => guide.slug !== activeGuide.slug)
                .map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      to={`/content-categories/cover-letter/${guide.slug}`}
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
            <h2>Build the letter around the job, not around yourself</h2>
          </div>
          <div className="rg-path-grid">
            <article>
              <span>01</span>
              <h3>Open with purpose</h3>
              <p>State the role, your fit, and why the employer should keep reading.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Connect proof</h3>
              <p>Use achievements, skills, projects, or experience from your resume as evidence.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Close clearly</h3>
              <p>End with confidence, availability, and a simple next-step message.</p>
            </article>
          </div>
          <div className="rg-panel-actions" style={{ marginTop: "28px" }}>
            <Link to="/cover-letter" className="rg-primary-link">
              Cover Letter Generator
              <FiArrowRight aria-hidden="true" />
            </Link>
            <Link to="/content-categories/resume-guides" className="rg-primary-link">
              Resume Guides
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}
