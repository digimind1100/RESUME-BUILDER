import React from "react";
import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  FiArrowRight,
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
  FiSearch,
  FiStar,
  FiTwitter,
  FiUser,
} from "react-icons/fi";

export const careerAdviceArticles = [
  {
    slug: "how-to-create-your-first-cv-after-graduation",
    title: "How to Create Your First CV After Graduation",
    metaTitle: "How to Create Your First CV After Graduation (2026 Guide)",
    metaDescription:
      "Learn how fresh graduates can create a strong first CV after graduation with education, projects, internships, skills, ATS keywords, examples, and a clear template.",
    category: "First Job",
    heroImage: "/images/career-first-cv-after-graduation.png",
    heroAlt: "Flat editorial illustration of a fresh graduate creating a first CV after graduation",
    ctaPath: "/florence-classic",
    ctaLabel: "Create Graduate CV",
    audience: "fresh graduates",
    roleGoal: "entry-level jobs, trainee roles, internships, and first professional opportunities",
    coreProblem:
      "you may not have full-time work experience yet, but you still need to prove that you can learn, contribute, communicate, and handle responsibility",
    lead:
      "Your first CV after graduation is not supposed to look like a senior professional CV. It should show your education, projects, skills, internships, volunteering, coursework, certifications, and the kind of work you are ready to do next.",
    strengths: ["Education and coursework", "Final year projects", "Internships or volunteering", "Technical and soft skills", "Certifications", "Academic achievements"],
    keywords: ["fresh graduate", "entry level", "internship", "project work", "MS Office", "communication", "teamwork", "research", "presentation", "problem solving"],
    exampleLines: [
      "Final-year business graduate with strong coursework in marketing, research, presentation, and data analysis.",
      "Completed academic project on customer behavior using surveys, Excel analysis, and a written report.",
      "Supported university event coordination by handling registrations, communication, and participant records.",
    ],
    mistakes: [
      "Leaving the CV almost empty because you do not have formal experience.",
      "Using a weak objective that says you want to work in a reputable organization.",
      "Ignoring projects, coursework, certifications, volunteering, and university activities.",
      "Adding too many personal details instead of skills and evidence.",
      "Sending the same first CV for every role without tailoring the summary and skills.",
    ],
    faqs: [
      ["Can I make a CV after graduation with no experience?", "Yes. Use education, academic projects, internships, volunteer work, coursework, certifications, computer skills, language skills, and achievements as evidence of your readiness."],
      ["Should a fresh graduate CV be one page?", "Usually yes. A one-page CV is enough for most fresh graduates unless you have several relevant internships, projects, or certifications."],
      ["What should I write instead of work experience?", "Add internships, project experience, volunteering, university society work, freelance tasks, lab work, research assignments, and practical coursework."],
    ],
  },
  {
    slug: "career-change-cv-how-to-highlight-transferable-skills",
    title: "Career Change CV: How to Highlight Transferable Skills",
    metaTitle: "Career Change CV: How to Highlight Transferable Skills",
    metaDescription:
      "Write a career change CV that highlights transferable skills, reframes previous experience, targets new roles, and explains your career move clearly.",
    category: "Career Change",
    heroImage: "/images/career-change-transferable-skills.png",
    heroAlt: "Flat editorial illustration of transferable skills bridging two career paths",
    ctaPath: "/minimal-accent",
    ctaLabel: "Create Career Change CV",
    audience: "career changers",
    roleGoal: "roles in a new industry, new department, or new professional direction",
    coreProblem:
      "your past job title may not match the new role, so the CV must translate your experience into skills the new employer understands",
    lead:
      "A career change CV should not hide your past. It should reframe it. The goal is to show how your previous experience created transferable skills that can solve problems in your target role.",
    strengths: ["Transferable skills", "Relevant achievements", "Tools and systems", "Customer or team exposure", "Training and certificates", "Motivation for the new role"],
    keywords: ["transferable skills", "career change", "stakeholder communication", "project coordination", "customer handling", "reporting", "problem solving", "teamwork", "process improvement", "training"],
    exampleLines: [
      "Customer service professional transitioning into HR with experience in employee support, documentation, complaint resolution, and communication.",
      "Managed daily reports, coordinated with cross-functional teams, and maintained accurate records for operational decisions.",
      "Completed HR fundamentals training to support a move into recruitment coordination and employee administration.",
    ],
    mistakes: [
      "Explaining the career change too emotionally instead of showing practical skills.",
      "Keeping old industry duties that do not support the new direction.",
      "Using a generic CV title that makes the new target role unclear.",
      "Ignoring training, certificates, side projects, and transition evidence.",
      "Apologizing for the change instead of positioning it as a useful combination of experience.",
    ],
    faqs: [
      ["How do I write a CV for a career change?", "Start with a targeted summary, highlight transferable skills, choose relevant achievements, add training, and rewrite old experience so it connects to your new role."],
      ["Should I mention why I am changing careers?", "Briefly, yes, but keep the CV focused on fit. A short summary can show your direction; the cover letter can explain the reason in more detail."],
      ["What are transferable skills?", "Transferable skills are abilities that work across roles, such as communication, leadership, analysis, customer service, reporting, coordination, problem solving, and tool usage."],
    ],
  },
  {
    slug: "how-to-write-a-cv-after-a-career-break",
    title: "How to Write a CV After a Career Break",
    metaTitle: "How to Write a CV After a Career Break (2026 Guide)",
    metaDescription:
      "Learn how to write a CV after a career break with a confident summary, updated skills, gap explanation, learning, freelance work, and return-to-work strategy.",
    category: "Return to Work",
    heroImage: "/images/career-cv-after-career-break.png",
    heroAlt: "Flat editorial illustration of a professional returning to work after a career break",
    ctaPath: "/elegant-classic",
    ctaLabel: "Create Return-to-Work CV",
    audience: "professionals returning after a break",
    roleGoal: "new job applications after family responsibilities, health recovery, study, relocation, business closure, or personal reasons",
    coreProblem:
      "the employment gap can distract recruiters unless your CV quickly shows updated skills, readiness, and relevant experience",
    lead:
      "A career break does not remove your experience. Your CV should calmly explain your return, highlight what remains relevant, and show that you are ready for the responsibilities of the role.",
    strengths: ["Previous experience", "Updated skills", "Recent learning", "Freelance or volunteer work", "Professional readiness", "Clear availability"],
    keywords: ["career break", "return to work", "updated skills", "professional experience", "freelance", "volunteering", "training", "administration", "communication", "adaptability"],
    exampleLines: [
      "Administrative professional returning to work after a planned career break, with experience in records, scheduling, communication, and office coordination.",
      "Completed online training in Excel reporting, email communication, and document formatting during career break.",
      "Maintained freelance support tasks including data organization, client communication, and document preparation.",
    ],
    mistakes: [
      "Trying to hide the gap with confusing dates.",
      "Writing a long personal explanation inside the CV.",
      "Not showing any recent learning, volunteer work, freelance tasks, or updated skills.",
      "Letting old achievements sound outdated because tools and responsibilities changed.",
      "Applying with a CV that does not show availability and confidence.",
    ],
    faqs: [
      ["Should I mention a career break on my CV?", "Yes, if the gap is noticeable. Keep the explanation brief and professional, then move attention back to your skills and readiness."],
      ["How do I make my CV stronger after a break?", "Update your skills, add recent learning, include freelance or volunteer work where relevant, and tailor your summary to the role."],
      ["Will employers reject me because of a career break?", "Some may prefer continuous experience, but many employers are open to returners when the CV shows relevant skills, honesty, and readiness."],
    ],
  },
  {
    slug: "how-to-update-your-cv-for-a-new-job-application",
    title: "How to Update Your CV for a New Job Application",
    metaTitle: "How to Update Your CV for a New Job Application",
    metaDescription:
      "Update your CV for a new job application by tailoring your summary, skills, keywords, achievements, experience, file name, and final checklist.",
    category: "Job Application",
    heroImage: "/images/career-update-cv-new-application.png",
    heroAlt: "Flat editorial illustration of updating a CV for a new job application with checklist and keywords",
    ctaPath: "/clean-professional",
    ctaLabel: "Create Updated CV",
    audience: "active job seekers",
    roleGoal: "each serious job application where the employer expects a close match",
    coreProblem:
      "a strong old CV can still perform poorly if it is not adjusted for the job description, keywords, responsibilities, and recruiter expectations",
    lead:
      "Updating your CV for a new job application is not only about adding your latest job. It means making the document more relevant to the specific employer and role.",
    strengths: ["Targeted summary", "Relevant keywords", "Recent achievements", "Updated tools", "Better section order", "Final review"],
    keywords: ["tailored CV", "job application", "ATS keywords", "professional summary", "achievements", "skills section", "job description", "application checklist", "PDF CV", "resume update"],
    exampleLines: [
      "Updated professional summary to match the target role and employer requirements.",
      "Reordered skills section so the most relevant tools and responsibilities appear first.",
      "Added recent achievement showing measurable improvement, coordination, or delivery.",
    ],
    mistakes: [
      "Only changing the file name while leaving the same generic content.",
      "Adding new experience but not removing outdated or irrelevant details.",
      "Ignoring keywords from the job description.",
      "Letting the summary describe an old target role instead of the current application.",
      "Submitting without checking dates, contact details, links, and formatting.",
    ],
    faqs: [
      ["Should I update my CV for every job?", "For every serious application, yes. You do not need to rewrite everything, but summary, skills, keywords, and examples should fit the role."],
      ["How long does a CV update take?", "A focused update can take 20 to 45 minutes if you already have a strong base CV."],
      ["What is the most important section to update?", "The summary and skills section are usually the fastest places to show relevance, followed by your most recent experience bullets."],
    ],
  },
  {
    slug: "how-to-create-a-cv-for-an-internship",
    title: "How to Create a CV for an Internship",
    metaTitle: "How to Create a CV for an Internship (Student Guide)",
    metaDescription:
      "Create an internship CV with education, projects, coursework, student activities, skills, certifications, volunteering, and ATS-friendly formatting.",
    category: "Internship",
    heroImage: "/images/career-internship-cv.png",
    heroAlt: "Flat editorial illustration of a student creating a CV for an internship",
    ctaPath: "/teacher-elite",
    ctaLabel: "Create Internship CV",
    audience: "students and internship applicants",
    roleGoal: "internships, trainee programs, apprenticeships, and practical learning opportunities",
    coreProblem:
      "you may not have job experience, so the CV must prove potential through education, projects, tools, coursework, and attitude",
    lead:
      "An internship CV is a proof-of-potential document. Employers know you are still learning, but they want to see direction, discipline, relevant skills, and evidence that you can contribute.",
    strengths: ["Coursework", "Academic projects", "Software tools", "Student activities", "Volunteering", "Learning ability"],
    keywords: ["internship CV", "student CV", "coursework", "academic project", "trainee", "MS Office", "research", "presentation", "teamwork", "communication"],
    exampleLines: [
      "BBA student seeking a marketing internship with coursework in consumer behavior, digital marketing, research, and presentation.",
      "Completed semester project analyzing local brand promotion strategies using survey responses and Excel charts.",
      "Active member of university society, supporting event planning, communication, and participant coordination.",
    ],
    mistakes: [
      "Writing only personal details and education with no projects or skills.",
      "Using a very long objective instead of a short internship-focused summary.",
      "Ignoring coursework that directly matches the internship.",
      "Adding skills you cannot actually demonstrate.",
      "Using a decorative template that makes a student CV harder to read.",
    ],
    faqs: [
      ["What should an internship CV include?", "Include contact details, a short summary, education, coursework, projects, skills, certifications, volunteer work, student activities, and achievements."],
      ["Do I need experience for an internship CV?", "No. Internships are designed for learning, but you should show projects, coursework, skills, and motivation."],
      ["How long should an internship CV be?", "One page is usually best for students and internship applicants."],
    ],
  },
  {
    slug: "how-to-create-a-cv-for-remote-jobs",
    title: "How to Create a CV for Remote Jobs",
    metaTitle: "How to Create a CV for Remote Jobs",
    metaDescription:
      "Write a remote job CV with communication skills, self-management, collaboration tools, remote work keywords, achievements, and ATS-friendly formatting.",
    category: "Remote Work",
    heroImage: "/images/career-remote-jobs-cv.png",
    heroAlt: "Flat editorial illustration of a remote job applicant creating a CV with online collaboration tools",
    ctaPath: "/soft-tech",
    ctaLabel: "Create Remote Job CV",
    audience: "remote job applicants",
    roleGoal: "remote jobs, hybrid roles, freelance work, online teams, and international opportunities",
    coreProblem:
      "remote employers need to trust your communication, self-management, documentation, tools, and ability to deliver without constant supervision",
    lead:
      "A remote job CV must show more than job skills. It should prove that you can communicate clearly, manage time, use digital tools, document work, and stay reliable in an online environment.",
    strengths: ["Remote communication", "Time management", "Online tools", "Documentation", "Self-discipline", "Cross-time-zone work"],
    keywords: ["remote work", "online collaboration", "Slack", "Zoom", "Google Workspace", "project management", "documentation", "time management", "asynchronous communication", "self-motivated"],
    exampleLines: [
      "Coordinated remote project updates using shared documents, video meetings, and weekly progress reports.",
      "Managed tasks independently while maintaining clear communication with supervisors and team members.",
      "Prepared documentation, status notes, and handover details for distributed team workflows.",
    ],
    mistakes: [
      "Only saying you want remote work without proving remote-ready habits.",
      "Not mentioning communication tools, documentation, or task management.",
      "Using vague skills such as hardworking instead of measurable reliability.",
      "Ignoring timezone flexibility or availability where it matters.",
      "Sending a CV with broken portfolio, LinkedIn, GitHub, or work-sample links.",
    ],
    faqs: [
      ["What skills should I add for remote jobs?", "Add communication, time management, documentation, online collaboration tools, self-management, task tracking, and problem solving."],
      ["Should I mention remote tools on my CV?", "Yes, mention tools you actually use, such as Google Workspace, Zoom, Slack, Trello, Asana, Notion, Jira, GitHub, or CRM software."],
      ["Do remote CVs need a portfolio?", "Not always, but portfolios, GitHub links, writing samples, design samples, or project links can help for many remote roles."],
    ],
  },
  {
    slug: "government-job-cv-guide",
    title: "Government Job CV Guide",
    metaTitle: "Government Job CV Guide: Format, Sections, Skills & Tips",
    metaDescription:
      "Create a government job CV with formal structure, eligibility details, education, documents, experience, skills, certificates, and application checklist.",
    category: "Government Jobs",
    heroImage: "/images/career-government-job-cv.png",
    heroAlt: "Flat editorial illustration of a government job CV with formal documents and checklist",
    ctaPath: "/florence-classic",
    ctaLabel: "Create Government Job CV",
    audience: "government job applicants",
    roleGoal: "public sector jobs, government departments, formal applications, and document-based recruitment",
    coreProblem:
      "government applications often require clear eligibility, education, documents, dates, certificates, and formal presentation",
    lead:
      "A government job CV should be formal, complete, and easy to verify. It needs clear education, eligibility, experience, certificates, skills, and documents without unnecessary decoration.",
    strengths: ["Formal structure", "Education details", "Eligibility proof", "Certificates", "Experience records", "Document accuracy"],
    keywords: ["government job CV", "public sector", "eligibility", "education", "certificates", "documents", "administration", "record keeping", "MS Office", "communication"],
    exampleLines: [
      "Administrative applicant with experience in records, documentation, public dealing, office correspondence, and MS Office.",
      "Prepared formal reports, maintained files, supported data entry, and coordinated document submission.",
      "Organized certificates, education records, identity documents, and application details according to vacancy requirements.",
    ],
    mistakes: [
      "Using a flashy design for a formal government application.",
      "Leaving out eligibility details, certificates, dates, or education information.",
      "Adding unsupported claims instead of verifiable experience.",
      "Not matching the CV to the exact vacancy requirements.",
      "Submitting without checking document names, spelling, and dates.",
    ],
    faqs: [
      ["What format is best for a government job CV?", "A clean chronological format is usually best. Use clear headings, formal language, education details, experience, skills, certificates, and eligibility information."],
      ["Should I add documents to my CV?", "Do not attach documents inside the CV unless requested, but mention relevant certificates, licenses, registration, or eligibility details in plain text."],
      ["Can fresh graduates apply with a government job CV?", "Yes. Fresh graduates should highlight education, computer skills, internships, projects, certificates, and any public dealing or office experience."],
    ],
  },
  {
    slug: "private-job-cv-guide",
    title: "Private Job CV Guide",
    metaTitle: "Private Job CV Guide: How to Write a Company-Focused CV",
    metaDescription:
      "Write a private job CV for companies with role-specific skills, achievements, ATS keywords, summary, experience, and recruiter-friendly formatting.",
    category: "Private Sector",
    heroImage: "/images/career-private-job-cv.png",
    heroAlt: "Flat editorial illustration of a private job CV with recruiter dashboard and company hiring cards",
    ctaPath: "/creative-bold",
    ctaLabel: "Create Private Job CV",
    audience: "private-sector job applicants",
    roleGoal: "company jobs, private organizations, startups, agencies, factories, offices, and commercial roles",
    coreProblem:
      "private companies often shortlist quickly, so your CV must show role fit, skills, achievements, and business value within seconds",
    lead:
      "A private job CV should be direct, achievement-focused, and tailored to the company role. Recruiters want to see what you can do, how fast you can contribute, and why your experience matches the vacancy.",
    strengths: ["Role fit", "Achievements", "Business impact", "Technical skills", "Soft skills", "Fast readability"],
    keywords: ["private job CV", "company job", "achievements", "skills", "sales", "operations", "customer service", "reporting", "teamwork", "targets"],
    exampleLines: [
      "Operations assistant with experience in daily reporting, team coordination, customer follow-up, and process documentation.",
      "Improved response time by organizing task records, follow-up sheets, and daily status updates.",
      "Supported supervisors with scheduling, data entry, vendor coordination, and customer communication.",
    ],
    mistakes: [
      "Sending a formal but weak CV that does not show achievements.",
      "Using the same CV for sales, admin, operations, and customer service roles.",
      "Not adding numbers, tools, targets, or examples of business impact.",
      "Writing long paragraphs that recruiters cannot scan quickly.",
      "Ignoring company keywords from the job description.",
    ],
    faqs: [
      ["What do private companies look for in a CV?", "They usually look for relevant skills, recent experience, achievements, tools, communication ability, and evidence that you can contribute quickly."],
      ["Should a private job CV be one page?", "One page is good for fresh and junior candidates. Experienced professionals can use two pages if the content is relevant."],
      ["How do I make my private job CV stand out?", "Tailor it to the role, lead with relevant skills, use achievement bullets, add keywords, and keep the layout clean."],
    ],
  },
];

