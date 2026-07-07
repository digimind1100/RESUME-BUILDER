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
  FiTwitter,
  FiUser,
} from "react-icons/fi";

const content = [
  { id: "what-is-ats", label: "What an ATS checks" },
  { id: "simple-format", label: "Simple ATS format" },
  { id: "keywords", label: "Use resume keywords" },
  { id: "sections", label: "Standard sections" },
  { id: "bullets", label: "ATS-friendly bullets" },
  { id: "file-format", label: "File type and layout" },
  { id: "mistakes", label: "Mistakes to avoid" },
  { id: "checklist", label: "Before applying" },
  { id: "faq", label: "ATS resume FAQs" },
];

const benefits = [
  {
    icon: <FiSearch />,
    title: "Easier to parse",
    text: "Clean headings and text-based content help software read your resume correctly.",
  },
  {
    icon: <FiTarget />,
    title: "Better keyword match",
    text: "Relevant skills and job terms make your experience easier to connect with the role.",
  },
  {
    icon: <FiUser />,
    title: "Recruiter-friendly",
    text: "A simple resume is faster for hiring teams to scan after the ATS stage.",
  },
  {
    icon: <FiShield />,
    title: "Fewer hidden errors",
    text: "Avoiding images, odd columns, and decorative boxes reduces parsing problems.",
  },
];

const howToSteps = [
  {
    title: "Start with a clean structure",
    text: "Use one main column when possible, simple spacing, readable fonts, and clear section names. ATS systems do not reward complicated design. Your goal is to help software and recruiters understand your profile without guessing where information belongs.",
  },
  {
    title: "Read the job description before writing",
    text: "The job post tells you what the employer wants. Look for repeated skills, tools, qualifications, responsibilities, and industry terms. Add the ones that honestly match your experience in your summary, skills, work experience, education, projects, and certifications.",
  },
  {
    title: "Use standard section headings",
    text: "Headings like Professional Summary, Skills, Work Experience, Education, Certifications, and Projects are easy for systems to understand. Creative headings may look interesting, but they can make your resume harder to classify.",
  },
  {
    title: "Write specific bullet points",
    text: "Each bullet should explain what you did, the tool or skill you used, and the result or purpose. Vague lines such as 'responsible for office work' are weaker than clear statements with tasks, tools, and outcomes.",
  },
  {
    title: "Keep important details in normal text",
    text: "Do not place your contact details, job titles, skills, or dates only inside images, icons, shapes, or complex tables. If the ATS cannot read the text, the recruiter may never see your strongest details.",
  },
  {
    title: "Save the file the employer requests",
    text: "PDF is usually safe for clean resumes, but some job portals ask for DOCX. Follow the employer's instruction and use a professional file name such as Sara-Ahmed-Marketing-Resume.pdf.",
  },
];

