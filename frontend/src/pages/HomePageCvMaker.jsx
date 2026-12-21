import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { cvMakerSeo } from "../config/cvMakerSeo";
import "../components/Home.css";
import "../components/HeroSection.css";
import "../components/HomeSEOContent.css";
import FeaturesHowTestimonials from "../components/FeaturesHowTestimonials";
import TemplateShowcase from "../components/TemplateShowcase";
import AiTutorialVideo from "../components/AiTutorialVideo";
import FeaturesCoverLetter from "../components/FeaturesCoverLetter";
import HomeReviews from "../components/HomeReviews";
import HomeFAQ from "../components/HomeFAQ";
import CounterBlock from "../components/CounterBlock";
import Footer from "../components/Footer";

const cvMakerFaqs = [
  {
    "question": "Is this CV maker completely free?",
    "answer": "You can use the CV maker to create and edit your CV, and each user receives one free PDF download. Additional PDF downloads may require a premium plan, so free downloads are not unlimited."
  },
  {
    "question": "Can I download my CV as a PDF for free?",
    "answer": "Yes. Each user can download one completed CV as a PDF for free. Additional PDF downloads may require a premium plan."
  },
  {
    "question": "How can I create a CV online for free?",
    "answer": "Choose a CV template, enter your personal details, and add your education, experience, and skills. Review and customize your CV, then use your one free PDF download when it is ready."
  },
  {
    "question": "Can I edit my CV before downloading it?",
    "answer": "Yes. You can customize your CV details and review the layout before downloading the completed document."
  },
  {
    "question": "Do I need to pay to use the CV maker?",
    "answer": "You can create and edit a CV without payment and receive one free PDF download. A premium plan may be needed for additional PDF downloads."
  },
  {
    "question": "What is a CV maker?",
    "answer": "A CV maker is an online tool for organizing your qualifications, skills, and experience into a document for job applications. ResumeBuilder.pk provides templates, editable details, and PDF export."
  },
  {
    "question": "How do I create a CV online?",
    "answer": "Choose a CV template, enter your contact details, and add relevant education, experience, and skills. Tailor the content to the vacancy, review the layout and spelling, then download and check your PDF before applying."
  },
  {
    "question": "Can students create a CV with no work experience?",
    "answer": "Yes. Students and fresh graduates can focus on education, skills, projects, internships, volunteering, certifications, and achievements. Explain your contribution to each activity without inventing paid work experience."
  },
  {
    "question": "What should a professional CV include?",
    "answer": "Include current contact details, a focused profile, relevant work experience, education, and skills. Add projects or certifications when they support the application, and follow any specific requirements in the job advert."
  },
  {
    "question": "What format should I download my CV in?",
    "answer": "ResumeBuilder.pk supports PDF download to preserve your layout. Follow the employer's file requirements and open the downloaded document to check its content and page breaks before submitting it."
  },
  {
    "question": "How can I make my CV ATS-friendly?",
    "answer": "Use clear headings, a straightforward layout, and relevant job-description terms that accurately reflect your experience. Check that exported text can be selected and copied, and review any fields populated by the application portal. Image-based PDFs may not be readable by every system; no template guarantees screening success."
  }
];

