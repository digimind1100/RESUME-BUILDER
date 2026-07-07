import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FiBriefcase,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiClipboard,
  FiEdit3,
  FiFacebook,
  FiFileText,
  FiGlobe,
  FiHash,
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
  { id: "what-are-keywords", label: "What are keywords" },
  { id: "keyword-types", label: "Keyword types" },
  { id: "examples", label: "Keyword examples" },
  { id: "find-keywords", label: "How to find them" },
  { id: "placement", label: "Where to place them" },
  { id: "ats-tips", label: "ATS tips" },
  { id: "mistakes", label: "Mistakes to avoid" },
  { id: "faq", label: "Keyword FAQs" },
];

const benefits = [
  {
    icon: <FiSearch />,
    title: "Improves ATS matching",
    text: "Relevant keywords help applicant tracking systems connect your resume with the job post.",
  },
  {
    icon: <FiTarget />,
    title: "Shows role fit faster",
    text: "Recruiters can quickly see your tools, skills, responsibilities, and industry experience.",
  },
  {
    icon: <FiShield />,
    title: "Keeps the resume honest",
    text: "Good keyword use describes real ability instead of copying the job post blindly.",
  },
  {
    icon: <FiHash />,
    title: "Organizes your strengths",
    text: "Keyword groups help you build focused summary, skills, experience, and project sections.",
  },
];

const keywordTypes = [
  "Job titles",
  "Technical tools",
  "Industry terms",
  "Soft skills",
  "Certifications",
  "Education requirements",
  "Responsibilities",
  "Action verbs",
  "Compliance terms",
  "Location or work mode where relevant",
];

const keywordGroups = [
  {
    title: "Accounting keywords",
    items: ["Bookkeeping", "Bank reconciliation", "Accounts payable", "Tax documentation", "Excel", "QuickBooks"],
  },
  {
    title: "Customer service keywords",
    items: ["CRM", "Complaint resolution", "Inbound calls", "Live chat", "Ticketing", "Customer satisfaction"],
  },
  {
    title: "HR keywords",
    items: ["Recruitment", "Onboarding", "Employee relations", "Payroll coordination", "HR policies", "Performance management"],
  },
  {
    title: "Software keywords",
    items: ["JavaScript", "Python", "React", "API integration", "Git", "Agile development"],
  },
];

const howToSteps = [
  {
    title: "Study the job post",
    text:
      "Read the job description and identify repeated skills, tools, responsibilities, and qualifications. Repeated terms often matter most.",
  },
  {
    title: "Group keywords by meaning",
    text:
      "Separate tools, job titles, soft skills, certifications, responsibilities, and industry terms so your resume stays organized.",
  },
  {
    title: "Use exact wording when honest",
    text:
      "If the job post says Microsoft Excel and you have Excel experience, use the same wording instead of a vague alternative.",
  },
  {
    title: "Place keywords naturally",
    text:
      "Add keywords in your summary, skills, work experience, certifications, and projects. They should fit the sentence.",
  },
  {
    title: "Support keywords with proof",
    text:
      "A keyword in a skills list is useful, but a keyword inside an achievement bullet is stronger because it shows context.",
  },
  {
    title: "Avoid keyword stuffing",
    text:
      "Repeating keywords unnaturally can make your resume look fake. Recruiters still read resumes after ATS screening.",
  },
];

const placementChecks = [
  "Professional summary for the target role and top skill areas.",
  "Skills section for tools, technical skills, and role-specific abilities.",
  "Work experience bullets where keywords connect to real responsibilities.",
  "Achievements where keywords are supported by measurable results.",
  "Certifications and education when the job post asks for them.",
  "Projects when you learned or used a tool outside a full-time job.",
];

const atsTips = [
  "Use both acronyms and full terms when useful, such as CRM and customer relationship management.",
  "Add keywords to achievement bullets, not only the skills list.",
  "Customize keywords for every job category.",
  "Use standard headings so ATS software can understand each section.",
  "Do not hide keywords in white text or tiny font.",
  "Do not place important keywords only inside graphics or images.",
];

