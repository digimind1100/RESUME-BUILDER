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
  FiStar,
  FiTarget,
  FiTrendingUp,
  FiTwitter,
  FiUser,
} from "react-icons/fi";

const content = [
  { id: "why-achievements-matter", label: "Why achievements matter" },
  { id: "duties-vs-achievements", label: "Duties vs achievements" },
  { id: "achievement-formula", label: "Achievement formula" },
  { id: "examples", label: "Resume examples" },
  { id: "numbers", label: "Use numbers" },
  { id: "freshers", label: "Freshers achievements" },
  { id: "ats", label: "ATS tips" },
  { id: "mistakes", label: "Mistakes to avoid" },
  { id: "faq", label: "Achievements FAQs" },
];

const benefits = [
  {
    icon: <FiTrendingUp />,
    title: "Shows impact",
    text: "Achievements explain what improved because of your work, not only what you were assigned.",
  },
  {
    icon: <FiAward />,
    title: "Builds credibility",
    text: "Specific outcomes make your skills easier for recruiters to trust.",
  },
  {
    icon: <FiTarget />,
    title: "Supports job fit",
    text: "Relevant achievements connect your past work to the employer's current needs.",
  },
  {
    icon: <FiSearch />,
    title: "Improves keywords",
    text: "Achievement bullets can include tools, duties, and role-specific terms naturally.",
  },
];

const examples = [
  {
    title: "Customer service",
    before: "Handled customer calls.",
    after:
      "Handled 70+ customer calls daily and resolved billing, order, and complaint queries while maintaining accurate CRM records.",
  },
  {
    title: "Accounts and finance",
    before: "Worked on reports and invoices.",
    after:
      "Prepared weekly invoice tracking reports in Excel and reduced payment follow-up delays for the accounts team.",
  },
  {
    title: "Teaching",
    before: "Taught students and prepared lessons.",
    after:
      "Prepared lesson plans and class activities that improved student participation during weekly assessments and discussions.",
  },
  {
    title: "Sales",
    before: "Generated leads for sales team.",
    after:
      "Generated new retail leads through follow-up calls and market visits, helping the team expand its active prospect list.",
  },
];

const proofAreas = [
  "Leadership",
  "Sales growth",
  "Customer service",
  "Reporting accuracy",
  "Cost saving",
  "Time management",
  "Teaching impact",
  "Problem solving",
  "Process improvement",
  "Technical delivery",
];

const steps = [
  {
    title: "Start with an action verb",
    text:
      "Use clear verbs such as improved, managed, prepared, achieved, coordinated, reduced, increased, developed, organized, resolved, trained, or delivered.",
  },
  {
    title: "Explain what you did",
    text:
      "Mention the task, project, process, customer group, report, tool, or responsibility. Make the work specific enough that a recruiter can understand it quickly.",
  },
  {
    title: "Add the result or value",
    text:
      "Show what changed because of your work. This can be higher accuracy, faster reporting, better customer handling, improved participation, more leads, or fewer delays.",
  },
  {
    title: "Use numbers when possible",
    text:
      "Numbers make achievements easier to understand. Use percentages, rupee amounts, customers, reports, students, calls, projects, deadlines, or team size when accurate.",
  },
  {
    title: "Keep the bullet readable",
    text:
      "One achievement bullet should usually be one sentence. If it becomes too long, split it or remove details that do not support the target job.",
  },
  {
    title: "Match achievements to the job",
    text:
      "Choose achievements that support the role you want next. A sales resume, teacher resume, software resume, and banking resume should highlight different wins.",
  },
];

const relatedPosts = [
  {
    title: "How to Write Work Experience",
    date: "June 22, 2026",
    href: "/content-categories/resume-guides/how-to-write-work-experience-on-a-resume",
    icon: <FiBriefcase />,
  },
  {
    title: "Best Skills for a Resume",
    date: "June 22, 2026",
    href: "/content-categories/resume-guides/best-skills-for-a-resume-2026",
    icon: <FiAward />,
  },
  {
    title: "Resume Mistakes to Avoid",
    date: "June 22, 2026",
    href: "/content-categories/resume-guides/resume-mistakes-to-avoid",
    icon: <FiCheck />,
  },
  {
    title: "Resume Checklist Before Applying",
    date: "June 8, 2026",
    href: "/content-categories/resume-guides/resume-checklist-before-applying",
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
        src="/images/resume-achievements-guide.png"
        alt="Editorial illustration showing resume duties being turned into measurable achievements"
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
      <strong>WIN</strong>
    </div>
  );
}

