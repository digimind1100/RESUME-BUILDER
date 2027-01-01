import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FiCheckCircle,
  FiFileText,
  FiGlobe,
  FiLayers,
  FiMail,
  FiMapPin,
  FiPenTool,
  FiUserCheck,
} from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import "./ContentCategories.css";

const contentSections = [
  {
    id: "resume-guides",
    title: "Resume Guides",
    purpose: "Start with the basics: format, structure, ATS clarity, achievements, keywords, and final checks.",
    count: "12 Articles",
    icon: FiFileText,
    image: "/images/content-journey-roadmap.png",
    alt: "Editorial illustration of a resume roadmap with checklist cards and progress markers",
    focus: ["Format", "ATS", "Keywords", "Achievements"],
  },
  {
    id: "resume-examples",
    title: "Resume Examples",
    purpose: "See how different professions present skills, responsibilities, measurable work, and profile summaries.",
    count: "16 Articles",
    icon: FiLayers,
    image: "/images/content-role-examples.png",
    alt: "Editorial illustration showing profession cards around a central resume",
    focus: ["Software", "Finance", "Teaching", "Design"],
  },
  {
    id: "cv-maker-guides",
    title: "CV Maker Guides",
    purpose: "Learn how to use the CV maker wisely: templates, editing, design trends, and faster improvements.",
    count: "10 Articles",
    icon: FiPenTool,
    image: "/images/content-cv-maker-workspace.png",
    alt: "Editorial illustration of an online CV maker workspace with template panels",
    focus: ["Templates", "Editing", "AI Help", "Design"],
  },
  {
    id: "career-advice",
    title: "Career Advice",
    purpose: "Build confidence for real applications, career changes, internships, remote jobs, and interview moments.",
    count: "8 Articles",
    icon: FiUserCheck,
    image: "/images/content-career-pathway.png",
    alt: "Editorial illustration showing a career path from graduation to interviews and global opportunities",
    focus: ["First Job", "Career Break", "Remote Work", "Internship"],
  },
  {
    id: "international-careers",
    title: "International Careers",
    purpose: "Prepare CVs for overseas hiring expectations, destination-specific formats, and recruiter-friendly clarity.",
    count: "4 Articles",
    icon: FiGlobe,
    image: "/images/content-career-pathway.png",
    alt: "Editorial illustration with a globe, suitcase, and career pathway",
    focus: ["Dubai", "Saudi Arabia", "Qatar", "Canada"],
  },
  {
    id: "cover-letter",
    title: "Cover Letter",
    purpose: "Turn your resume into a stronger application with concise, role-matched cover letter guidance.",
    count: "2+ Articles",
    icon: FiMail,
    image: "/images/content-journey-roadmap.png",
    alt: "Editorial illustration of application documents and a guided checklist",
    focus: ["Opening", "Role Match", "Proof", "Closing"],
  },
];

const journeySteps = [
  {
    number: "01",
    title: "Find your starting point",
    body: "Fresh graduate, experienced professional, career changer, overseas applicant, or student with no experience: the journey starts by choosing the content lane that matches your current job search.",
  },
  {
    number: "02",
    title: "Learn the structure",
    body: "Understand what each CV section should do, how recruiters scan it, where ATS systems look for keywords, and how to keep every paragraph useful instead of decorative.",
  },
  {
    number: "03",
    title: "Model from examples",
    body: "Profession examples help you see the difference between generic wording and role-specific proof. Use them to shape your own summary, skills, experience, and achievements.",
  },
  {
    number: "04",
    title: "Build and refine",
    body: "Use the CV maker guides to turn ideas into a polished document, then revisit checklist, cover letter, and career advice content before sending applications.",
  },
];

const learningPillars = [
  "Write a clear professional profile that tells recruiters who you are quickly.",
  "Choose skills that match the role instead of filling space with weak keywords.",
  "Convert responsibilities into outcomes, numbers, improvements, and proof.",
  "Understand when to use a one-page resume, two-page resume, CV, or cover letter.",
  "Prepare application material for local and international job markets.",
  "Use templates and online tools without making the CV look generic.",
];

