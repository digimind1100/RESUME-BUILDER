import React from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import {
  FiArrowRight,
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
import "./ContentCatagories.css";

const contentSections = [
  {
    id: "resume-guides",
    title: "Resume Guides",
    purpose: "Step-by-step guides to help you write, improve, and polish a professional resume.",
    count: "12 Articles",
    tone: "blue",
    icon: FiFileText,
    articles: [
      ["Best CV Format for Freshers (2026 Guide)", "best-cv-format-for-freshers-in-pakistan-2026"],
      ["How to Make an ATS Friendly Resume", "how-to-make-ats-friendly-resume-in-pakistan-2026"],
      ["How to Write Work Experience on a Resume", "how-to-write-work-experience-on-a-resume"],
      ["Best Skills for a Resume in 2026", "best-skills-for-a-resume-2026"],
      ["How to Write a Professional Summary", "how-to-write-a-professional-summary"],
      ["ATS Resume Guide", "ats-resume-guide"],
      ["Resume Mistakes to Avoid", "resume-mistakes-to-avoid"],
      ["How to Write Achievements on a Resume", "how-to-write-achievements-on-a-resume"],
      ["One Page vs Two Page Resume", "one-page-vs-two-page-resume"],
      ["Resume Checklist Before Applying", "resume-checklist-before-applying"],
      ["ATS Keywords for Resumes", "ats-keywords-for-resumes"],
      ["Resume vs CV - What's the Difference in Pakistan? (2026 Guide)", "resume-vs-cv-difference-pakistan-2026"],
    ],
  },
  {
    id: "resume-examples",
    title: "Resume Examples",
    purpose: "Profession-specific resume and CV examples for job seekers in different fields.",
    count: "16 Articles",
    tone: "violet",
    icon: FiLayers,
    articles: [
      ["Software Engineer Resume Example", "software-engineer-resume-example-2026"],
      ["Accountant Resume Example", "accountant-resume-example-2026"],
      ["Teacher Resume Example", "teacher-resume-example-2026"],
      ["Sales Executive Resume Example", "sales-executive-resume-example-2026"],
      ["Graphic Designer Resume Example", "graphic-designer-resume-example-2026"],
      ["Customer Service Representative Resume Example", "customer-service-representative-resume-example-2026"],
      ["HR Manager Resume Example", "hr-manager-resume-example-2026"],
      ["Textile Merchandiser Resume Example", "textile-merchandiser-resume-example-2026"],
      ["Production Manager Resume Example", "production-manager-resume-example-2026"],
      ["Data Entry Operator Resume Example", "data-entry-operator-resume-example-2026"],
      ["Bank Job CV Format in Pakistan", "bank-job-cv-format-in-pakistan-2026"],
      ["Nurse CV Example", "nurse-cv-example-2026"],
      ["Civil Engineer CV Example", "civil-engineer-cv-example-2026"],
      ["Mechanical Engineer CV Example", "mechanical-engineer-cv-example-2026"],
      ["Electrician CV Example", "electrician-cv-example-2026"],
      ["Office Assistant CV Example", "office-assistant-cv-example-2026"],
    ],
  },
  {
    id: "cv-maker-guides",
    title: "CV Maker Guides",
    purpose: "Helpful guides for using an online CV maker and creating better CVs faster.",
    count: "10 Articles",
    tone: "teal",
    icon: FiPenTool,
    articles: [
      ["Free CV Maker Online: Create a Professional CV in Minutes", "free-cv-maker-online"],
      ["Online CV Maker vs Microsoft Word", "online-cv-maker-vs-microsoft-word"],
      ["Why Use an Online CV Maker Instead of Creating a CV Manually?", "why-use-online-cv-maker"],
      ["How an AI CV Maker Saves Time for Job Seekers", "how-ai-cv-maker-saves-time"],
      ["10 Features to Look for in a Professional CV Maker", "professional-cv-maker-features"],
      ["Can a CV Maker Help You Get More Interviews?", "can-cv-maker-help-get-interviews"],
      ["How to Edit Your CV After Creating It Online", "how-to-edit-cv-online"],
      ["CV Design Trends for 2026", "cv-design-trends-2026"],
      ["Common CV Questions Answered (Complete FAQ Guide)", "common-cv-questions-faq-guide"],
      ["Best CV for Students With No Experience", "best-cv-for-students-no-experience"],
    ],
  },
  {
    id: "career-advice",
    title: "Career Advice",
    purpose: "Practical advice for fresh graduates, career changers, interns, and job seekers.",
    count: "8 Articles",
    tone: "amber",
    icon: FiUserCheck,
    articles: [
      ["How to Create Your First CV After Graduation", "first-cv-after-graduation"],
      ["Career Change CV: How to Highlight Transferable Skills", "career-change-cv-transferable-skills"],
      ["How to Write a CV After a Career Break", "cv-after-career-break"],
      ["How to Update Your CV for a New Job Application", "update-cv-for-new-job-application"],
      ["How to Create a CV for an Internship", "cv-for-internship"],
      ["How to Create a CV for Remote Jobs", "cv-for-remote-jobs"],
      ["Government Job CV Guide", "government-job-cv-guide"],
      ["Private Job CV Guide", "private-job-cv-guide"],
    ],
  },
  {
    id: "international-careers",
    title: "International Careers",
    purpose: "Guides for creating CVs for overseas jobs and international hiring standards.",
    count: "4 Articles",
    tone: "green",
    icon: FiGlobe,
    articles: [
      ["How to Create a CV for Jobs in Dubai", "cv-for-jobs-in-dubai"],
      ["How to Create a CV for Jobs in Saudi Arabia", "cv-for-jobs-in-saudi-arabia"],
      ["How to Create a CV for Jobs in Qatar", "cv-for-jobs-in-qatar"],
      ["How to Create a CV for Jobs in Canada", "cv-for-jobs-in-canada"],
    ],
  },
  {
    id: "cover-letter",
    title: "Cover Letter",
    purpose: "Cover letter writing guides, examples, and mistakes to avoid before applying.",
    count: "2+ Articles",
    tone: "rose",
    icon: FiMail,
    articles: [
      ["How to Write a Cover Letter in 2026", "how-to-write-a-cover-letter"],
      ["Teacher Cover Letter Example", "teacher-cover-letter-example"],
      ["Accountant Cover Letter Example", "accountant-cover-letter-example"],
      ["Software Engineer Cover Letter Example", "software-engineer-cover-letter-example"],
      ["Customer Service Cover Letter Example", "customer-service-cover-letter-example"],
      ["Cover Letter Mistakes to Avoid", "cover-letter-mistakes-to-avoid"],
      ["Email Cover Letter Guide", "email-cover-letter-guide"],
      ["Cover Letter vs Resume", "cover-letter-vs-resume"],
      ["Cover Letter for Fresh Graduates", "cover-letter-for-fresh-graduates"],
    ],
  },
];

function useFlowBasePath() {
  const { pathname } = useLocation();

  if (pathname.startsWith("/cover-letter-builder/")) return "/cover-letter-builder";
  if (pathname.startsWith("/resume-builder/")) return "/resume-builder";
  if (pathname.startsWith("/ai-resume-builder/")) return "/ai-resume-builder";
  if (pathname.startsWith("/cv-maker/")) return "/cv-maker";
  return "";
}

export default function ContentAndCatagories() {
  const flowBasePath = useFlowBasePath();
  const blogBasePath = `${flowBasePath}/blog`;

  const articlePath = (slug) => `${blogBasePath}/${slug}`;

  return (
    <main className="cc-page">
      <Helmet>
        <title>Content & Catagories | Resume Builder</title>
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
            <h1>Content & Catagories</h1>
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
        <nav className="cc-tabs" aria-label="Content catagories">
          {contentSections.map((section) => {
            const Icon = section.icon;

            return (
              <a href={`#${section.id}`} className="cc-tab" key={section.id}>
                <Icon aria-hidden="true" />
                <span>{section.title}</span>
              </a>
            );
          })}
        </nav>

        <div className="cc-section-list">
          {contentSections.map((section) => {
            const Icon = section.icon;

            return (
              <section className="cc-category-row" id={section.id} key={section.id}>
                <div className={`cc-visual cc-visual-${section.tone}`} aria-hidden="true">
                  <span className="cc-visual-badge">
                    <Icon />
                  </span>
                  <div className="cc-editorial-card">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="cc-editorial-person">
                    <i />
                    <b />
                  </div>
                </div>

                <div className="cc-category-info">
                  <h2>{section.title}</h2>
                  <p>{section.purpose}</p>
                </div>

                <div className="cc-article-box">
                  {section.articles.map(([title, slug]) => (
                    <Link to={articlePath(slug)} key={slug} className="cc-article-link">
                      <span>{title}</span>
                      <FiArrowRight aria-hidden="true" />
                    </Link>
                  ))}
                </div>

                <div className="cc-category-action">
                  <a href={`#${section.id}`} className="cc-view-button">
                    View All
                    <FiArrowRight aria-hidden="true" />
                  </a>
                  <span className="cc-count">
                    <FiFileText aria-hidden="true" />
                    {section.count}
                  </span>
                </div>
              </section>
            );
          })}
        </div>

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
            <Link to={flowBasePath || "/"} className="cc-footer-logo">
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
            <Link to={flowBasePath || "/"}>Home</Link>
            <Link to={`${flowBasePath}/templates`}>Templates</Link>
            <Link to={blogBasePath}>Resources</Link>
            <Link to="/pricing">Pricing</Link>
          </div>

          <div className="cc-footer-col">
            <h3>Resources</h3>
            <Link to={blogBasePath}>Blog</Link>
            <Link to={`${blogBasePath}/content-catagories`}>Content & Catagories</Link>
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
            <span><FiMail /> info@resumebuilder.pk</span>
            <span><FiMapPin /> Karachi, Pakistan</span>
            <span><FiCheckCircle /> Fresh guides for 2026</span>
          </div>
        </div>
        <p className="cc-copyright">© 2026 Resume Builder. All rights reserved.</p>
      </footer>
    </main>
  );
}
