import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FiAlertCircle,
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
  FiSend,
  FiShield,
  FiStar,
  FiTarget,
  FiTwitter,
  FiUser,
} from "react-icons/fi";

const content = [
  { id: "quick-check", label: "Quick check" },
  { id: "contact", label: "Contact details" },
  { id: "job-match", label: "Match the job" },
  { id: "sections", label: "Sections to review" },
  { id: "formatting", label: "Formatting checks" },
  { id: "ats", label: "ATS checks" },
  { id: "file", label: "File and sending" },
  { id: "mistakes", label: "Mistakes to avoid" },
  { id: "faq", label: "Checklist FAQs" },
];

const benefits = [
  {
    icon: <FiShield />,
    title: "Reduces small mistakes",
    text: "A final review catches wrong dates, spelling issues, missing contact details, and weak file names.",
  },
  {
    icon: <FiTarget />,
    title: "Improves job match",
    text: "You can confirm that the resume speaks directly to the role before you send it.",
  },
  {
    icon: <FiSearch />,
    title: "Supports ATS scanning",
    text: "Clean headings, readable text, and job-specific keywords help your resume pass early screening.",
  },
  {
    icon: <FiSend />,
    title: "Builds confidence",
    text: "You apply knowing the correct version is attached and the resume is ready for a recruiter.",
  },
];

const contactChecks = [
  "Your phone number is correct and active.",
  "Your email address looks professional.",
  "Your city and location are accurate for the job.",
  "Your LinkedIn or portfolio link opens correctly.",
  "No old address, wrong number, or broken link remains on the resume.",
];

const sectionChecks = [
  "Contact details",
  "Professional summary",
  "Skills",
  "Work experience",
  "Achievements",
  "Education",
  "Certifications",
  "Projects",
  "Portfolio or LinkedIn links",
  "File format and file name",
];

const reviewSteps = [
  {
    title: "Compare with the job description",
    text:
      "Check whether your resume includes the important skills, tools, qualifications, and responsibilities mentioned in the job post.",
  },
  {
    title: "Read from top to bottom",
    text:
      "Make sure the first half of your resume clearly shows who you are, what role you want, and why you are suitable.",
  },
  {
    title: "Check every date and title",
    text:
      "Incorrect dates, inconsistent job titles, or missing company names can create confusion and reduce trust.",
  },
  {
    title: "Confirm achievements are visible",
    text:
      "Replace plain duties with results where possible, especially in recent roles, internships, projects, or leadership work.",
  },
  {
    title: "Send the right version",
    text:
      "If you have different resumes for different roles, confirm that you are attaching the correct one before emailing or uploading.",
  },
  {
    title: "Open the final PDF",
    text:
      "Open the exact file you plan to send on desktop and mobile to confirm spacing, page breaks, links, and readability.",
  },
];

const atsChecks = [
  "Confirm that the resume uses readable text.",
  "Use standard headings such as Summary, Skills, Experience, Education, and Certifications.",
  "Include relevant keywords from the job post naturally.",
  "Avoid complex formatting that may break on job portals.",
  "Do not place important details only inside images, icons, or decorative graphics.",
  "Use a standard file type requested by the employer.",
];

const fileChecks = [
  "Use a professional file name such as Ayesha-Khan-Teacher-Resume.pdf.",
  "Attach the correct version for the role.",
  "Check the file size before uploading to job portals.",
  "Make sure the PDF opens correctly after exporting.",
  "Use the same name, phone number, and email in the resume and application form.",
];

const relatedPosts = [
  {
    title: "One Page vs Two Page Resume",
    date: "June 22, 2026",
    href: "/content-categories/resume-guides/one-page-vs-two-page-resume",
    icon: <FiFileText />,
  },
  {
    title: "Resume Mistakes to Avoid",
    date: "June 22, 2026",
    href: "/content-categories/resume-guides/resume-mistakes-to-avoid",
    icon: <FiAlertCircle />,
  },
  {
    title: "ATS Keywords for Resumes",
    date: "June 16, 2026",
    href: "/content-categories/resume-guides/ats-keywords-for-resumes",
    icon: <FiSearch />,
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
        src="/images/resume-checklist-before-applying-guide.png"
        alt="Editorial illustration of a resume checklist being reviewed before applying"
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
      <strong>READY</strong>
    </div>
  );
}

