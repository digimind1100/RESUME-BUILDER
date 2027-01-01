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
  FiSearch,
  FiStar,
  FiTwitter,
  FiUser,
} from "react-icons/fi";

export const coverLetterArticles = [
  {
    slug: "how-to-write-a-cover-letter",
    title: "How to Write a Cover Letter in 2026",
    metaTitle: "How to Write a Cover Letter in 2026: Complete Guide",
    metaDescription:
      "Learn how to write a professional cover letter in 2026 with structure, examples, ATS-friendly tips, mistakes to avoid, and a cover letter generator.",
    category: "Cover Letter Guide",
    heroImage: "/images/cover-letter-writing-guide.png",
    heroAlt: "Flat editorial illustration of a professional writing a cover letter with checklist cards",
    ctaPath: "/cover-letter",
    ctaLabel: "Create Cover Letter",
    audience: "job seekers who want a strong general cover letter",
    focus: "role fit, motivation, achievements, and a clear connection between the resume and employer needs",
    opener:
      "A cover letter is your chance to explain why your resume matters for a specific job. It should not repeat every detail from your CV. It should connect your strongest proof to the employer's role, show professional communication, and make the recruiter want to open your resume with more interest.",
    sample:
      "I am excited to apply for the Project Coordinator role. My experience supporting cross-functional teams, preparing reports, tracking deadlines, and improving communication between departments aligns closely with your requirements. I would welcome the opportunity to bring organized execution and clear follow-up to your team.",
    proofPoints: ["Relevant achievement", "Role-specific skills", "Motivation for the company", "Clear closing"],
    keywords: ["cover letter", "job application", "professional communication", "achievements", "role fit", "ATS-friendly", "hiring manager", "resume"],
    mistakes: ["Using the same letter for every job", "Repeating the resume word for word", "Making the letter too long", "Opening with weak generic phrases"],
    faqs: [
      ["How long should a cover letter be?", "Most cover letters should be around 250 to 450 words, usually three to five short paragraphs."],
      ["Should I write a new cover letter for every job?", "For every serious application, yes. You can reuse a structure, but the role, proof, and company connection should change."],
      ["Can a cover letter help with ATS?", "Yes, if it uses relevant job keywords naturally and keeps the format simple and readable."],
    ],
  },
  {
    slug: "how-long-should-a-cover-letter-be",
    title: "How Long Should a Cover Letter Be?",
    metaTitle: "How Long Should a Cover Letter Be? 2026 Length Guide",
    metaDescription:
      "Learn the ideal cover letter length for 2026 with word count, paragraph count, one-page rules, examples, mistakes, and formatting tips.",
    category: "Cover Letter Length",
    heroImage: "/images/cover-letter-length-guide.png",
    heroAlt: "Editorial illustration of a cover letter length guide with word count, paragraph cards, checklist, and resume attachment",
    ctaPath: "/cover-letter",
    ctaLabel: "Create Cover Letter",
    audience: "job seekers who want a concise cover letter that recruiters will actually read",
    focus: "ideal word count, paragraph length, one-page structure, concise proof, and avoiding unnecessary details",
    opener:
      "A cover letter should be long enough to explain your fit, but short enough for a busy recruiter to read quickly. In most cases, the best cover letter length is one page, around 250 to 450 words, divided into three to five short paragraphs.",
    sample:
      "A strong cover letter can fit on one page: a direct opening, one focused proof paragraph, one role-match paragraph, and a confident closing. If a sentence does not support the job application, remove it.",
    proofPoints: ["One-page length", "250 to 450 words", "Three to five paragraphs", "Focused proof"],
    keywords: ["cover letter length", "one-page cover letter", "cover letter word count", "job application", "recruiter", "professional letter", "cover letter format", "resume"],
    mistakes: ["Writing more than one page without a strong reason", "Using long paragraphs that are hard to scan", "Repeating every resume detail", "Adding personal history that does not support the role"],
    faqs: [
      ["Can a cover letter be half a page?", "Yes. A short cover letter can work well when it still names the role, gives relevant proof, and closes professionally."],
      ["Is 500 words too long for a cover letter?", "It can be too long for many applications. If you reach 500 words, check whether every sentence is necessary."],
      ["Should fresh graduates write shorter cover letters?", "Fresh graduates can use a shorter letter, but it should still include education, projects, internships, skills, or motivation."],
    ],
  },
  {
    slug: "how-to-start-a-cover-letter-that-gets-attention",
    title: "How to Start a Cover Letter That Gets Attention",
    metaTitle: "How to Start a Cover Letter That Gets Attention",
    metaDescription:
      "Learn how to start a cover letter with a strong opening paragraph, role match, examples, recruiter-focused wording, and mistakes to avoid.",
    category: "Cover Letter Opening",
    heroImage: "/images/cover-letter-opening-guide.png",
    heroAlt: "Editorial illustration of a cover letter opening paragraph being written with recruiter attention and role-match cards",
    ctaPath: "/cover-letter",
    ctaLabel: "Start Cover Letter",
    audience: "job seekers who want a stronger first paragraph for their cover letter",
    focus: "opening lines, recruiter attention, role match, relevant proof, and avoiding generic introductions",
    opener:
      "The first paragraph of a cover letter decides whether the recruiter keeps reading. A strong opening names the role, shows why you fit, and gives a useful reason to review your resume. Avoid generic lines that could apply to every applicant.",
    sample:
      "I am applying for the Customer Support Officer role because my experience handling customer queries, updating CRM records, and resolving complaints matches the communication and service quality requirements in your job post.",
    proofPoints: ["Target role", "Immediate relevance", "One strong proof point", "Professional tone"],
    keywords: ["cover letter opening", "start a cover letter", "opening paragraph", "hiring manager", "job application", "role fit", "professional communication", "resume"],
    mistakes: ["Starting with To Whom It May Concern when a better greeting is possible", "Opening with I am writing to apply and nothing else", "Talking about personal needs before employer needs", "Using dramatic or overly casual wording"],
    faqs: [
      ["What is the best first sentence for a cover letter?", "The best first sentence names the role and connects your strongest relevant skill or experience to the job."],
      ["Should I mention the company name in the opening?", "Yes, if you can do it naturally and accurately. It helps the letter feel tailored."],
      ["Can I start with an achievement?", "Yes. A relevant achievement can make the opening stronger when it connects directly to the job."],
    ],
  },
  {
    slug: "how-to-end-a-cover-letter-professionally",
    title: "How to End a Cover Letter Professionally",
    metaTitle: "How to End a Cover Letter Professionally",
    metaDescription:
      "Learn how to end a cover letter with a professional closing paragraph, call to action, thank-you line, examples, and mistakes to avoid.",
    category: "Cover Letter Closing",
    heroImage: "/images/cover-letter-ending-guide.png",
    heroAlt: "Editorial illustration of a cover letter closing paragraph with signature, thank-you note, calendar, and interview cue",
    ctaPath: "/cover-letter",
    ctaLabel: "Finish Cover Letter",
    audience: "job seekers who want a professional closing paragraph for their cover letter",
    focus: "closing statement, gratitude, availability, next step, confidence, and polite professional tone",
    opener:
      "A good cover letter ending should leave the recruiter with confidence, not pressure. The closing paragraph should briefly restate your interest, thank the reader, and invite a conversation about how your skills match the role.",
    sample:
      "Thank you for reviewing my application. I would welcome the opportunity to discuss how my experience in reporting, coordination, and customer communication can support your team. I am available for an interview at your convenience.",
    proofPoints: ["Thank the reader", "Restate role fit", "Invite discussion", "Use a professional sign-off"],
    keywords: ["cover letter closing", "end a cover letter", "professional closing", "thank you", "interview", "job application", "hiring manager", "sign-off"],
    mistakes: ["Sounding desperate for an interview", "Ending abruptly without a next step", "Using casual sign-offs", "Repeating the entire letter in the final paragraph"],
    faqs: [
      ["Should I ask for an interview in the closing?", "Yes, but keep it polite and confident. Invite a discussion instead of demanding a response."],
      ["What sign-off should I use?", "Use professional sign-offs such as Sincerely, Regards, or Best regards."],
      ["Can the closing paragraph be short?", "Yes. Two or three clear sentences are usually enough."],
    ],
  },
  {
    slug: "best-cover-letter-format-for-2026",
    title: "The Best Cover Letter Format for 2026",
    metaTitle: "The Best Cover Letter Format for 2026",
    metaDescription:
      "Use the best cover letter format for 2026 with clean sections, spacing, font guidance, ATS-friendly layout, examples, and mistakes to avoid.",
    category: "Cover Letter Format",
    heroImage: "/images/cover-letter-format-2026-guide.png",
    heroAlt: "Editorial illustration of a formatted cover letter with header, salutation, body, closing, spacing guides, and checklist",
    ctaPath: "/cover-letter",
    ctaLabel: "Format Cover Letter",
    audience: "job seekers who want a clean, modern, and recruiter-friendly cover letter format",
    focus: "header, greeting, paragraph order, spacing, readable typography, ATS-friendly text, and professional layout",
    opener:
      "The best cover letter format for 2026 is simple, clean, and easy to scan. Use a professional header, a direct greeting, short paragraphs, clear spacing, and selectable text. The design should support your message, not distract from it.",
    sample:
      "Use this order: contact details, date, employer details if needed, greeting, opening paragraph, proof paragraph, role-match paragraph, closing paragraph, and professional sign-off.",
    proofPoints: ["Professional header", "Clear greeting", "Short body paragraphs", "Readable spacing"],
    keywords: ["cover letter format", "2026 cover letter", "ATS-friendly cover letter", "job application format", "professional letter", "header", "spacing", "font"],
    mistakes: ["Using decorative layouts that hide text", "Writing one large block of text", "Mixing too many fonts or colors", "Forgetting contact details or sign-off"],
    faqs: [
      ["Should a cover letter be one page?", "Yes, in most cases. One page is the safest and most professional format."],
      ["What font size is best?", "Use a readable size, usually around 10.5 to 12 points depending on the font."],
      ["Should I save the cover letter as PDF?", "PDF is usually best unless the employer asks for Word or plain text."],
    ],
  },
  {
    slug: "top-cover-letter-mistakes-that-cost-you-interviews",
    title: "Top Cover Letter Mistakes That Cost You Interviews",
    metaTitle: "Top Cover Letter Mistakes That Cost You Interviews",
    metaDescription:
      "Avoid cover letter mistakes that cost interviews, including generic wording, weak proof, poor formatting, long paragraphs, and missing job match.",
    category: "Cover Letter Mistakes",
    heroImage: "/images/cover-letter-interview-mistakes-guide.png",
    heroAlt: "Editorial illustration of cover letter mistakes being corrected with warning markers, checklist, and resume attachment",
    ctaPath: "/cover-letter",
    ctaLabel: "Fix Cover Letter",
    audience: "job seekers who want to fix cover letter problems before applying",
    focus: "mistakes that reduce interview chances, generic wording, missing proof, weak openings, poor formatting, and unclear role fit",
    opener:
      "Cover letter mistakes can quietly cost interviews because they make a candidate look generic, careless, or hard to match with the role. The goal is not to write a perfect essay. The goal is to write a focused application message that helps the recruiter trust your resume.",
    sample:
      "Weak: I am hardworking and need this opportunity. Stronger: My experience preparing reports, coordinating follow-ups, and maintaining accurate records matches the administrative support responsibilities in your job post.",
    proofPoints: ["Specific role match", "Relevant proof", "Clean formatting", "Confident closing"],
    keywords: ["cover letter mistakes", "interview mistakes", "generic cover letter", "job application", "hiring manager", "cover letter tips", "resume", "professional letter"],
    mistakes: ["Sending the same letter to every employer", "Talking only about what you want", "Making claims without examples", "Ignoring the job description", "Submitting with spelling or formatting errors"],
    faqs: [
      ["Can a bad cover letter hurt my application?", "Yes. A weak or careless cover letter can reduce trust, especially when the employer requested one."],
      ["What mistake costs the most interviews?", "The biggest mistake is a generic letter with no role-specific proof."],
      ["Should I skip the cover letter if it is optional?", "If the role is competitive and you can write a tailored letter, sending one can help."],
    ],
  },
  {
    slug: "teacher-cover-letter-example",
    title: "Teacher Cover Letter Example (2026)",
    metaTitle: "Teacher Cover Letter Example (2026): Complete Writing Guide",
    metaDescription:
      "Write a teacher cover letter with classroom skills, lesson planning, student support, communication, achievements, examples, and mistakes to avoid.",
    category: "Teacher Cover Letter",
    heroImage: "/images/teacher-cover-letter-example.png",
    heroAlt: "Flat editorial illustration of a teacher preparing a cover letter with lesson plan cards",
    ctaPath: "/teacher-elite",
    ctaLabel: "Use Teacher Template",
    audience: "teachers, fresh educators, subject teachers, and school applicants",
    focus: "classroom management, lesson planning, student progress, parent communication, and school fit",
    opener:
      "A teacher cover letter should show more than your degree. Schools want to see how you plan lessons, support students, communicate with parents, manage classrooms, and contribute to the learning environment.",
    sample:
      "I am applying for the Teacher position at your school. My experience preparing lesson plans, supporting mixed-ability learners, assessing student progress, and communicating with parents has prepared me to contribute to a structured and caring classroom environment.",
    proofPoints: ["Lesson planning", "Student progress", "Classroom management", "Parent communication"],
    keywords: ["teacher cover letter", "lesson planning", "classroom management", "student assessment", "parent communication", "curriculum", "learning outcomes", "school"],
    mistakes: ["Writing only about passion without classroom proof", "Ignoring the subject or grade level", "Using a generic school application letter", "Forgetting student progress examples"],
    faqs: [
      ["What should a teacher cover letter include?", "Include the role, subject or grade level, teaching strengths, classroom examples, student support, and why you fit the school."],
      ["Can fresh teachers write a strong cover letter?", "Yes. Use teaching practice, coursework, projects, lesson planning, volunteering, and student support experience."],
      ["Should I mention classroom management?", "Yes, if it is relevant. Schools value teachers who can create a structured and supportive learning environment."],
    ],
  },
  {
    slug: "accountant-cover-letter-example",
    title: "Accountant Cover Letter Example (2026)",
    metaTitle: "Accountant Cover Letter Example (2026): Finance Cover Letter Guide",
    metaDescription:
      "Create an accountant cover letter with finance skills, reconciliation, reporting, tax support, Excel, accounting software, examples, and FAQs.",
    category: "Accountant Cover Letter",
    heroImage: "/images/accountant-cover-letter-example.png",
    heroAlt: "Flat editorial illustration of an accountant cover letter with finance reports and checklist",
    ctaPath: "/clean-professional",
    ctaLabel: "Use Accountant Template",
    audience: "accountants, finance assistants, bookkeepers, auditors, and junior accounting applicants",
    focus: "accuracy, reporting, reconciliation, tax support, financial records, Excel, and accounting software",
    opener:
      "An accountant cover letter should immediately create trust. Employers want accuracy, confidentiality, reporting discipline, software confidence, and the ability to support financial decisions with clean records.",
    sample:
      "I am applying for the Accountant position. My experience with bookkeeping, bank reconciliation, invoice tracking, Excel reporting, and month-end documentation has helped finance teams maintain accurate records and complete reporting tasks on time.",
    proofPoints: ["Reconciliation", "Financial reporting", "Tax or audit support", "Accounting software"],
    keywords: ["accountant cover letter", "bookkeeping", "bank reconciliation", "financial reporting", "Excel", "tax documentation", "accounts payable", "accounts receivable"],
    mistakes: ["Not showing accuracy or confidentiality", "Listing software without context", "Ignoring reporting deadlines", "Writing vague finance experience"],
    faqs: [
      ["What skills should an accountant cover letter mention?", "Mention reconciliation, reporting, bookkeeping, Excel, accounting software, tax support, documentation, and accuracy."],
      ["Should I include numbers?", "Yes, if honest. Mention report volume, monthly closing, invoice counts, account types, or improvements where possible."],
      ["Can a junior accountant use this format?", "Yes. Focus on internships, coursework, Excel, bookkeeping practice, and finance support tasks."],
    ],
  },
  {
    slug: "software-engineer-cover-letter-example",
    title: "Software Engineer Cover Letter Example (2026)",
    metaTitle: "Software Engineer Cover Letter Example (2026): Developer Guide",
    metaDescription:
      "Write a software engineer cover letter with projects, technical skills, product impact, collaboration, examples, mistakes, FAQs, and template guidance.",
    category: "Software Engineer Cover Letter",
    heroImage: "/images/software-engineer-cover-letter-example.png",
    heroAlt: "Flat editorial illustration of a software engineer cover letter with code cards and deployment checklist",
    ctaPath: "/soft-tech",
    ctaLabel: "Use Software Template",
    audience: "software engineers, web developers, app developers, and junior programmers",
    focus: "technical projects, product impact, problem solving, collaboration, tools, and measurable outcomes",
    opener:
      "A software engineer cover letter should translate technical work into business value. Recruiters do not need a long list of every language you know; they need to understand what you built, how you solved problems, and how you worked with a team.",
    sample:
      "I am applying for the Software Engineer role. My experience building responsive interfaces, integrating APIs, fixing production bugs, and collaborating with designers and backend developers aligns closely with your product-focused engineering needs.",
    proofPoints: ["Projects shipped", "Technical stack", "Bug fixes", "Team collaboration"],
    keywords: ["software engineer cover letter", "React", "JavaScript", "API integration", "debugging", "frontend", "backend", "Git", "Agile", "deployment"],
    mistakes: ["Listing technologies without project proof", "Writing too much technical detail", "Ignoring product impact", "Not linking portfolio or GitHub when relevant"],
    faqs: [
      ["Should a software engineer cover letter mention tech stack?", "Yes, but connect tools to projects and outcomes instead of listing them randomly."],
      ["Should I include GitHub?", "If it supports your application, include GitHub, portfolio, or project links in your resume or contact area."],
      ["Can junior developers write a strong cover letter?", "Yes. Use personal projects, internships, coursework, open-source work, and problem-solving examples."],
    ],
  },
  {
    slug: "graphic-designer-cover-letter-example",
    title: "Graphic Designer Cover Letter Example (2026)",
    metaTitle: "Graphic Designer Cover Letter Example (2026): Portfolio Cover Letter Guide",
    metaDescription:
      "Write a graphic designer cover letter for 2026 with portfolio proof, design tools, branding work, campaign examples, mistakes, FAQs, and template guidance.",
    category: "Graphic Designer Cover Letter",
    heroImage: "/images/graphic-designer-cover-letter-example.png",
    heroAlt: "Editorial illustration of a graphic designer cover letter with portfolio boards, color swatches, typography cards, and design tools",
    ctaPath: "/creative-bold",
    ctaLabel: "Use Graphic Designer Template",
    audience: "graphic designers, social media designers, branding designers, print designers, and freelance designers",
    focus: "portfolio proof, design tools, brand identity, campaign visuals, client communication, deadlines, and creative problem solving",
    opener:
      "A graphic designer cover letter should connect your portfolio to the employer's design needs. The letter does not need to describe every visual you have created. It should explain your design focus, tools, project experience, and ability to deliver polished work on time.",
    sample:
      "I am applying for the Graphic Designer position. My experience creating social media creatives, brand identity assets, print-ready files, and campaign visuals using Photoshop, Illustrator, Canva, and Figma aligns closely with your marketing design needs.",
    proofPoints: ["Portfolio link", "Design tools", "Brand or campaign proof", "Deadline control"],
    keywords: ["graphic designer cover letter", "portfolio", "Photoshop", "Illustrator", "Figma", "Canva", "branding", "social media design", "print design", "typography"],
    mistakes: ["Sending a cover letter without a portfolio link", "Listing tools without design project proof", "Overwriting the letter with creative phrases but no results", "Ignoring the exact design role in the job post"],
    faqs: [
      ["Should I include a portfolio link?", "Yes. A portfolio link is essential for most graphic designer applications."],
      ["Should I mention design tools?", "Yes, but connect tools to actual work such as branding, social posts, packaging, print files, or UI layouts."],
      ["Can fresh designers use this format?", "Yes. Use university projects, freelance work, internships, personal brand projects, and portfolio pieces as proof."],
    ],
  },
  {
    slug: "customer-service-cover-letter-example",
    title: "Customer Service Cover Letter Example (2026)",
    metaTitle: "Customer Service Cover Letter Example (2026): Support Role Guide",
    metaDescription:
      "Write a customer service cover letter with communication skills, complaint handling, CRM, support examples, achievements, mistakes, and FAQs.",
    category: "Customer Service Cover Letter",
    heroImage: "/images/customer-service-cover-letter-example.png",
    heroAlt: "Flat editorial illustration of a customer service cover letter with headset and support cards",
    ctaPath: "/clean-professional",
    ctaLabel: "Use Customer Service Template",
    audience: "customer service representatives, call center agents, support staff, and client-facing applicants",
    focus: "communication, problem solving, complaint handling, CRM usage, empathy, and response quality",
    opener:
      "A customer service cover letter should prove that you can communicate clearly, stay calm under pressure, solve customer issues, and protect the company's reputation during every interaction.",
    sample:
      "I am applying for the Customer Service Representative position. My experience handling customer queries, updating CRM records, resolving complaints, and coordinating with internal teams has helped improve response quality and customer satisfaction.",
    proofPoints: ["Complaint handling", "CRM updates", "Customer satisfaction", "Team coordination"],
    keywords: ["customer service cover letter", "customer support", "CRM", "complaint resolution", "communication", "empathy", "call center", "ticket handling"],
    mistakes: ["Only saying you are friendly", "Not showing complaint resolution proof", "Ignoring CRM or ticketing tools", "Using a generic service letter"],
    faqs: [
      ["What should customer service cover letters include?", "Mention communication, complaint handling, CRM, customer satisfaction, teamwork, and examples of resolving issues."],
      ["Should I mention call volume?", "Yes, if accurate. Numbers such as daily calls, tickets, response times, or satisfaction improvements can help."],
      ["Is empathy important?", "Yes, but show it through examples such as calming upset customers or explaining solutions clearly."],
    ],
  },
  {
    slug: "sales-executive-cover-letter-example",
    title: "Sales Executive Cover Letter Example (2026)",
    metaTitle: "Sales Executive Cover Letter Example (2026): Sales Cover Letter Guide",
    metaDescription:
      "Write a sales executive cover letter for 2026 with target achievements, lead generation, CRM, negotiation, customer relationships, mistakes, and FAQs.",
    category: "Sales Executive Cover Letter",
    heroImage: "/images/sales-executive-cover-letter-example.png",
    heroAlt: "Editorial illustration of a sales executive cover letter with CRM pipeline, target chart, revenue growth cards, and client follow-up checklist",
    ctaPath: "/florence-classic",
    ctaLabel: "Use Sales Executive Template",
    audience: "sales executives, business development executives, field sales staff, retail sales applicants, and account officers",
    focus: "sales targets, lead generation, CRM records, negotiation, client relationships, follow-up discipline, and revenue impact",
    opener:
      "A sales executive cover letter should quickly show that you understand targets, customers, and follow-up. Employers want proof that you can find leads, build relationships, present products, negotiate confidently, and help the business grow.",
    sample:
      "I am applying for the Sales Executive position. My experience generating leads, managing client follow-ups, updating CRM records, presenting products, and achieving monthly sales targets matches the customer acquisition needs described in your posting.",
    proofPoints: ["Target achievement", "Lead generation", "CRM follow-up", "Customer relationships"],
    keywords: ["sales executive cover letter", "lead generation", "sales targets", "CRM", "client acquisition", "negotiation", "revenue growth", "business development", "pipeline"],
    mistakes: ["Writing energetic claims without sales proof", "Not mentioning targets, customers, or follow-up", "Using one letter for every sales industry", "Ignoring CRM and reporting experience"],
    faqs: [
      ["Should I include sales numbers?", "Yes, if you can share them professionally. Percentages work well when exact revenue figures are confidential."],
      ["Can field sales experience help?", "Yes. Field sales shows discipline, customer handling, market knowledge, and confidence."],
      ["Should fresh graduates apply with a cover letter?", "Yes. Fresh graduates can highlight presentations, internships, communication skills, part-time sales, and customer-facing work."],
    ],
  },
  {
    slug: "hr-manager-cover-letter-example",
    title: "HR Manager Cover Letter Example (2026)",
    metaTitle: "HR Manager Cover Letter Example (2026): Human Resources Guide",
    metaDescription:
      "Write an HR Manager cover letter for 2026 with recruitment, employee relations, onboarding, HR policies, payroll coordination, mistakes, and FAQs.",
    category: "HR Manager Cover Letter",
    heroImage: "/images/hr-manager-cover-letter-example.png",
    heroAlt: "Editorial illustration of an HR manager cover letter with recruitment pipeline, employee profile cards, onboarding checklist, and policy folder",
    ctaPath: "/elegant-classic",
    ctaLabel: "Use HR Manager Template",
    audience: "HR managers, assistant HR managers, HR officers, recruiters, and people operations professionals",
    focus: "recruitment, employee relations, onboarding, policy implementation, payroll coordination, HR systems, compliance, and leadership",
    opener:
      "An HR manager cover letter should balance people skills with process discipline. Employers want to see that you can hire, onboard, document, resolve employee issues, support managers, and protect the organization through fair HR systems.",
    sample:
      "I am applying for the HR Manager position. My experience managing recruitment, onboarding, employee relations, attendance records, payroll coordination, and HR policy communication has prepared me to support both employees and business operations.",
    proofPoints: ["Recruitment scope", "Employee relations", "HR policy work", "Reporting or HRIS"],
    keywords: ["HR manager cover letter", "recruitment", "employee relations", "onboarding", "HR policy", "payroll", "performance management", "HRIS", "compliance"],
    mistakes: ["Writing generic people-person claims without HR examples", "Ignoring documentation and compliance", "Not showing hiring or headcount scope", "Leaving out HR tools or reporting experience"],
    faqs: [
      ["What should an HR Manager cover letter include?", "Mention recruitment, employee relations, onboarding, policy work, HR systems, reporting, compliance, and leadership scope."],
      ["Should I mention employee headcount?", "Yes, if accurate. Headcount, departments supported, and hiring volume help show responsibility level."],
      ["Is payroll experience useful?", "Yes. Payroll coordination, attendance, leave records, and HR reporting are useful for many HR manager roles."],
    ],
  },
  {
    slug: "nurse-cover-letter-example",
    title: "Nurse Cover Letter Example (2026)",
    metaTitle: "Nurse Cover Letter Example (2026): Healthcare Application Guide",
    metaDescription:
      "Write a nurse cover letter for 2026 with patient care, clinical skills, shift reliability, communication, healthcare teamwork, mistakes, and FAQs.",
    category: "Nurse Cover Letter",
    heroImage: "/images/nurse-cover-letter-example.png",
    heroAlt: "Editorial illustration of a nurse cover letter with patient care checklist, stethoscope, medical chart, shift schedule, and resume attachment",
    ctaPath: "/medical-elites",
    ctaLabel: "Use Nurse Template",
    audience: "staff nurses, fresh nursing graduates, ward nurses, clinic nurses, and healthcare applicants",
    focus: "patient care, clinical accuracy, medication support, shift reliability, communication, empathy, documentation, and healthcare teamwork",
    opener:
      "A nurse cover letter should show clinical care, reliability, empathy, and attention to detail. Hospitals and clinics need nurses who can support patients, follow procedures, communicate clearly, and work responsibly during busy shifts.",
    sample:
      "I am applying for the Staff Nurse position. My experience supporting patient care, monitoring vitals, maintaining records, assisting with medication routines, and communicating with patients and healthcare teams aligns with your clinical service needs.",
    proofPoints: ["Patient care", "Clinical documentation", "Shift reliability", "Communication"],
    keywords: ["nurse cover letter", "patient care", "clinical skills", "vital signs", "medication", "documentation", "hospital", "healthcare teamwork", "shift duty"],
    mistakes: ["Writing only about compassion without clinical proof", "Leaving out documentation and procedure-following", "Not mentioning shift reliability", "Using vague healthcare wording instead of patient-care examples"],
    faqs: [
      ["What should a nurse cover letter include?", "Include patient care, clinical skills, documentation, teamwork, communication, shift reliability, and relevant departments or settings."],
      ["Can fresh nurses write a strong cover letter?", "Yes. Use clinical rotations, internships, training, patient-care exposure, certifications, and practical nursing skills."],
      ["Should I mention departments?", "Yes. Mention ICU, ER, ward, OPD, maternity, pediatrics, or other areas if relevant to the role."],
    ],
  },
  {
    slug: "cover-letter-mistakes-to-avoid",
    title: "Cover Letter Mistakes to Avoid",
    metaTitle: "Cover Letter Mistakes to Avoid in 2026",
    metaDescription:
      "Avoid common cover letter mistakes such as generic wording, repeating your resume, weak openings, poor formatting, missing keywords, and vague proof.",
    category: "Cover Letter Mistakes",
    heroImage: "/images/cover-letter-mistakes-guide.png",
    heroAlt: "Flat editorial illustration of cover letter mistakes being corrected with checklist cards",
    ctaPath: "/cover-letter",
    ctaLabel: "Fix My Cover Letter",
    audience: "job seekers reviewing a cover letter before applying",
    focus: "removing generic wording, improving proof, tightening structure, and avoiding application red flags",
    opener:
      "Most cover letter mistakes are small, but they can make a strong candidate look careless. A weak opening, copied template, long paragraph, missing role match, or unsupported claim can reduce trust before the recruiter reaches your resume.",
    sample:
      "Instead of writing 'I am hardworking and suitable for your company,' write a role-matched line: 'My experience handling customer records, preparing reports, and coordinating follow-ups matches the administrative support needs described in your posting.'",
    proofPoints: ["Specific opening", "Relevant proof", "Clean format", "Strong closing"],
    keywords: ["cover letter mistakes", "generic cover letter", "cover letter tips", "job application mistakes", "ATS-friendly", "hiring manager", "professional letter"],
    mistakes: ["Using To Whom It May Concern when a better greeting is possible", "Writing one giant paragraph", "Apologizing for missing experience", "Ending without a clear next step"],
    faqs: [
      ["What is the biggest cover letter mistake?", "The biggest mistake is sending a generic letter that could apply to any company or role."],
      ["Can a cover letter be too long?", "Yes. If it is too long, recruiters may skip it. Keep it focused and easy to scan."],
      ["Should I mention weaknesses?", "Usually no. Focus on relevant strengths, transferable skills, and readiness instead."],
    ],
  },
  {
    slug: "email-cover-letter-guide",
    title: "Email Cover Letter Guide",
    metaTitle: "Email Cover Letter Guide: Subject, Body, Attachments & Examples",
    metaDescription:
      "Learn how to write an email cover letter with subject lines, email body examples, resume attachments, formatting, mistakes, and professional tips.",
    category: "Email Cover Letter",
    heroImage: "/images/email-cover-letter-guide.png",
    heroAlt: "Flat editorial illustration of an email cover letter with attachment and checklist cards",
    ctaPath: "/cover-letter",
    ctaLabel: "Create Email Cover Letter",
    audience: "applicants sending resumes by email",
    focus: "email subject lines, concise message body, attachments, file names, and professional follow-up",
    opener:
      "An email cover letter is shorter than a traditional letter, but it still needs structure. The subject line should be clear, the message should introduce your application, and the attachments should be easy for the recruiter to identify.",
    sample:
      "Subject: Application for Accountant Position - Ayesha Khan. Dear Hiring Manager, Please find attached my resume for the Accountant position. My experience in bookkeeping, reconciliation, Excel reporting, and monthly documentation aligns with your requirements. I would welcome the opportunity to discuss my application.",
    proofPoints: ["Clear subject", "Short body", "Correct attachments", "Professional signature"],
    keywords: ["email cover letter", "job application email", "subject line", "resume attachment", "cover letter email", "professional email", "hiring manager"],
    mistakes: ["Leaving the subject line vague", "Forgetting attachments", "Using casual email language", "Sending files with unclear names"],
    faqs: [
      ["Is an email cover letter different from a normal cover letter?", "Yes. It is usually shorter and written directly in the email body, unless the employer asks for a separate letter attachment."],
      ["What should the subject line say?", "Use the role title and your name, for example: Application for Teacher Position - Your Name."],
      ["Should I attach both resume and cover letter?", "Follow the employer's instructions. If no instructions are given, attach your resume and keep the email body concise."],
    ],
  },
  {
    slug: "cv-and-cover-letter",
    title: "CV and Cover Letter: How They Work Together",
    metaTitle: "CV and Cover Letter: How to Use Both in Job Applications",
    metaDescription:
      "Learn how to use a CV and cover letter together, what each document should include, how they support job applications, and when employers expect both.",
    category: "CV and Cover Letter",
    heroImage: "/images/cv-and-cover-letter-guide.png",
    heroAlt: "Flat editorial illustration comparing a CV and cover letter with recruiter checklist",
    ctaPath: "/templates",
    ctaLabel: "View Resume Templates",
    audience: "job seekers deciding how to use a CV and cover letter together",
    focus: "CV purpose, cover letter purpose, document differences, recruiter expectations, and complete application strategy",
    opener:
      "A CV and cover letter are two different parts of the same job application. Your CV shows structured proof: skills, experience, education, and achievements. Your cover letter explains why that proof matters for one specific role.",
    sample:
      "CV line: Managed customer records and prepared weekly reports. Cover letter connection: My experience maintaining accurate customer records and preparing weekly reports matches your need for organized administrative support.",
    proofPoints: ["CV proves", "Cover letter explains", "Both target the role", "Both need keywords"],
    keywords: ["cv and cover letter", "CV", "cover letter", "job application", "application documents", "cover letter purpose", "CV purpose", "CV and cover letter examples"],
    mistakes: ["Repeating the CV exactly", "Using the cover letter as a second CV", "Sending only one document when both are requested", "Ignoring employer instructions"],
    faqs: [
      ["Is a cover letter more important than a CV?", "Usually the CV is the main document, but a strong cover letter can improve the application when it is requested or relevant."],
      ["Can I apply with only a CV and no cover letter?", "Sometimes yes, but if the employer asks for both, include both. For competitive roles, a tailored letter can help."],
      ["Should my CV and cover letter use the same style?", "They should feel consistent, but the CV is structured while the cover letter is written in paragraph form."],
    ],
  },
  {
    slug: "cover-letter-for-fresh-graduates",
    title: "Cover Letter for Fresh Graduates",
    metaTitle: "Cover Letter for Fresh Graduates: No Experience Guide",
    metaDescription:
      "Write a fresh graduate cover letter with no experience using education, projects, internships, skills, motivation, examples, and mistakes to avoid.",
    category: "Fresh Graduate Cover Letter",
    heroImage: "/images/fresh-graduate-cover-letter-guide.png",
    heroAlt: "Flat editorial illustration of a fresh graduate writing a cover letter with project cards",
    ctaPath: "/florence-classic",
    ctaLabel: "Create Fresh Graduate CV",
    audience: "fresh graduates, students, and entry-level applicants",
    focus: "education, projects, internships, transferable skills, confidence, and first-job readiness",
    opener:
      "A fresh graduate cover letter should not apologize for limited experience. It should show education, projects, internships, skills, learning ability, and honest motivation for the role.",
    sample:
      "I am applying for the Junior Marketing Assistant role. As a recent graduate, I have completed coursework in consumer behavior, digital marketing, and research. My final-year project involved survey analysis, Excel charts, and a presentation on local brand promotion strategies.",
    proofPoints: ["Education", "Projects", "Internships", "Transferable skills"],
    keywords: ["fresh graduate cover letter", "entry-level", "no experience", "internship", "student projects", "communication", "teamwork", "first job"],
    mistakes: ["Writing that you have nothing to offer", "Using a long generic objective", "Ignoring projects and coursework", "Adding unrelated personal details"],
    faqs: [
      ["Can I write a cover letter with no experience?", "Yes. Use education, projects, internships, volunteer work, certifications, and transferable skills as proof."],
      ["Should fresh graduates mention GPA?", "Mention GPA only if it is strong or requested. Projects and skills often matter more."],
      ["How do I sound confident?", "Focus on what you can contribute, what you have learned, and why the role matches your direction."],
    ],
  },
];

