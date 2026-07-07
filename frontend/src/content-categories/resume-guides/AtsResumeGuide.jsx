import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FiAward,
  FiBriefcase,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiClipboard,
  FiEdit3,
  FiFacebook,
  FiFileText,
  FiGlobe,
  FiLinkedin,
  FiMail,
  FiSearch,
  FiShield,
  FiStar,
  FiTarget,
  FiTrendingUp,
  FiTwitter,
  FiUser,
} from "react-icons/fi";

const content = [
  { id: "what-is-ats", label: "What is ATS" },
  { id: "why-it-matters", label: "Why ATS matters" },
  { id: "structure", label: "Resume structure" },
  { id: "keywords", label: "ATS keywords" },
  { id: "step-by-step", label: "Step-by-step method" },
  { id: "formatting", label: "Formatting rules" },
  { id: "file-type", label: "PDF or DOCX" },
  { id: "mistakes", label: "Mistakes to avoid" },
  { id: "faq", label: "ATS FAQs" },
];

const benefits = [
  {
    icon: <FiSearch />,
    title: "Improves scanning",
    text: "Simple structure helps software read job titles, skills, dates, and experience correctly.",
  },
  {
    icon: <FiTarget />,
    title: "Matches job posts",
    text: "Relevant keywords connect your resume to the role without making it sound forced.",
  },
  {
    icon: <FiShield />,
    title: "Reduces parsing errors",
    text: "Clean headings and readable text lower the chance of important details being missed.",
  },
  {
    icon: <FiTrendingUp />,
    title: "Helps recruiters",
    text: "The same clear format that helps ATS tools also makes the resume easier for people to scan.",
  },
];

const structureItems = [
  "Contact Information",
  "Professional Summary",
  "Key Skills",
  "Work Experience",
  "Projects or Certifications",
  "Education",
];

const keywordGroups = [
  {
    title: "Role and title keywords",
    items: ["Accountant", "Software Engineer", "Sales Executive", "Teacher", "Customer Service"],
  },
  {
    title: "Tool and software keywords",
    items: ["Excel", "CRM", "QuickBooks", "React", "AutoCAD", "Google Sheets"],
  },
  {
    title: "Duty and skill keywords",
    items: ["Reporting", "Reconciliation", "Customer support", "Inventory", "Project coordination"],
  },
];

const steps = [
  {
    title: "Read the job description first",
    text:
      "Before editing your resume, highlight repeated skills, duties, tools, qualifications, and role titles from the job post. These are the signals employers are likely searching for.",
  },
  {
    title: "Use standard resume sections",
    text:
      "Keep headings simple: Summary, Skills, Work Experience, Education, Certifications, and Projects. Unusual headings may look creative, but they can make parsing less reliable.",
  },
  {
    title: "Place keywords naturally",
    text:
      "Add relevant keywords in your summary, skills, and work experience bullets. Do not paste a keyword list that does not match your background.",
  },
  {
    title: "Keep design clean",
    text:
      "Avoid resumes that rely on images, icons, complicated tables, heavy graphics, or text boxes for important information. Clean text is safer for ATS tools.",
  },
  {
    title: "Write proof-based bullets",
    text:
      "A keyword becomes stronger when your experience proves it. If you list CRM, show how you used CRM. If you list Excel, show the reports or records you prepared.",
  },
  {
    title: "Save the right file type",
    text:
      "Use the file format requested in the job post or portal. If no format is mentioned, a clean PDF is often fine, but some systems prefer DOCX.",
  },
];

const relatedPosts = [
  {
    title: "How to Make an ATS Friendly Resume",
    date: "June 22, 2026",
    href: "/content-categories/resume-guides/how-to-make-ats-friendly-resume-in-pakistan-2026",
    icon: <FiShield />,
  },
  {
    title: "ATS Keywords for Resumes",
    date: "June 8, 2026",
    href: "/content-categories/resume-guides/ats-keywords-for-resumes",
    icon: <FiSearch />,
  },
  {
    title: "Resume Checklist Before Applying",
    date: "June 8, 2026",
    href: "/content-categories/resume-guides/resume-checklist-before-applying",
    icon: <FiCheck />,
  },
  {
    title: "Best CV Format for Freshers",
    date: "June 22, 2026",
    href: "/content-categories/resume-guides/best-cv-format-for-freshers-in-pakistan-2026",
    icon: <FiClipboard />,
  },
];

