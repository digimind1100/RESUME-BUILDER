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
  { id: "why-it-matters", label: "Why experience matters" },
  { id: "experience-format", label: "Experience format" },
  { id: "sample", label: "Work experience sample" },
  { id: "skills-proof", label: "Prove your skills" },
  { id: "step-by-step", label: "Step-by-step method" },
  { id: "examples", label: "Weak vs strong bullets" },
  { id: "ats", label: "ATS tips" },
  { id: "mistakes", label: "Mistakes to avoid" },
  { id: "faq", label: "Experience FAQs" },
];

const benefits = [
  {
    icon: <FiBriefcase />,
    title: "Shows real proof",
    text: "Employers see what you handled, where you worked, and how you contributed.",
  },
  {
    icon: <FiTrendingUp />,
    title: "Turns duties into value",
    text: "Achievement bullets show results instead of only routine responsibilities.",
  },
  {
    icon: <FiSearch />,
    title: "Improves ATS matching",
    text: "Relevant job titles, tools, and duties help your resume match the job post.",
  },
  {
    icon: <FiTarget />,
    title: "Supports interviews",
    text: "Clear experience bullets give you strong talking points during interviews.",
  },
];

const steps = [
  {
    title: "Start with your most recent job",
    text: "Use reverse chronological order. Put your current or most recent role first, then list older roles below it. This helps recruiters quickly understand your career path, latest responsibilities, and current level of experience.",
  },
  {
    title: "Add the job title, company, location, and dates",
    text: "Each role should include a clear job title, company name, city or remote status, and employment dates. Missing dates or unclear company names can make the section look incomplete or less trustworthy.",
  },
  {
    title: "Write achievement-focused bullet points",
    text: "Avoid writing only routine duties. A strong bullet explains what you did, which skill or tool you used, and what result or improvement came from your work.",
  },
  {
    title: "Match your bullets to the job description",
    text: "Read the job post and notice repeated skills, tools, duties, and industry terms. If you have matching experience, include similar wording naturally so both ATS systems and recruiters can connect your background to the role.",
  },
  {
    title: "Use numbers when possible",
    text: "Numbers make work experience more believable. You can mention targets achieved, customers handled, reports prepared, time saved, team size, revenue supported, orders processed, or projects completed.",
  },
  {
    title: "Keep every bullet concise",
    text: "One bullet should usually be one line or two short lines. Long paragraphs make the resume harder to scan. Short, specific bullets are easier for recruiters to understand quickly.",
  },
];

const relatedPosts = [
  {
    title: "Software Engineer Resume Example",
    date: "June 8, 2026",
    href: "/content-categories/resume-examples/software-engineer-resume-example-2026",
    icon: <FiFileText />,
  },
  {
    title: "Best CV Format for Freshers",
    date: "June 22, 2026",
    href: "/content-categories/resume-guides/best-cv-format-for-freshers-in-pakistan-2026",
    icon: <FiClipboard />,
  },
  {
    title: "Resume Checklist Before Applying",
    date: "June 8, 2026",
    href: "/content-categories/resume-guides/resume-checklist-before-applying",
    icon: <FiCheck />,
  },
  {
    title: "Best Skills for a Resume",
    date: "June 8, 2026",
    href: "/content-categories/resume-guides/best-skills-for-a-resume-2026",
    icon: <FiAward />,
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
        src="/images/work-experience-resume-guide.png"
        alt="Editorial illustration showing resume work experience timeline cards and achievement metrics"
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
      <strong>EXP</strong>
    </div>
  );
}

