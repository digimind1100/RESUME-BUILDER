import React, { useEffect, useRef } from "react";
import TemplateLayout from "../TemplateLayout";
import "./BankJob.css";
import { useAuth } from "../../context/AuthContext";
import useProfileImage from "../../hooks/useProfileImage";
import useResumeTemplate from "../../hooks/useResumeTemplate";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import QRCode from "qrcode";
import { savePdfAndUploadCopy } from "../../services/resumePdfCopyService";

const defaultData = {
  fullName: "MUHAMMAD HAMZA KHAN",
  jobTitle: "BANKING PROFESSIONAL",
  profileImage: "/images/cleanprofileimage.png",
  qrDataUrl: "/images/default-qr.png",
  contact: {
    phone: "+92 300 1234567",
    email: "hamzakhan@gmail.com",
    location: "Lahore, Pakistan",
    linkedin: "linkedin.com/in/hamzakhan",
  },
  summary:
    "A motivated and detail-oriented banking professional with strong academic background and hands-on experience in financial operations, customer service, and risk management. Committed to providing excellent service and contributing to organizational growth through integrity, dedication, and continuous learning.",
  education: [
    {
      degree: "Master of Business Administration (MBA) - Finance",
      institute: "University of the Punjab, Lahore",
      year: "2021",
    },
    {
      degree: "Bachelor of Commerce (B.Com)",
      institute: "Government College University, Lahore",
      year: "2019",
    },
  ],
  skills: [
    "Customer Relationship Management",
    "Cash Handling & Reconciliation",
    "Credit Analysis",
    "Documentation & Compliance",
    "MS Office (Word, Excel, PowerPoint)",
    "Core Banking Systems",
    "Risk Assessment",
    "Problem Solving",
    "Communication & Interpersonal Skills",
  ],
  certifications: [
    "Certificate in Banking & Finance - Institute of Bankers Pakistan",
    "Certificate in MS Office - Virtual University of Pakistan",
    "Compliance & AML Training - Meezan Bank",
  ],
  languages: [
    "Urdu (Native)",
    "English (Professional)",
    "Punjabi (Conversational)",
  ],
  strengths: [
    "Goal Oriented",
    "Integrity & Trustworthy",
    "Team Player",
    "Time Management",
    "Analytical Thinking",
    "Quick Learner",
  ],
  personalInfo: [
    { label: "Father's Name", value: "Rashid Khan" },
    { label: "Date of Birth", value: "15 March 1997" },
    { label: "CNIC", value: "35202-1234567-1" },
    { label: "Marital Status", value: "Single" },
    { label: "Nationality", value: "Pakistani" },
    { label: "Religion", value: "Islam" },
    { label: "Domicile", value: "Lahore" },
  ],
  references: "Will be furnished upon request.",
  experience: [
    {
      title: "Customer Service Officer",
      company: "Meezan Bank Limited, Lahore",
      dates: "Jan 2022 - Present",
      bullets: [
        "Handle customer inquiries and provide accurate information about banking products.",
        "Process account opening, cash deposits, withdrawals, and fund transfers.",
        "Ensure compliance with bank policies and State Bank of Pakistan regulations.",
        "Build and maintain strong relationships with customers to enhance satisfaction.",
        "Achieve monthly targets related to cross-selling of banking products.",
      ],
    },
    {
      title: "Teller Officer",
      company: "Habib Bank Limited (HBL), Lahore",
      dates: "Jun 2020 - Dec 2021",
      bullets: [
        "Performed daily cash transactions with accuracy and efficiency.",
        "Balanced cash drawer and maintained proper records.",
        "Identified and reported suspicious activities in accordance with AML policies.",
        "Assisted in resolving customer complaints and issues.",
      ],
    },
    {
      title: "Intern - Branch Banking",
      company: "Bank Alfalah Limited, Lahore",
      dates: "Jan 2020 - May 2020",
      bullets: [
        "Assisted in day-to-day banking operations and documentation.",
        "Learned customer handling, account maintenance, and compliance procedures.",
        "Supported marketing campaigns and customer outreach programs.",
      ],
    },
    {
      title: "Customer Service Representative",
      company: "MCB Bank Limited, Lahore",
      dates: "Jul 2019 - Dec 2019",
      bullets: [
        "Provided excellent front-line service to walk-in customers.",
        "Assisted in account maintenance and customer verification.",
        "Supported branch staff in various administrative tasks.",
      ],
    },
    {
      title: "Cashier (Part Time)",
      company: "UBL Bank Limited, Lahore",
      dates: "Jun 2018 - Sep 2018",
      bullets: [
        "Handled cash transactions and maintained accuracy in records.",
        "Ensured proper cash balance at the end of the day.",
        "Followed bank policies and standard operating procedures.",
      ],
    },
  ],
  achievements: [
    "Awarded Best Customer Service Officer - Meezan Bank (2023)",
    "Recognized for achieving 120% of monthly sales targets consistently.",
    "Appreciated for zero cash mismatch record during tenure as Teller.",
  ],
  declaration:
    "I hereby declare that the information provided above is true, correct and complete to the best of my knowledge and belief.",
  signatureName: "Muhammad Hamza Khan",
};