function CvMakerHero() {
  return (
    <section className="hero-container">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Free CV Maker Online with Free PDF Download
          </h1>

          <h2 className="hero-titleh3">
            Create Your CV Online with Professional Templates
          </h2>

          <p className="hero-subtitle">
            Create a professional CV in minutes with our simple and free online CV maker. Choose a CV template, add your personal, education, and work details, customize your CV, and download it as a PDF for free.
          </p>

          <Link to="/cv-maker/templates" className="hero-btn">
            Create CV Now
          </Link>
        </div>

        <div className="hero-illustration">
          <div className="mockup-box">
            <video
              className="mockup-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src="/demo/mockup.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}

function CvMakerSEOContent() {
  return (
    <section className="seo-section">
      <div className="seo-container">
        <h2>Create a Professional CV Online</h2>
        <p>
          ResumeBuilder.pk is a free online CV maker for creating a professional
          CV in a simple set of steps. Choose a template, enter your personal
          information, add education and experience, then review and customize
          the result. You can download one completed CV as a PDF for free; a
          premium plan may be required for additional PDF downloads.
        </p>
        <p>
          A professional CV should explain what you can contribute to a specific
          role. Before you begin, keep the job description, your employment dates,
          qualifications, and examples of your work nearby. Choose the details
          that match the vacancy and leave out information that does not help
          explain your suitability. Accurate, relevant content matters more than
          filling every available space.
        </p>
        <h2>Why Use Our Online CV Maker?</h2>
        <p>
          An online CV maker brings the layout and editing steps into one place.
          ResumeBuilder.pk offers templates with sections for presenting your
          background, editable details, and PDF export. A consistent starting
          layout helps you spend more time describing your work clearly and less
          time adjusting a document from scratch.
        </p>
        <p>
          Use the editor to prepare a focused version for each application. Read
          your summary and experience from the employer's perspective: do they
          explain the skills requested in the advert? Replace vague statements
          with examples you can discuss in an interview. If you need help deciding
          what to write, browse our <Link to="/content-categories/resume-guides">resume guides</Link>
          {" "}for practical advice on structure and content.
        </p>
        <h2>Choose Professional CV Templates</h2>
        <p>
          Browse our <Link to="/cv-maker/templates">professional CV templates</Link>
          {" "}and choose a layout that suits the information you need to present.
          A graduate may need more space for education and projects, while an
          experienced applicant may want work history to take priority. Look for
          readable type, distinct section headings, and enough space for concise
          descriptions without crowding the page.
        </p>
        <p>
          Choose a restrained design for formal applications and check any format
          instructions in the vacancy. A template provides the structure; your
          examples give it substance. Our <Link to="/content-categories/resume-examples">resume examples</Link>
          {" "}can help you think about relevant responsibilities and achievements.
          Use them as a reference for writing your own content, rather than copying
          experience or qualifications that are not yours.
        </p>
        <h2>Create an ATS-Friendly CV</h2>
        <p>
          A clear, structured layout can make your CV easier for recruiters and
          applicant tracking systems to process. Use familiar headings such as
          Work Experience, Education, and Skills. Include relevant terms from the
          job description where they accurately describe your background, and
          write them in context instead of repeating a list of keywords.
        </p>
        <p>
          Compatibility also depends on the exported file and the employer's
          system. Check whether text in your PDF can be selected and copied;
          image-based exports may not be readable by every system. Follow the
          employer's requested file format and review any fields populated after
          upload. Read our <Link to="/content-categories/resume-guides/how-to-make-ats-friendly-resume-in-pakistan-2026">ATS-friendly CV guide</Link>
          {" "}for further checks. No template can guarantee that an application will
          pass screening or lead to an interview.
        </p>
        <h2>CV Maker for Students and Fresh Graduates</h2>
        <p>
          You can create a CV with little or no paid work experience. Begin with
          your education, relevant skills, and projects that demonstrate what you
          have learned. Internships, volunteering, certifications, and academic
          achievements can also provide useful evidence. For a project, explain
          the goal, your contribution, and the tools or methods you used.
        </p>
        <p>
          A CV for students should make your current strengths easy to find.
          For example, a group assignment may demonstrate research, teamwork,
          or presentation skills when you describe your actual contribution.
          Keep your profile specific to the opportunity and avoid inventing job
          experience to fill a section. Our guide to the <Link to="/content-categories/resume-guides/best-cv-format-for-freshers-in-pakistan-2026">CV format for freshers</Link>
          {" "}explains how to organize an early-career application.
        </p>
        <h2>CV Maker for Professionals</h2>
        <p>
          For experienced applicants, prioritize recent and relevant work. Give
          each role a clear job title, employer, and dates, then describe your
          contribution with concise examples. Include measurable results when
          you have accurate figures, or explain the scope of your responsibilities
          when numbers are not available. Avoid repeating the same duties under
          every position.
        </p>
        <p>
          Tailor the emphasis to your next role. A banking or accounting
          application might highlight reporting accuracy and client service;
          technology, education, or management roles may call for different
          examples. If you are changing careers, connect transferable skills to
          the new position. Keep older experience brief when it adds little to
          the application, and explain specialist terms that an unfamiliar reader
          might not understand.
        </p>
        <h2>Create a CV for Pakistan and International Jobs</h2>
        <p>
          For Pakistani job applications, make your contact details, qualifications,
          and relevant experience easy for local employers to locate. Use a
          professional email address and check your phone number carefully.
          Match the language and level of detail to the vacancy, whether you are
          applying as a fresh graduate or an established professional.
        </p>
        <p>
          International applications may have different expectations for length,
          photographs, and personal details. Read the advert and employer's
          instructions before deciding what to include. Explain unfamiliar
          qualifications or responsibilities in plain language where useful.
          If a role requests a particular application form or document format,
          follow that requirement rather than assuming the same CV suits every
          employer or country.
        </p>
        <h2>How to Create Your CV Online</h2>
        <p>
          First, choose a template that fits your experience. Next, enter your
          contact details and add your education, skills, and relevant work or
          projects. Write a short profile that connects your background to the
          role. Review the layout as you edit, keeping dates consistent and
          checking that descriptions fit comfortably within their sections.
        </p>
        <p>
          Once your CV is ready, use your one free PDF download so the layout
          stays consistent when you email it or upload it to a job portal that
          accepts PDFs. Additional PDF downloads may require a premium plan.
          Open the downloaded file to check page breaks, spelling, and
          contact details. Use our <Link to="/content-categories/resume-guides/resume-checklist-before-applying">checklist before applying</Link>
          {" "}for a final review, then give the file a clear name containing your
          name and the role. Ready to begin? <Link to="/cv-maker/templates">Build your CV</Link>
          {" "}with a template that suits your next application.
        </p>
      </div>
    </section>
  );
}

export default function HomePageCvMaker() {
  return (
    <>
      <Helmet>
        <title>{cvMakerSeo.title}</title>
        <meta
          name="description"
          content={cvMakerSeo.description}
        />
      </Helmet>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: cvMakerSeo.name,
            url: cvMakerSeo.url,
            description: cvMakerSeo.description,
            publisher: {
              "@type": "Organization",
              name: "ResumeBuilder.pk",
              url: "https://www.resumebuilder.pk"
            }
          })
        }}
      />

      <main className="home-page">
        <CvMakerHero />
        <CvMakerSEOContent />
        <FeaturesHowTestimonials cvMaker />
        <TemplateShowcase templatesPath="/cv-maker/templates" />
        <AiTutorialVideo />
        <FeaturesCoverLetter />
        <HomeReviews />
        <HomeFAQ faqs={cvMakerFaqs} />
        <CounterBlock />
        <Footer />
      </main>
    </>
  );
}

