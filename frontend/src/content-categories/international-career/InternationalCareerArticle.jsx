import React from "react";
import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  FiBriefcase,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiClipboard,
  FiFacebook,
  FiFileText,
  FiGlobe,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiSearch,
  FiStar,
  FiTwitter,
  FiUser,
} from "react-icons/fi";

export const internationalCareerArticles = [
  {
    slug: "how-to-create-a-cv-for-jobs-in-dubai",
    title: "How to Create a CV for Jobs in Dubai",
    metaTitle: "How to Create a CV for Jobs in Dubai (2026 Guide)",
    metaDescription:
      "Create a Dubai job CV with Gulf-ready format, ATS keywords, visa details, skills, achievements, industry focus, mistakes, FAQs, and template guidance.",
    category: "Dubai Jobs",
    country: "Dubai",
    market: "UAE employers, Dubai recruiters, Gulf hiring agencies, and company HR teams",
    heroImage: "/images/international-dubai-cv-guide.png",
    heroAlt: "Flat editorial illustration of a professional preparing a CV for jobs in Dubai",
    ctaPath: "/florence-classic",
    ctaLabel: "Create Dubai Job CV",
    lead:
      "A CV for jobs in Dubai should be clear, direct, and easy for Gulf recruiters to scan. Employers want to understand your target role, industry experience, visa or availability details when relevant, practical skills, and the value you can bring to a busy workplace.",
    sectors: ["hospitality", "sales", "customer service", "administration", "construction", "engineering", "real estate", "finance", "IT", "healthcare"],
    keywords: ["Dubai jobs", "UAE experience", "Gulf experience", "customer service", "sales targets", "MS Office", "operations", "team coordination", "English communication", "availability"],
    personalDetails:
      "For Dubai applications, some employers may expect practical details such as current location, availability, driving license, languages, and visa status if it is relevant to the job. Keep these details professional and avoid adding unnecessary personal information.",
    exampleLines: [
      "Customer-focused sales executive with experience in client handling, product presentation, CRM updates, and monthly target follow-up.",
      "Prepared daily reports, coordinated with operations teams, and supported customer issue resolution in a fast-paced service environment.",
      "Available for Dubai-based roles with strong English communication, MS Office skills, and experience supporting multicultural teams.",
    ],
    mistakes: [
      "Sending a generic Pakistan CV without adjusting it for Gulf recruiters.",
      "Not mentioning relevant languages, availability, driving license, or visa details when the job asks for them.",
      "Using heavy design that hides job titles, skills, and dates from ATS systems.",
      "Listing duties without showing customer handling, targets, operations, or measurable work.",
      "Applying for many Dubai roles with the same summary and skills order.",
    ],
    faqs: [
      ["Should I add visa status on a Dubai CV?", "Add it only when it helps the application or the employer asks for it. Keep it brief, professional, and accurate."],
      ["How long should a Dubai CV be?", "One to two pages is usually enough. Keep the first page focused on role fit, experience, skills, and availability."],
      ["Is a photo required for Dubai job applications?", "It depends on the employer and industry. If you include a photo, use a professional one, but do not let it replace strong content."],
    ],
  },
  {
    slug: "how-to-create-a-cv-for-jobs-in-saudi-arabia",
    title: "How to Create a CV for Jobs in Saudi Arabia",
    metaTitle: "How to Create a CV for Jobs in Saudi Arabia (2026 Guide)",
    metaDescription:
      "Write a Saudi Arabia job CV with formal structure, industry keywords, certifications, project experience, Gulf hiring details, mistakes, FAQs, and template tips.",
    category: "Saudi Arabia Jobs",
    country: "Saudi Arabia",
    market: "Saudi employers, KSA recruiters, project companies, healthcare groups, construction firms, and corporate HR teams",
    heroImage: "/images/international-saudi-cv-guide.png",
    heroAlt: "Flat editorial illustration of a professional preparing a CV for jobs in Saudi Arabia",
    ctaPath: "/clean-professional",
    ctaLabel: "Create Saudi Job CV",
    lead:
      "A CV for jobs in Saudi Arabia should feel formal, complete, and role-focused. Many KSA opportunities are linked to construction, engineering, healthcare, hospitality, finance, operations, administration, and large project environments, so your CV should show reliability, certificates, practical skills, and industry exposure.",
    sectors: ["construction", "engineering", "healthcare", "oil and gas", "hospitality", "education", "finance", "logistics", "operations", "administration"],
    keywords: ["Saudi Arabia jobs", "KSA experience", "project coordination", "site experience", "safety", "documentation", "certifications", "operations", "maintenance", "team supervision"],
    personalDetails:
      "For Saudi Arabia roles, certificates, licenses, education details, project exposure, and relevant technical training can be important. If the employer requests nationality, location, transferable iqama, or availability details, keep them accurate and concise.",
    exampleLines: [
      "Site-focused civil supervisor with experience in project documentation, contractor coordination, safety follow-up, and daily progress reporting.",
      "Supported preventive maintenance, equipment checks, technical records, and coordination with operations teams.",
      "Prepared formal reports, maintained compliance documents, and assisted supervisors during project planning and execution.",
    ],
    mistakes: [
      "Leaving out certificates, licenses, safety training, or project details that matter for KSA roles.",
      "Using informal language for formal corporate or project applications.",
      "Not showing industry-specific experience such as site work, maintenance, documentation, or operations.",
      "Adding too many unrelated personal details while practical proof is missing.",
      "Using one CV for healthcare, construction, office, and hospitality roles without tailoring.",
    ],
    faqs: [
      ["What should I include in a Saudi Arabia CV?", "Include contact details, summary, experience, education, certifications, licenses, technical skills, project exposure, and availability details when relevant."],
      ["Should Saudi Arabia CVs be formal?", "Yes. Use a clean format, standard headings, accurate dates, and direct professional wording."],
      ["Are certificates important for KSA jobs?", "Often yes, especially for engineering, healthcare, safety, technical, education, and project-based roles."],
    ],
  },
  {
    slug: "how-to-create-a-cv-for-jobs-in-qatar",
    title: "How to Create a CV for Jobs in Qatar",
    metaTitle: "How to Create a CV for Jobs in Qatar (2026 Guide)",
    metaDescription:
      "Create a Qatar job CV with sector-focused skills, ATS formatting, document clarity, Gulf keywords, work experience examples, mistakes, FAQs, and templates.",
    category: "Qatar Jobs",
    country: "Qatar",
    market: "Qatar companies, Doha recruiters, Gulf hiring teams, project employers, hospitals, schools, hotels, and service-sector organizations",
    heroImage: "/images/international-qatar-cv-guide.png",
    heroAlt: "Flat editorial illustration of a professional preparing a CV for jobs in Qatar",
    ctaPath: "/elegant-classic",
    ctaLabel: "Create Qatar Job CV",
    lead:
      "A CV for jobs in Qatar should connect your experience to the sector you are targeting. Qatar employers often look for clear work history, professional presentation, communication ability, certificates, and practical skills that can transfer into hospitality, construction, healthcare, education, administration, finance, or customer-facing roles.",
    sectors: ["hospitality", "construction", "healthcare", "education", "administration", "security", "finance", "retail", "customer service", "transport"],
    keywords: ["Qatar jobs", "Doha", "Gulf experience", "customer handling", "documentation", "teamwork", "safety", "hospitality", "administration", "professional communication"],
    personalDetails:
      "For Qatar applications, keep personal details clean and relevant. Mention current location, availability, languages, license, certificates, or document readiness only when they support the job or match the employer's requirements.",
    exampleLines: [
      "Hospitality professional with experience in guest service, reservation support, complaint handling, and daily shift coordination.",
      "Maintained accurate records, prepared reports, and supported department communication for smooth daily operations.",
      "Worked with multicultural teams while following service standards, documentation requirements, and supervisor instructions.",
    ],
    mistakes: [
      "Writing a general overseas CV instead of a Qatar-focused CV for the target sector.",
      "Not showing sector experience, such as hospitality, healthcare, construction, education, or administration.",
      "Using unclear dates, missing certificates, or weak contact information.",
      "Adding long paragraphs instead of scan-friendly bullet points.",
      "Ignoring English communication, service quality, documentation, and teamwork skills.",
    ],
    faqs: [
      ["What format is best for Qatar jobs?", "Use a clean chronological CV with summary, skills, experience, education, certificates, and relevant availability details."],
      ["Do Qatar employers prefer Gulf experience?", "Gulf experience can help, but it is not always required. If you do not have it, show relevant sector skills and adaptability."],
      ["Should I tailor my CV for each Qatar job?", "Yes. Qatar roles can vary widely by sector, so adjust the summary, skills, and experience bullets for each serious application."],
    ],
  },
  {
    slug: "how-to-create-a-cv-for-jobs-in-canada",
    title: "How to Create a CV for Jobs in Canada",
    metaTitle: "How to Create a CV for Jobs in Canada (2026 Guide)",
    metaDescription:
      "Learn how to create a Canada-style CV or resume with achievement bullets, ATS keywords, clean personal details, Canadian format expectations, FAQs, and templates.",
    category: "Canada Jobs",
    country: "Canada",
    market: "Canadian employers, ATS systems, recruiters, remote hiring teams, and immigration-aware job seekers preparing Canada-style resumes",
    heroImage: "/images/international-canada-cv-guide.png",
    heroAlt: "Flat editorial illustration of a professional adapting a CV for jobs in Canada",
    ctaPath: "/minimal-accent",
    ctaLabel: "Create Canada-Style CV",
    lead:
      "A CV for jobs in Canada usually needs to be closer to a Canadian-style resume: clean, achievement-focused, ATS-friendly, and selective with personal details. Employers want relevant skills, measurable results, work history, education, certifications, and proof that you can contribute in the target role.",
    sectors: ["IT", "healthcare", "administration", "customer service", "finance", "engineering", "trades", "education", "retail", "remote work"],
    keywords: ["Canada resume", "ATS-friendly", "achievements", "transferable skills", "customer service", "project coordination", "technical skills", "certifications", "communication", "work authorization"],
    personalDetails:
      "For Canada-style resumes, avoid unnecessary personal details such as marital status, religion, CNIC, date of birth, and excessive family information. Keep contact details professional and focus on skills, achievements, and work eligibility where relevant.",
    exampleLines: [
      "Administrative assistant with experience in records management, scheduling, customer communication, and Microsoft Office reporting.",
      "Improved response tracking by organizing shared spreadsheets, follow-up reminders, and weekly status updates.",
      "Collaborated with cross-functional teams to complete documentation, resolve client queries, and maintain accurate records.",
    ],
    mistakes: [
      "Using a photo-heavy CV when a clean Canada-style resume is more suitable.",
      "Adding personal details that are not expected in Canadian hiring.",
      "Writing responsibilities only, with no achievements or measurable results.",
      "Ignoring ATS keywords from the job posting.",
      "Sending a long generic CV instead of a focused role-specific resume.",
    ],
    faqs: [
      ["Is a Canadian CV different from a Pakistan CV?", "Yes. Canadian resumes usually avoid unnecessary personal details and focus more on achievements, relevant skills, and ATS-friendly structure."],
      ["Should I add a photo to a Canada resume?", "Usually no. For Canadian job applications, it is normally better to avoid a photo unless a specific employer asks for it."],
      ["How long should a Canada-style resume be?", "One page works for many junior applicants, while two pages can work for experienced professionals if all content is relevant."],
    ],
  },
];

