import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiBriefcase,
  FiCheckCircle,
  FiEdit3,
  FiFileText,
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
      "Browse professional cover letter examples for teachers, accountants, software engineers, customer service roles, fresh graduates, and more.",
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
          content="Browse professional cover letter examples for 2026, including teacher, accountant, software engineer, customer service, fresh graduate, email cover letter, and more."
        />
        <link rel="canonical" href="https://www.resumebuilder.pk/cover-letter-examples" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <section className="cle-hero">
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

      <section className="cle-section">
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