const mistakes = [
  "Copying the full job description into the resume.",
  "Adding keywords for skills you do not have.",
  "Putting all keywords in one long skills section.",
  "Ignoring job title keywords.",
  "Using creative synonyms when the job post uses standard terms.",
  "Repeating one keyword so often that the resume sounds unnatural.",
  "Forgetting to update keywords when applying for a different role.",
];

const relatedPosts = [
  {
    title: "ATS Resume Guide",
    date: "June 22, 2026",
    href: "/content-categories/resume-guides/ats-resume-guide",
    icon: <FiSearch />,
  },
  {
    title: "How to Make an ATS Friendly Resume",
    date: "June 22, 2026",
    href: "/content-categories/resume-guides/how-to-make-ats-friendly-resume-in-pakistan-2026",
    icon: <FiShield />,
  },
  {
    title: "Resume Checklist Before Applying",
    date: "June 8, 2026",
    href: "/content-categories/resume-guides/resume-checklist-before-applying",
    icon: <FiCheck />,
  },
  {
    title: "Best Skills for a Resume",
    date: "June 19, 2026",
    href: "/content-categories/resume-guides/best-skills-for-a-resume-2026",
    icon: <FiTarget />,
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
        src="/images/ats-keywords-resume-guide.png"
        alt="Editorial illustration showing ATS resume keywords as a list of words"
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

export default function AtsKeywordsForResumes() {
  return (
    <>
      <Helmet>
        <title>ATS Keywords for Resumes in 2026: Complete Guide</title>
        <meta
          name="description"
          content="Learn how to use ATS keywords for resumes in 2026 with examples by job type, keyword placement tips, mistakes, FAQs, and templates."
        />
      </Helmet>

      <main className="fresh-blog-page">
        <div className="fresh-blog-shell">
          <nav className="fresh-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>Blog</span>
            <span>Resume Tips</span>
            <strong>ATS Keywords for Resumes</strong>
          </nav>

          <div className="fresh-blog-layout">
            <article className="fresh-article">
              <span className="fresh-pill">Resume Tips</span>
              <h1>ATS Keywords for Resumes</h1>

              <div className="fresh-meta-share">
                <div className="fresh-meta">
                  <AvatarArt small />
                  <span>By Admin Team</span>
                  <i />
                  <span>June 16, 2026</span>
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
                ATS keywords are words and phrases that match the job description. They help
                applicant tracking systems and recruiters understand whether your resume fits the
                role.
              </p>
              <p>
                Keywords are not magic tricks. They should honestly describe your skills, tools,
                experience, education, responsibilities, and achievements. Used correctly, they make
                your resume easier to find and evaluate.
              </p>
              <p>
                This guide explains how to find ATS keywords, where to place them, how to use them
                without keyword stuffing, and how to build a resume that still reads naturally to a
                recruiter.
              </p>

              <section id="what-are-keywords" className="fresh-section">
                <h2>What Are ATS Keywords?</h2>
                <p>
                  ATS keywords are the important terms an employer expects to see in a resume. They
                  can include job titles, software names, technical skills, certifications,
                  responsibilities, industries, and action words.
                </p>
                <p>
                  For example, an accountant job post may mention bookkeeping, tax documentation,
                  QuickBooks, Excel, and bank reconciliation. If you have those skills, your resume
                  should use those words clearly.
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

              <section id="keyword-types" className="fresh-section fresh-split-section">
                <div>
                  <h2>Types of ATS Keywords to Look For</h2>
                  <p>
                    A balanced resume includes more than software names. Read the job post and look
                    for keyword types that describe the role, work, tools, qualifications, and
                    expected results.
                  </p>
                  <p>
                    Use keywords only when they match your real background. If you learned a tool in
                    a course or project, place it in the right section instead of pretending it was
                    full-time work experience.
                  </p>
                </div>
                <div className="fresh-sample-box">
                  <h3>Keyword types</h3>
                  <ol>
                    {keywordTypes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </div>
              </section>

              <section id="examples" className="fresh-section">
                <h2>ATS Keyword Examples by Job Type</h2>
                <p>
                  The right keywords depend on the job. Use words from the job post only when they
                  match your real skills, tools, responsibilities, or training.
                </p>
                {keywordGroups.map((group) => (
                  <div className="fresh-example-card" key={group.title}>
                    <h3>{group.title}</h3>
                    <p>{group.items.join(", ")}</p>
                  </div>
                ))}
              </section>

              <section id="find-keywords" className="fresh-section fresh-how-to">
                <h2>How to Find and Use ATS Keywords Correctly</h2>
                <p>
                  Use this process before applying. It helps you build a resume that matches the job
                  without sounding robotic or fake.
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
                    <strong>KEYWORD MATCH</strong>
                  </div>
                </div>
              </section>

              <section id="placement" className="fresh-section">
                <h2>Where to Place ATS Keywords on a Resume</h2>
                <p>
                  Do not put all keywords in one long skills section. Spread them naturally across
                  the resume so both ATS systems and recruiters can understand the context.
                </p>
                <ul className="fresh-check-list">
                  {placementChecks.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>
                  You can start from{" "}
                  <Link to="/templates">professional resume templates</Link> and compare structure
                  with our{" "}
                  <Link to="/content-categories/resume-guides/ats-resume-guide">ATS Resume Guide</Link> or{" "}
                  <Link to="/content-categories/resume-guides/how-to-make-ats-friendly-resume-in-pakistan-2026">
                    How to Make an ATS Friendly Resume
                  </Link>
                  .
                </p>
              </section>

              <section id="ats-tips" className="fresh-section">
                <h2>ATS Keyword Tips for 2026</h2>
                <p>
                  ATS systems are better than before, but clean language still matters. The safest
                  approach is to use the same clear wording as the job description when it honestly
                  matches your experience.
                </p>
                <ul className="fresh-check-list">
                  {atsTips.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section id="mistakes" className="fresh-section">
                <h2>ATS Keyword Mistakes to Avoid</h2>
                <p>
                  Keywords should improve clarity, not hide weakness. If the resume sounds like a
                  copied job ad, recruiters will notice quickly.
                </p>
                <ul className="fresh-check-list">
                  {mistakes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section id="faq" className="fresh-section fresh-faqs">
                <h2>ATS Keywords FAQs</h2>
                <h3>Where should I put ATS keywords?</h3>
                <p>
                  Use them in the summary, skills section, work experience bullets,
                  certifications, and project descriptions. Keywords are strongest when connected
                  to proof.
                </p>
                <h3>How many keywords should a resume have?</h3>
                <p>
                  There is no fixed number. Include the important keywords that match your real
                  skills and the job requirements.
                </p>
                <h3>Can I use keywords without experience?</h3>
                <p>
                  Only use keywords you can support. If you learned a tool through a course or
                  project, mention it honestly in the education, certification, or project section.
                </p>
                <h3>Do ATS keywords guarantee shortlisting?</h3>
                <p>
                  No. Keywords help with matching, but your experience, achievements, formatting,
                  and overall fit still matter.
                </p>
              </section>

              <section className="fresh-section fresh-final">
                <h2>Use Keywords With Honesty and Strategy</h2>
                <div className="fresh-final-layout">
                  <AvatarArt />
                  <ul>
                    <li>Read the job post before editing your resume.</li>
                    <li>Use exact keyword wording when it matches your real background.</li>
                    <li>Place keywords in summary, skills, experience, and projects.</li>
                    <li>Support keywords with achievements and examples.</li>
                    <li>Avoid copying the job description or adding skills you do not have.</li>
                  </ul>
                </div>
                <p>
                  ATS keywords help your resume speak the same language as the job description. Use
                  them clearly, naturally, and only when they reflect your real ability.
                </p>
                <div className="fresh-inline-cta">
                  <span><FiStar /></span>
                  <p>
                    Build a clean ATS-friendly resume with strong sections, natural keywords, and
                    professional formatting.
                  </p>
                  <Link to="/florence-classic">Create Your Resume Now</Link>
                </div>
              </section>

              <nav className="fresh-post-nav" aria-label="Post navigation">
                <Link to="/content-categories/resume-guides/resume-checklist-before-applying">
                  <FiChevronLeft />
                  <span>
                    <small>Previous Post</small>
                    Resume Checklist Before Applying
                  </span>
                </Link>
                <Link to="/content-categories/resume-guides/resume-vs-cv-difference-in-pakistan-2026">
                  <span>
                    <small>Next Post</small>
                    Resume vs CV Difference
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