export default function HowToWriteWorkExperienceResume() {
  return (
    <>
      <Helmet>
        <title>How to Write Work Experience on a Resume (2026 Guide)</title>
        <meta
          name="description"
          content="Learn how to write work experience on a resume with examples, action verbs, achievement bullets, ATS tips, mistakes, and FAQs for 2026."
        />
      </Helmet>

      <main className="fresh-blog-page">
        <div className="fresh-blog-shell">
          <nav className="fresh-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>Blog</span>
            <span>Resume Tips</span>
            <strong>How to Write Work Experience</strong>
          </nav>

          <div className="fresh-blog-layout">
            <article className="fresh-article">
              <span className="fresh-pill">Resume Tips</span>
              <h1>How to Write Work Experience on a Resume</h1>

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
                The work experience section is usually the most important part of a resume. It tells
                employers what you have done, where you have worked, which responsibilities you
                handled, and what results you created.
              </p>
              <p>
                For job seekers in Pakistan, this section is often the difference between being
                shortlisted and being ignored. Recruiters want to see practical experience, but they
                also want it written in a clear and professional way.
              </p>
              <p>
                A strong work experience section does more than list duties. It proves skills through
                real situations. It shows how you handled customers, reports, sales targets, classroom
                work, technical tasks, operations, finance, design, support, management, or any other
                work connected to the job you want.
              </p>
              <p>
                This guide explains how to write work experience on a resume using simple steps,
                examples, ATS-friendly wording, action verbs, measurable achievements, and common
                mistakes to avoid. You can use the same approach for local jobs, remote roles, and
                international applications.
              </p>

              <section id="why-it-matters" className="fresh-section">
                <h2>Why Work Experience Matters</h2>
                <p>
                  Employers hire people to solve problems, support teams, serve customers, increase
                  sales, improve processes, teach students, manage operations, or deliver projects.
                  Your work experience section is where you prove that you have already done useful
                  work in a real environment.
                </p>
                <p>
                  Even if your job title was simple, your experience may still show valuable skills.
                  Customer follow-up, reporting, documentation, team coordination, problem solving,
                  data entry, scheduling, inventory checks, teaching support, or technical assistance
                  can all become strong resume bullets when written clearly.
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

              <section id="experience-format" className="fresh-section fresh-split-section">
                <div>
                  <h2>Best Format for Work Experience</h2>
                  <p>
                    Use reverse chronological order. This means your current or most recent role
                    appears first. For each job, include your job title, company name, location, dates,
                    and three to six strong bullet points.
                  </p>
                  <p>
                    Recent and relevant jobs deserve more detail. Older or unrelated jobs can be
                    shorter. If you have many years of experience, focus on the roles that support the
                    job you are applying for now.
                  </p>
                  <p>
                    If you are a fresher, include internships, volunteer work, freelance projects,
                    family business support, university projects, or part-time work. Fresh graduates
                    can also review{" "}
                    <Link to="/content-categories/resume-guides/best-cv-format-for-freshers-in-pakistan-2026">
                      Best CV Format for Freshers
                    </Link>{" "}
                    to understand how to present limited experience professionally.
                  </p>
                </div>
                <div className="fresh-sample-box">
                  <h3>Experience Section Order</h3>
                  <ol>
                    <li>Job Title</li>
                    <li>Company Name</li>
                    <li>City or Remote Status</li>
                    <li>Employment Dates</li>
                    <li>Achievement-focused Bullets</li>
                  </ol>
                </div>
              </section>

              <section id="sample" className="fresh-section">
                <h2>Work Experience Sample</h2>
                <p>
                  A strong work experience section uses job title, company name, dates, location, and
                  bullet points that show impact.
                </p>
                <div className="fresh-example-card">
                  <h3>Sales Executive</h3>
                  <p>ABC Distribution, Lahore | January 2023 to Present</p>
                </div>
                <div className="fresh-example-card">
                  <h3>Strong Experience Bullets</h3>
                  <ul className="fresh-check-list">
                    <li>Achieved 115% of monthly sales target by developing new retail accounts.</li>
                    <li>Maintained customer follow-up records in CRM and improved repeat orders.</li>
                    <li>Prepared weekly sales reports with pipeline and recovery updates.</li>
                    <li>Coordinated with warehouse and accounts teams to resolve delivery issues.</li>
                  </ul>
                </div>
              </section>

              <section id="skills-proof" className="fresh-section">
                <h2>Use Experience to Prove Your Skills</h2>
                <p>
                  Do not only list skills in a separate section. Your work experience should prove
                  that you used those skills in real situations. A skill becomes more believable when
                  the recruiter can see where and how you used it.
                </p>
                <ul className="fresh-check-list">
                  <li>Team coordination with managers, customers, departments, or vendors.</li>
                  <li>Reporting and documentation using Excel, CRM, ERP, Google Sheets, or Word.</li>
                  <li>Problem solving in customer service, operations, sales, finance, or teaching.</li>
                  <li>Communication through calls, emails, meetings, follow-ups, and presentations.</li>
                  <li>Technical, accounting, design, teaching, marketing, or industry-specific tools.</li>
                </ul>
                <p>
                  You can also start with{" "}
                  <Link to="/templates">professional resume templates</Link> and compare your
                  structure with our{" "}
                  <Link to="/content-categories/resume-examples/software-engineer-resume-example-2026">
                    Software Engineer Resume Example
                  </Link>{" "}
                  to see how role-specific experience can be organized.
                </p>
              </section>

              <section id="step-by-step" className="fresh-section fresh-how-to">
                <h2>How to Write Work Experience Step by Step</h2>
                <p>
                  Follow this process when rewriting your work experience for a new application.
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
                    <strong>WORK EXPERIENCE</strong>
                  </div>
                </div>
              </section>

              <section id="examples" className="fresh-section">
                <h2>Weak vs Strong Work Experience Bullets</h2>
                <p>
                  The easiest way to improve your work experience section is to replace vague duty
                  statements with specific action-and-result statements.
                </p>
                <div className="fresh-example-card">
                  <h3>Weak</h3>
                  <p>Handled customers and office work.</p>
                </div>
                <div className="fresh-example-card">
                  <h3>Stronger</h3>
                  <p>
                    Handled 40+ customer inquiries per day, updated complaint records in Excel, and
                    coordinated with the support team to reduce pending follow-ups.
                  </p>
                </div>
                <div className="fresh-example-card">
                  <h3>Weak</h3>
                  <p>Responsible for reports.</p>
                </div>
                <div className="fresh-example-card">
                  <h3>Stronger</h3>
                  <p>
                    Prepared weekly sales and recovery reports for management, highlighting pipeline
                    updates, delayed payments, and high-priority customer accounts.
                  </p>
                </div>
              </section>

              <section id="ats" className="fresh-section">
                <h2>ATS and Formatting Tips</h2>
                <p>
                  A strong resume should be easy for both people and software to read. Many companies
                  use applicant tracking systems before a recruiter reviews applications, so simple
                  formatting and relevant wording matter.
                </p>
                <ul className="fresh-check-list">
                  <li>Use standard headings such as Work Experience or Professional Experience.</li>
                  <li>Include job titles that match common industry wording.</li>
                  <li>Add keywords from the job post naturally in your bullets.</li>
                  <li>Avoid placing experience inside images, icons, or complex tables.</li>
                  <li>Keep dates, company names, and job titles in readable text.</li>
                </ul>
              </section>

              <section id="mistakes" className="fresh-section">
                <h2>Common Work Experience Mistakes</h2>
                <p>
                  These mistakes make an otherwise good resume look weak or unfinished. Review them
                  before you submit your next application.
                </p>
                <ul className="fresh-check-list">
                  <li>Writing responsibilities only and not showing results.</li>
                  <li>Using the same bullets for every job application.</li>
                  <li>Leaving out dates, job titles, or company names.</li>
                  <li>Adding too many old or unrelated jobs.</li>
                  <li>Using vague phrases such as worked hard or handled tasks.</li>
                  <li>Writing long paragraphs instead of short bullet points.</li>
                  <li>Forgetting to include tools, systems, or role-specific keywords.</li>
                </ul>
              </section>

              <section id="faq" className="fresh-section fresh-faqs">
                <h2>Work Experience FAQs</h2>
                <h3>How many bullet points should each job have?</h3>
                <p>
                  Use three to six bullet points for recent and relevant roles. Older or less relevant
                  jobs may need only one to three bullets.
                </p>
                <h3>Should fresh graduates include internships?</h3>
                <p>
                  Yes. Internships, projects, volunteer work, part-time jobs, and university
                  activities can show practical skills when full-time experience is limited.
                </p>
                <h3>Can I include unpaid work?</h3>
                <p>
                  Yes, if it is relevant. Freelance work, family business support, volunteer projects,
                  and internships can all be useful when written professionally.
                </p>
                <h3>Should I mention salary in work experience?</h3>
                <p>
                  No. Salary information should not be included in your resume. Discuss salary later
                  during the hiring process.
                </p>
              </section>

              <section className="fresh-section fresh-final">
                <h2>Create a Strong Work Experience Section</h2>
                <div className="fresh-final-layout">
                  <AvatarArt />
                  <ul>
                    <li>Focus on what you did, which skills you used, and what improved.</li>
                    <li>Use action verbs such as managed, prepared, coordinated, increased, or improved.</li>
                    <li>Match your strongest experience to the job description.</li>
                    <li>Use numbers when they make your result clearer.</li>
                    <li>Keep formatting simple and ATS friendly.</li>
                  </ul>
                </div>
                <p>
                  A clean layout and focused bullet points will make your resume easier to read and
                  stronger for both Pakistani and international job applications.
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
                <Link to="/content-categories/resume-guides/how-to-make-ats-friendly-resume-in-pakistan-2026">
                  <FiChevronLeft />
                  <span>
                    <small>Previous Post</small>
                    How to Make an ATS Friendly Resume
                  </span>
                </Link>
                <Link to="/content-categories/resume-guides/best-skills-for-a-resume-2026">
                  <span>
                    <small>Next Post</small>
                    Best Skills for a Resume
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
              <p className="fresh-copyright">© 2026 Resume Builder. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

