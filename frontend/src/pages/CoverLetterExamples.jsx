import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiBriefcase,
  FiCheckCircle,
  FiDownload,
  FiEdit3,
  FiFileText,
  FiGlobe,
  FiMail,
  FiStar,
  FiUserCheck,
} from "react-icons/fi";
import Footer from "../components/Footer";
import "./CoverLetterExamples.css";

const featuredExamples = [
  {
    title: "Teacher Cover Letter Example",
    text: "Show classroom management, lesson planning, communication, and student support.",
    image: "/images/teacher-cover-letter-example.png",
    link: "/content-categories/cover-letter/teacher-cover-letter-example",
  },
  {
    title: "Accountant Cover Letter Example",
    text: "Highlight reporting accuracy, reconciliation, Excel, tax support, and finance discipline.",
    image: "/images/accountant-cover-letter-example.png",
    link: "/content-categories/cover-letter/accountant-cover-letter-example",
  },
  {
    title: "Software Engineer Cover Letter Example",
    text: "Connect projects, technical tools, debugging, product impact, and teamwork.",
    image: "/images/software-engineer-cover-letter-example.png",
    link: "/content-categories/cover-letter/software-engineer-cover-letter-example",
  },
  {
    title: "Customer Service Cover Letter Example",
    text: "Focus on communication, complaint handling, empathy, CRM records, and service quality.",
    image: "/images/customer-service-cover-letter-example.png",
    link: "/content-categories/cover-letter/customer-service-cover-letter-example",
  },
];

const quickExamples = [
  ["Fresh Graduate Cover Letter", "/content-categories/cover-letter/cover-letter-for-fresh-graduates"],
  ["Email Cover Letter", "/content-categories/cover-letter/email-cover-letter-guide"],
  ["Cover Letter vs Resume", "/content-categories/cover-letter/cv-and-cover-letter"],
  ["Cover Letter Mistakes", "/content-categories/cover-letter/cover-letter-mistakes-to-avoid"],
  ["Nurse Cover Letter", "/content-categories/cover-letter/nurse-cover-letter-example"],
  ["Graphic Designer Cover Letter", "/content-categories/cover-letter/graphic-designer-cover-letter-example"],
  ["Sales Executive Cover Letter", "/content-categories/cover-letter/sales-executive-cover-letter-example"],
  ["HR Manager Cover Letter", "/content-categories/cover-letter/hr-manager-cover-letter-example"],
];

const heroTabs = [
  ["Jobs", "#cover-letter-jobs"],
  ["Students", "#cover-letter-students"],
  ["Internships", "#cover-letter-internships"],
  ["Resume", "#cover-letter-resume"],
  ["Word", "#cover-letter-word"],
  ["UK", "#cover-letter-uk"],
  ["NZ", "#cover-letter-nz"],
  ["Australia", "#cover-letter-australia"],
  ["Roles", "#role-cover-letter-examples"],
];

const searchIntentExamples = [
  {
    id: "cover-letter-jobs",
    title: "Cover Letter Examples for Jobs",
    text: "Use this when you are applying for a specific job post and need to connect your resume to the employer's requirements.",
    image: "/images/cover-letter-writing-guide.png",
    icon: FiBriefcase,
    action: "Create a job letter",
    link: "/cover-letter-builder",
  },
  {
    id: "cover-letter-students",
    title: "Cover Letter Examples for Students",
    text: "Best for students and fresh graduates who need to present education, projects, skills, internships, and motivation clearly.",
    image: "/images/fresh-graduate-cover-letter-guide.png",
    icon: FiUserCheck,
    action: "Read student example",
    link: "/content-categories/cover-letter/cover-letter-for-fresh-graduates",
  },
  {
    id: "cover-letter-internships",
    title: "Cover Letter Examples for Internships",
    text: "Focus on learning ability, coursework, projects, volunteer work, communication, and why the internship fits your goals.",
    image: "/images/career-internship-cv.png",
    icon: FiStar,
    action: "Build internship letter",
    link: "/cover-letter-builder",
  },
  {
    id: "cover-letter-resume",
    title: "Cover Letter Examples for Resume",
    text: "Use your cover letter to explain the most relevant proof from your resume instead of repeating every section again.",
    image: "/images/cv-and-cover-letter-guide.png",
    icon: FiFileText,
    action: "Compare both documents",
    link: "/content-categories/cover-letter/cv-and-cover-letter",
  },
  {
    id: "cover-letter-word",
    title: "Cover Letter Examples for Word",
    text: "If you plan to edit in Microsoft Word, keep the format simple: one page, readable spacing, and no complex graphics.",
    image: "/images/cover-letter-format-2026-guide.png",
    icon: FiDownload,
    action: "Create editable letter",
    link: "/cover-letter-builder",
  },
];

