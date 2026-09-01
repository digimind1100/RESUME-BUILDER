import React, { useEffect, useRef } from "react";
import TemplateLayout from "../TemplateLayout";
import BankJobLogo from "../BankJobLogo";
import "./BankJobClean.css";
import { useAuth } from "../../context/AuthContext";
import useProfileImage from "../../hooks/useProfileImage";
import useResumeTemplate from "../../hooks/useResumeTemplate";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { savePdfAndUploadCopy } from "../../services/resumePdfCopyService";

const defaultData = {
  fullName: "ROBERT HAMILTONS",
  jobTitle: "BANKING OFFICER",
  profileImage: "/images/cleanprofileimage.png",
  about:
    "Detail-oriented banking professional with practical experience in branch operations, customer service, account documentation, and compliance support. Known for accurate cash handling, clear communication, and dependable service in fast-paced banking environments.",
  contact: {
    phone: "+92 345 6549875",
    email: "robert.hamilton@email.com",
    website: "linkedin.com/in/roberthamilton",
    location: "Lahore, Pakistan",
  },
  education: [
    {
      degree: "MBA Finance",
      institute: "University of the Punjab",
      years: "2020 - 2022",
    },
    {
      degree: "Bachelor of Commerce",
      institute: "Government College University",
      years: "2016 - 2020",
    },
  ],
  skills: [
    "Branch Banking",
    "Cash Handling",
    "Account Opening",
    "Customer Service",
    "KYC Documentation",
    "AML Compliance",
    "Core Banking Systems",
    "Microsoft Excel",
  ],
  experience: [
    {
      title: "Customer Service Officer",
      company: "Meezan Bank Limited",
      dates: "Jan 2022 - Present",
      bullets: [
        "Assist walk-in customers with account services, inquiries, debit card support, and product details.",
        "Prepare account opening files with KYC, verification, and compliance requirements.",
        "Coordinate with operations staff to resolve requests within branch service standards.",
        "Guide customers on digital banking, cheque books, statements, and routine branch procedures.",
        "Maintain service follow-up records and escalate priority issues to the branch operations manager.",
      ],
    },
    {
      title: "Teller Officer",
      company: "Habib Bank Limited",
      dates: "Jun 2020 - Dec 2021",
      bullets: [
        "Processed deposits, withdrawals, transfers, and bill payments with daily accuracy.",
        "Balanced cash drawer, maintained records, and reported exceptions to operations.",
        "Followed policies for transaction reporting, verification, and secure cash movement.",
        "Verified customer identity and transaction details before releasing cash or updating records.",
        "Supported end-of-day reconciliation by organizing vouchers, receipts, and cash summaries.",
      ],
    },
    {
      title: "Banking Intern",
      company: "Bank Alfalah Limited",
      dates: "Jan 2020 - May 2020",
      bullets: [
        "Supported branch teams with filing, customer guidance, and documentation review.",
        "Learned customer onboarding, cheque handling, and service desk coordination.",
        "Assisted with account forms, photocopy checks, and customer information updates.",
        "Observed teller operations, branch compliance routines, and customer complaint handling.",
        "Prepared simple reports and arranged documents for supervisor review.",
      ],
    },
  ],
};

const contactItems = [
  ["phone", "Phone"],
  ["email", "Email"],
  ["website", "Web"],
  ["location", "Loc"],
];

const Field = ({ className, value, onChange, ...props }) => (
  <input
    className={className}
    value={value || ""}
    onChange={(event) => onChange(event.target.value)}
    {...props}
  />
);

const Area = ({ className, value, onChange, ...props }) => (
  <textarea
    className={className}
    value={value || ""}
    onChange={(event) => onChange(event.target.value)}
    rows={props.rows || 1}
    {...props}
  />
);

const waitForImagesToLoad = async (element) => {
  const images = [...element.querySelectorAll("img")];

  await Promise.all(
    images.map(
      (image) =>
        new Promise((resolve) => {
          if (image.complete && image.naturalWidth > 0) {
            resolve();
            return;
          }

          image.onload = resolve;
          image.onerror = resolve;
        })
    )
  );
};