const relatedArticles = [
  { title: "Best CV Format for Freshers", path: "/content-categories/resume-guides/best-cv-format-for-freshers-in-pakistan-2026" },
  { title: "Resume Checklist Before Applying", path: "/content-categories/resume-guides/resume-checklist-before-applying" },
  { title: "ATS Keywords for Resumes", path: "/content-categories/resume-guides/ats-keywords-for-resumes" },
  { title: "Resume Examples", path: "/content-categories/resume-examples" },
];

const articleSlugAliases = new Map([
  ["cover-letter-vs-resume", "cv-and-cover-letter"],
]);

function normalizeSlug(value = "") {
  return decodeURIComponent(value)
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function findArticle(rawSlug) {
  const normalized = normalizeSlug(rawSlug || "how-to-write-a-cover-letter");
  const canonicalSlug = articleSlugAliases.get(normalized) || normalized;
  return coverLetterArticles.find((article) => article.slug === canonicalSlug) || null;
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

function MiniLetterArt() {
  return (
    <div className="fresh-mini-resume" aria-hidden="true">
      <span className="fresh-mini-head"><AvatarArt small /></span>
      <span />
      <span />
      <span className="fresh-mini-check"><FiCheck /></span>
      <span className="fresh-mini-check"><FiCheck /></span>
      <span className="fresh-mini-check"><FiCheck /></span>
      <strong>LETTER</strong>
    </div>
  );
}

export default function CoverLetterArticle() {
  const { slug } = useParams();
  const article = findArticle(slug);

  if (!article) {
    return <Navigate to="/content-categories/cover-letter" replace />;
  }

  const canonicalPath = `/content-categories/cover-letter/${article.slug}`;
  const normalizedSlug = slug ? normalizeSlug(slug) : article.slug;

  if (slug && normalizedSlug !== article.slug) {
    return <Navigate to={canonicalPath} replace />;
  }

  const visibleRelated = relatedArticles.filter((related) => related.path !== canonicalPath);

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
            <Link to="/content-categories/cover-letter">Cover Letter</Link>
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
                <img src={article.heroImage} alt={article.heroAlt} />
              </div>

              <p className="fresh-lede">{article.opener}</p>
              <p>
                This guide is written for {article.audience}. The goal is to help you write a
                cover letter that feels specific, useful, and connected to the job instead of a
                copied template. A strong letter gives context to your resume and helps the
                recruiter understand why your experience matters for this exact role.
              </p>
              <p>
                For 2026 applications, the best cover letters are concise, keyword-aware, and built
                around proof. They mention the target role, connect your strongest evidence to the
                employer's needs, and close with confidence. The focus here is {article.focus}.
              </p>

              <div className="fresh-inline-cta">
                <span><FiStar /></span>
                <p>Create a professional cover letter with clean formatting and role-focused wording.</p>
                <Link to={article.ctaPath}>{article.ctaLabel}</Link>
              </div>

              <section id="purpose" className="fresh-section">
                <h2>What This Cover Letter Should Prove</h2>
                <p>
                  A cover letter should not try to explain your whole career. It should prove a few
                  important things clearly: you understand the role, you have relevant evidence, you
                  communicate professionally, and you are serious enough to customize the application.
                  Recruiters can spot generic letters quickly, so the first job is to make the
                  letter feel intentional.
                </p>
                <ul className="fresh-check-list">
                  {article.proofPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </section>

              <section id="structure" className="fresh-section">
                <h2>Best Cover Letter Structure</h2>
                <p>
                  Use a simple structure: greeting, opening paragraph, proof paragraph, role-match
                  paragraph, and closing paragraph. The opening should name the role and your fit.
                  The proof paragraph should show one or two relevant examples. The role-match
                  paragraph should explain why those examples matter to the employer. The closing
                  should thank the reader and invite the next step.
                </p>
                <p>
                  Keep paragraphs short. A recruiter should be able to scan the letter without
                  fighting long blocks of text. If the employer asks for an email cover letter, make
                  it shorter and put the most important proof in the first few lines.
                </p>
              </section>

              <section id="example" className="fresh-section">
                <h2>Example Wording</h2>
                <div className="fresh-example-card">
                  <p>{article.sample}</p>
                </div>
                <p>
                  Use this as a model, not a sentence to copy blindly. Replace the role, skills,
                  proof, and employer connection with your own details. The strongest cover letters
                  sound like they were written for one job, not downloaded for every application.
                </p>
              </section>

              <section id="keywords" className="fresh-section">
                <h2>Keywords to Use Naturally</h2>
                <p>
                  Cover letter keywords should come from the job description and your real
                  experience. Do not force every keyword into one paragraph. Use the most relevant
                  words in a natural sentence where they support your proof.
                </p>
                <ul className="fresh-check-list">
                  {article.keywords.map((keyword) => (
                    <li key={keyword}>{keyword}</li>
                  ))}
                </ul>
              </section>

              <section id="writing-plan" className="fresh-section fresh-how-to">
                <h2>Step-by-Step Writing Plan</h2>
                <div className="fresh-how-layout">
                  <ol>
                    <li>
                      <span>1</span>
                      <strong>Study the job description</strong>
                      <p>Underline the role title, required skills, repeated keywords, tools, responsibilities, and soft skills.</p>
                    </li>
                    <li>
                      <span>2</span>
                      <strong>Choose your strongest proof</strong>
                      <p>Select one or two achievements, projects, duties, or examples that match the job most closely.</p>
                    </li>
                    <li>
                      <span>3</span>
                      <strong>Write a direct opening</strong>
                      <p>Name the role and show your fit in the first paragraph so the recruiter sees relevance immediately.</p>
                    </li>
                    <li>
                      <span>4</span>
                      <strong>Close with a clear next step</strong>
                      <p>Thank the employer, show interest, and invite a discussion without sounding desperate or overly casual.</p>
                    </li>
                  </ol>
                  <div className="fresh-ats-card" aria-hidden="true">
                    <MiniLetterArt />
                    <strong>JOB READY</strong>
                  </div>
                </div>
              </section>

              <section id="mistakes" className="fresh-section">
                <h2>Common Mistakes to Avoid</h2>
                <ul className="fresh-check-list">
                  {article.mistakes.map((mistake) => (
                    <li key={mistake}>{mistake}</li>
                  ))}
                </ul>
                <p>
                  The safest test is simple: remove the company name and role title from your letter.
                  If the same letter could still fit almost any job, it is too generic. Add role
                  details, proof, and keywords that make it specific.
                </p>
              </section>

              <section id="checklist" className="fresh-section">
                <h2>Final Checklist Before Sending</h2>
                <ul className="fresh-check-list">
                  <li>The role title is correct and matches the job post.</li>
                  <li>The opening paragraph explains why you are applying.</li>
                  <li>The body includes proof, not only claims.</li>
                  <li>The tone is professional, confident, and concise.</li>
                  <li>The letter does not repeat the resume word for word.</li>
                  <li>The file name, email subject, and attachments are clear.</li>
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
                <h3>Should I use a cover letter generator?</h3>
                <p>
                  A generator can help with structure and speed, but you should still edit the final
                  letter so it matches the job description and your real experience.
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
                <div className="fresh-inline-cta">
                  <span><FiStar /></span>
                  <p>Use the generator to create a clean first draft, then tailor it for the role.</p>
                  <Link to="/cover-letter">Create Cover Letter</Link>
                </div>
              </section>

              <nav className="fresh-post-nav" aria-label="Post navigation">
                <Link to="/content-categories/cover-letter">
                  <FiChevronLeft />
                  <span>
                    <small>More Guides</small>
                    Cover Letter
                  </span>
                </Link>
                <Link to="/cover-letter">
                  <span>
                    <small>Build Now</small>
                    Cover Letter Generator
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
                    <p>We create practical cover letter, resume, and career guides for job seekers.</p>
                  </div>
                </div>
              </section>

              <section className="fresh-side-card">
                <h2>Table of Contents</h2>
                <ol className="fresh-toc">
                  <li><a href="#purpose">Purpose</a></li>
                  <li><a href="#structure">Structure</a></li>
                  <li><a href="#example">Example wording</a></li>
                  <li><a href="#keywords">Keywords</a></li>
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
                  {["Cover Letter", "Resume Guides", "ATS Resume", "Career Advice", "CV Maker"].map((category) => (
                    <li key={category}>
                      <span>{category === "Cover Letter" ? <FiMail /> : category === "ATS Resume" ? <FiSearch /> : category === "Career Advice" ? <FiBriefcase /> : <FiUser />}</span>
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
              <Link to="/content-categories/cover-letter">Cover Letter</Link>
              <Link to="/cover-letter">Cover Letter Generator</Link>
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