const countryExamples = [
  {
    id: "cover-letter-uk",
    title: "Cover Letter Examples UK",
    text: "UK-style letters should be concise, professional, and aligned with the role description. Use British spelling and a direct closing.",
    note: "Future article candidate",
  },
  {
    id: "cover-letter-nz",
    title: "Cover Letter Examples NZ",
    text: "New Zealand applications often value clear communication, practical experience, teamwork, and honest motivation for the role.",
    note: "Future article candidate",
  },
  {
    id: "cover-letter-australia",
    title: "Cover Letter Examples for Australia",
    text: "Australian cover letters should be role-specific, achievement-led, and easy to scan for recruiters and hiring managers.",
    note: "Future article candidate",
  },
];

const writingSteps = [
  {
    icon: FiUserCheck,
    title: "Choose the right example",
    text: "Start with a sample close to your job title, experience level, and application style.",
  },
  {
    icon: FiEdit3,
    title: "Replace generic lines",
    text: "Add the company name, job title, strongest proof, and two or three role-specific skills.",
  },
  {
    icon: FiCheckCircle,
    title: "Keep it recruiter-friendly",
    text: "Use short paragraphs, simple formatting, clear achievements, and a confident closing.",
  },
];

export default function CoverLetterExamples() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Cover Letter Examples",
    url: "https://www.resumebuilder.pk/cover-letter-examples",
    description:
      "Browse professional cover letter examples for jobs, students, internships, resumes, Word, UK, New Zealand, Australia, and role-specific applications.",
    publisher: {
      "@type": "Organization",
      name: "ResumeBuilder.pk",
      url: "https://www.resumebuilder.pk",
    },
  };

  return (
    <main className="cle-page">
      <Helmet>
        <title>Cover Letter Examples for 2026 | ResumeBuilder.pk</title>
        <meta
          name="description"
          content="Browse professional cover letter examples for jobs, students, internships, resumes, Word, UK, NZ, Australia, teacher, accountant, software engineer, customer service, and more."
        />
        <link rel="canonical" href="https://www.resumebuilder.pk/cover-letter-examples" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <section className="cle-hero">
        <nav className="cle-hero-tabs" aria-label="Cover letter example categories">
          {heroTabs.map(([label, target]) => (
            <a href={target} key={label}>
              {label}
            </a>
          ))}
        </nav>

        <div className="cle-hero-copy">
          <p className="cle-eyebrow">Cover Letter Library</p>
          <h1>Cover Letter Examples</h1>
          <p>
            Browse practical cover letter examples by role, then customize the
            structure with your own achievements, skills, and job details.
          </p>
          <div className="cle-hero-actions">
            <Link to="/cover-letter-builder" className="cle-primary-btn">
              Create Cover Letter Now
              <FiArrowRight aria-hidden="true" />
            </Link>
            <Link to="/content-categories/cover-letter" className="cle-secondary-btn">
              Explore Cover Letter Guides
            </Link>
          </div>
        </div>

        <figure className="cle-hero-visual">
          <img
            src="/images/cover-letter-writing-guide.png"
            alt="Flat editorial illustration of cover letter examples and application cards"
          />
        </figure>
      </section>

      <section className="cle-trust-strip" aria-label="Cover letter example benefits">
        <span>
          <FiFileText aria-hidden="true" />
          Role-based examples
        </span>
        <span>
          <FiBriefcase aria-hidden="true" />
          Job application focused
        </span>
        <span>
          <FiMail aria-hidden="true" />
          Email and PDF guidance
        </span>
        <span>
          <FiStar aria-hidden="true" />
          2026-ready wording
        </span>
      </section>

      <section className="cle-section" id="role-cover-letter-examples">
        <div className="cle-section-heading">
          <p className="cle-eyebrow">Featured Samples</p>
          <h2>Professional Cover Letter Examples by Job</h2>
          <p>
            Each example shows what to emphasize for that role, so your letter
            feels specific instead of copied from a generic template.
          </p>
        </div>

        <div className="cle-card-grid">
          {featuredExamples.map((example) => (
            <article className="cle-example-card" key={example.title}>
              <img src={example.image} alt={`${example.title} illustration`} />
              <div>
                <h3>{example.title}</h3>
                <p>{example.text}</p>
                <Link to={example.link}>
                  Read example
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cle-section cle-intent-section">
        <div className="cle-section-heading">
          <p className="cle-eyebrow">Popular Searches</p>
          <h2>Cover Letter Examples for Every Application Type</h2>
          <p>
            These example groups match common searches people use before
            writing a letter. Start with the situation closest to your
            application, then customize the wording for the job.
          </p>
        </div>

        <div className="cle-intent-grid">
          {searchIntentExamples.map((example) => {
            const Icon = example.icon;
            return (
              <article className="cle-intent-card" id={example.id} key={example.title}>
                <img src={example.image} alt={`${example.title} illustration`} />
                <div className="cle-intent-copy">
                  <span className="cle-intent-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{example.title}</h3>
                  <p>{example.text}</p>
                  <Link to={example.link}>
                    {example.action}
                    <FiArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="cle-split-section">
        <div className="cle-advice-panel">
          <p className="cle-eyebrow">How to Use Examples</p>
          <h2>Do not copy the sample. Adapt the proof.</h2>
          <p>
            A strong cover letter example gives you structure, but your final
            letter should explain why your resume fits one specific job. Replace
            placeholder claims with real projects, numbers, tools, clients,
            classes, customers, or responsibilities.
          </p>
          <div className="cle-step-list">
            {writingSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div className="cle-step" key={step.title}>
                  <Icon aria-hidden="true" />
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="cle-builder-panel">
          <img
            src="/images/email-cover-letter-guide.png"
            alt="Cover letter builder workspace illustration"
          />
          <h2>Ready to write your own?</h2>
          <p>
            Use the cover letter builder after reviewing examples, then edit the
            wording so it matches your job title, company, and experience.
          </p>
          <Link to="/cover-letter-builder" className="cle-primary-btn">
            Open Cover Letter Builder
            <FiArrowRight aria-hidden="true" />
          </Link>
        </aside>
      </section>

      <section className="cle-country-section">
        <div className="cle-country-copy">
          <p className="cle-eyebrow">Country Examples</p>
          <h2>UK, New Zealand, and Australia Cover Letter Examples</h2>
          <p>
            Country-based searches deserve dedicated articles later because
            expectations can vary by market. For now, this page gives users a
            clear starting point and keeps the main cover letter examples hub
            broad enough to match search demand.
          </p>
          <Link to="/cover-letter-builder" className="cle-secondary-btn">
            Create a country-ready letter
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="cle-country-grid">
          {countryExamples.map((example) => (
            <article className="cle-country-card" id={example.id} key={example.title}>
              <span>
                <FiGlobe aria-hidden="true" />
                {example.note}
              </span>
              <h3>{example.title}</h3>
              <p>{example.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cle-link-section">
        <div className="cle-section-heading">
          <p className="cle-eyebrow">More Examples</p>
          <h2>Browse More Cover Letter Topics</h2>
        </div>
        <div className="cle-topic-grid">
          {quickExamples.map(([label, link]) => (
            <Link to={link} className="cle-topic-link" key={label}>
              <FiFileText aria-hidden="true" />
              {label}
              <FiArrowRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="cle-final-cta">
        <div>
          <p className="cle-eyebrow">From example to finished letter</p>
          <h2>Create a polished cover letter faster</h2>
          <p>
            Choose an example for direction, then use ResumeBuilder.pk to create
            a clean, professional cover letter for your next application.
          </p>
        </div>
        <Link to="/cover-letter-builder" className="cle-primary-btn">
          Create Cover Letter Now
          <FiArrowRight aria-hidden="true" />
        </Link>
      </section>

      <Footer />
    </main>
  );
}