export default function ContentAndCategories() {
  const contentBasePath = "/content-categories";
  const tabsHolderRef = useRef(null);
  const [tabsFixed, setTabsFixed] = useState(false);
  const [tabsMetrics, setTabsMetrics] = useState({
    height: 0,
    left: 0,
    top: 80,
    width: 0,
  });

  useEffect(() => {
    let animationFrame = 0;

    const getStickyTop = () => {
      const navbar = document.querySelector(".navbar");
      const navbarHeight = navbar?.getBoundingClientRect().height || 70;
      return navbarHeight + 10;
    };

    const updateTabsPosition = () => {
      animationFrame = 0;

      const holder = tabsHolderRef.current;
      if (!holder) return;

      const rect = holder.getBoundingClientRect();
      const top = getStickyTop();
      const nextFixed = rect.top <= top;

      setTabsFixed(nextFixed);
      setTabsMetrics({
        height: rect.height,
        left: rect.left,
        top,
        width: rect.width,
      });
    };

    const scheduleUpdate = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateTabsPosition);
    };

    updateTabsPosition();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <main className="cc-page">
      <Helmet>
        <title>Content & Categories | Resume Builder</title>
        <meta
          name="description"
          content="Browse resume guides, resume examples, CV maker guides, career advice, international career articles, and cover letter resources."
        />
      </Helmet>

      <section className="cc-hero">
        <div className="cc-hero-inner">
          <div className="cc-hero-art cc-hero-art-left" aria-hidden="true">
            <img src="/images/resources-career-clarity.png" alt="" />
          </div>
          <div className="cc-hero-copy">
            <p className="cc-eyebrow">Resume Builder Library</p>
            <h1>Content & Categories</h1>
            <p>
              Explore our content by category and find the best guides, examples,
              and career resources to build a stronger resume.
            </p>
          </div>
          <div className="cc-hero-laptop" aria-hidden="true">
            <div className="cc-laptop-screen">
              <strong>CONTENT</strong>
              <span />
              <span />
              <span />
            </div>
            <div className="cc-laptop-base" />
            <div className="cc-mug" />
          </div>
        </div>
      </section>

      <section className="cc-shell">
        <div
          className="cc-tabs-holder"
          ref={tabsHolderRef}
          style={tabsFixed ? { minHeight: `${tabsMetrics.height}px` } : undefined}
        >
          <nav
            className={`cc-tabs${tabsFixed ? " cc-tabs-fixed" : ""}`}
            style={
              tabsFixed
                ? {
                    left: `${tabsMetrics.left}px`,
                    top: `${tabsMetrics.top}px`,
                    width: `${tabsMetrics.width}px`,
                  }
                : undefined
            }
            aria-label="Content Categories"
          >
            {contentSections.map((section) => {
              const Icon = section.icon;
              const tabContent = (
                <>
                  <Icon aria-hidden="true" />
                  <span>{section.title}</span>
                </>
              );

              return section.id === "resume-guides" ||
                section.id === "resume-examples" ||
                section.id === "cv-maker-guides" ||
                section.id === "career-advice" ||
                section.id === "international-careers" ||
                section.id === "cover-letter" ? (
                <Link
                  to={
                    section.id === "international-careers"
                      ? `${contentBasePath}/international-career`
                      : section.id === "cover-letter"
                      ? `${contentBasePath}/cover-letter`
                      : `${contentBasePath}/${section.id}`
                  }
                  className="cc-tab"
                  key={section.id}
                >
                  {tabContent}
                </Link>
              ) : (
                <a href={`#${section.id}`} className="cc-tab" key={section.id}>
                  {tabContent}
                </a>
              );
            })}
          </nav>
        </div>

        <section className="cc-journey-intro">
          <div className="cc-journey-copy">
            <p className="cc-section-kicker">Start The Content Journey</p>
            <h2>A guided library for building better applications</h2>
            <p>
              This page is designed as a starting point, not a wall of links. Move
              through the content journey from resume fundamentals to examples,
              CV maker help, career planning, international opportunities, and
              cover letter support.
            </p>
            <div className="cc-journey-stats">
              <span><strong>52+</strong> planned resources</span>
              <span><strong>6</strong> content lanes</span>
              <span><strong>2026</strong> job-search focus</span>
            </div>
          </div>
          <figure className="cc-journey-figure">
            <img src="/images/content-journey-roadmap.png" alt="Resume content journey roadmap illustration" />
          </figure>
        </section>

        <section className="cc-roadmap">
          {journeySteps.map((step) => (
            <article className="cc-roadmap-step" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </section>

        <section className="cc-feature-band" id="resume-guides">
          <div className="cc-feature-image">
            <img src="/images/content-journey-roadmap.png" alt="Resume guide roadmap illustration" />
          </div>
          <div className="cc-feature-copy">
            <p className="cc-section-kicker">Resume Guides</p>
            <h2>Build the foundation before you choose a template</h2>
            <p>
              Strong resumes start with clear thinking. The resume guide lane
              explains format, ATS behavior, professional summaries, work
              experience, achievements, skills, keywords, length, and final
              checks before applying.
            </p>
            <div className="cc-focus-grid">
              {["ATS-ready structure", "Fresh graduate format", "Achievement writing", "Before-apply checklist"].map((item) => (
                <span key={item}><FiCheckCircle /> {item}</span>
              ))}
            </div>
            <Link to={`${contentBasePath}/resume-guides`} className="cc-inline-link">
              Open Resume Guides
            </Link>
          </div>
        </section>

        <section className="cc-pillar-grid">
          {contentSections.map((section) => {
            const Icon = section.icon;

            return (
              <article
                className="cc-pillar-card"
                id={section.id === "resume-guides" || section.id === "resume-examples" ? undefined : section.id}
                key={section.id}
              >
                <div className="cc-pillar-image">
                  <img src={section.image} alt={section.alt} />
                </div>
                <div className="cc-pillar-content">
                  <span className="cc-pillar-icon"><Icon /></span>
                  <span className="cc-count"><FiFileText aria-hidden="true" /> {section.count}</span>
                  <h2>{section.title}</h2>
                  <p>{section.purpose}</p>
                  <div className="cc-tag-row">
                    {section.focus.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  {section.id === "resume-examples" && (
                    <Link to={`${contentBasePath}/resume-examples`} className="cc-inline-link">
                      Open Resume Examples
                    </Link>
                  )}
                  {section.id === "cv-maker-guides" && (
                    <Link to={`${contentBasePath}/cv-maker-guides`} className="cc-inline-link">
                      Open CV Maker Guides
                    </Link>
                  )}
                  {section.id === "career-advice" && (
                    <Link to={`${contentBasePath}/career-advice`} className="cc-inline-link">
                      Open Career Advice
                    </Link>
                  )}
                  {section.id === "international-careers" && (
                    <Link to={`${contentBasePath}/international-career`} className="cc-inline-link">
                      Open International Career
                    </Link>
                  )}
                  {section.id === "cover-letter" && (
                    <Link to={`${contentBasePath}/cover-letter`} className="cc-inline-link">
                      Open Cover Letter
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        <section className="cc-workflow-panel">
          <div className="cc-workflow-copy">
            <p className="cc-section-kicker">CV Maker Workflow</p>
            <h2>Turn guidance into a polished CV</h2>
            <p>
              The content journey becomes most useful when you apply it inside
              the builder. Pick a template, write each section with intent,
              review the wording, then adjust design and spacing so the final CV
              feels clean, readable, and job-ready.
            </p>
            <ul>
              {learningPillars.map((item) => (
                <li key={item}><FiCheckCircle /> {item}</li>
              ))}
            </ul>
          </div>
          <figure className="cc-workflow-image">
            <img src="/images/content-cv-maker-workspace.png" alt="Online CV maker workspace illustration" />
          </figure>
        </section>

        <section className="cc-career-panel">
          <figure className="cc-career-image">
            <img src="/images/content-career-pathway.png" alt="Career and international job path illustration" />
          </figure>
          <div className="cc-career-copy">
            <p className="cc-section-kicker">Career Direction</p>
            <h2>Prepare for the next stage, not only the next document</h2>
            <p>
              Career content connects your CV to real decisions: first job,
              internship, career break, remote work, government jobs, private
              jobs, and overseas applications. The goal is to help job seekers
              understand what to say, what to remove, and what proof matters for
              each situation.
            </p>
            <div className="cc-career-cards">
              <span>Local hiring</span>
              <span>Remote roles</span>
              <span>Overseas jobs</span>
              <span>Cover letters</span>
            </div>
          </div>
        </section>

        <section className="cc-newsletter">
          <div className="cc-news-icon">
            <FiMail aria-hidden="true" />
          </div>
          <div>
            <h2>Stay Updated</h2>
            <p>Get the latest resume tips, CV examples, and career advice in your inbox.</p>
          </div>
          <form className="cc-news-form" onSubmit={(event) => event.preventDefault()}>
            <input type="email" placeholder="Enter your email" aria-label="Email address" />
            <button type="submit">Subscribe</button>
          </form>
        </section>
      </section>

      <footer className="cc-footer">
        <div className="cc-footer-inner">
          <div className="cc-footer-brand">
            <Link to="/" className="cc-footer-logo">
              <img src="/logo.png" alt="Resume Builder" />
            </Link>
            <p>Create professional resumes easily with our free resume builder.</p>
            <div className="cc-socials" aria-label="Social links">
              <a href="https://www.facebook.com/" aria-label="Facebook"><FaFacebookF /></a>
              <a href="https://www.instagram.com/" aria-label="Instagram"><FaInstagram /></a>
              <a href="https://www.linkedin.com/" aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a href="https://www.youtube.com/" aria-label="YouTube"><FaYoutube /></a>
            </div>
          </div>

          <div className="cc-footer-col">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/templates">Templates</Link>
            <Link to={contentBasePath}>Resources</Link>
            <Link to="/pricing">Pricing</Link>
          </div>

          <div className="cc-footer-col">
            <h3>Resources</h3>
            <Link to="/blog">Blog</Link>
            <Link to={contentBasePath}>Content & Categories</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/policies">FAQ</Link>
          </div>

          <div className="cc-footer-col">
            <h3>Support</h3>
            <Link to="/contact">Help Center</Link>
            <Link to="/policies">Privacy Policy</Link>
            <Link to="/policies">Terms of Use</Link>
            <Link to="/policies">Refund Policy</Link>
          </div>

          <div className="cc-footer-col cc-contact">
            <h3>Contact Us</h3>
            <span>
              <FiMail />{" "}
              <span dangerouslySetInnerHTML={{ __html: "<!--email_off-->info@resumebuilder.pk<!--/email_off-->" }} />
            </span>
            <span><FiMapPin /> Karachi, Pakistan</span>
            <span><FiCheckCircle /> Fresh guides for 2026</span>
          </div>
        </div>
        <p className="cc-copyright">© 2026 Resume Builder. All rights reserved.</p>
      </footer>
    </main>
  );
}
