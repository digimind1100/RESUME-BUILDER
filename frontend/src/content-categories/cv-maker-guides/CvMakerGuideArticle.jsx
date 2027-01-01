import React from "react";
import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  FiArrowRight,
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
  FiZap,
} from "react-icons/fi";

const cvMakerArticles = [
  {
    slug: "free-cv-maker-online-create-a-professional-cv-in-minutes",
    aliases: ["free-cv-maker-online"],
    title: "Free CV Maker Online: Create a Professional CV in Minutes",
    metaTitle: "Free CV Maker Online: Create a Professional CV in Minutes",
    metaDescription:
      "Learn how to use a free CV maker online to create a professional, ATS-friendly CV quickly with templates, sections, editing tips, and download guidance.",
    category: "CV Maker",
    heroImage: "/images/cv-maker-free-online-guide.png",
    heroAlt: "Editorial illustration of a job seeker using a free online CV maker with templates and download symbols",
    ctaPath: "/florence-classic",
    ctaLabel: "Create My CV Now",
    focus: "online CV creation",
    promise:
      "A free CV maker helps you move from a blank page to a structured, professional CV without fighting margins, fonts, spacing, or section order.",
    bestFor: ["Fresh graduates", "Students", "Job seekers updating an old CV", "Professionals who need a clean PDF quickly"],
    steps: [
      "Choose a simple, recruiter-friendly template.",
      "Add contact details, summary, skills, experience, education, and projects.",
      "Edit each section for the job you want instead of using generic wording.",
      "Review spacing, grammar, keywords, and file name before downloading.",
    ],
    mistakes: [
      "Choosing a design because it looks decorative instead of readable.",
      "Leaving sample template text unchanged.",
      "Adding every skill you know instead of the skills the job needs.",
      "Downloading before checking spelling, dates, and contact details.",
    ],
  },
  {
    slug: "online-cv-maker-vs-microsoft-word",
    title: "Online CV Maker vs Microsoft Word",
    metaTitle: "Online CV Maker vs Microsoft Word: Which Is Better?",
    metaDescription:
      "Compare online CV makers and Microsoft Word for CV writing, formatting, ATS readability, editing speed, templates, and PDF download quality.",
    category: "Comparison",
    heroImage: "/images/cv-maker-vs-word-guide.png",
    heroAlt: "Editorial illustration comparing an online CV maker dashboard with a classic document editor",
    ctaPath: "/clean-professional",
    ctaLabel: "Create My CV Now",
    focus: "CV maker vs Word",
    promise:
      "Both tools can create a CV, but they solve different problems. Word gives manual control, while an online CV maker gives structure, speed, and layout consistency.",
    bestFor: ["People who struggle with formatting", "Fast CV updates", "ATS-friendly layouts", "Job seekers who want guided sections"],
    steps: [
      "Decide whether speed or manual layout control matters more.",
      "Check if the final CV stays clean after editing.",
      "Use standard headings and avoid complex formatting in both tools.",
      "Download and review the PDF before sending applications.",
    ],
    mistakes: [
      "Assuming Word is always more professional.",
      "Using complex Word tables that break on another device.",
      "Choosing an online template without editing the content.",
      "Ignoring ATS readability in both tools.",
    ],
  },
  {
    slug: "why-use-an-online-cv-maker-instead-of-creating-a-cv-manually",
    title: "Why Use an Online CV Maker Instead of Creating a CV Manually?",
    metaTitle: "Why Use an Online CV Maker Instead of Creating a CV Manually?",
    metaDescription:
      "Understand why job seekers use online CV makers for faster formatting, guided content, cleaner templates, easier editing, and stronger job applications.",
    category: "Workflow",
    heroImage: "/images/cv-maker-online-vs-manual-guide.png",
    heroAlt: "Editorial illustration showing manual CV papers becoming an organized online CV maker workflow",
    ctaPath: "/minimal-accent",
    ctaLabel: "Create My CV Now",
    focus: "manual CV creation vs guided CV building",
    promise:
      "An online CV maker removes many layout decisions so you can spend more energy on content, achievements, keywords, and job targeting.",
    bestFor: ["Busy applicants", "First-time CV writers", "People changing careers", "Anyone who wants fewer formatting mistakes"],
    steps: [
      "Start with a proven CV structure instead of a blank document.",
      "Use prompts to complete each section with useful details.",
      "Review the wording for relevance and honesty.",
      "Save versions for different roles or industries.",
    ],
    mistakes: [
      "Thinking the tool can replace strategy.",
      "Using one CV for every job.",
      "Ignoring achievements and measurable proof.",
      "Choosing a template that hides important information.",
    ],
  },
  {
    slug: "how-an-ai-cv-maker-saves-time-for-job-seekers",
    title: "How an AI CV Maker Saves Time for Job Seekers",
    metaTitle: "How an AI CV Maker Saves Time for Job Seekers",
    metaDescription:
      "Learn how an AI CV maker can help draft summaries, improve wording, suggest skills, tailor sections, and save time while keeping your CV accurate.",
    category: "AI CV Maker",
    heroImage: "/images/ai-cv-maker-time-saving-guide.png",
    heroAlt: "Editorial illustration of an AI CV maker helping a job seeker save time while improving a CV",
    ctaPath: "/soft-tech",
    ctaLabel: "Create My CV Now",
    focus: "AI-assisted CV writing",
    promise:
      "AI can speed up the first draft, improve weak wording, and suggest missing details, but the strongest CV still needs your review and real evidence.",
    bestFor: ["People who do not know how to start", "Applicants rewriting old CVs", "Students with limited experience", "Professionals tailoring several applications"],
    steps: [
      "Give the AI accurate role, education, skills, and experience details.",
      "Ask for clearer summaries and stronger bullet points.",
      "Remove anything that sounds exaggerated or false.",
      "Compare the final CV with the job description before applying.",
    ],
    mistakes: [
      "Accepting AI wording without checking accuracy.",
      "Letting the CV sound too generic.",
      "Adding skills you cannot discuss in an interview.",
      "Using AI to hide weak content instead of improving the evidence.",
    ],
  },
  {
    slug: "features-to-look-for-in-a-professional-cv-maker",
    title: "10 Features to Look for in a Professional CV Maker",
    metaTitle: "10 Features to Look for in a Professional CV Maker",
    metaDescription:
      "Review the most important CV maker features, including templates, ATS formatting, editing, PDF export, AI help, privacy, mobile support, and easy updates.",
    category: "Features",
    heroImage: "/images/professional-cv-maker-features-guide.png",
    heroAlt: "Editorial illustration of professional CV maker features with template cards, controls, and checklist items",
    ctaPath: "/elegant-classic",
    ctaLabel: "Create My CV Now",
    focus: "professional CV maker features",
    promise:
      "The best CV maker is not the one with the most decoration. It is the one that helps you create a clean, readable, editable, and job-ready document.",
    bestFor: ["Comparing CV tools", "Choosing templates", "Checking export quality", "Avoiding poor formatting"],
    steps: [
      "Check template readability before design style.",
      "Look for guided sections and easy editing.",
      "Confirm the CV exports cleanly as PDF.",
      "Make sure the layout works on mobile and desktop.",
    ],
    mistakes: [
      "Choosing a tool only because the template looks colorful.",
      "Ignoring privacy and account access.",
      "Using a maker that exports low-quality files.",
      "Picking templates with tiny text or crowded sections.",
    ],
  },
  {
    slug: "can-a-cv-maker-help-you-get-more-interviews",
    title: "Can a CV Maker Help You Get More Interviews?",
    metaTitle: "Can a CV Maker Help You Get More Interviews?",
    metaDescription:
      "Find out how a CV maker can improve interview chances through cleaner structure, better formatting, ATS-friendly sections, and job-specific editing.",
    category: "Applications",
    heroImage: "/images/cv-maker-more-interviews-guide.png",
    heroAlt: "Editorial illustration of a CV moving through an application pipeline toward interview opportunities",
    ctaPath: "/creative-bold",
    ctaLabel: "Create My CV Now",
    focus: "interview-focused CV building",
    promise:
      "A CV maker can improve presentation and structure, but interviews come from the combination of relevant skills, clear evidence, job matching, and a polished application.",
    bestFor: ["Applicants getting few replies", "People with messy CVs", "Fresh graduates", "Professionals applying to competitive roles"],
    steps: [
      "Make the CV easy to scan in the first 10 seconds.",
      "Match summary and skills to the job description.",
      "Add achievements, numbers, projects, and role-specific proof.",
      "Use the checklist before every application.",
    ],
    mistakes: [
      "Expecting design alone to create interviews.",
      "Using weak bullet points with no results.",
      "Not tailoring the CV to the job.",
      "Ignoring cover letters and application quality.",
    ],
  },
  {
    slug: "how-to-edit-your-cv-after-creating-it-online",
    title: "How to Edit Your CV After Creating It Online",
    metaTitle: "How to Edit Your CV After Creating It Online",
    metaDescription:
      "Learn how to edit your online CV after creating it by improving summary, skills, experience, keywords, design, spacing, and final PDF quality.",
    category: "Editing",
    heroImage: "/images/edit-cv-online-guide.png",
    heroAlt: "Editorial illustration of editing an online CV with pencil, cursor, and before-and-after resume previews",
    ctaPath: "/teacher-elite",
    ctaLabel: "Create My CV Now",
    focus: "CV editing workflow",
    promise:
      "The first CV draft is only the start. Editing turns a basic document into a targeted application that fits the role, company, and recruiter expectations.",
    bestFor: ["Updating old CVs", "Tailoring each application", "Fixing weak wording", "Improving layout before download"],
    steps: [
      "Review the summary for role fit.",
      "Move the most relevant skills higher.",
      "Rewrite duties as achievements where possible.",
      "Check spacing, dates, grammar, links, and PDF output.",
    ],
    mistakes: [
      "Editing only the design and not the content.",
      "Keeping outdated jobs or irrelevant skills near the top.",
      "Forgetting to rename the downloaded file.",
      "Not saving different CV versions for different roles.",
    ],
  },
  {
    slug: "cv-design-trends-for-2026",
    title: "CV Design Trends for 2026",
    metaTitle: "CV Design Trends for 2026: Clean, ATS-Friendly CV Layouts",
    metaDescription:
      "Explore useful CV design trends for 2026, including cleaner layouts, readable spacing, restrained color, ATS-friendly sections, and professional hierarchy.",
    category: "Design",
    heroImage: "/images/cv-design-trends-2026-guide.png",
    heroAlt: "Editorial illustration of modern CV design trends with layout cards, spacing grid, and color controls",
    ctaPath: "/creative-bold",
    ctaLabel: "Create My CV Now",
    focus: "modern CV design",
    promise:
      "Modern CV design in 2026 is about clarity, not decoration. The best designs help recruiters understand your value quickly.",
    bestFor: ["Refreshing CV design", "Choosing templates", "Avoiding outdated layouts", "Building ATS-friendly documents"],
    steps: [
      "Use a readable font and generous spacing.",
      "Choose restrained color instead of heavy decoration.",
      "Keep section headings standard.",
      "Make the most important information visible first.",
    ],
    mistakes: [
      "Using tiny fonts to force too much content.",
      "Adding icons that confuse ATS systems.",
      "Choosing one-column or two-column layouts without testing readability.",
      "Letting design overpower achievements.",
    ],
  },
  {
    slug: "common-cv-questions-answered-complete-faq-guide",
    title: "Common CV Questions Answered (Complete FAQ Guide)",
    metaTitle: "Common CV Questions Answered: Complete FAQ Guide",
    metaDescription:
      "Get answers to common CV questions about length, format, photo, PDF, ATS, skills, templates, freshers, students, and online CV makers.",
    category: "FAQ",
    heroImage: "/images/cv-questions-faq-guide.png",
    heroAlt: "Editorial illustration of CV questions and answers with a resume, help cards, and checkmarks",
    ctaPath: "/clean-professional",
    ctaLabel: "Create My CV Now",
    focus: "common CV questions",
    promise:
      "Most CV problems come from small decisions: length, format, sections, file type, photo, keywords, and whether to tailor the document.",
    bestFor: ["First-time CV writers", "Students", "Fresh graduates", "Professionals updating old CVs"],
    steps: [
      "Start with the role and country requirements.",
      "Choose a simple format before writing content.",
      "Use relevant skills and achievements.",
      "Review the final file before sending.",
    ],
    mistakes: [
      "Following random advice without considering the job.",
      "Using a photo when it is not required.",
      "Making the CV too long for the experience level.",
      "Sending a CV without checking contact details.",
    ],
  },
  {
    slug: "best-cv-for-students-with-no-experience",
    title: "Best CV for Students With No Experience",
    metaTitle: "Best CV for Students With No Experience",
    metaDescription:
      "Learn how students with no work experience can create a strong CV using education, projects, coursework, skills, volunteering, internships, and achievements.",
    category: "Students",
    heroImage: "/images/student-cv-no-experience-guide.png",
    heroAlt: "Editorial illustration of a student creating a first CV with projects, books, and skills checklist",
    ctaPath: "/minimal-accent",
    ctaLabel: "Create My CV Now",
    focus: "student CV writing",
    promise:
      "Students can build a credible CV without formal experience by showing education, projects, skills, volunteering, coursework, and proof of learning.",
    bestFor: ["Students", "Fresh graduates", "Internship applicants", "Entry-level job seekers"],
    steps: [
      "Place education, projects, and skills near the top.",
      "Use coursework and academic projects as evidence.",
      "Add volunteering, society work, freelance tasks, or internships.",
      "Keep the CV one page and easy to read.",
    ],
    mistakes: [
      "Leaving the CV almost empty because there is no job history.",
      "Adding unrelated personal details instead of skills.",
      "Writing a weak objective with no direction.",
      "Ignoring projects, certifications, and achievements.",
    ],
  },
];

