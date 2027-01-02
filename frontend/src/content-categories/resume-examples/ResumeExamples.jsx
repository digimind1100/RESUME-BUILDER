import React, { useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FiActivity,
  FiArrowRight,
  FiBookOpen,
  FiBriefcase,
  FiCheckCircle,
  FiCode,
  FiCreditCard,
  FiDatabase,
  FiDollarSign,
  FiFileText,
  FiFolder,
  FiHeadphones,
  FiPenTool,
  FiSettings,
  FiTool,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from "react-icons/fi";
import "../resume-guides/ResumeGuide.css";
import "./ResumeExamples.css";

const resumeExamples = [
  {
    id: "software-engineer",
    tabTitle: "Software",
    tabNote: "Engineer",
    title: "Software Engineer Resume Example",
    slug: "software-engineer-resume-example-2026",
    category: "Technology",
    readTime: "9 min read",
    icon: FiCode,
    isLive: true,
    summary:
      "Build a software engineer resume that highlights technical skills, projects, tools, problem solving, and measurable development impact.",
    outcomes: ["Show programming tools clearly", "Explain projects and systems", "Balance skills with achievements"],
  },
  {
    id: "accountant",
    tabTitle: "Accountant",
    tabNote: "Finance",
    title: "Accountant Resume Example",
    slug: "accountant-resume-example-2026",
    category: "Finance",
    readTime: "8 min read",
    icon: FiDollarSign,
    isLive: true,
    summary:
      "Create an accountant resume with bookkeeping, reconciliation, tax documentation, reporting, Excel, and accounting software experience.",
    outcomes: ["Use finance keywords", "Show accuracy and reporting", "Present software knowledge"],
  },
  {
    id: "teacher",
    tabTitle: "Teacher",
    tabNote: "Education",
    title: "Teacher Resume Example",
    slug: "teacher-resume-example-2026",
    category: "Education",
    readTime: "8 min read",
    icon: FiBookOpen,
    isLive: true,
    summary:
      "Write a teacher resume that presents subject knowledge, classroom management, lesson planning, student support, and certifications.",
    outcomes: ["Highlight subject expertise", "Show classroom impact", "Add teaching credentials"],
  },
  {
    id: "sales-executive",
    tabTitle: "Sales",
    tabNote: "Executive",
    title: "Sales Executive Resume Example",
    slug: "sales-executive-resume-example-2026",
    category: "Sales",
    readTime: "8 min read",
    icon: FiTrendingUp,
    isLive: true,
    summary:
      "Shape a sales resume around targets, revenue, client handling, market visits, lead generation, negotiation, and closing results.",
    outcomes: ["Show targets and numbers", "Explain client work", "Use sales action verbs"],
  },
  {
    id: "graphic-designer",
    tabTitle: "Designer",
    tabNote: "Creative",
    title: "Graphic Designer Resume Example",
    slug: "graphic-designer-resume-example-2026",
    category: "Creative",
    readTime: "8 min read",
    icon: FiPenTool,
    isLive: true,
    summary:
      "Create a designer resume that connects portfolio work, brand projects, visual tools, campaign design, and creative problem solving.",
    outcomes: ["Connect portfolio and resume", "List design tools cleanly", "Show project outcomes"],
  },
  {
    id: "customer-service",
    tabTitle: "Support",
    tabNote: "Customer",
    title: "Customer Service Representative Resume Example",
    slug: "customer-service-representative-resume-example-2026",
    category: "Service",
    readTime: "8 min read",
    icon: FiHeadphones,
    isLive: true,
    summary:
      "Build a customer service resume around CRM tools, complaint handling, call quality, live chat, ticketing, and customer satisfaction.",
    outcomes: ["Use support keywords", "Show service quality", "Mention CRM and ticketing"],
  },
  {
    id: "hr-manager",
    tabTitle: "HR",
    tabNote: "Manager",
    title: "HR Manager Resume Example",
    slug: "hr-manager-resume-example-2026",
    category: "Human Resources",
    readTime: "8 min read",
    icon: FiUsers,
    isLive: true,
    summary:
      "Present recruitment, onboarding, employee relations, HR policies, payroll coordination, and performance management in a clear HR resume.",
    outcomes: ["Show people operations", "Highlight policy work", "Add HR metrics"],
  },
  {
    id: "textile-merchandiser",
    tabTitle: "Textile",
    tabNote: "Merch.",
    title: "Textile Merchandiser Resume Example",
    slug: "textile-merchandiser-resume-example-2026",
    category: "Textile",
    readTime: "8 min read",
    icon: FiFolder,
    isLive: true,
    summary:
      "Write a textile merchandiser resume with buyer communication, costing, sampling, production follow-up, shipment, and order tracking.",
    outcomes: ["Use textile terms", "Show buyer coordination", "Explain production follow-up"],
  },
  {
    id: "production-manager",
    tabTitle: "Production",
    tabNote: "Manager",
    title: "Production Manager Resume Example",
    slug: "production-manager-resume-example-2026",
    category: "Operations",
    readTime: "8 min read",
    icon: FiSettings,
    isLive: true,
    summary:
      "Create a production manager resume focused on planning, quality, efficiency, team supervision, output targets, and process improvement.",
    outcomes: ["Show operational control", "Use quality keywords", "Present leadership impact"],
  },
  {
    id: "data-entry",
    tabTitle: "Data Entry",
    tabNote: "Operator",
    title: "Data Entry Operator Resume Example",
    slug: "data-entry-operator-resume-example-2026",
    category: "Administration",
    readTime: "8 min read",
    icon: FiDatabase,
    isLive: true,
    summary:
      "Prepare a data entry resume that highlights typing speed, accuracy, Excel, database work, document handling, and confidentiality.",
    outcomes: ["Show speed and accuracy", "Mention office tools", "Explain data handling"],
  },
  {
    id: "bank-job",
    tabTitle: "Bank CV",
    tabNote: "Pakistan",
    title: "Bank Job CV Format in Pakistan",
    slug: "bank-job-cv-format-in-pakistan-2026",
    category: "Banking",
    readTime: "8 min read",
    icon: FiCreditCard,
    isLive: true,
    summary:
      "Use a bank job CV format that presents education, finance skills, customer handling, compliance awareness, cash operations, and professional conduct.",
    outcomes: ["Structure banking details", "Use finance keywords", "Show trust and accuracy"],
  },
  {
    id: "nurse",
    tabTitle: "Nurse",
    tabNote: "Healthcare",
    title: "Nurse CV Example",
    slug: "nurse-cv-example-2026",
    category: "Healthcare",
    readTime: "11 min read",
    icon: FiActivity,
    isLive: true,
    summary:
      "Plan a nurse CV around patient care, clinical duties, ward experience, certifications, empathy, documentation, and hospital protocols.",
    outcomes: ["Show clinical experience", "Add healthcare certifications", "Present patient-care skills"],
  },
  {
    id: "civil-engineer",
    tabTitle: "Civil Eng",
    tabNote: "Projects",
    title: "Civil Engineer CV Example",
    slug: "civil-engineer-cv-example-2026",
    category: "Engineering",
    readTime: "12 min read",
    icon: FiBriefcase,
    isLive: true,
    summary:
      "Prepare a civil engineer CV with site supervision, BOQs, drawings, project coordination, safety, materials, and construction software.",
    outcomes: ["Show project scope", "Mention site tools", "Present engineering keywords"],
  },
  {
    id: "mechanical-engineer",
    tabTitle: "Mech Eng",
    tabNote: "Technical",
    title: "Mechanical Engineer CV Example",
    slug: "mechanical-engineer-cv-example-2026",
    category: "Engineering",
    readTime: "12 min read",
    icon: FiTool,
    isLive: true,
    summary:
      "Shape a mechanical engineer CV around maintenance, design, production support, troubleshooting, CAD tools, and process improvements.",
    outcomes: ["Show technical tools", "Explain maintenance impact", "Use engineering terms"],
  },
  {
    id: "electrical-engineer",
    tabTitle: "Electrical",
    tabNote: "Engineer",
    title: "Electrical Engineer CV Example",
    slug: "electrical-engineer-cv-example-2026",
    category: "Engineering",
    readTime: "12 min read",
    icon: FiZap,
    isLive: true,
    summary:
      "Create an electrical engineer CV that highlights power systems, maintenance, testing, safety procedures, panels, software, and site experience.",
    outcomes: ["Show safety awareness", "List electrical systems", "Explain project experience"],
  },
  {
    id: "office-assistant",
    tabTitle: "Office",
    tabNote: "Assistant",
    title: "Office Assistant CV Example",
    slug: "office-assistant-cv-example-2026",
    category: "Administration",
    readTime: "10 min read",
    icon: FiFileText,
    isLive: true,
    summary:
      "Build an office assistant CV around admin support, filing, email handling, scheduling, MS Office, documentation, and coordination.",
    outcomes: ["Show admin skills", "Mention office tools", "Present coordination work"],
  },
];

const exampleStats = [
  ["16", "Role examples"],
  ["2026", "Career direction"],
  ["Jobs", "Profession-specific"],
];

export default function ResumeExamples() {
  const exampleBasePath = "/content-categories/resume-examples";
  const [activeExampleId, setActiveExampleId] = useState(resumeExamples[0].id);
  const activePanelRef = useRef(null);
  const activeExample = useMemo(
    () => resumeExamples.find((example) => example.id === activeExampleId) || resumeExamples[0],
    [activeExampleId]
  );
  const ActiveIcon = activeExample.icon;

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

  const handleTabClick = (exampleId) => {
    setActiveExampleId(exampleId);
    bringActivePanelIntoView();
  };

  return (
    <main className="rg-page re-page">
      <Helmet>
        <title>Resume Examples | Resume Builder</title>
        <meta
          name="description"
          content="Browse profession-specific resume examples for software engineers, accountants, teachers, sales executives, designers, customer service, HR, banking, engineering, healthcare, and office roles."
        />
      </Helmet>

      <section className="rg-top-tabs re-top-tabs">
        <nav className="rg-tabs re-tabs" aria-label="Resume example topics">
          {resumeExamples.map((example) => {
            const Icon = example.icon;
            const isActive = activeExample.id === example.id;

            return (
              <button
                type="button"
                className={`rg-tab re-tab ${isActive ? "rg-tab-active" : ""}`}
                key={example.id}
                onClick={() => handleTabClick(example.id)}
                aria-pressed={isActive}
              >
                <Icon aria-hidden="true" />
                <span>{example.tabTitle}</span>
                <small>{example.tabNote}</small>
              </button>
            );
          })}
        </nav>
      </section>

      <section className="rg-hero">
        <div className="rg-hero-copy">
          <p className="rg-eyebrow">Resume Builder Library</p>
          <h1>Resume Examples</h1>
          <p>
            Explore profession-specific resume and CV examples built around the
            skills, keywords, achievements, and sections each role needs.
          </p>
          <div className="rg-stats">
            {exampleStats.map(([value, label]) => (
              <span key={label}>
                <strong>{value}</strong>
                {label}
              </span>
            ))}
          </div>
        </div>
        <figure className="rg-hero-image">
          <img src="/images/resume-examples-library.png" alt="Resume examples library illustration" />
        </figure>
      </section>

      <section className="rg-shell">
        <section className="rg-active-panel" ref={activePanelRef}>
          <div className="rg-panel-copy">
            <span className="rg-panel-badge">
              <ActiveIcon aria-hidden="true" />
              {activeExample.category}
            </span>
            <h2>{activeExample.title}</h2>
            <p>{activeExample.summary}</p>
            <div className="rg-outcomes">
              {activeExample.outcomes.map((outcome) => (
                <span key={outcome}>
                  <FiCheckCircle aria-hidden="true" />
                  {outcome}
                </span>
              ))}
            </div>
            <div className="rg-panel-actions">
              {activeExample.isLive ? (
                <Link to={`${exampleBasePath}/${activeExample.slug}`} className="rg-primary-link">
                  Read full example
                  <FiArrowRight aria-hidden="true" />
                </Link>
              ) : (
                <span className="re-coming-soon">Article coming next</span>
              )}
              <span>{activeExample.readTime}</span>
            </div>
          </div>
          <figure className="rg-panel-image">
            <img src="/images/resume-examples-library.png" alt="" />
          </figure>
        </section>

        <section className="rg-learning-path" aria-labelledby="resume-examples-articles-title">
          <div>
            <p className="rg-eyebrow">Resume Examples Library</p>
            <h2 id="resume-examples-articles-title">Explore All Articles</h2>
          </div>
          <nav aria-label="All published resume example articles">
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
              {resumeExamples
                .filter((example) => example.isLive && example.slug !== activeExample.slug)
                .map((example) => (
                  <li key={example.slug}>
                    <Link
                      to={`${exampleBasePath}/${example.slug}`}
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
                      {example.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </section>

        <section className="rg-learning-path">
          <div>
            <p className="rg-eyebrow">How to Use Examples</p>
            <h2>Pick the role closest to your target job</h2>
          </div>
          <div className="rg-path-grid">
            <article>
              <span>01</span>
              <h3>Match the profession</h3>
              <p>Start with the example that matches your role, industry, or closest job family.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Borrow the structure</h3>
              <p>Use the section order, keywords, and achievement style without copying blindly.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Customize for the job</h3>
              <p>Adjust the summary, skills, and experience bullets for each application.</p>
            </article>
          </div>
        </section>
      </section>
    </main>
  );
}