const relatedPosts = [
  {
    title: "Best CV Format for Freshers",
    date: "June 22, 2026",
    href: "/content-categories/resume-guides/best-cv-format-for-freshers-in-pakistan-2026",
    icon: <FiFileText />,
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
        src="/images/ats-friendly-resume-guide.png"
        alt="Editorial illustration showing an ATS scanning a resume with keyword and checklist signals"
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

export default function HowToMakeAtsFriendlyResume() {
  return (
    <>
      <Helmet>
        <title>How to Make an ATS Friendly Resume: Complete 2026 Guide</title>
        <meta
          name="description"
          content="Learn how to make an ATS friendly resume with clean formatting, keywords, section structure, examples, mistakes, FAQs, and related resume guides."
        />
      </Helmet>

      <main className="fresh-blog-page">
        <div className="fresh-blog-shell">
          <nav className="fresh-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>Blog</span>
            <span>Resume Tips</span>
            <strong>How to Make an ATS Friendly Resume</strong>
          </nav>

          <div className="fresh-blog-layout">
            <article className="fresh-article">
              <span className="fresh-pill">Resume Tips</span>
              <h1>How to Make an ATS Friendly Resume</h1>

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
                An ATS friendly resume is a resume that can be read clearly by Applicant Tracking
                Systems and human recruiters. Many employers use ATS software to scan resumes before
                shortlisting candidates, so your formatting, wording, and section structure matter.
              </p>
              <p>
                The goal is not to trick software. The goal is to make your qualifications easy to
                find. If your resume uses heavy graphics, unclear headings, missing keywords, or
                information hidden inside images, the system may not understand your background even
                when you are a good match for the job.
              </p>
              <p>
                A Resume Builder, CV Maker, or Online Resume Builder can help you start with a clean
                structure, but you still need to write content that matches the role. ATS software
                usually looks for job titles, skills, tools, degrees, dates, certifications, and
                experience details. Recruiters then review the resume to decide whether your profile
                looks relevant and credible.
              </p>
              <p>
                This guide explains how to make an ATS friendly resume in a practical way. You will
                learn how to choose a simple format, use keywords naturally, write clear bullet points,
                avoid common mistakes, and check your resume before applying. It is especially useful
                if you are preparing a fresh graduate resume, student resume format, professional CV,
                or job-specific resume for online applications.
              </p>

              <section id="what-is-ats" className="fresh-section fresh-split-section">
                <div>
                  <h2>What Does an ATS Check?</h2>
                  <p>
                    An Applicant Tracking System helps employers collect, organize, and filter job
                    applications. It reads resume text and tries to identify important details such as
                    your name, contact information, skills, education, job titles, company names,
                    dates, and qualifications.
                  </p>
                  <p>
                    Different systems work differently, but most of them depend on readable text and
                    familiar structure. If your resume is mostly an image, uses unusual section names,
                    or places important information in complex design elements, the ATS may miss or
                    misread details. That can hurt your chances before a person even reviews your CV.
                  </p>
                  <p>
                    A strong ATS resume is also a strong recruiter resume. Clear headings, relevant
                    keywords, concise bullets, and consistent formatting help both software and humans.
                    The best approach is simple: write honestly, structure clearly, and match your
                    resume to the job description.
                  </p>
                </div>
                <div className="fresh-sample-box">
                  <h3>ATS Friendly Structure</h3>
                  <ol>
                    <li>Contact Information</li>
                    <li>Professional Summary</li>
                    <li>Key Skills</li>
                    <li>Work Experience</li>
                    <li>Projects or Certifications</li>
                    <li>Education</li>
                  </ol>
                </div>
              </section>

              <section id="simple-format" className="fresh-section">
                <h2>Use a Simple Resume Format</h2>
                <p>
                  The safest ATS friendly resume format is clean, text-based, and easy to scan. Use
                  common fonts such as Arial, Calibri, Aptos, or similar readable fonts. Keep your
                  font size professional, use enough spacing, and avoid squeezing too much information
                  onto one page.
                </p>
                <p>
                  A simple layout does not mean boring. It means controlled. You can still use a
                  modern template, clear hierarchy, section dividers, and a polished look. What you
                  should avoid is over-designing the page with heavy graphics, large icons, decorative
                  boxes, complicated columns, or text placed inside images.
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

              <section id="keywords" className="fresh-section">
                <h2>Add Keywords From the Job Description</h2>
                <p>
                  Keywords are the role-specific words that connect your resume to the job. They may
                  include skills, tools, certifications, job titles, responsibilities, industries, or
                  qualifications. For example, an accountant job post may mention Excel, bookkeeping,
                  financial reporting, tax filing, QuickBooks, accounts payable, and reconciliation.
                </p>
                <p>
                  You should add keywords only when they honestly apply to you. Keyword stuffing looks
                  unnatural and can weaken your resume. Instead, place the right words in meaningful
                  sections. Add core tools in Skills, important responsibilities in Work Experience,
                  and role-specific qualifications in Education or Certifications.
                </p>
                <p>
                  If you are not sure where to start, read our guide on{" "}
                  <Link to="/content-categories/resume-guides/ats-keywords-for-resumes">ATS Keywords for Resumes</Link>. It
                  explains how to find the right terms and use them without making the resume sound
                  robotic.
                </p>
              </section>

              <section id="sections" className="fresh-section fresh-how-to">
                <h2>How to Make Your Resume ATS Friendly</h2>
                <p>
                  Use these steps as a practical workflow before submitting your next job application.
                </p>
                <div className="fresh-how-layout">
                  <ol>
                    {howToSteps.map((step, index) => (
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

              <section id="bullets" className="fresh-section">
                <h2>Write Clear Achievement Bullets</h2>
                <p>
                  Bullet points should not only list responsibilities. They should show what you did,
                  how you did it, and why it mattered. ATS software can read keywords, but recruiters
                  want proof. This is where clear bullet writing helps you stand out.
                </p>
                <div className="fresh-example-card">
                  <h3>Weak bullet</h3>
                  <p>Responsible for office reports and customer records.</p>
                </div>
                <div className="fresh-example-card">
                  <h3>Stronger ATS friendly bullet</h3>
                  <p>
                    Prepared monthly Excel reports, updated customer records, and coordinated
                    follow-ups with sales and support teams to improve response time.
                  </p>
                </div>
                <p>
                  The stronger version includes tools, tasks, and business context. It uses natural
                  keywords without stuffing. If you have numbers, add them. Examples include monthly
                  report volume, percentage improvements, number of customers supported, projects
                  completed, or time saved.
                </p>
              </section>

              <section id="file-format" className="fresh-section">
                <h2>Choose the Right File Type and Layout</h2>
                <p>
                  Many ATS tools can read clean PDFs, but some portals still prefer DOCX. Always
                  follow the employer's instruction. If the job post asks for Word format, submit a
                  DOCX. If it asks for PDF, submit a clean PDF. If no instruction is given, a simple
                  PDF is usually a professional choice.
                </p>
                <ul className="fresh-check-list">
                  <li>Use a clear file name such as Ali-Khan-Accountant-Resume.pdf.</li>
                  <li>Keep contact details in the main resume body, not only in a header or footer.</li>
                  <li>Use normal text for job titles, skills, dates, and company names.</li>
                  <li>Avoid hiding important information inside images, icons, or decorative shapes.</li>
                  <li>Check that your resume opens correctly on desktop and mobile before applying.</li>
                </ul>
              </section>

              <section id="mistakes" className="fresh-section">
                <h2>Common ATS Resume Mistakes to Avoid</h2>
                <p>
                  Small formatting choices can create big problems. A resume can look beautiful on
                  screen but still be hard for software to read. Before submitting, check for these
                  common ATS resume mistakes.
                </p>
                <ul className="fresh-check-list">
                  <li>Using a resume that is mostly an image or design graphic.</li>
                  <li>Adding too many colors, icons, text boxes, and decorative columns.</li>
                  <li>Using vague bullets that do not include real skills or results.</li>
                  <li>Forgetting important keywords from the job description.</li>
                  <li>Submitting the same resume for every job without tailoring it.</li>
                  <li>Using unusual headings such as My Journey instead of Work Experience.</li>
                  <li>Making the resume too long without adding stronger evidence.</li>
                </ul>
                <p>
                  For fresh graduates, the same rules apply. If you are building your first CV, start
                  with a clean structure from{" "}
                  <Link to="/content-categories/resume-guides/best-cv-format-for-freshers-in-pakistan-2026">
                    Best CV Format for Freshers
                  </Link>{" "}
                  and then apply the ATS rules from this guide.
                </p>
              </section>

              <section id="checklist" className="fresh-section fresh-final">
                <h2>ATS Resume Checklist Before Applying</h2>
                <div className="fresh-final-layout">
                  <AvatarArt />
                  <ul>
                    <li>Does the resume use standard headings?</li>
                    <li>Are your skills matched to the job description?</li>
                    <li>Can a recruiter understand your profile in under 30 seconds?</li>
                    <li>Are your bullet points specific and proof-based?</li>
                    <li>Is the file type correct for the job portal?</li>
                    <li>Have you checked spelling, dates, contact details, and file name?</li>
                  </ul>
                </div>
                <p>
                  You can also use the full{" "}
                  <Link to="/content-categories/resume-guides/resume-checklist-before-applying">
                    Resume Checklist Before Applying
                  </Link>{" "}
                  to review your resume before sending it to employers.
                </p>
                <div className="fresh-inline-cta">
                  <span><FiStar /></span>
                  <p>
                    Create an ATS friendly resume with clean templates, helpful section guidance, and
                    a polished PDF download.
                  </p>
                  <Link to="/resume-builder">Create My Resume Now</Link>
                </div>
              </section>

              <section id="faq" className="fresh-section fresh-faqs">
                <h2>ATS Friendly Resume FAQs</h2>
                <h3>What is an ATS friendly resume?</h3>
                <p>
                  An ATS friendly resume is formatted so applicant tracking software can read your
                  text, sections, skills, job titles, dates, education, and experience correctly.
                </p>
                <h3>Can an ATS read PDF resumes?</h3>
                <p>
                  Many ATS tools can read clean PDFs, but some job portals prefer DOCX. Always follow
                  the file format requested in the job post.
                </p>
                <h3>Should I use a creative resume design?</h3>
                <p>
                  Creative resumes can work for some design roles, but a simple text-based resume is
                  safer for ATS screening. You can share portfolio work separately through a link.
                </p>
                <h3>How many keywords should I add?</h3>
                <p>
                  Add keywords naturally where they fit your real skills and experience. A focused
                  resume with honest keywords is better than keyword stuffing.
                </p>
              </section>

              <nav className="fresh-post-nav" aria-label="Post navigation">
                <Link to="/content-categories/resume-guides/best-cv-format-for-freshers-in-pakistan-2026">
                  <FiChevronLeft />
                  <span>
                    <small>Previous Post</small>
                    Best CV Format for Freshers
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
              <p className="fresh-copyright">© 2026 Resume Builder. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