const slugAliases = new Map(
  cvMakerArticles.flatMap((article) => [
    [article.slug, article.slug],
    ...(article.aliases || []).map((alias) => [alias, article.slug]),
  ])
);

const defaultRelated = [
  {
    title: "Best CV Format for Freshers",
    path: "/content-categories/resume-guides/best-cv-format-for-freshers-in-pakistan-2026",
  },
  {
    title: "ATS Resume Guide",
    path: "/content-categories/resume-guides/ats-resume-guide",
  },
  {
    title: "Resume Checklist Before Applying",
    path: "/content-categories/resume-guides/resume-checklist-before-applying",
  },
  {
    title: "Resume Examples",
    path: "/content-categories/resume-examples",
  },
];

function normalizeSlug(value = "") {
  return decodeURIComponent(value)
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function findArticle(rawSlug) {
  const normalized = normalizeSlug(rawSlug);
  const canonicalSlug = slugAliases.get(normalized) || normalized;
  return cvMakerArticles.find((article) => article.slug === canonicalSlug) || cvMakerArticles[0];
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

export default function CvMakerGuideArticle() {
  const { slug } = useParams();
  const article = findArticle(slug);
  const canonicalPath = `/content-categories/cv-maker-guides/${article.slug}`;
  const currentSlug = normalizeSlug(slug);

  if (currentSlug !== article.slug) {
    return <Navigate to={canonicalPath} replace />;
  }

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
            <span>Resources</span>
            <Link to="/content-categories/cv-maker-guides">CV Maker Guides</Link>
            <strong>{article.category}</strong>
          </nav>

          <div className="fresh-blog-layout">
            <article className="fresh-article">
              <span className="fresh-pill">{article.category}</span>
              <h1>{article.title}</h1>

              <div className="fresh-meta-share">
                <div className="fresh-meta">
                  <AvatarArt small />
                  <span>By Admin Team</span>
                  <i />
                  <span>July 7, 2026</span>
                  <i />
                  <span>12 min read</span>
                </div>
                <div className="fresh-share" aria-label="Share this article">
                  <span>Share:</span>
                  <a href="https://www.facebook.com/sharer/sharer.php" aria-label="Share on Facebook"><FiFacebook /></a>
                  <a href="https://twitter.com/intent/tweet" aria-label="Share on Twitter"><FiTwitter /></a>
                  <a href="https://www.linkedin.com/shareArticle" aria-label="Share on LinkedIn"><FiLinkedin /></a>
                  <button type="button" aria-label="Copy article link"><FiGlobe /></button>
                </div>
              </div>

              <div className="fresh-hero-illustration fresh-hero-image-wrap">
                <img
                  src={article.heroImage}
                  alt={article.heroAlt}
                />
              </div>

              <p className="fresh-lede">{article.promise}</p>
              <p>
                A CV maker is most useful when it helps you create a document that is clear,
                recruiter-friendly, and easy to update. The tool can guide the structure, but your
                content still needs to be honest, role-specific, and supported by real skills,
                projects, education, experience, or achievements.
              </p>
              <p>
                This guide explains {article.focus} in practical language for job seekers in 2026.
                You will learn how to use templates wisely, avoid common CV mistakes, improve ATS
                readability, and prepare a final CV that feels professional without becoming
                over-designed.
              </p>

              <div className="fresh-inline-cta">
                <span><FiStar /></span>
                <p>Create a clean, professional CV with guided sections and ready-made templates.</p>
                <Link to={article.ctaPath}>{article.ctaLabel}</Link>
              </div>

              <section id="best-for" className="fresh-section">
                <h2>Who This Guide Is Best For</h2>
                <p>
                  Different job seekers need different CV support. Some people need a first CV,
                  some need faster editing, and some need help turning old wording into a stronger
                  application. This topic is especially useful for:
                </p>
                <ul className="fresh-check-list">
                  {article.bestFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section id="how-to-use" className="fresh-section fresh-how-to">
                <h2>How to Use This Guide</h2>
                <div className="fresh-how-layout">
                  <ol>
                    {article.steps.map((step, index) => (
                      <li key={step}>
                        <span>{index + 1}</span>
                        <strong>{step}</strong>
                        <p>
                          Apply this step inside your CV maker, then review the result as if you
                          were the recruiter. The goal is not only to fill the template; the goal is
                          to make every section useful.
                        </p>
                      </li>
                    ))}
                  </ol>
                  <div className="fresh-ats-card" aria-hidden="true">
                    <FiZap />
                    <strong>CV MAKER</strong>
                  </div>
                </div>
              </section>

              <section id="strategy" className="fresh-section">
                <h2>CV Maker Strategy for Better Applications</h2>
                <h3>Start with structure before design</h3>
                <p>
                  Many job seekers choose a template first and think the hard part is finished.
                  Design matters, but structure matters more. A professional CV usually needs clear
                  contact information, a focused summary, job-relevant skills, work experience or
                  projects, education, certifications, and optional sections such as languages,
                  awards, or volunteer work. A CV maker helps you keep those sections in a logical
                  order.
                </p>
                <p>
                  If your experience is limited, the structure should highlight education, projects,
                  internships, coursework, tools, and transferable skills. If you are experienced,
                  the structure should lead with achievements, responsibilities, industry exposure,
                  and measurable outcomes. The same template can work for both, but the content
                  order should match your career stage.
                </p>

                <h3>Use templates as a starting point, not a final answer</h3>
                <p>
                  Templates save time because they solve spacing, alignment, typography, and section
                  hierarchy. Still, a template cannot know your target job. After choosing a layout,
                  customize the words. Replace generic phrases with specific skills, tools, projects,
                  industries, and achievements. If a line could describe thousands of applicants, it
                  is probably too generic.
                </p>
                <p>
                  A good editing habit is to compare your CV against the job post. Look for repeated
                  requirements such as Excel, customer service, AutoCAD, patient care, JavaScript,
                  bookkeeping, teaching, sales targets, documentation, or communication. If those
                  skills match your background, include them naturally in your summary, skills, and
                  experience sections.
                </p>

                <h3>Keep ATS readability in mind</h3>
                <p>
                  ATS systems read text before a recruiter sees the document. Use standard section
                  headings, avoid placing important details only inside images, and keep job titles,
                  skills, tools, and certifications in plain text. A clean CV maker template can help,
                  but you still need to avoid keyword stuffing and confusing formatting.
                </p>
                <p>
                  The best ATS strategy is simple: write for humans while using the words employers
                  actually search for. If the job post says data entry, use data entry. If it says
                  financial reporting, use financial reporting. If it says lesson planning, use
                  lesson planning. Exact, honest wording improves both clarity and search matching.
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

              <section id="final-checklist" className="fresh-section">
                <h2>Final CV Maker Checklist</h2>
                <ul className="fresh-check-list">
                  <li>Check that your phone number, email, city, and links are correct.</li>
                  <li>Use a professional file name before downloading the final PDF.</li>
                  <li>Keep the layout readable on mobile, desktop, and printed pages.</li>
                  <li>Review every date, job title, education entry, and certification.</li>
                  <li>Save a separate version for each major role type you apply for.</li>
                </ul>
                <p>
                  A CV maker gives you speed, but the final review gives you confidence. Before
                  applying, use our{" "}
                  <Link to="/content-categories/resume-guides/resume-checklist-before-applying">
                    Resume Checklist Before Applying
                  </Link>{" "}
                  and compare your CV with relevant{" "}
                  <Link to="/content-categories/resume-examples">resume examples</Link>.
                </p>
              </section>

              <section id="faq" className="fresh-section fresh-faqs">
                <h2>Frequently Asked Questions</h2>
                <h3>Is an online CV maker good for ATS?</h3>
                <p>
                  Yes, if the template uses readable text, standard headings, and clean formatting.
                  Avoid designs that turn important content into images or overly complex graphics.
                </p>
                <h3>Should I use the same CV for every job?</h3>
                <p>
                  No. Keep a strong base CV, then adjust summary, skills, keywords, and examples for
                  each serious application.
                </p>
                <h3>Can a CV maker replace professional writing?</h3>
                <p>
                  It can guide structure and formatting, but you still need honest details, relevant
                  achievements, and careful editing.
                </p>
              </section>

              <section id="related" className="fresh-section">
                <h2>Related Guides</h2>
                <ul className="fresh-check-list">
                  {defaultRelated.map((related) => (
                    <li key={related.path}>
                      <Link to={related.path}>{related.title}</Link>
                    </li>
                  ))}
                </ul>
              </section>

              <nav className="fresh-post-nav" aria-label="Post navigation">
                <Link to="/content-categories/cv-maker-guides">
                  <FiChevronLeft />
                  <span>
                    <small>More Guides</small>
                    CV Maker Guides
                  </span>
                </Link>
                <Link to={article.ctaPath}>
                  <span>
                    <small>Build Now</small>
                    {article.ctaLabel}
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
                    <p>We create practical CV maker, resume, and career guides for job seekers.</p>
                  </div>
                </div>
              </section>

              <section className="fresh-side-card">
                <h2>Table of Contents</h2>
                <ol className="fresh-toc">
                  <li><a href="#best-for">Who this is for</a></li>
                  <li><a href="#how-to-use">How to use this guide</a></li>
                  <li><a href="#strategy">CV maker strategy</a></li>
                  <li><a href="#mistakes">Mistakes to avoid</a></li>
                  <li><a href="#final-checklist">Final checklist</a></li>
                  <li><a href="#faq">FAQs</a></li>
                </ol>
              </section>

              <section className="fresh-side-card">
                <h2>Related Posts</h2>
                <div className="fresh-related-list">
                  {defaultRelated.map((post) => (
                    <Link to={post.path} key={post.path}>
                      <span><FiFileText /></span>
                      <strong>{post.title}</strong>
                      <small>Career resource</small>
                    </Link>
                  ))}
                </div>
              </section>

              <section className="fresh-side-card">
                <h2>Categories</h2>
                <ul className="fresh-categories">
                  {["CV Maker", "Resume Guides", "ATS Resume", "Resume Examples", "Career Advice"].map((category) => (
                    <li key={category}>
                      <span>{category === "ATS Resume" ? <FiSearch /> : category === "Resume Examples" ? <FiUser /> : <FiEdit3 />}</span>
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
              <Link to="/content-categories/cv-maker-guides">CV Maker Guides</Link>
              <Link to="/content-categories/resume-guides">Resume Guides</Link>
              <Link to="/content-categories/resume-examples">Resume Examples</Link>
              <Link to="/blog">Blog</Link>
            </div>
            <div>
              <h2>Follow Us</h2>
              <div className="fresh-footer-social">
                <a href="https://www.facebook.com/" aria-label="Facebook"><FiFacebook /></a>
                <a href="https://www.linkedin.com/" aria-label="LinkedIn"><FiLinkedin /></a>
                <span
                  style={{ display: "contents" }}
                  dangerouslySetInnerHTML={{
                    __html: '<!--email_off--><a href="mailto:info@resumebuilder.pk" aria-label="Email"><svg stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" height="1em" width="1em"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></a><!--/email_off-->',
                  }}
                />
                <a href={canonicalPath} aria-label="Current article"><FiGlobe /></a>
              </div>
              <p className="fresh-copyright">&copy; 2026 Resume Builder. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

export { cvMakerArticles };
