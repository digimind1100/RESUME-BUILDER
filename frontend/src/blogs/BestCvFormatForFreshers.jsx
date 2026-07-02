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
  { id: "sample", label: "Fresher CV sample" },
  { id: "ats", label: "ATS formatting tips" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "tailoring", label: "How to tailor your CV" },
  { id: "faq", label: "Freshers CV FAQs" },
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
    text: "Use standard headings, simple spacing, and readable fonts. Avoid heavy graphics, large icons, and complicated columns because your goal is to make the recruiter understand your value within a few seconds.",
  },
  {
    title: "Place education before experience",
    text: "Add your degree, university, graduation year, major subjects, and relevant academic work near the top. For freshers, education is often the strongest proof of preparation, so do not hide it under weak or unrelated experience.",
  },
  {
    title: "Use projects as experience",
    text: "Include academic projects, internships, volunteer work, freelance tasks, or personal projects that prove useful skills. Describe what you built, analyzed, supported, organized, wrote, designed, or improved.",
  },
  {
    title: "Match the CV to the job",
    text: "Read the job description and adjust your summary, skills, and projects to match the role. A focused CV for one job is usually stronger than a general CV sent to every employer.",
  },
  {
    title: "Use ATS-friendly wording",
    text: "Write skills exactly as they appear in the job post when they honestly apply to you. If the employer asks for Microsoft Excel, customer support, social media, or data entry, use those exact phrases in relevant sections.",
  },
  {
    title: "Save in the right format",
    text: "Use PDF unless the employer asks for a Word document, and keep the file name professional. A file name like Ali-Raza-Entry-Level-Accountant-CV.pdf looks more serious than final-cv-new-latest.pdf.",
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
                  <span>13 min read</span>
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
              <p>
                A good fresher CV does not try to pretend that you already have years of experience.
                Instead, it presents your education, training, projects, internships, certifications,
                and personal strengths in a confident order. Employers know that fresh graduates are
                still learning. What they want to see is whether you can communicate clearly, follow
                instructions, learn quickly, and bring useful skills to an entry-level role.
              </p>
              <p>
                This guide is written for students, fresh graduates, and early-career job seekers who
                are preparing a first professional CV for jobs in Pakistan or remote roles. You can
                use the same structure for business, IT, engineering, accounting, customer service,
                teaching, data entry, marketing, design, and many other entry-level positions. The
                examples below focus on practical wording, clean formatting, and the sections that
                make a fresher CV look complete without adding unnecessary personal information.
              </p>

              <section id="best-format" className="fresh-section fresh-split-section">
                <div>
                  <h2>Best CV Format for Freshers</h2>
                  <p>
                    Use a simple one-page layout when possible. Place your strongest details near the
                    top and keep every section easy to scan.
                  </p>
                  <p>
                    For most freshers, the best format is a clean reverse chronological CV with a short
                    summary, education, skills, projects, internships, certifications, and achievements.
                    Reverse chronological means your latest education, internship, or project appears
                    first. This format feels familiar to recruiters, works well with ATS software, and
                    avoids the confusion that can happen when a fresher uses a heavily designed or
                    skills-only resume.
                  </p>
                  <p>
                    The top of your CV should answer four questions quickly: who you are, what you
                    studied, what role you are targeting, and what useful skills you can bring. If a
                    recruiter has to search for your degree, city, phone number, or main skills, the
                    format is working against you. The fresher CV should feel calm, organized, and
                    direct, with every section supporting the job you want.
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
                  <p>
                    You can adjust this order depending on your background. If you completed a strong
                    internship, place internships before projects. If you have no internship but built
                    two impressive university projects, place projects before certifications. If you
                    are applying for a technical role, your technical skills can appear above education
                    as long as the education section is still easy to find.
                  </p>
                </div>
                <MiniResumeArt />
              </section>

              <section id="include" className="fresh-section">
                <h2>What Freshers Should Include in a CV</h2>
                <p>
                  A fresher CV becomes stronger when it shows job-ready skills and proof of learning,
                  even without full-time experience.
                </p>
                <p>
                  Start with contact information that is professional and current. Include your full
                  name, phone number, email address, city, and LinkedIn profile if it is presentable.
                  You usually do not need to add CNIC, religion, marital status, full home address, or
                  personal family details. These details take space away from information that helps
                  the employer decide whether to call you.
                </p>
                <p>
                  Next, add a short professional summary of two to three lines. This is not an old-style
                  objective where you simply say you want a challenging career. A better fresher summary
                  explains your education, strongest skills, and target role. For example: "Recent BBA
                  graduate with strong Excel, reporting, and communication skills. Completed academic
                  projects in market research and customer analysis. Seeking an entry-level operations
                  or administrative role where I can support documentation, coordination, and daily
                  reporting."
                </p>
                <p>
                  Your skills section should combine technical skills and soft skills, but it should
                  not become a random list. Technical skills might include Excel, PowerPoint, Canva,
                  WordPress, Python, SQL, QuickBooks, social media management, content writing, data
                  entry, or customer support tools. Soft skills might include communication, teamwork,
                  problem solving, time management, attention to detail, and adaptability. Only include
                  skills you can discuss in an interview with confidence.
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
                <p>
                  Projects and internships are especially important because they turn your CV from a
                  list of claims into proof. Instead of writing "good communication skills" only, you
                  can mention that you presented a final year project to a panel, coordinated a group
                  assignment, wrote a business report, handled customer queries during an internship,
                  or created a social media campaign for a class project. Proof makes your CV more
                  believable.
                </p>
              </section>

              <section id="format" className="fresh-section fresh-how-to">
                <h2>How to Format a Fresher CV</h2>
                <p>
                  Formatting is not only about making the page look attractive. It also controls how
                  quickly a recruiter can understand your profile. Entry-level hiring teams may review
                  many applications in a short time, so your CV should be designed for scanning. Use
                  clear spacing, short paragraphs, bullet points, and section titles that match common
                  recruitment language.
                </p>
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
                <p>
                  Keep your font size readable. A typical CV works well with 10.5 to 12 point body text
                  and slightly larger headings. Avoid using too many font styles in one document. If
                  your CV uses bold, italics, underlines, boxes, lines, icons, and multiple colors all
                  at once, the design starts competing with the content. A fresher CV should look
                  polished, not noisy.
                </p>
                <p>
                  Use one column for the main content if possible. Two-column designs can look modern,
                  but they sometimes create problems for applicant tracking systems and mobile viewing.
                  If you use a two-column template, keep the most important information in normal text,
                  not inside images or decorative shapes. A clean template from a resume builder can
                  help, but the final test is simple: can someone understand your CV in 20 seconds?
                </p>
              </section>

              <section id="sample" className="fresh-section">
                <h2>Fresher CV Sample Structure</h2>
                <p>
                  Below is a practical structure you can follow when writing your first CV. You do not
                  have to copy every word. Use it as a guide for tone, order, and level of detail. The
                  strongest fresher CVs sound specific without becoming too long. They show learning,
                  effort, and relevance to the role.
                </p>
                <div className="fresh-example-card">
                  <h3>Sample Professional Summary</h3>
                  <p>
                    Recent Computer Science graduate with hands-on experience in HTML, CSS, JavaScript,
                    and basic React development through university and personal projects. Built a
                    student task tracker and portfolio website as academic projects. Seeking an
                    entry-level frontend developer role where I can contribute clean code, learn from
                    senior developers, and support real product improvements.
                  </p>
                </div>
                <div className="fresh-example-card">
                  <h3>Sample Education Entry</h3>
                  <p>
                    BS Computer Science, University of Karachi, 2026. Relevant coursework: Web
                    Development, Database Systems, Software Engineering, Data Structures, Object
                    Oriented Programming. Final year project: Online appointment booking system for a
                    small clinic, built with a React interface and Node.js backend.
                  </p>
                </div>
                <div className="fresh-example-card">
                  <h3>Sample Project Description</h3>
                  <p>
                    Student Task Tracker: Designed and developed a responsive task management interface
                    for students to track assignments, deadlines, and course notes. Created reusable UI
                    components, added local storage for saved tasks, and tested the layout on desktop
                    and mobile screens. Improved understanding of component structure, form handling,
                    and user-focused design.
                  </p>
                </div>
                <p>
                  Notice that the sample project does not simply say "made a website." It explains what
                  the project did, what tools were used, what responsibilities the student handled, and
                  what skill was developed. This approach works for non-technical fields too. A business
                  graduate can describe a market research project, an accounting fresher can describe
                  a financial statement analysis assignment, and a teaching fresher can describe lesson
                  planning or classroom observation experience.
                </p>
                <p>
                  If you have internship experience, describe it with action words. For example, "Assisted
                  with daily invoice entry, checked supporting documents, maintained Excel records, and
                  coordinated with the accounts team for missing information." This is stronger than
                  writing "worked as intern" because it shows the tasks you handled. Even small tasks
                  matter when they are written clearly.
                </p>
              </section>

              <section id="ats" className="fresh-section">
                <h2>ATS Formatting Tips for Freshers</h2>
                <p>
                  Many companies use Applicant Tracking Systems to collect, filter, and search resumes.
                  An ATS does not judge your personality or potential the way a human recruiter can. It
                  reads text, detects headings, and searches for keywords that match the job description.
                  That is why your CV should be both human-friendly and software-friendly.
                </p>
                <ul className="fresh-check-list">
                  <li>Use simple headings such as Education, Skills, Projects, Internship, Certifications, and Achievements.</li>
                  <li>Write important details as real text instead of placing them inside images or icons.</li>
                  <li>Use common job keywords naturally, especially tools, skills, and role titles from the job post.</li>
                  <li>Avoid complicated tables, excessive columns, text boxes, and decorative separators.</li>
                  <li>Save as PDF unless the employer specifically requests DOC or DOCX format.</li>
                </ul>
                <p>
                  ATS optimization does not mean stuffing keywords everywhere. If the job post mentions
                  Excel, reporting, and data entry, include those terms only if they are true for you.
                  You can place them in your skills section and support them in your project or internship
                  descriptions. For example, "Prepared weekly sales summaries in Excel using filters,
                  formulas, and basic charts" is more convincing than repeating "Excel" five times.
                </p>
                <p>
                  Freshers should also avoid using creative labels for normal sections. "My Journey"
                  might sound interesting, but "Education" is clearer. "What I Can Do" can be replaced
                  with "Skills." Recruiters and systems both understand standard headings better. Simple
                  language is not boring when it helps your CV perform better.
                </p>
              </section>

              <section id="mistakes" className="fresh-section">
                <h2>Common Fresher CV Mistakes to Avoid</h2>
                <p>
                  The most common fresher CV mistake is trying to fill space with weak information.
                  Many students add long objectives, unnecessary personal details, school-level marks
                  that are not relevant, or generic skills that every candidate writes. A better approach
                  is to use the space for projects, tools, coursework, internships, certifications, and
                  achievements that connect to the job.
                </p>
                <ul className="fresh-check-list">
                  <li>Do not write a long objective that only says you want growth and a challenging environment.</li>
                  <li>Do not use an unprofessional email address or an incomplete phone number.</li>
                  <li>Do not claim expert-level skills if you only have basic knowledge.</li>
                  <li>Do not send the same CV to every employer without changing keywords and examples.</li>
                  <li>Do not use a colorful design that makes your CV harder to read.</li>
                  <li>Do not leave projects out just because they were completed in university.</li>
                </ul>
                <p>
                  Another mistake is writing duties without results or context. If you completed a
                  university project, explain the purpose, your role, and the outcome. If you volunteered
                  at an event, mention whether you handled registrations, coordinated participants,
                  prepared material, or managed communication. These details show responsibility, even
                  if the work was not a paid job.
                </p>
                <p>
                  Grammar and spelling mistakes are especially damaging on a fresher CV because employers
                  are often judging your attention to detail. Before applying, read your CV slowly,
                  check dates, confirm phone number and email, and make sure every bullet starts in a
                  consistent style. Ask one trusted person to review it. A ten-minute review can save
                  you from losing a good opportunity because of a small avoidable error.
                </p>
              </section>

              <section id="tailoring" className="fresh-section">
                <h2>How to Tailor a Fresher CV for Each Job</h2>
                <p>
                  Tailoring does not mean rewriting your entire CV every time. It means adjusting the
                  most visible sections so the employer can quickly see why you fit this specific role.
                  Start by reading the job description carefully. Highlight the required degree, tools,
                  technical skills, soft skills, and responsibilities. Then compare those requirements
                  with your education, projects, internships, and certifications.
                </p>
                <p>
                  For a data entry job, your summary and skills should mention typing accuracy, Excel,
                  data checking, document handling, and attention to detail if those skills apply. For
                  a social media role, highlight Canva, content writing, scheduling posts, basic analytics,
                  and campaign projects. For an accounting role, emphasize Excel, bookkeeping basics,
                  financial statements, invoicing, and any accounting software exposure.
                </p>
                <p>
                  The easiest sections to tailor are the summary, skills, and project bullets. Keep your
                  education and contact information stable, but reorder your skills so the most relevant
                  ones appear first. Choose two or three projects that match the role best. If the job
                  asks for communication and coordination, mention presentations, team projects, customer
                  handling, event management, or documentation tasks where those strengths were used.
                </p>
                <p>
                  A tailored CV feels more serious because it shows that you read the job post. Recruiters
                  can quickly notice when a fresher sends a generic document. Even small changes, such
                  as adding the target role in the summary and moving relevant skills upward, can make
                  your application feel more aligned.
                </p>
              </section>

              <section id="faq" className="fresh-section fresh-faqs">
                <h2>Freshers CV FAQs</h2>
                <h3>Should a fresher CV be one page?</h3>
                <p>
                  In most cases, yes. One page is enough for freshers because the goal is to present
                  the strongest education, skills, projects, and internships without making the recruiter
                  search through extra information. If you have several strong internships, major
                  certifications, or technical projects, two pages can be acceptable, but only if every
                  section adds value.
                </p>
                <h3>Should freshers add a photo?</h3>
                <p>
                  A photo is not required for most professional CVs. Some local employers may be used
                  to seeing photos, but your skills and experience should still be the focus. If you
                  add a photo, use a clean, professional image and make sure it does not take too much
                  space. Never let a photo replace strong content.
                </p>
                <h3>What should I write if I have no internship?</h3>
                <p>
                  Use academic projects, volunteer work, freelance tasks, coursework, certifications,
                  competitions, society work, and personal projects. Employers hiring freshers understand
                  that not every student has internship access. What matters is whether you can show
                  initiative and useful skills through the experience you do have.
                </p>
                <h3>Which file name is best for a fresher CV?</h3>
                <p>
                  Use a simple file name with your name and target role, such as Sara-Khan-Marketing-
                  Assistant-CV.pdf or Ahmed-Raza-Junior-Developer-CV.pdf. Avoid vague names like newcv,
                  latest-resume, final-final, or document1 because they look careless and can be hard
                  for recruiters to organize.
                </p>
              </section>

              <section id="tips" className="fresh-section fresh-final">
                <h2>Final Tips</h2>
                <p>
                  The best CV format for freshers is simple, organized, and honest. Your goal is not
                  to look like a senior professional. Your goal is to show that you are ready to learn,
                  careful with details, and capable of contributing to an entry-level team. A clean CV
                  helps employers see that potential without distraction.
                </p>
                <div className="fresh-final-layout">
                  <AvatarArt />
                  <ul>
                    <li>Always tailor your resume for each job.</li>
                    <li>Proofread for grammar and spelling mistakes.</li>
                    <li>Keep your resume to one page when possible.</li>
                    <li>Update your resume regularly.</li>
                    <li>Use projects, certifications, and internships as proof of your skills.</li>
                    <li>Keep your formatting simple enough for both recruiters and ATS software.</li>
                  </ul>
                </div>
                <p>
                  Before sending your CV, compare it with the job description one last time. Check
                  whether your most relevant skills are easy to find. Make sure your summary names the
                  kind of role you want. Confirm that your project and internship bullets include action
                  words and useful details. If a recruiter reads only the top half of the page, they
                  should still understand your profile.
                </p>
                <p>
                  A fresher CV improves over time. After each course, project, internship, certification,
                  or freelance assignment, update your CV while the details are still fresh. This habit
                  saves time when a good job appears suddenly. It also helps you see your own progress,
                  which can make interviews easier because you remember the examples behind every skill
                  you listed.
                </p>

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
