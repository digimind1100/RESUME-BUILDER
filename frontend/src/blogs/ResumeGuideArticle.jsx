import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FiBriefcase,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiEdit3,
  FiFacebook,
  FiFileText,
  FiGlobe,
  FiLinkedin,
  FiMail,
  FiSearch,
  FiStar,
  FiTwitter,
  FiUser,
} from "react-icons/fi";

const templateLinks = [
  {
    match: "Graphic Designer Resume Example",
    path: "/creative-bold",
    label: "Use Graphic Designer Template",
  },
  {
    match: "Teacher Resume Example",
    path: "/teacher-elite",
    label: "Use Teacher Template",
  },
  {
    match: "Accountant Resume Example",
    path: "/clean-professional",
    label: "Use Accountant Template",
  },
  {
    match: "HR Manager Resume Example",
    path: "/elegant-classic",
    label: "Use HR Manager Template",
  },
  {
    match: "Bank Job CV",
    path: "/florence-classic",
    label: "Use Bank Job CV Template",
  },
  {
    match: "Customer Service",
    path: "/clean-professional",
    label: "Use Customer Service Template",
  },
  {
    match: "Sales Executive Resume Example",
    path: "/florence-classic",
    label: "Use Sales Executive Template",
  },
  {
    match: "Data Entry Operator Resume Example",
    path: "/florence-classic",
    label: "Use Data Entry Operator Template",
  },
  {
    match: "Textile Merchandiser Resume Example",
    path: "/florence-classic",
    label: "Use Textile Merchandiser Template",
  },
  {
    match: "Production Manager Resume Example",
    path: "/clean-professional",
    label: "Use Production Manager Template",
  },
];

const articleProfiles = [
  {
    match: "Sales Executive Resume Example",
    category: "Sales",
    heroImage: "/images/sales-executive-resume-guide.png",
    heroAlt:
      "Editorial illustration of a sales executive reviewing a resume with CRM pipeline, targets, client cards, and growth charts",
    badge: "SALES",
    categories: ["Resume Examples", "Sales", "Resume Tips", "ATS Resume", "Career Advice", "CV Examples"],
  },
  {
    match: "Graphic Designer Resume Example",
    category: "Design",
    heroImage: "/images/graphic-designer-resume-guide.png",
    heroAlt:
      "Editorial illustration of a graphic designer reviewing a resume with portfolio boards, color swatches, typography, and design tools",
    badge: "DESIGN",
    categories: ["Resume Examples", "Design", "Portfolio", "Resume Tips", "ATS Resume", "Creative Jobs"],
  },
  {
    match: "Customer Service Representative Resume Example",
    category: "Customer Service",
    heroImage: "/images/customer-service-resume-guide.png",
    heroAlt:
      "Editorial illustration of a customer service representative reviewing a resume with headset, CRM dashboard, chat, and support tickets",
    badge: "CSR",
    categories: ["Resume Examples", "Customer Service", "Call Center", "Resume Tips", "ATS Resume", "CV Examples"],
  },
  {
    match: "HR Manager Resume Example",
    category: "HR",
    heroImage: "/images/hr-manager-resume-guide.png",
    heroAlt:
      "Editorial illustration of an HR manager reviewing a resume with recruitment pipeline, employee records, onboarding, and performance cards",
    badge: "HR",
    categories: ["Resume Examples", "Human Resources", "Management", "Resume Tips", "ATS Resume", "Career Advice"],
  },
  {
    match: "Textile Merchandiser Resume Example",
    category: "Textile",
    heroImage: "/images/textile-merchandiser-resume-guide.png",
    heroAlt:
      "Editorial illustration of a textile merchandiser reviewing a resume with fabric swatches, garment samples, costing, and production timeline",
    badge: "TEXTILE",
    categories: ["Resume Examples", "Textile", "Merchandising", "Resume Tips", "ATS Resume", "CV Examples"],
  },
  {
    match: "Production Manager Resume Example",
    category: "Operations",
    heroImage: "/images/production-manager-resume-guide.png",
    heroAlt:
      "Editorial illustration of a production manager reviewing a resume with manufacturing schedule, quality checklist, and efficiency dashboard",
    badge: "OPS",
    categories: ["Resume Examples", "Production", "Management", "Operations", "ATS Resume", "CV Examples"],
  },
  {
    match: "Data Entry Operator Resume Example",
    category: "Data Entry",
    heroImage: "/images/data-entry-operator-resume-guide.png",
    heroAlt:
      "Editorial illustration of a data entry operator reviewing a resume with spreadsheet dashboard, database cards, forms, and accuracy checks",
    badge: "DATA",
    categories: ["Resume Examples", "Data Entry", "Office Jobs", "Resume Tips", "ATS Resume", "CV Examples"],
  },
  {
    match: "Bank Job CV",
    category: "Banking",
    heroImage: "/images/bank-job-cv-format-pakistan-guide.png",
    heroAlt:
      "Editorial illustration of a banking professional reviewing a CV with KYC checklist, compliance shield, account forms, and finance charts",
    badge: "BANK",
    categories: ["CV Format", "Banking", "Pakistan Jobs", "Resume Tips", "ATS Resume", "Career Advice"],
  },
];