const contactFields = [
  ["phone", "Phone"],
  ["email", "Email"],
  ["location", "Location"],
  ["linkedin", "LinkedIn"],
];

const cleanQrValue = (value) => String(value || "").replace(/\s+/g, " ").trim();

const buildBankJobQrText = (data) => {
  const education = (data.education || [])
    .slice(0, 2)
    .map((item) =>
      [cleanQrValue(item.degree), cleanQrValue(item.institute), cleanQrValue(item.year)]
        .filter(Boolean)
        .join(" - ")
    )
    .filter(Boolean)
    .join("; ");

  const experience = (data.experience || [])
    .slice(0, 2)
    .map((item) =>
      [cleanQrValue(item.title), cleanQrValue(item.company), cleanQrValue(item.dates)]
        .filter(Boolean)
        .join(" - ")
    )
    .filter(Boolean)
    .join("; ");

  const skills = (data.skills || []).slice(0, 6).map(cleanQrValue).filter(Boolean).join(", ");

  return [
    "Bank Job CV",
    `Name: ${cleanQrValue(data.fullName)}`,
    `Title: ${cleanQrValue(data.jobTitle)}`,
    `Phone: ${cleanQrValue(data.contact?.phone)}`,
    `Email: ${cleanQrValue(data.contact?.email)}`,
    `Location: ${cleanQrValue(data.contact?.location)}`,
    `LinkedIn: ${cleanQrValue(data.contact?.linkedin)}`,
    education ? `Education: ${education}` : "",
    skills ? `Skills: ${skills}` : "",
    experience ? `Experience: ${experience}` : "",
  ]
    .filter(Boolean)
    .join("\n");
};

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

