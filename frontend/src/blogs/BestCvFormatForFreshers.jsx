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
  { id: "best-format", label: "Best CV format" },
  { id: "include", label: "What freshers should include" },
  { id: "format", label: "How to format a fresher CV" },
  { id: "tips", label: "Final tips" },
];

const benefits = [
  {
    icon: <FiTarget />,
    title: "Highlights potential",
    text: "Lead with education, projects, and skills when experience is limited.",
  },
  {
    icon: <FiSearch />,
    title: "Easy to scan",
    text: "Standard headings help recruiters find the details they need quickly.",
  },
  {
    icon: <FiUser />,
    title: "Shows job readiness",
    text: "Internships, certifications, and projects prove practical ability.",
  },
  {
    icon: <FiTrendingUp />,
    title: "Improves ATS results",
    text: "Clean structure and relevant wording make your CV easier to process.",
  },
];

const formatSteps = [
  {
    title: "Keep the layout clean",
    text: "Use standard headings, simple spacing, and readable fonts. Avoid heavy graphics, large icons, and complicated columns.",
  },
  {
    title: "Place education before experience",
    text: "Add your degree, university, graduation year, major subjects, and relevant academic work near the top.",
  },
  {
    title: "Use projects as experience",
    text: "Include academic projects, internships, volunteer work, freelance tasks, or personal projects that prove useful skills.",
  },
  {
    title: "Match the CV to the job",
    text: "Read the job description and adjust your summary, skills, and projects to match the role.",
  },
  {
    title: "Use ATS-friendly wording",
    text: "Write skills exactly as they appear in the job post when they honestly apply to you.",
  },
  {
    title: "Save in the right format",
    text: "Use PDF unless the employer asks for a Word document, and keep the file name professional.",
  },
];

const relatedPosts = [
  {
    title: "ATS Resume Guide",
    date: "June 8, 2026",
    href: "/blog/ats-resume-guide",
    icon: <FiClipboard />,
  },
  {
    title: "Best Skills for a Resume",
    date: "June 8, 2026",
    href: "/blog/best-skills-for-a-resume-2026",
    icon: <FiAward />,
  },
  {
    title: "How to Write Work Experience",
    date: "June 8, 2026",
    href: "/blog/how-to-write-work-experience-on-a-resume",
    icon: <FiBriefcase />,
  },
  {
    title: "Resume Checklist Before Applying",
    date: "June 8, 2026",
    href: "/blog/resume-checklist-before-applying",
    icon: <FiCheck />,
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
    <div className="fresh-hero-illustration" role="img" aria-label="Graduate holding a professional resume">
      <div className="fresh-hero-person">
        <AvatarArt />
        <span className="fresh-hero-arm fresh-hero-arm-left" />
        <span className="fresh-hero-arm fresh-hero-arm-right" />
      </div>
      <div className="fresh-hero-clipboard">
        <span className="fresh-clip" />
        <strong>RESUME</strong>
        <span className="fresh-resume-photo" />
        <span className="fresh-resume-line fresh-line-one" />
        <span className="fresh-resume-line fresh-line-two" />
        <span className="fresh-check-row"><FiCheck /> <i /></span>
        <span className="fresh-check-row"><FiCheck /> <i /></span>
        <span className="fresh-check-row"><FiCheck /> <i /></span>
      </div>
      <div className="fresh-plant" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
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
      <strong>CV</strong>
    </div>
  );
}