const content = [
  { id: "example", label: "Resume example" },
  { id: "skills", label: "Key skills" },
  { id: "how-to", label: "How to write" },
  { id: "ats", label: "ATS tips" },
  { id: "mistakes", label: "Mistakes to avoid" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related articles" },
];

function findByTitle(items, title, fallback) {
  return items.find(({ match }) => title.includes(match)) || fallback;
}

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

function MiniResumeArt({ badge }) {
  return (
    <div className="fresh-mini-resume" aria-hidden="true">
      <span className="fresh-mini-head"><AvatarArt small /></span>
      <span />
      <span />
      <span className="fresh-mini-check"><FiCheck /></span>
      <span className="fresh-mini-check"><FiCheck /></span>
      <span className="fresh-mini-check"><FiCheck /></span>
      <strong>{badge}</strong>
    </div>
  );
}

export default function ResumeGuideArticle({ article }) {
  const templateLink = findByTitle(templateLinks, article.title, {
    path: "/templates",
    label: "Create Resume Now",
  });
  const profile = findByTitle(articleProfiles, article.title, {
    category: "Resume Examples",
    heroImage: "/images/resume-examples-library.png",
    heroAlt: "Editorial illustration of resume examples and career documents",
    badge: "CV",
    categories: ["Resume Examples", "Resume Tips", "ATS Resume", "Career Advice", "CV Examples"],
  });
  const visibleContent = article.relatedArticles?.length
    ? content
    : content.filter((item) => item.id !== "related");

  return (
    <>
      <Helmet>
        <title>{article.metaTitle}</title>
        <meta name="description" content={article.metaDescription} />
      </Helmet>

      <main className="fresh-blog-page">
        <div className="fresh-blog-shell">
          <nav className="fresh-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>Blog</span>
            <span>Resume Examples</span>
            <strong>{article.exampleHeading}</strong>
          </nav>

          <div className="fresh-blog-layout">
            <article className="fresh-article">
              <span className="fresh-pill">{profile.category}</span>
              <h1>{article.title}</h1>

              <div className="fresh-meta-share">
                <div className="fresh-meta">
                  <AvatarArt small />
                  <span>By Admin Team</span>
                  <i />
                  <span>June 22, 2026</span>
                  <i />
                  <span>10 min read</span>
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

              <div className="fresh-hero-illustration fresh-hero-image-wrap">
                <img src={profile.heroImage} alt={profile.heroAlt} />
              </div>

              {article.intro.map((paragraph, index) => (
                <p className={index === 0 ? "fresh-lede" : undefined} key={paragraph}>
                  {paragraph}
                </p>
              ))}

              <div className="fresh-inline-cta">
                <span><FiStar /></span>
                <p>
                  Use ResumeBuilder.pk to create a professional ATS-friendly resume with ready-made
                  templates.
                </p>
                <Link to={templateLink.path}>{templateLink.label}</Link>
              </div>

              <section id="example" className="fresh-section">
                <h2>{article.exampleHeading}</h2>
                <div className="fresh-example-card">
                  <h3>{article.sample.name}</h3>
                  <p><strong>{article.sample.role}</strong></p>
                  <p>
                    {article.sample.location} | {article.sample.email} | {article.sample.phone}
                  </p>
                  <h3>Professional Summary</h3>
                  <p>{article.sample.summary}</p>
                  <h3>Experience Highlights</h3>
                  <ul className="fresh-check-list">
                    {article.sample.experience.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <h3>Education</h3>
                  <p>{article.sample.education}</p>
                </div>
              </section>

              <section id="skills" className="fresh-section">
                <h2>Key Skills to Add</h2>
                <p>
                  A strong skills section helps recruiters and ATS software understand your fit
                  quickly. Choose skills that match the job description and that you can confidently
                  discuss in an interview.
                </p>
                <ul className="fresh-check-list">
                  {article.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </section>

              <section id="how-to" className="fresh-section fresh-how-to">
                <h2>How to Write This Resume</h2>
                <div className="fresh-how-layout">
                  <ol>
                    {article.howTo.map((section, index) => (
                      <li key={section.heading}>
                        <span>{index + 1}</span>
                        <strong>{section.heading}</strong>
                        <p>{section.text}</p>
                      </li>
                    ))}
                  </ol>
                  <div className="fresh-ats-card" aria-hidden="true">
                    <MiniResumeArt badge={profile.badge} />
                    <strong>ATS READY</strong>
                  </div>
                </div>
              </section>

              <section id="ats" className="fresh-section">
                <h2>ATS Tips for Better Shortlisting</h2>
                <p>
                  Many employers in Pakistan and abroad now use applicant tracking systems before a
                  recruiter opens the resume. Keep the format clean, use standard headings, and
                  include the same important words that appear in the job post.
                </p>
                <ul className="fresh-check-list">
                  {article.atsTips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
                <p>
                  If you want a clean starting point, explore our{" "}
                  <Link to="/templates">professional resume templates</Link>. Fresh graduates can
                  also review the{" "}
                  <Link to="/content-categories/resume-guides/best-cv-format-for-freshers-in-pakistan-2026">
                    Best CV Format for Freshers
                  </Link>{" "}
                  before applying for entry-level roles.
                </p>
              </section>

              <section id="mistakes" className="fresh-section">
                <h2>Common Mistakes to Avoid</h2>
                <ul className="fresh-check-list">
                  {article.mistakes.map((mistake) => (
                    <li key={mistake}>{mistake}</li>
                  ))}
                </ul>
              </section>

              <section id="faq" className="fresh-section fresh-faqs">
                <h2>Frequently Asked Questions</h2>
                {article.faqs.map((faq) => (
                  <React.Fragment key={faq.question}>
                    <h3>{faq.question}</h3>
                    <p>{faq.answer}</p>
                  </React.Fragment>
                ))}
              </section>

              <section className="fresh-section fresh-final">
                <h2>Create Your Resume Online</h2>
                <div className="fresh-final-layout">
                  <AvatarArt />
                  <ul>
                    {article.skills.slice(0, 5).map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
                <p>{article.finalParagraph}</p>
                <p>
                  For technical roles, you may also find useful ideas in our{" "}
                  <Link to="/content-categories/resume-examples/software-engineer-resume-example-2026">
                    Software Engineer Resume Example
                  </Link>
                  . For all roles, the right structure, honest achievements, and a clear layout can
                  help you apply with more confidence.
                </p>
                <div className="fresh-inline-cta">
                  <span><FiStar /></span>
                  <p>
                    Use ResumeBuilder.pk to create a professional resume with clean sections and
                    ATS-friendly formatting.
                  </p>
                  <Link to={templateLink.path}>{templateLink.label}</Link>
                </div>
              </section>

              {article.relatedArticles?.length > 0 && (
                <section id="related" className="fresh-section">
                  <h2>Related Articles</h2>
                  <ul className="fresh-check-list">
                    {article.relatedArticles.map((relatedArticle) => (
                      <li key={relatedArticle.path}>
                        <Link to={relatedArticle.path}>{relatedArticle.title}</Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <nav className="fresh-post-nav" aria-label="Post navigation">
                <Link to="/content-categories/resume-examples">
                  <FiChevronLeft />
                  <span>
                    <small>More Examples</small>
                    Resume Examples
                  </span>
                </Link>
                <Link to="/content-categories">
                  <span>
                    <small>Explore More</small>
                    Content & Categories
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
                  {visibleContent.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>{item.label}</a>
                    </li>
                  ))}
                </ol>
              </section>

              {article.relatedArticles?.length > 0 && (
                <section className="fresh-side-card">
                  <h2>Related Posts</h2>
                  <div className="fresh-related-list">
                    {article.relatedArticles.map((post) => (
                      <Link to={post.path} key={post.path}>
                        <span><FiFileText /></span>
                        <strong>{post.title}</strong>
                        <small>Resume guide</small>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              <section className="fresh-side-card">
                <h2>Categories</h2>
                <ul className="fresh-categories">
                  {profile.categories.map((category) => (
                    <li key={category}>
                      <span>{category === "Career Advice" ? <FiBriefcase /> : category === "ATS Resume" ? <FiSearch /> : category === "CV Examples" ? <FiUser /> : <FiEdit3 />}</span>
                      {category}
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
              <Link to="/content-categories/resume-examples">Resume Examples</Link>
              <Link to="/content-categories/resume-guides">Resume Guides</Link>
              <Link to="/content-categories/resume-guides/ats-keywords-for-resumes">ATS Keywords</Link>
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