const relatedGuides = [
  { title: "Resume Checklist Before Applying", path: "/content-categories/resume-guides/resume-checklist-before-applying" },
  { title: "ATS Keywords for Resumes", path: "/content-categories/resume-guides/ats-keywords-for-resumes" },
  { title: "Best CV Format for Freshers", path: "/content-categories/resume-guides/best-cv-format-for-freshers-in-pakistan-2026" },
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
  return careerAdviceArticles.find((article) => article.slug === normalized) || null;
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

function CareerDocumentArt({ category }) {
  return (
    <div className="fresh-mini-resume" aria-hidden="true">
      <span className="fresh-mini-head"><AvatarArt small /></span>
      <span />
      <span />
      <span className="fresh-mini-check"><FiCheck /></span>
      <span className="fresh-mini-check"><FiCheck /></span>
      <span className="fresh-mini-check"><FiCheck /></span>
      <strong>{category}</strong>
    </div>
  );
}

export default function CareerAdviceArticle() {
  const { slug } = useParams();
  const article = findArticle(slug);

  if (!article) {
    return <Navigate to="/content-categories/career-advice" replace />;
  }

  const canonicalPath = `/content-categories/career-advice/${article.slug}`;
  const visibleRelated = relatedGuides.filter((guide) => guide.path !== canonicalPath);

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
            <Link to="/content-categories/career-advice">Career Advice</Link>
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
                This guide is written for {article.audience} who are preparing for {article.roleGoal}.
                The main challenge is that {article.coreProblem}. A strong CV solves that challenge
                by giving the recruiter a clear reason to keep reading. It does not depend on long
                claims, heavy design, or copied sentences. It depends on structure, evidence, and
                wording that matches the job.
              </p>
              <p>
                In 2026, many employers read CVs quickly and many applications pass through ATS
                software before a human recruiter reviews them. That means your CV needs two kinds
                of clarity: the system should understand your sections and keywords, and the recruiter
                should understand your value in a few seconds. The best approach is simple: use a
                clean template, write honestly, place the most relevant details near the top, and
                tailor the CV before every serious application.
              </p>

              <div className="fresh-inline-cta">
                <span><FiStar /></span>
                <p>Create a polished CV with clean sections, ATS-friendly formatting, and a template matched to this guide.</p>
                <Link to={article.ctaPath}>{article.ctaLabel}</Link>
              </div>

              <section id="strategy" className="fresh-section">
                <h2>Start with the Right CV Strategy</h2>
                <p>
                  Before writing, decide what the CV must prove. A CV is not a life story. It is a
                  focused application document. For this topic, your CV should prove that you are
                  ready for the next step, understand the role, and can bring useful skills into the
                  workplace. If a detail does not support that message, it should be shortened,
                  moved lower, or removed.
                </p>
                <p>
                  Read the job post carefully and underline the repeated requirements. Look for job
                  titles, tools, responsibilities, industries, education requirements, communication
                  needs, and soft skills. Then compare those requirements with your own background.
                  The overlap becomes your CV strategy. This helps you avoid a common mistake: making
                  the CV about everything you have ever done instead of what the employer needs now.
                </p>
                <p>
                  The first half of the first page is the most important space. That area usually
                  contains your contact details, headline or target role, professional summary, and
                  skills. If those sections are weak or generic, the rest of the CV has to work much
                  harder. Use that top space to show direction, relevance, and confidence.
                </p>
              </section>

              <section id="structure" className="fresh-section">
                <h2>Best CV Structure for This Situation</h2>
                <p>
                  Use a clean order: contact details, target title, professional summary, key skills,
                  experience or relevant evidence, education, certifications, projects, and optional
                  sections such as languages, volunteer work, achievements, or tools. The exact order
                  can change depending on your background, but the recruiter should never struggle to
                  find the basics.
                </p>
                <p>
                  For {article.audience}, the strongest evidence often comes from these areas:
                </p>
                <ul className="fresh-check-list">
                  {article.strengths.map((strength) => (
                    <li key={strength}>{strength}</li>
                  ))}
                </ul>
                <p>
                  If your work history is strong, place experience before education. If education,
                  training, projects, or recent learning are more relevant, bring those sections
                  higher. The rule is not fixed; the strongest proof should be easiest to see. A
                  good CV layout guides the eye from your current goal to the evidence that supports
                  it.
                </p>
              </section>

              <section id="summary" className="fresh-section">
                <h2>Write a Focused Professional Summary</h2>
                <p>
                  The summary should be short, specific, and role-focused. Avoid empty phrases such
                  as hardworking, sincere, dynamic, or seeking a challenging position. Those words
                  are common and do not prove anything. Instead, mention your career stage, strongest
                  skills, relevant tools or environments, and the type of role you want.
                </p>
                <p>
                  A useful formula is: who you are, what you can do, what evidence supports it, and
                  what role you are targeting. For example, a fresh graduate may lead with education,
                  projects, and tools. A career changer may lead with transferable skills and recent
                  training. A return-to-work applicant may lead with previous experience, updated
                  skills, and readiness. A private-sector applicant may lead with achievements and
                  business impact.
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

              <section id="skills" className="fresh-section">
                <h2>Choose Skills That Match the Job</h2>
                <p>
                  A skills section is not a place to list every ability you have. It is a quick
                  matching area for the recruiter and ATS software. Choose skills that appear in the
                  job description and that you can explain with examples. If a skill is important but
                  you cannot discuss it in an interview, do not add it just to pass a filter.
                </p>
                <p>
                  Group skills where it helps. You can separate technical skills, software tools,
                  communication skills, language skills, and role-specific strengths. This makes the
                  section easier to scan and stops the CV from looking like a random keyword list.
                </p>
                <ul className="fresh-check-list">
                  {article.keywords.map((keyword) => (
                    <li key={keyword}>{keyword}</li>
                  ))}
                </ul>
              </section>

              <section id="experience" className="fresh-section fresh-how-to">
                <h2>Turn Experience Into Evidence</h2>
                <div className="fresh-how-layout">
                  <ol>
                    <li>
                      <span>1</span>
                      <strong>Start each bullet with a useful action verb</strong>
                      <p>
                        Use words such as coordinated, supported, prepared, analyzed, maintained,
                        assisted, improved, documented, communicated, organized, or delivered. These
                        verbs make your work feel active and professional.
                      </p>
                    </li>
                    <li>
                      <span>2</span>
                      <strong>Explain the task and the purpose</strong>
                      <p>
                        Do not write duties in isolation. Show why the task mattered. A line about
                        reports is stronger when it explains that the reports helped supervisors
                        track progress, prepare decisions, or maintain records.
                      </p>
                    </li>
                    <li>
                      <span>3</span>
                      <strong>Add scale where possible</strong>
                      <p>
                        Numbers are useful when they are honest: number of customers, reports,
                        students, patients, projects, records, calls, orders, or team members. If
                        exact numbers are not available, use practical scale words such as daily,
                        weekly, department-level, cross-functional, or project-based.
                      </p>
                    </li>
                    <li>
                      <span>4</span>
                      <strong>Connect old experience to the new goal</strong>
                      <p>
                        If your background does not perfectly match the role, highlight the parts
                        that transfer. Communication, analysis, coordination, documentation,
                        customer handling, discipline, and tool usage can support many career paths.
                      </p>
                    </li>
                  </ol>
                  <div className="fresh-ats-card" aria-hidden="true">
                    <CareerDocumentArt category="CV" />
                    <strong>CAREER READY</strong>
                  </div>
                </div>
              </section>

              <section id="ats" className="fresh-section">
                <h2>ATS and Keyword Tips</h2>
                <p>
                  Applicant tracking systems read your CV before many recruiters do. They look for
                  headings, dates, job titles, skills, education, and keywords. The safest format is
                  a clean document with standard headings and selectable text. Avoid placing your
                  most important details inside images, decorative graphics, or unusual layouts.
                </p>
                <p>
                  Keywords should be natural. If the job post mentions reporting, customer service,
                  MS Office, project coordination, remote communication, public dealing, or any other
                  relevant requirement, include that exact wording only when it honestly matches your
                  background. Do not repeat keywords unnaturally. A CV should still read like a
                  professional document written for humans.
                </p>
                <p>
                  For a deeper keyword checklist, read our{" "}
                  <Link to="/content-categories/resume-guides/ats-keywords-for-resumes">
                    ATS Keywords for Resumes
                  </Link>
                  . If you want to check the final document before sending, use the{" "}
                  <Link to="/content-categories/resume-guides/resume-checklist-before-applying">
                    Resume Checklist Before Applying
                  </Link>
                  .
                </p>
              </section>

              <section id="tailoring" className="fresh-section">
                <h2>How to Tailor This CV Before Applying</h2>
                <p>
                  Tailoring does not mean rewriting your whole CV every time. It means adjusting the
                  parts that influence relevance: the target title, summary, first skills, top
                  achievements, and the order of evidence. A recruiter should feel that the CV was
                  prepared for the role, not sent in bulk.
                </p>
                <p>
                  Start by saving a master CV that contains all useful experience. Then create a
                  focused version for each role family. For example, one version may focus on office
                  administration, another on customer service, another on remote work, and another on
                  trainee roles. This saves time and keeps the facts consistent.
                </p>
                <p>
                  Check the first page after every edit. Does the summary match the job? Are the most
                  relevant skills visible? Is the latest experience updated? Are old or unrelated
                  details taking too much space? Can a recruiter understand your value in ten seconds?
                  These questions make the CV sharper.
                </p>
              </section>

              <section id="writing-plan" className="fresh-section">
                <h2>Complete Writing Plan for a Stronger CV</h2>
                <p>
                  First, write the CV in plain language before worrying about design. Many applicants
                  open a template and immediately start changing colors, spacing, and fonts. That
                  feels productive, but the real strength of a CV comes from the content. Draft the
                  summary, skills, experience, education, and evidence first. Once the message is
                  clear, the template can make it look polished.
                </p>
                <p>
                  Second, remove weak claims and replace them with proof. A line such as excellent
                  communication skills is common. A stronger line explains where communication was
                  used: customer follow-up, team coordination, report writing, presentations, patient
                  education, public dealing, remote updates, or supervisor briefings. Proof makes the
                  CV more believable and gives interviewers something useful to ask about.
                </p>
                <p>
                  Third, build every section around the target role. If you are applying for an
                  administrative job, office tools, records, scheduling, and coordination should be
                  easy to find. If you are applying for a remote job, online tools, written updates,
                  task ownership, and availability matter. If you are applying after a career break,
                  recent learning and readiness should be visible. The same person can have several
                  versions of a CV because different jobs need different evidence.
                </p>
                <p>
                  Fourth, use simple formatting that respects the recruiter&apos;s time. Keep headings
                  predictable, spacing clean, and bullet points short enough to scan. A recruiter may
                  read the CV on a laptop, phone, applicant tracking system, or printed copy. If the
                  layout depends on tiny text, decorative boxes, or complicated columns, important
                  details may be missed. Premium design should feel calm, not crowded.
                </p>
                <p>
                  Fifth, place the newest and most relevant information where it helps most. If your
                  latest certification is important for the job, do not hide it at the bottom. If a
                  recent project proves a skill, mention it near the summary or skills section. If an
                  older role is no longer relevant, shorten it. A CV is not an archive; it is a
                  carefully arranged case for why you fit the next opportunity.
                </p>
                <p>
                  Sixth, check the tone. The CV should sound confident but not exaggerated. Avoid
                  emotional explanations, overused buzzwords, and claims that cannot be supported.
                  Employers trust calm, specific wording. Use practical verbs, real tools, honest
                  responsibilities, and examples of work. This is especially important for {article.audience}
                  because the reader needs to understand both your situation and your readiness.
                </p>
                <p>
                  Seventh, make the CV easy to discuss in an interview. Every bullet point can become
                  a question. If you mention a project, be ready to explain your role. If you list a
                  tool, be ready to describe how you used it. If you claim leadership, be ready with
                  an example. A strong CV does not only get attention; it prepares you for the next
                  conversation.
                </p>
                <p>
                  Finally, save your CV versions carefully. Keep a master file, a job-specific file,
                  and the final PDF you actually sent. Use clear names so you can find them later.
                  This habit helps when employers call for interviews, when you need to update the
                  CV again, or when you want to compare which version is getting better responses.
                </p>
              </section>

              <section id="mistakes" className="fresh-section">
                <h2>Common Mistakes to Avoid</h2>
                <ul className="fresh-check-list">
                  {article.mistakes.map((mistake) => (
                    <li key={mistake}>{mistake}</li>
                  ))}
                </ul>
                <p>
                  Most CV mistakes are not dramatic. They are small problems that reduce trust: a
                  missing date, a weak summary, a crowded design, a broken link, a spelling error, or
                  a skill that does not match the role. Fixing these details can make your application
                  feel more professional immediately.
                </p>
              </section>

              <section id="checklist" className="fresh-section">
                <h2>Final Checklist Before You Send</h2>
                <ul className="fresh-check-list">
                  <li>Use a clear file name with your name and target role.</li>
                  <li>Check phone number, email, city, LinkedIn, portfolio, or GitHub links.</li>
                  <li>Keep section headings simple: Summary, Skills, Experience, Education, Certifications.</li>
                  <li>Make sure every skill listed can be supported with an example.</li>
                  <li>Remove outdated details that do not support the current application.</li>
                  <li>Download the final CV as a clean PDF unless the employer asks for another format.</li>
                </ul>
                <div className="fresh-inline-cta">
                  <span><FiStar /></span>
                  <p>Ready to build this CV with a clean professional template?</p>
                  <Link to={article.ctaPath}>{article.ctaLabel}</Link>
                </div>
              </section>

              <section id="faq" className="fresh-section fresh-faqs">
                <h2>Frequently Asked Questions</h2>
                {article.faqs.map(([question, answer]) => (
                  <React.Fragment key={question}>
                    <h3>{question}</h3>
                    <p>{answer}</p>
                  </React.Fragment>
                ))}
                <h3>Should I use an online CV maker for this?</h3>
                <p>
                  Yes, if the template is clean, readable, and easy to edit. A CV maker helps with
                  structure and spacing, but you still need to tailor the content to the job.
                </p>
                <h3>Can I use the same CV for multiple jobs?</h3>
                <p>
                  Keep one master CV, but adjust the summary, skills, keywords, and strongest
                  examples for every serious application. Small changes can improve relevance.
                </p>
              </section>

              <section id="related" className="fresh-section">
                <h2>Related Articles</h2>
                <ul className="fresh-check-list">
                  {visibleRelated.map((related) => (
                    <li key={related.path}>
                      <Link to={related.path}>{related.title}</Link>
                    </li>
                  ))}
                </ul>
              </section>

              <nav className="fresh-post-nav" aria-label="Post navigation">
                <Link to="/content-categories/career-advice">
                  <FiChevronLeft />
                  <span>
                    <small>More Guides</small>
                    Career Advice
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
                    <p>We create practical CV, resume, and career guides for job seekers.</p>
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
                  <li><a href="#strategy">CV strategy</a></li>
                  <li><a href="#structure">CV structure</a></li>
                  <li><a href="#summary">Professional summary</a></li>
                  <li><a href="#skills">Skills</a></li>
                  <li><a href="#experience">Experience evidence</a></li>
                  <li><a href="#ats">ATS tips</a></li>
                  <li><a href="#writing-plan">Writing plan</a></li>
                  <li><a href="#mistakes">Mistakes</a></li>
                  <li><a href="#faq">FAQs</a></li>
                </ol>
              </section>

              <section className="fresh-side-card">
                <h2>Related Posts</h2>
                <div className="fresh-related-list">
                  {visibleRelated.map((post) => (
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
                  {["Career Advice", "CV Maker", "Resume Guides", "ATS Resume", "Job Search"].map((category) => (
                    <li key={category}>
                      <span>{category === "Career Advice" ? <FiBriefcase /> : category === "ATS Resume" ? <FiSearch /> : category === "Job Search" ? <FiClipboard /> : <FiUser />}</span>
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
              <Link to="/content-categories/career-advice">Career Advice</Link>
              <Link to="/content-categories/resume-guides">Resume Guides</Link>
              <Link to="/content-categories/cv-maker-guides">CV Maker Guides</Link>
              <Link to="/content-categories/resume-examples">Resume Examples</Link>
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