const categories = [
  { label: "Resume Tips", icon: <FiEdit3 /> },
  { label: "Cover Letter", icon: <FiMail /> },
  { label: "Job Search", icon: <FiSearch /> },
  { label: "Career Advice", icon: <FiBriefcase /> },
  { label: "Interview Tips", icon: <FiUser /> },
  { label: "CV Examples", icon: <FiFileText /> },
];

function AvatarArt({ small = false }) {
  return (
    <span className={`fresh-avatar-art ${small ? "fresh-avatar-art-small" : ""}`} aria-hidden="true">
      <span className="fresh-avatar-hair" />
      <span className="fresh-avatar-face">
        <span className="fresh-avatar-eye fresh-avatar-eye-left" />
        <span className="fresh-avatar-eye fresh-avatar-eye-right" />
        <span className="fresh-avatar-smile" />
      </span>
      <span className="fresh-avatar-shirt" />
    </span>
  );
}

function HeroIllustration() {
  return (
    <div className="fresh-hero-illustration fresh-hero-image-wrap">
      <img
        src="/images/ats-resume-guide-complete.png"
        alt="Editorial illustration showing an ATS system scanning and approving a resume"
      />
    </div>
  );
}

function MiniResumeArt() {
  return (
    <div className="fresh-mini-resume" aria-hidden="true">
      <span className="fresh-mini-head"><AvatarArt small /></span>
      <span />
      <span />
      <span className="fresh-mini-check"><FiCheck /></span>
      <span className="fresh-mini-check"><FiCheck /></span>
      <span className="fresh-mini-check"><FiCheck /></span>
      <strong>ATS</strong>
    </div>
  );
}