export default function ResumeChecklistBeforeApplying() {
  return (
    <>
      <Helmet>
        <title>Resume Checklist Before Applying for Jobs in 2026</title>
        <meta
          name="description"
          content="Use this resume checklist before applying for jobs in 2026. Check formatting, ATS keywords, experience, skills, mistakes, and final details."
        />
      </Helmet>

      <main className="fresh-blog-page">
        <div className="fresh-blog-shell">
          <nav className="fresh-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>Blog</span>
            <span>Resume Tips</span>
            <strong>Resume Checklist Before Applying</strong>
          </nav>

          <div className="fresh-blog-layout">
            <article className="fresh-article">
              <span className="fresh-pill">Resume Tips</span>
              <h1>Resume Checklist Before Applying</h1>

              <div className="fresh-meta-share">
                <div className="fresh-meta">
                  <AvatarArt small />
                  <span>By Admin Team</span>
                  <i />
                  <span>June 8, 2026</span>
                  <i />
                  <span>11 min read</span>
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
                Before you send a resume, take a few minutes to review it carefully. A final
                checklist can help you catch mistakes, improve clarity, and make sure the resume
                matches the job.
              </p>
              <p>
                Many job seekers in Pakistan apply quickly through WhatsApp, email, LinkedIn,
                Rozee, Indeed, and company portals. Speed is useful, but sending a weak resume again
                and again will not help.
              </p>
              <p>
                Use this resume checklist before every application so your document is accurate,
                relevant, easy to read, and ready for both recruiters and ATS systems.
              </p>

              <section id="quick-check" className="fresh-section">
                <h2>Quick Resume Review Before You Apply</h2>
                <p>
                  A final resume check should not take hours. The goal is to pause, compare your
                  resume with the job post, confirm the important details, and send the correct file.
                </p>
                <p>
                  If you only do one thing before applying, confirm that your contact details,
                  target role, skills, recent experience, and file name are correct. These small
                  checks can protect an otherwise strong application.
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

              <section id="contact" className="fresh-section fresh-split-section">
                <div>
                  <h2>Check Your Contact Details First</h2>
                  <p>
                    Recruiters cannot shortlist you if they cannot contact you. Before reviewing
                    design, keywords, or achievements, check the simple details at the top of your
                    resume.
                  </p>
                  <p>
                    Use a professional email address, active phone number, and correct city. If you
                    include LinkedIn, GitHub, Behance, or a portfolio, open the link and confirm it
                    works.
                  </p>
                </div>
                <div className="fresh-sample-box">
                  <h3>Contact detail checklist</h3>
                  <ol>
                    {contactChecks.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </div>
              </section>

              <section id="job-match" className="fresh-section">
                <h2>Compare Your Resume With the Job Description</h2>
                <p>
                  A resume should not be the same for every job. You do not need to rewrite
                  everything, but you should adjust your summary, skills, and strongest experience
                  bullets for the role you are applying to.
                </p>
                <p>
                  Read the job post and underline important skills, tools, responsibilities, and
                  qualifications. Then check whether your resume mentions the most relevant ones in
                  natural language.
                </p>
                <ul className="fresh-check-list">
                  <li>The target job title appears in your summary or recent experience.</li>
                  <li>Your top skills match the role instead of looking generic.</li>
                  <li>Your strongest achievements support the employer's needs.</li>
                  <li>Your resume avoids unrelated details that distract from the role.</li>
                  <li>The first half of the resume quickly explains why you are suitable.</li>
                </ul>
              </section>

              <section id="sections" className="fresh-section fresh-split-section">
                <div>
                  <h2>Sections to Review Before Sending</h2>
                  <p>
                    A good checklist covers every major section, not only spelling and formatting.
                    Review each part as if you are the recruiter seeing it for the first time.
                  </p>
                  <p>
                    If a section is weak, unclear, or unrelated, improve it before applying. One
                    strong resume version sent carefully is better than twenty rushed applications.
                  </p>
                </div>
                <div className="fresh-sample-box">
                  <h3>Review these sections</h3>
                  <ol>
                    {sectionChecks.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </div>
              </section>

              <section id="formatting" className="fresh-section fresh-how-to">
                <h2>How to Review Your Resume Before Applying</h2>
                <p>
                  Follow this process before you email, upload, or send your resume through a job
                  portal. It keeps the review quick but thorough.
                </p>
                <div className="fresh-how-layout">
                  <ol>
                    {reviewSteps.map((step, index) => (
                      <li key={step.title}>
                        <span>{index + 1}</span>
                        <strong>{step.title}</strong>
                        <p>{step.text}</p>
                      </li>
                    ))}
                  </ol>
                  <div className="fresh-ats-card" aria-hidden="true">
                    <MiniResumeArt />
                    <strong>FINAL CHECK</strong>
                  </div>
                </div>
              </section>

              <section id="ats" className="fresh-section">
                <h2>ATS Checks Before Applying Online</h2>
                <p>
                  Many job portals and company websites use Applicant Tracking Systems to process
                  resumes. Your resume should be easy for both software and humans to read.
                </p>
                <ul className="fresh-check-list">
                  {atsChecks.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>
                  If you are unsure about structure, start with{" "}
                  <Link to="/templates">professional resume templates</Link> and compare your
                  content with the{" "}
                  <Link to="/content-categories/resume-guides/ats-resume-guide">ATS Resume Guide</Link>.
                </p>
              </section>

              <section id="file" className="fresh-section">
                <h2>File Name and Sending Checklist</h2>
                <p>
                  The final file can also affect your impression. A file named
                  finalresume2new.pdf looks careless, while a clear file name helps recruiters save
                  and identify your resume.
                </p>
                <div className="fresh-example-card">
                  <h3>Good file name example</h3>
                  <p>Ayesha-Khan-Teacher-Resume.pdf</p>
                </div>
                <ul className="fresh-check-list">
                  {fileChecks.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section id="mistakes" className="fresh-section">
                <h2>Common Mistakes to Avoid Before Applying</h2>
                <p>
                  Most resume mistakes are simple, but they can still reduce trust. A recruiter may
                  not ignore an outdated phone number, wrong job title, weak file name, or obvious
                  spelling mistake.
                </p>
                <ul className="fresh-check-list">
                  <li>Sending the wrong resume version.</li>
                  <li>Forgetting to update phone number, email, or city.</li>
                  <li>Using a file name like finalresume2new.pdf.</li>
                  <li>Applying without checking job-specific keywords.</li>
                  <li>Leaving spelling mistakes in headings or job titles.</li>
                  <li>Submitting a resume with broken LinkedIn or portfolio links.</li>
                  <li>Sending a resume that still mentions an old target role.</li>
                </ul>
                <p>
                  For a deeper review, read our guide on{" "}
                  <Link to="/content-categories/resume-guides/resume-mistakes-to-avoid">Resume Mistakes to Avoid</Link>.
                </p>
              </section>

              <section id="faq" className="fresh-section fresh-faqs">
                <h2>Resume Checklist FAQs</h2>
                <h3>Should I customize my resume for every job?</h3>
                <p>
                  Yes. At least adjust the summary, skills, and most relevant experience bullets
                  for the role. Small changes can make your resume feel much more targeted.
                </p>
                <h3>What file name should I use?</h3>
                <p>
                  Use your name and target role, such as Ali-Raza-Accountant-Resume.pdf. Keep it
                  simple, professional, and easy to identify.
                </p>
                <h3>Should I check my resume on mobile?</h3>
                <p>
                  Yes. Many recruiters open resumes on phones, so make sure the PDF is readable on
                  both mobile and desktop.
                </p>
                <h3>How often should I update my resume?</h3>
                <p>
                  Update it whenever you gain a new skill, complete a project, change jobs, finish
                  a certification, or target a different role.
                </p>
              </section>

              <section className="fresh-section fresh-final">
                <h2>Apply With Confidence</h2>
                <div className="fresh-final-layout">
                  <AvatarArt />
                  <ul>
                    <li>Check contact details before anything else.</li>
                    <li>Match your summary, skills, and achievements to the job post.</li>
                    <li>Review formatting, dates, headings, and links.</li>
                    <li>Confirm ATS readability before uploading to job portals.</li>
                    <li>Send the correct file with a professional file name.</li>
                  </ul>
                </div>
                <p>
                  A final resume checklist helps you avoid simple errors and send a stronger
                  application. The goal is to make your resume accurate, relevant, and easy to read.
                </p>
                <div className="fresh-inline-cta">
                  <span><FiStar /></span>
                  <p>
                    Build a polished resume with clean sections, professional formatting, and a
                    ready-to-send structure.
                  </p>
                  <Link to="/florence-classic">Create Your Resume Now</Link>
                </div>
              </section>

              <nav className="fresh-post-nav" aria-label="Post navigation">
                <Link to="/content-categories/resume-guides/one-page-vs-two-page-resume">
                  <FiChevronLeft />
                  <span>
                    <small>Previous Post</small>
                    One Page vs Two Page Resume
                  </span>
                </Link>
                <Link to="/content-categories/resume-guides/ats-keywords-for-resumes">
                  <span>
                    <small>Next Post</small>
                    ATS Keywords for Resumes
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