export default function BankJobClean() {
  const pdfGeneratingRef = useRef(false);

  const {
    resumeData,
    setResumeData,
    handleChange,
    handleContactChange,
    handleSaveResume,
    checkPaymentStatus,
    loadResume,
  } = useResumeTemplate("BankJobClean", defaultData);

  const { fileInputRef, handleImageUpload, openImagePicker } = useProfileImage(
    setResumeData,
    checkPaymentStatus
  );

  const { isAuthenticated } = useAuth();

  const cleanData = {
    ...defaultData,
    ...resumeData,
    contact: {
      ...defaultData.contact,
      ...(resumeData.contact || {}),
    },
    education: Array.isArray(resumeData.education)
      ? resumeData.education
      : defaultData.education,
    skills: Array.isArray(resumeData.skills) ? resumeData.skills : defaultData.skills,
    experience: Array.isArray(resumeData.experience)
      ? resumeData.experience
      : defaultData.experience,
  };

  useEffect(() => {
    if (!isAuthenticated) return;

    setTimeout(() => {
      loadResume();
    }, 500);
  }, [isAuthenticated]);

  useEffect(() => {
    const handleUserLoggedIn = async () => {
      await loadResume();
    };

    window.addEventListener("userLoggedIn", handleUserLoggedIn);

    return () => {
      window.removeEventListener("userLoggedIn", handleUserLoggedIn);
    };
  }, []);

  const handleReset = () => {
    localStorage.removeItem("BankJobClean_resumeData");
    setResumeData(defaultData);
  };

  const updateListItem = (section, index, value) => {
    const updated = [...cleanData[section]];
    updated[index] = value;
    setResumeData({ ...resumeData, [section]: updated });
  };

  const updateEducation = (index, field, value) => {
    const updated = [...cleanData.education];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    setResumeData({ ...resumeData, education: updated });
  };

  const updateExperience = (index, field, value) => {
    const updated = [...cleanData.experience];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    setResumeData({ ...resumeData, experience: updated });
  };

  const updateExperienceBullet = (jobIndex, bulletIndex, value) => {
    const updated = [...cleanData.experience];
    const bullets = [...(updated[jobIndex].bullets || [])];
    bullets[bulletIndex] = value;
    updated[jobIndex] = {
      ...updated[jobIndex],
      bullets,
    };
    setResumeData({ ...resumeData, experience: updated });
  };

  const replaceEditableFieldsForPDF = (element) => {
    element.querySelectorAll("input, textarea").forEach((field) => {
      if (field.type === "file") {
        field.remove();
        return;
      }

      const div = document.createElement("div");
      div.className = field.className;
      div.textContent = field.value || field.textContent || "";

      const computed = window.getComputedStyle(field);
      div.style.width = computed.width;
      div.style.minHeight = computed.height;
      div.style.fontSize = computed.fontSize;
      div.style.fontWeight = computed.fontWeight;
      div.style.lineHeight = computed.lineHeight;
      div.style.color = computed.color;
      div.style.fontFamily = computed.fontFamily;
      div.style.textTransform = computed.textTransform;
      div.style.textAlign = computed.textAlign;
      div.style.margin = computed.margin;
      div.style.padding = computed.padding;
      div.style.boxSizing = "border-box";
      div.style.whiteSpace = field.tagName === "TEXTAREA" ? "pre-wrap" : "normal";
      div.style.overflowWrap = "break-word";
      div.style.background = "transparent";
      div.style.border = "none";
      field.replaceWith(div);
    });
  };

  const handleDownloadPDF = async () => {
    if (pdfGeneratingRef.current) return;

    pdfGeneratingRef.current = true;
    let wrapper = null;

    try {
      const originalElement = document.querySelector(".resume-a4.bjc-a4");

      if (!originalElement) {
        console.error("BankJobClean resume element not found");
        return;
      }

      const element = originalElement.cloneNode(true);
      replaceEditableFieldsForPDF(element);

      wrapper = document.createElement("div");
      wrapper.style.position = "fixed";
      wrapper.style.left = "-99999px";
      wrapper.style.top = "0";
      wrapper.style.width = "794px";
      wrapper.style.height = "1122px";
      wrapper.style.background = "#ffffff";
      wrapper.style.opacity = "1";
      wrapper.style.pointerEvents = "none";
      wrapper.style.zIndex = "-1";

      element.style.setProperty("position", "relative", "important");
      element.style.setProperty("width", "794px", "important");
      element.style.setProperty("min-width", "794px", "important");
      element.style.setProperty("height", "1122px", "important");
      element.style.setProperty("min-height", "1122px", "important");
      element.style.setProperty("max-height", "1122px", "important");
      element.style.setProperty("margin", "0", "important");
      element.style.setProperty("transform", "none", "important");
      element.style.setProperty("box-shadow", "none", "important");
      element.style.setProperty("overflow", "hidden", "important");

      wrapper.appendChild(element);
      document.body.appendChild(wrapper);

      await waitForImagesToLoad(element);
      await new Promise((resolve) => setTimeout(resolve, 250));

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#f4f4f5",
        width: 794,
        height: 1122,
        windowWidth: 794,
        windowHeight: 1122,
      });

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      pdf.addImage(canvas.toDataURL("image/jpeg", 1.0), "JPEG", 0, 0, 210, 297, undefined, "FAST");
      await savePdfAndUploadCopy({
        pdf,
        fileName: "BankJobClean-resume.pdf",
        templateId: "BankJobClean",
        downloadType: "nonAi",
      });
    } catch (error) {
      console.error("BankJobClean PDF download error:", error);
    } finally {
      if (wrapper && document.body.contains(wrapper)) {
        document.body.removeChild(wrapper);
      }

      setTimeout(() => {
        pdfGeneratingRef.current = false;
      }, 1000);
    }
  };

  return (
    <TemplateLayout
      templateId="BankJobClean"
      handleSaveResume={handleSaveResume}
      resumeData={resumeData}
      setResumeData={setResumeData}
      checkPaymentStatus={checkPaymentStatus}
      onReset={handleReset}
      onLoadResume={loadResume}
      onDownloadPDF={handleDownloadPDF}
    >
      <div className="bjc-wrapper">
        <div className="resume-mobile-wrap bjc-screen-preview">
          <section className="resume-a4 bjc-a4" aria-label="Bank job clean CV">
            <div className="bjc-page-accent" />
            <header className="bjc-header">
              <button
                className="bjc-photo-frame"
                type="button"
                onClick={openImagePicker}
                aria-label="Change profile photo"
              >
                <img
                  src={cleanData.profileImage || "/images/cleanprofileimage.png"}
                  alt="Profile"
                  className="bjc-photo"
                />
              </button>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                style={{ display: "none" }}
                onClick={(event) => event.stopPropagation()}
                onChange={handleImageUpload}
              />

              <div className="bjc-name-block">
                <Field
                  className="bjc-name"
                  value={cleanData.fullName}
                  onChange={(value) => handleChange("fullName", value)}
                />
                <Field
                  className="bjc-role"
                  value={cleanData.jobTitle}
                  onChange={(value) => handleChange("jobTitle", value)}
                />
              </div>

              <BankJobLogo className="bjc-bank-logo" />
            </header>

            <section className="bjc-about">
              <h2>About Me</h2>
              <Area
                className="bjc-about-text"
                value={cleanData.about}
                onChange={(value) => handleChange("about", value)}
              />
            </section>

            <div className="bjc-rule" />

            <div className="bjc-body">
              <aside className="bjc-sidebar">
                <section className="bjc-side-section">
                  <h3>Contact</h3>
                  <ul className="bjc-contact-list">
                    {contactItems.map(([field, label]) => (
                      <li key={field}>
                        <span>{label}</span>
                        <Field
                          className="bjc-side-field"
                          value={cleanData.contact[field]}
                          onChange={(value) => handleContactChange(field, value)}
                        />
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="bjc-side-section">
                  <h3>Education</h3>
                  {cleanData.education.map((item, index) => (
                    <div className="bjc-education" key={index}>
                      <Field
                        className="bjc-education-title"
                        value={item.degree}
                        onChange={(value) => updateEducation(index, "degree", value)}
                      />
                      <Field
                        className="bjc-education-meta"
                        value={item.institute}
                        onChange={(value) => updateEducation(index, "institute", value)}
                      />
                      <Field
                        className="bjc-education-years"
                        value={item.years}
                        onChange={(value) => updateEducation(index, "years", value)}
                      />
                    </div>
                  ))}
                </section>

                <section className="bjc-side-section">
                  <h3>Skills</h3>
                  <ul className="bjc-skill-list">
                    {cleanData.skills.map((item, index) => (
                      <li key={index}>
                        <Field
                          className="bjc-side-field"
                          value={item}
                          onChange={(value) => updateListItem("skills", index, value)}
                        />
                      </li>
                    ))}
                  </ul>
                </section>
              </aside>

              <main className="bjc-main">
                <h2>Work Experience</h2>
                <div className="bjc-experience-list">
                  {cleanData.experience.map((job, index) => (
                    <article className="bjc-job" key={index}>
                      <div className="bjc-job-marker" />
                      <Field
                        className="bjc-job-title"
                        value={job.title}
                        onChange={(value) => updateExperience(index, "title", value)}
                      />
                      <div className="bjc-job-meta">
                        <Field
                          className="bjc-job-company"
                          value={job.company}
                          onChange={(value) => updateExperience(index, "company", value)}
                        />
                        <Field
                          className="bjc-job-dates"
                          value={job.dates}
                          onChange={(value) => updateExperience(index, "dates", value)}
                        />
                      </div>
                      <ul className="bjc-job-bullets">
                        {(job.bullets || []).map((bullet, bulletIndex) => (
                          <li key={bulletIndex}>
                            <Area
                              className="bjc-bullet-field"
                              value={bullet}
                              onChange={(value) =>
                                updateExperienceBullet(index, bulletIndex, value)
                              }
                            />
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </main>
            </div>
          </section>
        </div>
      </div>
    </TemplateLayout>
  );
}