export default function AtsResumeGuide() {
  return (
    <>
      <Helmet>
        <title>ATS Resume Guide 2026: How to Make an ATS-Friendly Resume</title>
        <meta
          name="description"
          content="Complete ATS resume guide for 2026 with formatting rules, keyword tips, resume examples, common mistakes, FAQs, and template advice."
        />
      </Helmet>

      <main className="fresh-blog-page">
        <div className="fresh-blog-shell">
          <nav className="fresh-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>Blog</span>
            <span>Resume Tips</span>
            <strong>ATS Resume Guide</strong>
          </nav>

          <div className="fresh-blog-layout">
            <article className="fresh-article">
              <span className="fresh-pill">Resume Tips</span>
              <h1>ATS Resume Guide</h1>

              <div className="fresh-meta-share">
                <div className="fresh-meta">
                  <AvatarArt small />
                  <span>By Admin Team</span>
                  <i />
                  <span>June 22, 2026</span>
                  <i />
                  <span>12 min read</span>
                </div>
                <div className="fresh-share" aria-label="Share this article">
                  <span>Share:</span>
                  <a href="https://www.facebook.com/sharer/sharer.php" aria-label="Share on Facebook">
                    <FiFacebook />
                  </a>
                  <a href="https://twitter.com/intent/tweet" aria-label="Share on Twitter">
                    <FiTwitter />
                  </a>
                  <a href="https://www.linkedin.com/shareArticle" aria-label="Share on LinkedIn">
                    <FiLinkedin />
                  </a>
                  <button type="button" aria-label="Copy article link">
                    <FiGlobe />
                  </button>
                </div>
              </div>

              <HeroIllustration />

              <p className="fresh-lede">
                An ATS, or Applicant Tracking System, is software many employers use to collect,
                scan, and filter resumes. If your resume is hard for the system to read, it may not
                reach a recruiter even if you are qualified.
              </p>
              <p>
                ATS systems are increasingly common in Pakistan, especially in banks, software
                houses, multinational companies, recruitment agencies, job portals, and large
                organizations. A clean ATS-friendly resume gives your application a better chance of
                being read correctly.
              </p>
              <p>
                This guide explains how to make an ATS-friendly resume with simple formatting,
                correct keywords, readable sections, practical examples, and mistakes to avoid. The
                goal is not to trick software. The goal is to make your qualifications clear,
                searchable, and easy to understand.
              </p>

              <section id="what-is-ats" className="fresh-section">
                <h2>What Is an ATS?</h2>
                <p>
                  An Applicant Tracking System stores job applications and helps employers organize
                  candidate information. Many systems can scan resumes for job titles, skills,
                  experience, education, dates, certifications, and keywords.
                </p>
                <p>
                  When a resume uses complex formatting, important details may not be read correctly.
                  For example, text inside images, unusual tables, heavy design elements, and
                  non-standard headings can make parsing harder. That is why simple structure matters.
                </p>
                <div className="fresh-benefit-grid">
                  {benefits.map((benefit) => (
                    <div className="fresh-benefit" key={benefit.title}>
                      <span>{benefit.icon}</span>
                      <strong>{benefit.title}</strong>
                      <p>{benefit.text}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="why-it-matters" className="fresh-section">
                <h2>Why ATS-Friendly Resumes Matter</h2>
                <p>
                  A recruiter may still make the final decision, but ATS software can influence which
                  resumes are easier to find, review, and shortlist. If your resume does not include
                  the right keywords or cannot be parsed properly, it may perform poorly.
                </p>
                <p>
                  The same improvements also help human readers. Clear headings, short bullets,
                  relevant skills, and readable dates make the resume easier to scan during a busy
                  hiring process.
                </p>
              </section>

              <section id="structure" className="fresh-section fresh-split-section">
                <div>
                  <h2>ATS-Friendly Resume Structure</h2>
                  <p>
                    An ATS-friendly resume uses simple headings and readable text. The structure
                    should tell the system and recruiter exactly where each type of information is
                    placed.
                  </p>
                  <p>
                    You can start with{" "}
                    <Link to="/templates">professional resume templates</Link> and compare your
                    structure with our{" "}
                    <Link to="/content-categories/resume-examples/software-engineer-resume-example-2026">
                      Software Engineer Resume Example
                    </Link>{" "}
                    or{" "}
                    <Link to="/content-categories/resume-guides/best-cv-format-for-freshers-in-pakistan-2026">
                      Best CV Format for Freshers
                    </Link>
                    .
                  </p>
                </div>
                <div className="fresh-sample-box">
                  <h3>Recommended order</h3>
                  <ol>
                    {structureItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </div>
              </section>

              <section id="keywords" className="fresh-section">
                <h2>How ATS Keywords Work</h2>
                <p>
                  Keywords are the words and phrases employers use to describe the job. They may
                  include job titles, tools, skills, duties, certifications, industries, or
                  qualifications. The best place to find them is the job description.
                </p>
                {keywordGroups.map((group) => (
                  <div className="fresh-example-card" key={group.title}>
                    <h3>{group.title}</h3>
                    <ul className="fresh-check-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                <p>
                  Add keywords only when they honestly match your background. Keyword stuffing makes
                  the resume look unnatural and can hurt your interview credibility.
                </p>
              </section>

              <section id="step-by-step" className="fresh-section fresh-how-to">
                <h2>How to Create an ATS-Friendly Resume</h2>
                <p>
                  Follow this process when preparing a resume for online applications, large
                  companies, recruitment agencies, or job portals.
                </p>
                <div className="fresh-how-layout">
                  <ol>
                    {steps.map((step, index) => (
                      <li key={step.title}>
                        <span>{index + 1}</span>
                        <strong>{step.title}</strong>
                        <p>{step.text}</p>
                      </li>
                    ))}
                  </ol>
                  <div className="fresh-ats-card" aria-hidden="true">
                    <MiniResumeArt />
                    <strong>ATS FRIENDLY</strong>
                  </div>
                </div>
              </section>

              <section id="formatting" className="fresh-section">
                <h2>ATS Formatting Rules</h2>
                <p>
                  ATS-friendly formatting is simple, not boring. You can still have a polished resume,
                  but important information should remain text-based and easy to parse.
                </p>
                <ul className="fresh-check-list">
                  <li>Use common fonts such as Arial, Calibri, Aptos, or similar clean fonts.</li>
                  <li>Use bullet points instead of long paragraphs.</li>
                  <li>Avoid placing key details in headers or footers.</li>
                  <li>Do not put essential text inside images, graphics, or icons.</li>
                  <li>Use readable dates such as January 2024 to Present.</li>
                  <li>Keep section headings standard and easy to recognize.</li>
                  <li>Use consistent spacing, alignment, and capitalization.</li>
                </ul>
              </section>

              <section id="file-type" className="fresh-section">
                <h2>Should You Use PDF or DOCX?</h2>
                <p>
                  Use the format requested in the job post. If a portal asks for DOCX, submit DOCX.
                  If it asks for PDF, submit PDF. If no format is mentioned, a clean PDF is usually
                  acceptable, but some older systems still prefer Word files.
                </p>
                <div className="fresh-example-card">
                  <h3>Good file name example</h3>
                  <p>Ahmed-Raza-Accountant-Resume.pdf</p>
                </div>
                <p>
                  Avoid vague file names like finalresume2.pdf or mycvnew.docx. A clear file name
                  looks more professional and helps recruiters manage applications.
                </p>
              </section>

              <section id="mistakes" className="fresh-section">
                <h2>Common ATS Resume Mistakes</h2>
                <p>
                  These mistakes can make a resume harder to scan or weaker for recruiters. Review
                  them before applying.
                </p>
                <ul className="fresh-check-list">
                  <li>Using a resume that is mostly an image.</li>
                  <li>Adding keywords in a hidden or unnatural way.</li>
                  <li>Using unusual section names that confuse parsing.</li>
                  <li>Submitting the wrong file type for the job portal.</li>
                  <li>Forgetting to include exact skills required by the job.</li>
                  <li>Using heavy tables or text boxes for important details.</li>
                  <li>Writing one general resume for every type of job.</li>
                </ul>
              </section>

              <section id="faq" className="fresh-section fresh-faqs">
                <h2>ATS Resume FAQs</h2>
                <h3>Does every company use ATS software?</h3>
                <p>
                  No, but many large companies, recruitment agencies, and online job portals use ATS
                  tools. A clean ATS-friendly resume is still easier for humans to read.
                </p>
                <h3>Can creative resumes pass ATS?</h3>
                <p>
                  Some can, but simple text-based resumes are safer. Designers can use a clean resume
                  and share a portfolio link for creative work.
                </p>
                <h3>Should I use PDF or Word format?</h3>
                <p>
                  Use the format requested in the job post. If no format is mentioned, a clean PDF is
                  usually acceptable, but some portals prefer DOCX.
                </p>
                <h3>Can ATS reject my resume automatically?</h3>
                <p>
                  Yes, some systems rank or filter resumes based on keywords, job requirements, and
                  formatting. That is why targeted wording matters.
                </p>
              </section>

              <section className="fresh-section fresh-final">
                <h2>Make Your Resume Easy to Read</h2>
                <div className="fresh-final-layout">
                  <AvatarArt />
                  <ul>
                    <li>Use standard headings and clean formatting.</li>
                    <li>Add honest keywords from the job description.</li>
                    <li>Keep important details in readable text.</li>
                    <li>Use simple dates, job titles, and company names.</li>
                    <li>Customize your resume for each serious application.</li>
                  </ul>
                </div>
                <p>
                  An ATS-friendly resume is not about tricking software. It is about making your
                  qualifications clear, searchable, and easy to understand for both systems and
                  recruiters.
                </p>
                <div className="fresh-inline-cta">
                  <span><FiStar /></span>
                  <p>
                    Use ResumeBuilder.pk to create a professional ATS-friendly resume with ready-made
                    templates and clear sections.
                  </p>
                  <Link to="/florence-classic">Create Your Resume Now</Link>
                </div>
              </section>

              <nav className="fresh-post-nav" aria-label="Post navigation">
                <Link to="/content-categories/resume-guides/how-to-write-a-professional-summary">
                  <FiChevronLeft />
                  <span>
                    <small>Previous Post</small>
                    How to Write a Professional Summary
                  </span>
                </Link>
                <Link to="/content-categories/resume-guides/resume-mistakes-to-avoid">
                  <span>
                    <small>Next Post</small>
                    Resume Mistakes to Avoid
                  </span>
                  <FiChevronRight />
                </Link>
              </nav>
            </article>

            <aside className="fresh-sidebar" aria-label="Blog sidebar">
              <section className="fresh-side-card fresh-author-card">
                <h2>About the Author</h2>
                <div className="fresh-author">
                  <AvatarArt />
                  <div>
                    <strong>Admin Team</strong>
                    <p>
                      We create practical resume, CV, and career guides to help job seekers build
                      better applications.
                    </p>
                  </div>
                </div>
                <div className="fresh-author-links">
                  <span><FiFileText /></span>
                  <span><FiFacebook /></span>
                  <span><FiLinkedin /></span>
                  <span><FiMail /></span>
                </div>
              </section>

              <section className="fresh-side-card">
                <h2>Table of Contents</h2>
                <ol className="fresh-toc">
                  {content.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>{item.label}</a>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="fresh-side-card">
                <h2>Related Posts</h2>
                <div className="fresh-related-list">
                  {relatedPosts.map((post) => (
                    <Link to={post.href} key={post.title}>
                      <span>{post.icon}</span>
                      <strong>{post.title}</strong>
                      <small>{post.date}</small>
                    </Link>
                  ))}
                </div>
              </section>

              <section className="fresh-side-card">
                <h2>Categories</h2>
                <ul className="fresh-categories">
                  {categories.map((category) => (
                    <li key={category.label}>
                      <span>{category.icon}</span>
                      {category.label}
                    </li>
                  ))}
                </ul>
              </section>
            </aside>
          </div>
        </div>

        <footer className="fresh-blog-footer">
          <div className="fresh-footer-grid">
            <div>
              <h2>Subscribe to Our Newsletter</h2>
              <p>Get the latest resume tips, career advice, and job updates straight to your inbox.</p>
              <form className="fresh-newsletter" onSubmit={(event) => event.preventDefault()}>
                <input type="email" placeholder="Enter your email" aria-label="Email address" />
                <button type="submit">Subscribe</button>
              </form>
            </div>
            <div>
              <h2>Quick Links</h2>
              <Link to="/">Home</Link>
              <Link to="/templates">Templates</Link>
              <Link to="/content-categories">Resources</Link>
              <Link to="/pricing">Pricing</Link>
            </div>
            <div>
              <h2>Popular Links</h2>
              <Link to="/content-categories/resume-guides">Resume Guides</Link>
              <Link to="/cv-maker">CV Maker</Link>
              <Link to="/cover-letter">Cover Letter Generator</Link>
              <Link to="/blog">Blog</Link>
            </div>
            <div>
              <h2>Follow Us</h2>
              <div className="fresh-footer-social">
                <a href="https://www.facebook.com/" aria-label="Facebook"><FiFacebook /></a>
                <a href="https://www.instagram.com/" aria-label="Instagram"><FiGlobe /></a>
                <a href="https://www.linkedin.com/" aria-label="LinkedIn"><FiLinkedin /></a>
                <a href="https://www.youtube.com/" aria-label="YouTube"><FiGlobe /></a>
              </div>
              <p className="fresh-copyright">&copy; 2026 Resume Builder. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

