import React, { useMemo, useState } from "react";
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
    tabTitle: "Write Letter",
    tabNote: "2026 guide",
    title: "How to Write a Cover Letter in 2026",
    slug: "how-to-write-a-cover-letter",
    category: "Cover Letter Guide",
    icon: FiEdit3,
    summary:
      "Learn how to write a focused cover letter that connects your resume, role fit, motivation, and proof in a clear application message.",
    outcomes: ["Open clearly", "Match the role", "Close with confidence"],
  },
  {
    id: "teacher-cover-letter",
    tabTitle: "Teacher",
    tabNote: "Example",
    title: "Teacher Cover Letter Example",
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
    tabNote: "Example",
    title: "Accountant Cover Letter Example",
    slug: "accountant-cover-letter-example",
    category: "Accountant Cover Letter",
    icon: FiFileText,
    summary:
      "Write an accountant cover letter focused on reporting, reconciliation, tax support, Excel, accuracy, and finance team reliability.",
    outcomes: ["Show accuracy", "Mention tools", "Use finance proof"],
  },
  {
    id: "fresh-graduate-cover-letter",
    tabTitle: "Fresh Grad",
    tabNote: "No experience",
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
  ["2+", "Core articles"],
  ["2026", "Application focus"],
  ["Letters", "Role-matched"],
];

export default function CoverLetterCategory() {
  const [activeGuideId, setActiveGuideId] = useState(coverLetterGuides[0].id);
  const activeGuide = useMemo(
    () => coverLetterGuides.find((guide) => guide.id === activeGuideId) || coverLetterGuides[0],
    [activeGuideId]
  );
  const ActiveIcon = activeGuide.icon;
  const hasArticle = activeGuide.slug === "how-to-write-a-cover-letter";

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
                onClick={() => setActiveGuideId(guide.id)}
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
        <section className="rg-active-panel">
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
              {hasArticle ? (
                <Link to={`/content-categories/cover-letter/${activeGuide.slug}`} className="rg-primary-link">
                  Read Full Guide
                  <FiArrowRight aria-hidden="true" />
                </Link>
              ) : (
                <span className="re-coming-soon">Article coming next</span>
              )}
              <span>{hasArticle ? "10 min read" : "Planned guide"}</span>
            </div>
          </div>
          <figure className="rg-panel-image">
            <img src="/images/content-journey-roadmap.png" alt="" />
          </figure>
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