export default function HowToWriteAchievementsResume() {
  return (
    <>
      <Helmet>
        <title>How to Write Achievements on a Resume (2026 Examples)</title>
        <meta
          name="description"
          content="Learn how to write resume achievements with formulas, examples, action verbs, ATS tips, mistakes, and FAQs for stronger job applications."
        />
      </Helmet>

      <main className="fresh-blog-page">
        <div className="fresh-blog-shell">
          <nav className="fresh-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>Blog</span>
            <span>Resume Tips</span>
            <strong>How to Write Achievements</strong>
          </nav>

          <div className="fresh-blog-layout">
            <article className="fresh-article">
              <span className="fresh-pill">Resume Tips</span>
              <h1>How to Write Achievements on a Resume</h1>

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
                Achievements show the value you created in your previous work, studies, internships,
                freelance projects, or volunteer activities. They make your resume stronger than a
                simple list of duties.
              </p>
              <p>
                Many candidates in Pakistan write what they were responsible for, but employers want
                to know what they improved, solved, completed, delivered, supported, or made easier.
                Achievement-focused bullets help recruiters see your contribution more clearly.
              </p>
              <p>
                This guide explains how to write achievements on a resume with formulas, before-and-
                after examples, number tips, fresher guidance, ATS advice, mistakes to avoid, and FAQs.
              </p>

              <section id="why-achievements-matter" className="fresh-section">
                <h2>Why Resume Achievements Matter</h2>
                <p>
                  A resume duty tells the employer what you were assigned. A resume achievement tells
                  the employer what value came from your work. That difference can make a normal
                  resume feel much stronger.
                </p>
                <p>
                  Achievements are useful for experienced candidates, fresh graduates, interns, and
                  career changers. They can come from jobs, university projects, volunteer work,
                  family business support, freelance assignments, competitions, and certifications.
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

              <section id="duties-vs-achievements" className="fresh-section fresh-split-section">
                <div>
                  <h2>Duties vs Achievements</h2>
                  <p>
                    Duties describe responsibilities. Achievements describe action and value. Your
                    resume can include both, but the strongest bullets usually show what changed or
                    what result your work supported.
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
                  <h3>Achievement can prove</h3>
                  <ol>
                    {proofAreas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ol>
                </div>
              </section>

              <section id="achievement-formula" className="fresh-section fresh-how-to">
                <h2>Resume Achievement Formula</h2>
                <p>
                  The easiest formula is: action verb + task or skill + result or value. You do not
                  need dramatic numbers for every bullet. You need clarity.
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
                    <strong>ACHIEVEMENT BULLETS</strong>
                  </div>
                </div>
              </section>

              <section id="examples" className="fresh-section">
                <h2>Resume Achievement Examples</h2>
                <p>
                  Strong achievements are specific. They explain action and result, even when the
                  result is not a big number.
                </p>
                {examples.map((example) => (
                  <div className="fresh-example-card" key={example.title}>
                    <h3>{example.title}</h3>
                    <p><strong>Before:</strong> {example.before}</p>
                    <p><strong>After:</strong> {example.after}</p>
                  </div>
                ))}
              </section>

              <section id="numbers" className="fresh-section">
                <h2>How to Use Numbers in Achievements</h2>
                <p>
                  Numbers make achievements easier to understand, but they must be honest. If you
                  have exact numbers, use them. If you do not, use realistic ranges or describe the
                  improvement in words.
                </p>
                <ul className="fresh-check-list">
                  <li>Number of customers, calls, leads, students, orders, reports, or projects.</li>
                  <li>Percentage improvements in accuracy, speed, sales, attendance, or completion.</li>
                  <li>Deadlines met, monthly targets, weekly reports, or daily workload.</li>
                  <li>Team size, branch support, departments coordinated, or accounts handled.</li>
                  <li>Time saved, errors reduced, complaints resolved, or records organized.</li>
                </ul>
                <p>
                  Never invent numbers. A believable achievement is better than an exaggerated claim
                  that becomes difficult to explain during an interview.
                </p>
              </section>

              <section id="freshers" className="fresh-section">
                <h2>Can Freshers Write Resume Achievements?</h2>
                <p>
                  Yes. Freshers may not have full-time job results, but they can still show useful
                  achievements from internships, coursework, academic projects, volunteer work,
                  presentations, student societies, competitions, or personal learning projects.
                </p>
                <ul className="fresh-check-list">
                  <li>Completed a final-year project with a working demo or report.</li>
                  <li>Prepared presentations, research files, dashboards, or assignments.</li>
                  <li>Supported an internship team with documentation, customer records, or reports.</li>
                  <li>Organized a class activity, event, competition, or volunteer campaign.</li>
                  <li>Built a portfolio project using a relevant tool or technology.</li>
                </ul>
              </section>

              <section id="ats" className="fresh-section">
                <h2>ATS Tips for Achievement Bullets</h2>
                <p>
                  Achievement bullets can also improve ATS matching because they naturally include
                  role-specific keywords, tools, and duties from the job description.
                </p>
                <ul className="fresh-check-list">
                  <li>Use action verbs such as improved, managed, prepared, achieved, or developed.</li>
                  <li>Include job-specific keywords inside achievement bullets when they are true.</li>
                  <li>Keep bullets short and readable.</li>
                  <li>Avoid vague achievements that do not explain what changed.</li>
                  <li>Use common tool names such as Excel, CRM, QuickBooks, React, or AutoCAD where relevant.</li>
                </ul>
              </section>

              <section id="mistakes" className="fresh-section">
                <h2>Common Achievement Writing Mistakes</h2>
                <p>
                  Achievement bullets should be clear and believable. Avoid these mistakes before
                  sending your resume.
                </p>
                <ul className="fresh-check-list">
                  <li>Writing only job duties instead of results.</li>
                  <li>Inventing numbers or exaggerating impact.</li>
                  <li>Using weak verbs such as helped without explaining how.</li>
                  <li>Adding achievements unrelated to the target job.</li>
                  <li>Making every bullet too long.</li>
                  <li>Using confidential client, revenue, or internal data without permission.</li>
                </ul>
              </section>

              <section id="faq" className="fresh-section fresh-faqs">
                <h2>Resume Achievement FAQs</h2>
                <h3>What if I do not have big achievements?</h3>
                <p>
                  Small improvements still count. Accuracy, deadlines, customer handling, reports
                  completed, records organized, students supported, and problems solved can all
                  become achievements.
                </p>
                <h3>Can freshers write achievements?</h3>
                <p>
                  Yes. Freshers can use academic projects, internships, presentations, student
                  societies, volunteer work, coursework outcomes, and portfolio projects.
                </p>
                <h3>Should every bullet be an achievement?</h3>
                <p>
                  Not every bullet needs a number, but most bullets should show action,
                  responsibility, and value. A resume full of only duties usually feels weaker.
                </p>
                <h3>Can I mention confidential results?</h3>
                <p>
                  Avoid confidential details. Use percentages, ranges, or general wording if exact
                  client, revenue, or internal data cannot be shared.
                </p>
              </section>

              <section className="fresh-section fresh-final">
                <h2>Make Your Value Visible</h2>
                <div className="fresh-final-layout">
                  <AvatarArt />
                  <ul>
                    <li>Start each achievement with a strong action verb.</li>
                    <li>Explain what you did and what value it created.</li>
                    <li>Use honest numbers when they make the result clearer.</li>
                    <li>Choose achievements that match your target job.</li>
                    <li>Rewrite weak duties into clear action-and-result statements.</li>
                  </ul>
                </div>
                <p>
                  Achievements help employers understand how you work and what you can contribute.
                  They turn your resume from a duty list into a stronger career story.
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
                <Link to="/content-categories/resume-guides/resume-mistakes-to-avoid">
                  <FiChevronLeft />
                  <span>
                    <small>Previous Post</small>
                    Resume Mistakes to Avoid
                  </span>
                </Link>
                <Link to="/content-categories/resume-guides/one-page-vs-two-page-resume">
                  <span>
                    <small>Next Post</small>
                    One Page vs Two Page Resume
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