export default function BankJob() {
  const pdfGeneratingRef = useRef(false);

  const {
    resumeData,
    setResumeData,
    handleChange,
    handleContactChange,
    handleSaveResume,
    checkPaymentStatus,
    loadResume,
  } = useResumeTemplate("BankJob", defaultData);

  const { fileInputRef, handleImageUpload, openImagePicker } = useProfileImage(
    setResumeData,
    checkPaymentStatus
  );

  const { isAuthenticated } = useAuth();

  const bankData = {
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
    certifications: Array.isArray(resumeData.certifications)
      ? resumeData.certifications
      : defaultData.certifications,
    languages: Array.isArray(resumeData.languages)
      ? resumeData.languages
      : defaultData.languages,
    strengths: Array.isArray(resumeData.strengths)
      ? resumeData.strengths
      : defaultData.strengths,
    personalInfo: Array.isArray(resumeData.personalInfo)
      ? resumeData.personalInfo
      : defaultData.personalInfo,
    experience: Array.isArray(resumeData.experience)
      ? resumeData.experience
      : defaultData.experience,
    achievements: Array.isArray(resumeData.achievements)
      ? resumeData.achievements
      : defaultData.achievements,
  };

  const qrPayloadKey = JSON.stringify({
    fullName: bankData.fullName,
    jobTitle: bankData.jobTitle,
    contact: bankData.contact,
    education: bankData.education,
    skills: bankData.skills,
    experience: bankData.experience,
  });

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

  useEffect(() => {
    const interval = setInterval(() => {
      const token = localStorage.getItem("token");

      if (token) {
        loadResume();
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let isCurrent = true;
    const qrData = JSON.parse(qrPayloadKey);
    const qrText = buildBankJobQrText(qrData);

    QRCode.toDataURL(qrText, {
      errorCorrectionLevel: "H",
      margin: 1,
      width: 280,
      color: {
        dark: "#061d43",
        light: "#ffffff",
      },
    })
      .then((qrDataUrl) => {
        if (!isCurrent) return;

        setResumeData((current) =>
          current.qrDataUrl === qrDataUrl
            ? current
            : {
                ...current,
                qrDataUrl,
              }
        );
      })
      .catch((error) => {
        console.error("BankJob QR generation error:", error);
      });

    return () => {
      isCurrent = false;
    };
  }, [qrPayloadKey, setResumeData]);

  const handleResetBankJob = () => {
    localStorage.removeItem("BankJob_resumeData");
    setResumeData(defaultData);
  };

  const updateListItem = (section, index, value) => {
    const updated = [...bankData[section]];
    updated[index] = value;
    setResumeData({ ...resumeData, [section]: updated });
  };

  const updateEducation = (index, field, value) => {
    const updated = [...bankData.education];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    setResumeData({ ...resumeData, education: updated });
  };

  const updatePersonalInfo = (index, field, value) => {
    const updated = [...bankData.personalInfo];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    setResumeData({ ...resumeData, personalInfo: updated });
  };

  const updateExperience = (index, field, value) => {
    const updated = [...bankData.experience];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    setResumeData({ ...resumeData, experience: updated });
  };

  const updateExperienceBullet = (jobIndex, bulletIndex, value) => {
    const updated = [...bankData.experience];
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
      const originalPages = [...document.querySelectorAll(".resume-a4.bj-a4")];

      if (!originalPages.length) {
        console.error("BankJob resume pages not found");
        return;
      }

      wrapper = document.createElement("div");
      wrapper.className = "bj-pdf-capture";
      wrapper.style.position = "fixed";
      wrapper.style.left = "-99999px";
      wrapper.style.top = "0";
      wrapper.style.width = "794px";
      wrapper.style.background = "#ffffff";
      wrapper.style.opacity = "0";
      wrapper.style.pointerEvents = "none";
      wrapper.style.zIndex = "-1";
      document.body.appendChild(wrapper);

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      for (let index = 0; index < originalPages.length; index += 1) {
        const page = originalPages[index].cloneNode(true);
        replaceEditableFieldsForPDF(page);

        page.style.setProperty("position", "relative", "important");
        page.style.setProperty("width", "794px", "important");
        page.style.setProperty("min-width", "794px", "important");
        page.style.setProperty("height", "1122px", "important");
        page.style.setProperty("min-height", "1122px", "important");
        page.style.setProperty("max-height", "1122px", "important");
        page.style.setProperty("margin", "0", "important");
        page.style.setProperty("transform", "none", "important");
        page.style.setProperty("box-shadow", "none", "important");
        page.style.setProperty("overflow", "hidden", "important");

        wrapper.innerHTML = "";
        wrapper.appendChild(page);

        await new Promise((resolve) => setTimeout(resolve, 200));

        const canvas = await html2canvas(page, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: "#ffffff",
          width: 794,
          height: 1122,
          windowWidth: 794,
          windowHeight: 1122,
        });

        if (index > 0) {
          pdf.addPage("a4", "portrait");
        }

        pdf.addImage(
          canvas.toDataURL("image/jpeg", 1.0),
          "JPEG",
          0,
          0,
          210,
          297,
          undefined,
          "FAST"
        );
      }

      await savePdfAndUploadCopy({
        pdf,
        fileName: "BankJob-resume.pdf",
        templateId: "BankJob",
        downloadType: "nonAi",
      });
    } catch (error) {
      console.error("BankJob PDF download error:", error);
    } finally {
      if (wrapper && document.body.contains(wrapper)) {
        document.body.removeChild(wrapper);
      }

      setTimeout(() => {
        pdfGeneratingRef.current = false;
      }, 1000);
    }
  };

  const SectionTitle = ({ icon, children }) => (
    <div className="bj-section-title">
      <span className="bj-section-icon">{icon}</span>
      <h2>{children}</h2>
      <span className="bj-title-line" />
    </div>
  );

  const SidebarTitle = ({ icon, children }) => (
    <div className="bj-sidebar-title">
      <span className="bj-sidebar-icon">{icon}</span>
      <h3>{children}</h3>
      <span className="bj-sidebar-line" />
    </div>
  );

  const ExperienceBlock = ({ job, index }) => (
    <article className="bj-job">
      <span className="bj-timeline-dot" />
      <div className="bj-job-head">
        <div className="bj-job-main">
          <Field
            className="bj-job-title"
            value={job.title}
            onChange={(value) => updateExperience(index, "title", value)}
          />
          <Field
            className="bj-job-company"
            value={job.company}
            onChange={(value) => updateExperience(index, "company", value)}
          />
        </div>
        <Field
          className="bj-job-dates"
          value={job.dates}
          onChange={(value) => updateExperience(index, "dates", value)}
        />
      </div>
      <ul className="bj-bullets">
        {(job.bullets || []).map((bullet, bulletIndex) => (
          <li key={bulletIndex}>
            <Area
              className="bj-bullet-field"
              value={bullet}
              onChange={(value) => updateExperienceBullet(index, bulletIndex, value)}
            />
          </li>
        ))}
      </ul>
    </article>
  );

  return (
    <TemplateLayout
      templateId="BankJob"
      handleSaveResume={handleSaveResume}
      resumeData={resumeData}
      setResumeData={setResumeData}
      checkPaymentStatus={checkPaymentStatus}
      onReset={handleResetBankJob}
      onLoadResume={loadResume}
      onDownloadPDF={handleDownloadPDF}
    >
      <div className="bj-wrapper">
        <div className="resume-mobile-wrap bj-screen-preview">
          <div className="bj-pages">
            <section className="resume-a4 bj-a4" aria-label="Bank job CV page 1">
              <header className="bj-hero">
                <div className="bj-photo-shell" onClick={openImagePicker}>
                  <img
                    src={bankData.profileImage || "/images/cleanprofileimage.png"}
                    alt="Profile"
                    className="bj-photo"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onClick={(event) => event.stopPropagation()}
                    onChange={handleImageUpload}
                  />
                </div>

                <div className="bj-hero-text">
                  <Field
                    className="bj-name"
                    value={bankData.fullName}
                    onChange={(value) => handleChange("fullName", value)}
                  />
                  <Field
                    className="bj-role"
                    value={bankData.jobTitle}
                    onChange={(value) => handleChange("jobTitle", value)}
                  />
                  <div className="bj-hero-contact">
                    {contactFields.map(([field, label]) => (
                      <label key={field}>
                        <span>{label}</span>
                        <Field
                          className="bj-hero-contact-field"
                          value={bankData.contact[field]}
                          onChange={(value) => handleContactChange(field, value)}
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bj-skyline" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <img src={bankData.qrDataUrl} alt="QR code" className="bj-qr" />
              </header>

              <div className="bj-content">
                <aside className="bj-sidebar">
                  <section className="bj-side-section">
                    <SidebarTitle icon="C">Contact</SidebarTitle>
                    <ul className="bj-contact-list">
                      {contactFields.map(([field, label]) => (
                        <li key={field}>
                          <span>{label}</span>
                          <Field
                            className="bj-side-field"
                            value={bankData.contact[field]}
                            onChange={(value) => handleContactChange(field, value)}
                          />
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="bj-side-section">
                    <SidebarTitle icon="E">Education</SidebarTitle>
                    {bankData.education.map((item, index) => (
                      <div className="bj-edu" key={index}>
                        <Area
                          className="bj-edu-degree"
                          value={item.degree}
                          onChange={(value) => updateEducation(index, "degree", value)}
                        />
                        <Field
                          className="bj-edu-meta"
                          value={item.institute}
                          onChange={(value) =>
                            updateEducation(index, "institute", value)
                          }
                        />
                        <Field
                          className="bj-edu-year"
                          value={item.year}
                          onChange={(value) => updateEducation(index, "year", value)}
                        />
                      </div>
                    ))}
                  </section>

                  <section className="bj-side-section">
                    <SidebarTitle icon="S">Skills</SidebarTitle>
                    <ul className="bj-side-bullets">
                      {bankData.skills.map((item, index) => (
                        <li key={index}>
                          <Area
                            className="bj-side-field"
                            value={item}
                            onChange={(value) => updateListItem("skills", index, value)}
                          />
                        </li>
                      ))}
                    </ul>
                  </section>
                </aside>

                <main className="bj-main">
                  <section className="bj-main-section">
                    <SectionTitle icon="P">Professional Summary</SectionTitle>
                    <Area
                      className="bj-summary"
                      value={bankData.summary}
                      onChange={(value) => handleChange("summary", value)}
                    />
                  </section>

                  <section className="bj-main-section">
                    <SectionTitle icon="B">Professional Experience</SectionTitle>
                    <div className="bj-timeline">
                      {bankData.experience.slice(0, 3).map((job, index) => (
                        <ExperienceBlock job={job} index={index} key={index} />
                      ))}
                    </div>
                  </section>
                </main>
              </div>

              <footer className="bj-page-footer">
                <span>Page 1 of 2</span>
              </footer>
            </section>

            <section className="resume-a4 bj-a4" aria-label="Bank job CV page 2">
              <div className="bj-content bj-content-page-two">
                <aside className="bj-sidebar bj-sidebar-page-two">
                  <section className="bj-side-section">
                    <SidebarTitle icon="A">Certifications</SidebarTitle>
                    <ul className="bj-side-bullets">
                      {bankData.certifications.map((item, index) => (
                        <li key={index}>
                          <Area
                            className="bj-side-area"
                            value={item}
                            onChange={(value) =>
                              updateListItem("certifications", index, value)
                            }
                          />
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="bj-side-section">
                    <SidebarTitle icon="L">Languages</SidebarTitle>
                    <ul className="bj-side-bullets">
                      {bankData.languages.map((item, index) => (
                        <li key={index}>
                          <Area
                            className="bj-side-field"
                            value={item}
                            onChange={(value) =>
                              updateListItem("languages", index, value)
                            }
                          />
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="bj-side-section">
                    <SidebarTitle icon="K">Key Strengths</SidebarTitle>
                    <div className="bj-strength-grid">
                      {bankData.strengths.map((item, index) => (
                        <Field
                          key={index}
                          className="bj-strength"
                          value={item}
                          onChange={(value) =>
                            updateListItem("strengths", index, value)
                          }
                        />
                      ))}
                    </div>
                  </section>

                  <section className="bj-side-section">
                    <SidebarTitle icon="I">Personal Information</SidebarTitle>
                    <div className="bj-personal">
                      {bankData.personalInfo.map((item, index) => (
                        <div className="bj-personal-row" key={index}>
                          <Field
                            className="bj-personal-label"
                            value={item.label}
                            onChange={(value) =>
                              updatePersonalInfo(index, "label", value)
                            }
                          />
                          <Field
                            className="bj-personal-value"
                            value={item.value}
                            onChange={(value) =>
                              updatePersonalInfo(index, "value", value)
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="bj-side-section">
                    <SidebarTitle icon="R">References</SidebarTitle>
                    <Area
                      className="bj-side-area bj-reference"
                      value={bankData.references}
                      onChange={(value) => handleChange("references", value)}
                    />
                  </section>
                </aside>

                <main className="bj-main bj-main-page-two">
                  <section className="bj-main-section">
                    <SectionTitle icon="B">Professional Experience Continued</SectionTitle>
                    <div className="bj-timeline">
                      {bankData.experience.slice(3).map((job, visibleIndex) => (
                        <ExperienceBlock
                          job={job}
                          index={visibleIndex + 3}
                          key={visibleIndex + 3}
                        />
                      ))}
                    </div>
                  </section>

                  <section className="bj-main-section">
                    <SectionTitle icon="T">Achievements</SectionTitle>
                    <ul className="bj-achievements">
                      {bankData.achievements.map((item, index) => (
                        <li key={index}>
                          <Area
                            className="bj-bullet-field"
                            value={item}
                            onChange={(value) =>
                              updateListItem("achievements", index, value)
                            }
                          />
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="bj-main-section">
                    <SectionTitle icon="D">Declaration</SectionTitle>
                    <Area
                      className="bj-declaration"
                      value={bankData.declaration}
                      onChange={(value) => handleChange("declaration", value)}
                    />
                    <div className="bj-signature-mark" aria-hidden="true" />
                    <Field
                      className="bj-signature-name"
                      value={bankData.signatureName}
                      onChange={(value) => handleChange("signatureName", value)}
                    />
                  </section>
                </main>
              </div>

              <footer className="bj-page-footer">
                <span>Page 2 of 2</span>
              </footer>
            </section>
          </div>
        </div>
      </div>
    </TemplateLayout>
  );
}