const relatedArticles = [
  { title: "ATS Keywords for Resumes", path: "/content-categories/resume-guides/ats-keywords-for-resumes" },
  { title: "Resume Checklist Before Applying", path: "/content-categories/resume-guides/resume-checklist-before-applying" },
  { title: "Career Advice", path: "/content-categories/career-advice" },
  { title: "CV Maker Guides", path: "/content-categories/cv-maker-guides" },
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
  return internationalCareerArticles.find((article) => article.slug === normalized) || null;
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

function MiniCvArt({ label }) {
  return (
    <div className="fresh-mini-resume" aria-hidden="true">
      <span className="fresh-mini-head"><AvatarArt small /></span>
      <span />
      <span />
      <span className="fresh-mini-check"><FiCheck /></span>
      <span className="fresh-mini-check"><FiCheck /></span>
      <span className="fresh-mini-check"><FiCheck /></span>
      <strong>{label}</strong>
    </div>
  );
}

export default function InternationalCareerArticle() {
  const { slug } = useParams();
  const article = findArticle(slug);

  if (!article) {
    return <Navigate to="/content-categories/international-career" replace />;
  }

  const canonicalPath = `/content-categories/international-career/${article.slug}`;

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
            <Link to="/content-categories/international-career">International Career</Link>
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
                  <span>13 min read</span>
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
                <img src={article.heroImage} alt={article.heroAlt} />
              </div>

              <p className="fresh-lede">{article.lead}</p>
              <p>
                Overseas job applications need more than a translated version of your local CV.
                Recruiters in {article.country} often review many applications quickly, so your CV
                should explain your target role, relevant experience, practical skills, documents,
                and availability with no confusion. The goal is to make your background easy to
                understand for {article.market}.
              </p>
              <p>
                This guide explains how to prepare a country-focused CV for {article.country} while
                keeping the document ATS-friendly, honest, and recruiter-friendly. You will learn
                what to include, what to remove, how to write your summary, how to choose keywords,
                and how to avoid mistakes that can make overseas applications look weak.
              </p>

              <div className="fresh-inline-cta">
                <span><FiStar /></span>
                <p>Create a country-focused CV with a clean professional template and clear overseas job sections.</p>
                <Link to={article.ctaPath}>{article.ctaLabel}</Link>
              </div>

              <section id="country-strategy" className="fresh-section">
                <h2>Understand the {article.country} Job Market Before Writing</h2>
                <p>
                  The first step is not choosing a design. The first step is understanding the job
                  market. Every destination has different expectations around personal details,
                  document clarity, job titles, skills, work authorization, and recruiter screening.
                  If you use the same CV for every country, you may miss details that matter to the
                  employer.
                </p>
                <p>
                  Start by reading several job posts for your target role in {article.country}. Look
                  at the repeated skills, required experience, software, certifications, language
                  expectations, and industry keywords. These repeated points show what recruiters
                  are likely to search for. Your CV should reflect the requirements you genuinely
                  match, without copying the job post word for word.
                </p>
                <p>
                  For {article.country}, common target sectors include:
                </p>
                <ul className="fresh-check-list">
                  {article.sectors.map((sector) => (
                    <li key={sector}>{sector}</li>
                  ))}
                </ul>
              </section>

              <section id="format" className="fresh-section">
                <h2>Best CV Format for {article.country} Jobs</h2>
                <p>
                  Use a clean chronological or hybrid format. Start with contact details, target
                  role, professional summary, key skills, work experience, education, certifications,
                  and optional sections such as languages, projects, portfolio links, driving
                  license, or technical tools. The exact order depends on your experience level and
                  the job type, but the document should be easy to scan.
                </p>
                <p>
                  Keep your formatting simple. Avoid tiny fonts, heavy borders, complicated tables,
                  and decorative graphics that hide important information. Overseas recruiters and
                  applicant tracking systems need plain text. Use standard headings such as
                  Professional Summary, Work Experience, Skills, Education, Certifications, and
                  Languages.
                </p>
                <p>{article.personalDetails}</p>
              </section>

              <section id="summary" className="fresh-section">
                <h2>Write a Country-Focused Professional Summary</h2>
                <p>
                  Your summary should answer three questions quickly: what role are you targeting,
                  what experience do you bring, and why are you relevant for employers in
                  {` ${article.country}`}? Avoid vague objectives such as seeking a challenging role
                  in a reputed organization. Overseas recruiters need practical information, not
                  copied phrases.
                </p>
                <p>
                  A strong summary can mention your job title, years or type of experience, strongest
                  skills, industry exposure, certifications, language ability, and availability when
                  relevant. Keep it short enough to read in a few seconds. The summary should guide
                  the recruiter into the rest of the CV.
                </p>
                <div className="fresh-example-card">
                  <h3>Example wording you can adapt</h3>
                  <ul className="fresh-check-list">
                    {article.exampleLines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </section>

              <section id="keywords" className="fresh-section">
                <h2>Important Keywords to Use Naturally</h2>
                <p>
                  Keywords help both ATS systems and recruiters understand your fit. Do not stuff
                  keywords randomly. Use the terms that match your real background and the job post.
                  Add them in your summary, skills, and experience bullets where they make sense.
                </p>
                <ul className="fresh-check-list">
                  {article.keywords.map((keyword) => (
                    <li key={keyword}>{keyword}</li>
                  ))}
                </ul>
                <p>
                  For more keyword help, read{" "}
                  <Link to="/content-categories/resume-guides/ats-keywords-for-resumes">
                    ATS Keywords for Resumes
                  </Link>
                  . Before sending, also use our{" "}
                  <Link to="/content-categories/resume-guides/resume-checklist-before-applying">
                    Resume Checklist Before Applying
                  </Link>
                  .
                </p>
              </section>

              <section id="experience" className="fresh-section fresh-how-to">
                <h2>How to Write Experience for Overseas Recruiters</h2>
                <div className="fresh-how-layout">
                  <ol>
                    <li>
                      <span>1</span>
                      <strong>Use clear job titles and company context</strong>
                      <p>
                        Write job titles in a way overseas recruiters can understand. If your
                        company name is not well known, add a short context through your bullets:
                        industry, department, customer type, project type, or service environment.
                      </p>
                    </li>
                    <li>
                      <span>2</span>
                      <strong>Show responsibilities with proof</strong>
                      <p>
                        Avoid basic duty lists. Explain what you handled, what tools you used, who
                        you supported, and what improved. Use numbers where possible, such as daily
                        customers, reports, projects, calls, orders, team size, or targets.
                      </p>
                    </li>
                    <li>
                      <span>3</span>
                      <strong>Mention documents and certifications clearly</strong>
                      <p>
                        Overseas hiring can involve verification. Keep education, certifications,
                        licenses, experience letters, portfolio links, and training details accurate
                        and easy to find.
                      </p>
                    </li>
                    <li>
                      <span>4</span>
                      <strong>Tailor the first page for the destination</strong>
                      <p>
                        The first page should show your strongest fit for {article.country}. Move
                        relevant skills, certificates, industry exposure, and availability details
                        higher when they support the target role.
                      </p>
                    </li>
                  </ol>
                  <div className="fresh-ats-card" aria-hidden="true">
                    <MiniCvArt label="GLOBAL" />
                    <strong>OVERSEAS READY</strong>
                  </div>
                </div>
              </section>

              <section id="documents" className="fresh-section">
                <h2>Documents and Details to Keep Ready</h2>
                <p>
                  A CV is only one part of an overseas job application. Recruiters may later ask for
                  certificates, degrees, transcripts, licenses, passport details, experience letters,
                  references, portfolio links, or proof of skills. Your CV should not include every
                  document, but it should match the documents you can provide.
                </p>
                <p>
                  Keep names, dates, job titles, education entries, and certificate titles consistent
                  across your CV and documents. Inconsistent information creates doubt. If you are
                  applying for regulated roles such as healthcare, engineering, teaching, aviation,
                  finance, or skilled trades, certificates and licenses become even more important.
                </p>
              </section>

              <section id="writing-plan" className="fresh-section">
                <h2>Complete Writing Plan for a {article.country} CV</h2>
                <p>
                  First, create a master CV with all your experience, skills, certifications, and
                  projects. This master file is not always the file you send. It is your personal
                  source document. From there, create a focused version for {article.country} jobs.
                  This helps you avoid forgetting useful details while still keeping the final CV
                  concise.
                </p>
                <p>
                  Second, write a target role at the top. If you are applying for customer service,
                  sales, civil engineering, nursing, teaching, accounting, or admin work, make that
                  direction visible. A recruiter should not have to guess what job you want.
                </p>
                <p>
                  Third, rewrite your experience with international clarity. Local job titles,
                  abbreviations, and company processes may not be obvious overseas. Use plain
                  professional language. Explain the work environment, tools, scale, and outcomes.
                  If you worked with customers, vendors, patients, students, contractors, teams, or
                  reports, make that visible.
                </p>
                <p>
                  Fourth, review your CV for ATS readability. Keep headings standard, avoid placing
                  important details inside images, and use exact terms from job posts where they
                  match your background. A beautiful CV that cannot be read by software can lose
                  opportunities before a recruiter sees it.
                </p>
                <p>
                  Fifth, check cultural and country expectations. Some destinations accept details
                  that others avoid. Canada-style resumes usually reduce personal information, while
                  some Gulf applications may request practical details such as availability,
                  location, languages, or license. Always follow the employer's instructions.
                </p>
                <p>
                  Sixth, prepare a final PDF and a matching editable version. Use a professional file
                  name, such as your name plus target role. Before sending, open the PDF on mobile
                  and desktop to make sure spacing, links, and headings look correct.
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
                {article.faqs.map(([question, answer]) => (
                  <React.Fragment key={question}>
                    <h3>{question}</h3>
                    <p>{answer}</p>
                  </React.Fragment>
                ))}
                <h3>Should I create a different CV for each country?</h3>
                <p>
                  Yes. Keep one master CV, but adjust the summary, details, keywords, and format for
                  each destination and job type.
                </p>
                <h3>Can an online CV maker help with overseas applications?</h3>
                <p>
                  Yes, if you choose a clean template and edit the content carefully. The template
                  handles structure, but your country-specific wording matters most.
                </p>
              </section>

              <section id="related" className="fresh-section">
                <h2>Related Articles</h2>
                <ul className="fresh-check-list">
                  {relatedArticles.map((related) => (
                    <li key={related.path}>
                      <Link to={related.path}>{related.title}</Link>
                    </li>
                  ))}
                </ul>
                <div className="fresh-inline-cta">
                  <span><FiStar /></span>
                  <p>Build your overseas CV with a professional, recruiter-friendly template.</p>
                  <Link to={article.ctaPath}>{article.ctaLabel}</Link>
                </div>
              </section>

              <nav className="fresh-post-nav" aria-label="Post navigation">
                <Link to="/content-categories/international-career">
                  <FiChevronLeft />
                  <span>
                    <small>More Guides</small>
                    International Career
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
                    <p>We create practical CV, resume, and overseas career guides for job seekers.</p>
                  </div>
                </div>
              </section>

              <section className="fresh-side-card">
                <h2>Table of Contents</h2>
                <ol className="fresh-toc">
                  <li><a href="#country-strategy">Country strategy</a></li>
                  <li><a href="#format">CV format</a></li>
                  <li><a href="#summary">Summary</a></li>
                  <li><a href="#keywords">Keywords</a></li>
                  <li><a href="#experience">Experience</a></li>
                  <li><a href="#documents">Documents</a></li>
                  <li><a href="#writing-plan">Writing plan</a></li>
                  <li><a href="#mistakes">Mistakes</a></li>
                  <li><a href="#faq">FAQs</a></li>
                </ol>
              </section>

              <section className="fresh-side-card">
                <h2>Related Posts</h2>
                <div className="fresh-related-list">
                  {relatedArticles.map((post) => (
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
                  {["International Career", "CV Maker", "Resume Guides", "ATS Resume", "Career Advice"].map((category) => (
                    <li key={category}>
                      <span>{category === "International Career" ? <FiGlobe /> : category === "ATS Resume" ? <FiSearch /> : category === "Career Advice" ? <FiBriefcase /> : <FiUser />}</span>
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
              <Link to="/content-categories/international-career">International Career</Link>
              <Link to="/content-categories/career-advice">Career Advice</Link>
              <Link to="/content-categories/resume-guides">Resume Guides</Link>
              <Link to="/content-categories/cv-maker-guides">CV Maker Guides</Link>
            </div>
            <div>
              <h2>Follow Us</h2>
              <div className="fresh-footer-social">
                <a href="https://www.facebook.com/" aria-label="Facebook"><FiFacebook /></a>
                <a href="https://www.linkedin.com/" aria-label="LinkedIn"><FiLinkedin /></a>
                <span
                  style={{ display: "contents" }}
                  dangerouslySetInnerHTML={{
                    __html: '<!--email_off--><a href="mailto:info@resumebuilder.pk" aria-label="Email"><svg stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" height="1em" width="1em"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2-2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></a><!--/email_off-->',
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