export default function BestCvFormatForFreshers() {
  return (
    <>
      <Helmet>
        <title>Best CV Format for Freshers: Complete 2026 Guide</title>
        <meta
          name="description"
          content="Learn the best CV format for freshers with section order, examples, ATS tips, mistakes, FAQs, and related resume writing guides."
        />
      </Helmet>

      <main className="fresh-blog-page">
        <div className="fresh-blog-shell">
          <nav className="fresh-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>Blog</span>
            <span>Resume Tips</span>
            <strong>Best CV Format for Freshers</strong>
          </nav>

          <div className="fresh-blog-layout">
            <article className="fresh-article">
              <span className="fresh-pill">Resume Tips</span>
              <h1>Best CV Format for Freshers (2026 Guide)</h1>

              <div className="fresh-meta-share">
                <div className="fresh-meta">
                  <AvatarArt small />
                  <span>By Admin Team</span>
                  <i />
                  <span>June 22, 2026</span>
                  <i />
                  <span>8 min read</span>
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
                A fresher CV should be clear, simple, and focused on potential. Since fresh graduates
                usually have limited work experience, the format must highlight education, skills,
                internships, projects, and certifications in a recruiter-friendly order.
              </p>
              <p>
                The best CV format for freshers is a clean reverse chronological layout with standard
                headings. Whether you use a Resume Builder, CV Maker, or Online Resume Builder, this
                format helps employers quickly understand your background and works well with Applicant
                Tracking Systems.
              </p>

              <section id="best-format" className="fresh-section fresh-split-section">
                <div>
                  <h2>Best CV Format for Freshers</h2>
                  <p>
                    Use a simple one-page layout when possible. Place your strongest details near the
                    top and keep every section easy to scan.
                  </p>
                  <div className="fresh-sample-box">
                    <h3>Recommended Section Order</h3>
                    <ol>
                      <li>Contact Information</li>
                      <li>Professional Summary</li>
                      <li>Education</li>
                      <li>Key Skills</li>
                      <li>Internships, Projects, or Volunteer Work</li>
                      <li>Certifications</li>
                      <li>Achievements or Activities</li>
                    </ol>
                  </div>
                </div>
                <MiniResumeArt />
              </section>

              <section id="include" className="fresh-section">
                <h2>What Freshers Should Include in a CV</h2>
                <p>
                  A fresher CV becomes stronger when it shows job-ready skills and proof of learning,
                  even without full-time experience.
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

              <section id="format" className="fresh-section fresh-how-to">
                <h2>How to Format a Fresher CV</h2>
                <div className="fresh-how-layout">
                  <ol>
                    {formatSteps.map((step) => (
                      <li key={step.title}>
                        <span>{formatSteps.indexOf(step) + 1}</span>
                        <div>
                          <strong>{step.title}</strong>
                          <p>{step.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <div className="fresh-ats-card" aria-hidden="true">
                    <MiniResumeArt />
                    <strong>ATS Friendly</strong>
                  </div>
                </div>
              </section>

              <section id="tips" className="fresh-section fresh-final">
                <h2>Final Tips</h2>
                <div className="fresh-final-layout">
                  <AvatarArt />
                  <ul>
                    <li>Always tailor your resume for each job.</li>
                    <li>Proofread for grammar and spelling mistakes.</li>
                    <li>Keep your resume to one page when possible.</li>
                    <li>Update your resume regularly.</li>
                  </ul>
                </div>

                <div className="fresh-inline-cta">
                  <span><FiStar /></span>
                  <p>
                    Create your fresher CV in minutes using our free Resume Builder. Stand out, get
                    noticed, and land your first role with confidence.
                  </p>
                  <Link to="/florence-classic">Create My Resume Now</Link>
                </div>
              </section>

              <nav className="fresh-post-nav" aria-label="Post navigation">
                <Link to="/blog/resume-mistakes-to-avoid">
                  <FiChevronLeft />
                  <span>
                    <small>Previous Post</small>
                    Resume Mistakes to Avoid in 2026
                  </span>
                </Link>
                <Link to="/blog/best-skills-for-a-resume-2026">
                  <span>
                    <small>Next Post</small>
                    Best Skills for Your Resume in 2026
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
                      We create practical career advice and resume tips to help job seekers build
                      better careers.
                    </p>
                  </div>
                </div>
                <div className="fresh-author-links">
                  <span><FiGlobe /></span>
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
      </main>

      <footer className="fresh-blog-footer">
        <div className="fresh-footer-grid">
          <section>
            <h2>Subscribe to Our Newsletter</h2>
            <p>Get the latest resume tips, career advice and job updates straight to your inbox.</p>
            <form className="fresh-newsletter" onSubmit={(event) => event.preventDefault()}>
              <input type="email" placeholder="Enter your email" aria-label="Email address" />
              <button type="submit">Subscribe</button>
            </form>
          </section>
          <section>
            <h2>Quick Links</h2>
            <Link to="/">Home</Link>
            <Link to="/templates">Templates</Link>
            <Link to="/blog">Resources</Link>
            <Link to="/pricing">Pricing</Link>
          </section>
          <section>
            <h2>Popular Links</h2>
            <Link to="/blog">Resume Examples</Link>
            <Link to="/cv-maker">CV Maker</Link>
            <Link to="/cover-letter">Cover Letter Generator</Link>
            <Link to="/blog">Blog</Link>
          </section>
          <section>
            <h2>Follow Us</h2>
            <div className="fresh-footer-social">
              <a href="https://facebook.com/ResumeBuilderPK" aria-label="Facebook"><FiFacebook /></a>
              <a href="https://twitter.com" aria-label="Twitter"><FiTwitter /></a>
              <a href="https://www.linkedin.com" aria-label="LinkedIn"><FiLinkedin /></a>
              <a href="mailto:support@resumebuilder.com" aria-label="Email"><FiMail /></a>
            </div>
            <p className="fresh-copyright">© 2026 Resume Builder. All rights reserved.</p>
          </section>
        </div>
      </footer>
    </>
  );
}
