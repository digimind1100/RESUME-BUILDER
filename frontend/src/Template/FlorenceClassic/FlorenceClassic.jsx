import React, { useState, useEffect, useRef } from "react";
import "./FlorenceClassic.css";
import TemplateLayout from "../TemplateLayout";
import html2pdf from "html2pdf.js";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { savePdfAndUploadCopy } from "../../services/resumePdfCopyService";
import { downloadFlorenceClassicDocx } from "./florenceClassicDocx";

const getApiBaseUrl = () => {
    const rawUrl =
        import.meta.env.VITE_API_URL ||
        import.meta.env.VITE_API_BASE_URL ||
        "http://localhost:3001";

    return rawUrl.replace(/\/+$/, "").replace(/\/api$/, "");
};

const cleanAiSummary = (summary) => {
    const text =
        typeof summary === "string"
            ? summary
            : summary?.text || summary?.summary || summary?.title || "";

    return text
        .replace(/\*\*/g, "")
        .replace(/^[-\s]+/, "")
        .trim();
};

const ETSY_PDF_RENDER_SCALE = 3;
const ETSY_PDF_JPEG_QUALITY = 0.96;
const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;

export default function FlorenceClassic() {

    const STORAGE_KEY = "FlorenceClassic";

    const defaultData = {
        fullName: "FLORENCE STEWART",
        jobTitle: "PROFESSIONAL TITLE",
        profileImage: "/images/cleanprofileimage.png",
        summary:
            "This section is supposed to introduce yourself. Write a few lines that describe your profile and strongest qualities.",

        contact: {
            phone: "+1 123 456 7890",
            email: "yourmail@mail.com",
            location: "New York City",
            linkedin: "linkedin.com/profile",
            github: "github.com/profile",
        },

        education: [
            {
                degree: "MASTER'S DEGREE",
                university: "Name of The University",
                subject: "Enter Your Major",
                year: "2019 - 2021"
            },
          
        ],

        skills: [
            "Communication",
            "Project Management",
            "Team Leadership",
            "Problem Solving",
            "Express.js",
            "HTML5",
            "CSS3",
            "Tailwind CSS",
            "Time Management",
            "Critical Thinking",
            "Microsoft office suit",
            "Github"
        ],
        experience: [{
            title: "EMPLOYMENT TITLE",
            company: "Company Name",
            location: "location",
            duration: "2020 - Present",
           
            bullets: [
                "Assisted with daily office operations including data entry",
                "Communicated with customers professionally to answer inquiries",
                "Managed inventory by checking stock levels and updating records",
                "Supported sales activities by preparing quotations and following up",
                "Handled administrative tasks such as scheduling meetings,",
                "Worked collaboratively with colleagues on various projects ideas",
            ],
        },
        {
            title: "EMPLOYMENT TITLE HERE",
            company: "Company Name",
            location: "location",
            duration: "2018 - 2020",
          
            bullets: [
                "Assisted with daily office operations including data entry",
                "Communicated with customers professionally to answer inquiries",
                "Managed inventory by checking stock levels and updating records",
                "Supported sales activities by preparing quotations and following up",
                "Handled administrative tasks such as scheduling meetings,",
                "Worked collaboratively with colleagues on various projects ideas",
            ],
        },
        {
            title: "EMPLOYMENT TITLE HERE",
            company: "Company Name",
            location: "location",
            duration: "2018 - 2020",
            
            bullets: [
                "Assisted with daily office operations including data entry",
                "Communicated with customers professionally to answer inquiries",
                "Managed inventory by checking stock levels and updating records",
                "Supported sales activities by preparing quotations and following up",
                "Handled administrative tasks such as scheduling meetings,",
                "Worked collaboratively with colleagues on various projects ideas",
            ],
        },]
    };

    const normalizeResumeData = (data = {}) => {
        const mergedData = { ...defaultData, ...data };
        const education = Array.isArray(mergedData.education)
            ? mergedData.education.slice(0, 1)
            : defaultData.education;
        const legacyDefaultSkills = [
            "Communication",
            "Project Management",
            "Team Leadership",
            "Problem Solving",
        ];
        const hasLegacyDefaultSkills =
            Array.isArray(mergedData.skills) &&
            mergedData.skills.length === legacyDefaultSkills.length &&
            legacyDefaultSkills.every((skill, index) => mergedData.skills[index] === skill);

        return {
            ...mergedData,
            education: education.length > 0 ? education : defaultData.education,
            skills: hasLegacyDefaultSkills ? defaultData.skills : mergedData.skills,
        };
    };

    const [resumeData, setResumeData] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? normalizeResumeData(JSON.parse(saved)) : defaultData;
        } catch (err) {
            return defaultData;
        }
    });

const resumeContainerRef = useRef(null);
      const fileInputRef = useRef(null);

const [profileImage, setProfileImage] = useState(
  "/images/cleanprofileimage.png"
);

    const [showSummaryAi, setShowSummaryAi] = useState(false);
    const [summaryAiLoading, setSummaryAiLoading] = useState(false);
    const [summaryAiError, setSummaryAiError] = useState("");
    const [summarySuggestions, setSummarySuggestions] = useState([]);

const handleImageUpload = (event) => {
  const file = event.target.files?.[0];

  if (!file) return;

  const imageUrl = URL.createObjectURL(file);

  setProfileImage(imageUrl);
};
  

    // ---------------- AUTO SAVE ----------------
    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(resumeData)
        );
    }, [resumeData]);

    const handleSaveResume = async () => {
        try {
            const token = localStorage.getItem("token");

            // ✅ Anonymous user → open signup modal
            if (!token) {
                window.dispatchEvent(new Event("openSignupModal"));
                return;
            }

            const response = await fetch(
                "https://resume-builder-backend-66wy.onrender.com/api/resume/save",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        templateId: "FlorenceClassic",
                        data: resumeData,
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                console.error("SAVE FAILED:", result);

                alert(result.message || "Save failed");
                return;
            }

            // ✅ Success
            alert("Resume saved to MongoDB successfully");

        } catch (error) {
            console.error("Save resume error:", error);

            alert("Save failed");
        }
    };


    const handleChange = (field, value) => {
        setResumeData((prev) => ({
            ...prev,
            [field]: value
        }));
    };

    const generateSummarySuggestions = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            window.dispatchEvent(new Event("openSignupModal"));
            return;
        }

        const hasPremiumAccess = await checkPaymentStatus();

        if (!hasPremiumAccess) {
            setShowSummaryAi(true);
            setSummaryAiError("AI summary suggestions are a premium feature. Please upgrade to use this option.");
            setSummarySuggestions([]);
            return;
        }

        try {
            setShowSummaryAi(true);
            setSummaryAiLoading(true);
            setSummaryAiError("");

            const response = await fetch(`${getApiBaseUrl()}/api/suggest`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    type: "summary",
                    jobTitle: resumeData.jobTitle,
                    currentSummary: resumeData.summary,
                    experience: resumeData.experience,
                    skills: resumeData.skills,
                }),
            });

            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`);
            }

            const data = await response.json();
            const rawItems = Array.isArray(data.items)
                ? data.items
                : [data.summary, data.text].filter(Boolean);
            const cleanedItems = rawItems.map(cleanAiSummary).filter(Boolean);

            if (cleanedItems.length === 0) {
                setSummaryAiError("No AI summary suggestions found. Try adding a clearer job title or experience details.");
                setSummarySuggestions([]);
                return;
            }

            setSummarySuggestions(cleanedItems.slice(0, 3));
        } catch (error) {
            console.error("AI summary error:", error);
            setSummaryAiError("Could not generate summary suggestions right now.");
            setSummarySuggestions([]);
        } finally {
            setSummaryAiLoading(false);
        }
    };


    const handleNestedChange = (section, field, value) => {
        setResumeData((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value,
            },
        }));
    };

    const resizeTextarea = (textarea) => {
        if (!textarea) return;

        textarea.style.height = "auto";
        textarea.style.height = `${textarea.scrollHeight}px`;
    };

    const setTextareaRef = (textarea) => {
        if (textarea) {
            requestAnimationFrame(() => resizeTextarea(textarea));
        }
    };

    const handleArrayChange = (section, index, value) => {
        const updated = [...resumeData[section]];
        updated[index] = value;

        setResumeData((prev) => ({
            ...prev,
            [section]: updated,
        }));
    };

    const handleExperienceChange = (index, field, value) => {
        const updated = [...resumeData.experience];
        updated[index][field] = value;

        setResumeData((prev) => ({
            ...prev,
            experience: updated,
        }));
    };

    const handleBulletChange = (expIndex, bulletIndex, value) => {
        const updated = [...resumeData.experience];
        updated[expIndex].bullets[bulletIndex] = value;

        setResumeData((prev) => ({
            ...prev,
            experience: updated,
        }));
    };

    const handleRemoveBullet = (expIndex, bulletIndex) => {
        setResumeData((prev) => {
            const updatedExperience = prev.experience.map((job, index) => {
                if (index !== expIndex) return job;

                return {
                    ...job,
                    bullets: job.bullets.filter((_, itemIndex) => itemIndex !== bulletIndex),
                };
            });

            return {
                ...prev,
                experience: updatedExperience,
            };
        });
    };

    const handleRemoveSkill = (skillIndex) => {
        setResumeData((prev) => ({
            ...prev,
            skills: prev.skills.filter((_, index) => index !== skillIndex),
        }));
    };

    const loadResume = async () => {
        try {
            const token = localStorage.getItem("token");

            // ✅ Anonymous user: do NOT load MongoDB
            if (!token) {
                return;
            }

            const response = await fetch(
                "https://resume-builder-backend-66wy.onrender.com/api/resume/load",
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const result = await response.json();

            if (response.ok && result.success && result.resume) {
                setResumeData(normalizeResumeData(result.resume));

                if (result.resume.profileImage) {
                    setProfileImage(result.resume.profileImage);
                } else {
                    setProfileImage("/images/cleanprofileimage.png");
                }
            }

        } catch (error) {
            console.error("Load Resume Error:", error);
        }
    };

    useEffect(() => {
        loadResume();
    }, []);


    useEffect(() => {
        const handleUserLoggedIn = async () => {
            console.log("✅ userLoggedIn event received");
            await loadResume();
        };

        window.addEventListener("userLoggedIn", handleUserLoggedIn);

        return () => {
            window.removeEventListener("userLoggedIn", handleUserLoggedIn);
        };
    }, []);

    useEffect(() => {
        const checkLoginAndLoadResume = () => {
            const token = localStorage.getItem("token");

            if (token) {
                console.log("✅ Login detected, loading MongoDB resume");
                loadResume();
            }
        };

        window.addEventListener("storage", checkLoginAndLoadResume);

        return () => {
            window.removeEventListener("storage", checkLoginAndLoadResume);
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

    // =======================================================
    useEffect(() => {

        const continuePDFDownload = () => {
            console.log("✅ Payment success → continue PDF");

            generatePDF(); // OR your actual PDF function
        };

        window.addEventListener(
            "paymentSuccess",
            continuePDFDownload
        );

        return () => {
            window.removeEventListener(
                "paymentSuccess",
                continuePDFDownload
            );
        };

    }, []);

    // ======================================================

    useEffect(() => {
        const handleUserLoggedIn = () => {
            loadResume();
        };

        window.addEventListener("userLoggedIn", handleUserLoggedIn);

        return () => {
            window.removeEventListener("userLoggedIn", handleUserLoggedIn);
        };
    }, []);

    // PAYMENT MODULE START

    const checkPaymentStatus = async () => {
        try {

            const token = localStorage.getItem("token");

            if (!token) return false;

            const response = await fetch(
                "https://resume-builder-backend-66wy.onrender.com/api/payments/check",
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const result = await response.json();

            console.log("PAYMENT CHECK RESULT:", result);

            return (
                result.isPaid === true ||
                result.canAccessPremium === true ||
                result.plan === "premium" ||
                result.plan === "lifetime" ||
                result.plan === "monthly-pro"
            );

        } catch (error) {

            console.error(
                "Payment check error:",
                error
            );

            return false;
        }
    };
    // PAYMENT MODULE END
    const handleResetFlorence = () => {
  setResumeData(normalizeResumeData(defaultData));

  setProfileImage("/images/cleanprofileimage.png");
};

  const pdfGeneratingRef = useRef(false);

  const handleDownloadPDF = async () => {

    console.log("DOWNLOAD CLICKED");

    if (pdfGeneratingRef.current) return;

    pdfGeneratingRef.current = true;

    let wrapper = null;

    try {
      const originalElement = document.querySelector(".resume-a4.florence-page");

if (!originalElement) {
  console.error("Resume element not found");
  return;
}

const element = originalElement.cloneNode(true);
element.querySelectorAll(".no-pdf").forEach((node) => node.remove());
element.style.position = "relative";
element.style.left = "0";
element.style.top = "0";
element.style.transform = "none";
element.style.transformOrigin = "top left";
element.style.zoom = "1";

element.style.width = "794px";
element.style.height = "1123px";
element.style.minHeight = "1123px";
element.style.maxHeight = "1123px";

element.style.margin = "0";
element.style.overflow = "hidden";

if (!element) {
  console.error("Clone element not created");
  return;
}

      // ===============================
      // HEADER FIX
      // ===============================

      const nameInput = element.querySelector(".florence-name");

      if (nameInput) {
        const div = document.createElement("div");
        div.className = "florence-name";
        div.textContent = nameInput.value || nameInput.textContent;

        div.style.width = "70%";
        div.style.margin = "0 auto";
        div.style.textAlign = "center";

        nameInput.replaceWith(div);
      }

      const titleInput = element.querySelector(".florence-title");

      if (titleInput) {
        const div = document.createElement("div");
        div.className = "florence-title";
        div.textContent = titleInput.value || titleInput.textContent;

        div.style.width = "40%";
        div.style.margin = "8px auto 0";
        div.style.textAlign = "center";

        titleInput.replaceWith(div);
      }

      const summaryInput = element.querySelector(".summary-input");

      if (summaryInput) {
        const div = document.createElement("div");
        div.className = "summary-input pdf-summary-text";
        div.textContent = summaryInput.value || summaryInput.textContent;

        summaryInput.replaceWith(div);
      }

      // ===============================
      // HIDDEN WRAPPER
      // ===============================

   const isMobile = window.innerWidth <= 768;

   wrapper = document.createElement("div");

wrapper.style.position = "fixed";
wrapper.style.left = "0";
wrapper.style.top = "0";
wrapper.style.width = "794px";
wrapper.style.height = "1123px";
wrapper.style.background = "#fff";
wrapper.style.overflow = "hidden";
wrapper.style.opacity = "0";
wrapper.style.pointerEvents = "none";
wrapper.style.zIndex = "-1";

element.style.setProperty("position", "absolute", "important");
element.style.setProperty("left", "0", "important");
element.style.setProperty("top", "0", "important");
element.style.setProperty("width", "794px", "important");
element.style.setProperty("height", "1123px", "important");
element.style.setProperty("transform", "none", "important");
element.style.setProperty("zoom", "1", "important");
element.style.setProperty("margin", "0", "important");
element.style.setProperty("overflow", "hidden", "important");

wrapper.appendChild(element);
document.body.appendChild(wrapper);




if (isMobile) {
  wrapper.style.left = "0";
  wrapper.style.opacity = "0";
  wrapper.style.pointerEvents = "none";
  wrapper.style.zIndex = "-1";
} else {
  wrapper.style.left = "-99999px";
}

      wrapper.appendChild(element);
      document.body.appendChild(wrapper);

      const clonedBody = element.querySelector(".florence-body");
      const clonedLeftColumn = element.querySelector(".florence-left");

      if (clonedBody) {
        clonedBody.style.alignItems = "flex-start";
      }

      if (clonedLeftColumn) {
        clonedLeftColumn.style.alignSelf = "flex-start";
      }

      const originalContactInputs = originalElement.querySelectorAll(".contact-wrap-input");
      const clonedContactInputs = element.querySelectorAll(".contact-wrap-input");

      clonedContactInputs.forEach((textarea, index) => {
        const originalTextarea = originalContactInputs[index];
        const sourceTextarea = originalTextarea || textarea;
        const computedStyle = window.getComputedStyle(sourceTextarea);
        const div = document.createElement("div");

        div.className = "contact-input contact-wrap-input";
        div.textContent = sourceTextarea.value || sourceTextarea.textContent;

        div.style.font = computedStyle.font;
        div.style.color = computedStyle.color;
        div.style.lineHeight = computedStyle.lineHeight;
        div.style.letterSpacing = computedStyle.letterSpacing;
        div.style.wordSpacing = computedStyle.wordSpacing;
        div.style.padding = computedStyle.padding;
        div.style.margin = computedStyle.margin;
        div.style.border = computedStyle.border;
        div.style.background = computedStyle.background;
        div.style.boxSizing = computedStyle.boxSizing;
        div.style.flex = "1 1 0";
        div.style.width = "auto";
        div.style.minWidth = "0";
        div.style.maxWidth = "100%";
        div.style.whiteSpace = "pre-wrap";
        div.style.overflow = "visible";
        div.style.overflowWrap = "anywhere";
        div.style.wordBreak = "break-word";

        textarea.replaceWith(div);
      });

      const originalBulletInputs = originalElement.querySelectorAll(".bullet-input");
      const clonedBulletInputs = element.querySelectorAll(".bullet-input");

      clonedBulletInputs.forEach((textarea, index) => {
        const originalTextarea = originalBulletInputs[index];
        const sourceTextarea = originalTextarea || textarea;
        const computedStyle = window.getComputedStyle(sourceTextarea);
        const div = document.createElement("div");

        div.className = "bullet-input";
        div.textContent = sourceTextarea.value || sourceTextarea.textContent;

        div.style.font = computedStyle.font;
        div.style.color = computedStyle.color;
        div.style.lineHeight = computedStyle.lineHeight;
        div.style.letterSpacing = computedStyle.letterSpacing;
        div.style.wordSpacing = computedStyle.wordSpacing;
        div.style.padding = computedStyle.padding;
        div.style.margin = computedStyle.margin;
        div.style.border = computedStyle.border;
        div.style.background = computedStyle.background;
        div.style.boxSizing = computedStyle.boxSizing;
        div.style.flex = "1 1 0";
        div.style.width = "auto";
        div.style.minWidth = "0";
        div.style.maxWidth = "100%";
        div.style.whiteSpace = "pre-wrap";
        div.style.overflow = "visible";
        div.style.overflowWrap = "anywhere";
        div.style.wordBreak = "break-word";

        textarea.replaceWith(div);
      });

      const originalEducationInputs = originalElement.querySelectorAll(".education-input");
      const clonedEducationInputs = element.querySelectorAll(".education-input");

      clonedEducationInputs.forEach((textarea, index) => {
        const originalTextarea = originalEducationInputs[index];
        const sourceTextarea = originalTextarea || textarea;
        const computedStyle = window.getComputedStyle(sourceTextarea);
        const div = document.createElement("div");

        div.className = "education-input";
        div.textContent = sourceTextarea.value || sourceTextarea.textContent;

        div.style.font = computedStyle.font;
        div.style.color = computedStyle.color;
        div.style.lineHeight = computedStyle.lineHeight;
        div.style.letterSpacing = computedStyle.letterSpacing;
        div.style.wordSpacing = computedStyle.wordSpacing;
        div.style.padding = computedStyle.padding;
        div.style.margin = computedStyle.margin;
        div.style.border = computedStyle.border;
        div.style.background = computedStyle.background;
        div.style.boxSizing = computedStyle.boxSizing;
        div.style.width = computedStyle.width;
        div.style.minHeight = computedStyle.minHeight;
        div.style.whiteSpace = "pre-wrap";
        div.style.overflow = "visible";
        div.style.overflowWrap = "anywhere";
        div.style.wordBreak = "break-word";

        textarea.replaceWith(div);
      });

      if (clonedLeftColumn) {
        const lastExperienceBullet =
          element.querySelector(".job-block:last-of-type .experience-bullet li:last-child .bullet-input") ||
          element.querySelector(".experience-bullet li:last-child .bullet-input");

        if (lastExperienceBullet) {
          const leftRect = clonedLeftColumn.getBoundingClientRect();
          const bulletRect = lastExperienceBullet.getBoundingClientRect();
          const alignedHeight = bulletRect.bottom - leftRect.top;

          if (alignedHeight > 0) {
            clonedLeftColumn.style.height = `${alignedHeight}px`;
          }
        }
      }

      await new Promise((r) => setTimeout(r, 200));

      const canvas = await html2canvas(element, {
        scale: ETSY_PDF_RENDER_SCALE,
        useCORS: true,
        backgroundColor: "#ffffff",
        imageTimeout: 15000,
        logging: false,
      });

      const imgData = canvas.toDataURL("image/jpeg", ETSY_PDF_JPEG_QUALITY);

      const pdf = new jsPDF({
        orientation: "p",
        unit: "mm",
        format: "a4",
        compress: true,
        precision: 16,
      });

      pdf.addImage(imgData, "JPEG", 0, 0, A4_WIDTH_MM, A4_HEIGHT_MM, undefined, "SLOW");

      await savePdfAndUploadCopy({
        pdf,
        fileName: "FlorenceClassic-resume.pdf",
        templateId: "FlorenceClassic",
        downloadType: "nonAi",
      });

    } catch (error) {
      console.error("PDF download error:", error);
    } finally {
      if (wrapper && document.body.contains(wrapper)) {
        document.body.removeChild(wrapper);
      }

      setTimeout(() => {
        pdfGeneratingRef.current = false;
      }, 1000);
    }
  };

  const handleDownloadWordDocx = async () => {
    try {
      await downloadFlorenceClassicDocx({
        ...resumeData,
        profileImage,
      });
    } catch (error) {
      console.error("Word DOCX download error:", error);
      alert("Could not generate Word document right now.");
    }
  };


    return (
        <TemplateLayout templateId="FlorenceClassic"
            handleSaveResume={handleSaveResume}
            resumeData={resumeData}
            setResumeData={setResumeData}
            checkPaymentStatus={checkPaymentStatus}
            onReset={handleResetFlorence}
            onDownloadPDF={handleDownloadPDF}
            onDownloadWordDocx={handleDownloadWordDocx}
        >
         <div className="resume-mobile-wrap">
            <div className= "resume-a4 florence-page" ref={resumeContainerRef} >

                {/* HEADER */}
                <div className="florence-header">
                    <div >
                        <input
                            className="florence-name"
                            value={resumeData.fullName}
                            onChange={(e) =>
                                handleChange("fullName", e.target.value)
                            }
                        />
                    </div>
                    <div >
                        <input
                            className="florence-title"
                            value={resumeData.jobTitle}
                            onChange={(e) => handleChange("jobTitle", e.target.value)}
                        />
                    </div>
                </div>

                {/* HEADER SECTION */}
                <div className="header-section">
                    <div
                        className="photo-wrap"
                        onClick={() => {
                            const token = localStorage.getItem("token");

                            if (!token) {
                                window.dispatchEvent(new Event("openSignupModal"));
                                return;
                            }

                            fileInputRef.current?.click();
                        }}
                        style={{ cursor: "pointer" }}
                    >
                        <img src={profileImage} alt="Profile" />
                        <input
                            type="file"
                            accept="image/*"
                            ref={fileInputRef}
                            onChange={handleImageUpload}
                            style={{ display: "none" }}
                        />
                    </div>
                    <section className="header-summary">
                        <div className="summary-heading-row">
                            <h4>SUMMARY</h4>
                            <button
                                type="button"
                                className="summary-ai-btn no-pdf"
                                onClick={generateSummarySuggestions}
                                aria-label="Generate AI summary suggestions"
                            >
                                <span className="summary-ai-sparkles" aria-hidden="true">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </span>
                            </button>
                        </div>
                        {showSummaryAi && (
                            <div className="summary-ai-panel no-pdf">
                                <div className="summary-ai-panel-head">
                                    <div>
                                        <strong>Premium AI Summary</strong>
                                        <span>Choose a polished profile opening.</span>
                                    </div>
                                    <button
                                        type="button"
                                        className="summary-ai-close"
                                        onClick={() => setShowSummaryAi(false)}
                                        aria-label="Close AI summary suggestions"
                                    >
                                        x
                                    </button>
                                </div>

                                {summaryAiLoading && (
                                    <p className="summary-ai-status">Writing suggestions...</p>
                                )}

                                {!summaryAiLoading && summaryAiError && (
                                    <p className="summary-ai-error">{summaryAiError}</p>
                                )}

                                {!summaryAiLoading && !summaryAiError && summarySuggestions.length > 0 && (
                                    <div className="summary-ai-list">
                                        {summarySuggestions.map((suggestion, index) => (
                                            <button
                                                type="button"
                                                className="summary-ai-card"
                                                key={`${suggestion}-${index}`}
                                                onClick={() => {
                                                    handleChange("summary", suggestion);
                                                    setShowSummaryAi(false);
                                                }}
                                            >
                                                <span>{suggestion}</span>
                                                <em>Use</em>
                                            </button>
                                        ))}
                                    </div>
                                )}

                                <button
                                    type="button"
                                    className="summary-ai-regenerate"
                                    onClick={generateSummarySuggestions}
                                    disabled={summaryAiLoading}
                                >
                                    Regenerate
                                </button>
                            </div>
                        )}
                        <textarea
                            className="summary-input"
                            value={resumeData.summary}
                            onChange={(e) => handleChange("summary", e.target.value)}
                        />
                    </section>
                </div>

                {/* BODY */}
                <div className="florence-body">

                    {/* LEFT */}
                    <aside className="florence-left">

                        {/* CONTACT */}
                        <section className="contact">
                            <h3 className="contact-heading">CONTACT</h3>
                            <div className="contact-row">
                                {/* Phone SVG */}
                                <svg className="cont-icon" width="20" height="20" fill="#0066cc" viewBox="0 0 24 24">
                                    <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V21a1 1 0 01-1 1C10.52 22 2 13.48 2 3a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z" />
                                </svg>
                                <input
                                    className="contact-input"
                                    value={resumeData.contact.phone}
                                    onChange={(e) =>
                                        handleNestedChange(
                                            "contact",
                                            "phone",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>
                            <div className="contact-row">
                                <svg className="email-icon" width="20" height="20" fill="#0066cc" viewBox="0 0 24 24">
                                    <path d="M4 4h16a2 2 0 012 2v1l-10 6L2 7V6a2 2 0 012-2z" />
                                    <path d="M2 8l10 6 10-6v10a2 2 0 01-2 2H4a2 2 0 01-2-2V8z" />
                                </svg>
                                <textarea
                                    className="contact-input contact-wrap-input"
                                    rows={1}
                                    ref={setTextareaRef}
                                    value={resumeData.contact.email}
                                    onInput={(e) => resizeTextarea(e.target)}
                                    onChange={(e) => {
                                        resizeTextarea(e.target);
                                        handleNestedChange(
                                            "contact",
                                            "email",
                                            e.target.value
                                        );
                                    }}
                                />
                            </div>
                            <div className="contact-row">
                                <svg className="loc-icon" fill="#0066cc" viewBox="0 0 24 24">
                                    <path d="M12 2a7 7 0 017 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 017-7zm0 9.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
                                </svg>
                                <textarea
                                    className="contact-input contact-wrap-input"
                                    rows={1}
                                    ref={setTextareaRef}
                                    value={resumeData.contact.location}
                                    onInput={(e) => resizeTextarea(e.target)}
                                    onChange={(e) => {
                                        resizeTextarea(e.target);
                                        handleNestedChange(
                                            "contact",
                                            "location",
                                            e.target.value
                                        );
                                    }}
                                />
                            </div>
                            <div className="contact-row">
                                <svg className="linked-icon" fill="#0066cc" viewBox="0 0 24 24">
                                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.49 6S0 4.88 0 3.5 1.11 1 2.49 1s2.49 1.12 2.49 2.5zM0.5 8h4V24h-4V8zM7.5 8h3.8v2.2h0.1c0.5-1 1.8-2.2 3.7-2.2 4 0 4.8 2.7 4.8 6.1V24h-4v-7.1c0-1.7 0-3.9-2.4-3.9s-2.7 1.8-2.7 3.8V24h-4V8z" />
                                </svg>
                                <textarea
                                    className="contact-input contact-wrap-input"
                                    rows={1}
                                    ref={setTextareaRef}
                                    value={resumeData.contact.linkedin}
                                    onInput={(e) => resizeTextarea(e.target)}
                                    onChange={(e) => {
                                        resizeTextarea(e.target);
                                        handleNestedChange(
                                            "contact",
                                            "linkedin",
                                            e.target.value
                                        );
                                    }}
                                />
                            </div>
                            <div className="contact-row">
                                <svg className="Github-icon" fill="#0066cc" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                                <textarea
                                    className="contact-input contact-wrap-input"
                                    rows={1}
                                    ref={setTextareaRef}
                                    value={resumeData.contact.github}
                                    onInput={(e) => resizeTextarea(e.target)}
                                    onChange={(e) => {
                                        resizeTextarea(e.target);
                                        handleNestedChange(
                                            "contact",
                                            "github",
                                            e.target.value
                                        );
                                    }}
                                />
                            </div>
                        </section>

                        {/* EDUCATION */}
                        <section className="education">
                            <h3 className="edu-heading">EDUCATION</h3>

                            {resumeData.education.map((edu, i) => (
                                <div key={i} className="edu-block">

                                    <textarea
                                        className="education-input"
                                        rows={1}
                                        ref={setTextareaRef}
                                        value={edu.degree}
                                        onInput={(e) => resizeTextarea(e.target)}
                                        onChange={(e) => {
                                            resizeTextarea(e.target);
                                            const updated = [...resumeData.education];
                                            updated[i].degree = e.target.value;

                                            setResumeData({
                                                ...resumeData,
                                                education: updated,
                                            });
                                        }}
                                    />

                                    <textarea
                                        className="education-input"
                                        rows={1}
                                        ref={setTextareaRef}
                                        value={edu.subject}
                                        onInput={(e) => resizeTextarea(e.target)}
                                        onChange={(e) => {
                                            resizeTextarea(e.target);
                                            const updated = [...resumeData.education];
                                            updated[i].subject = e.target.value;

                                            setResumeData({
                                                ...resumeData,
                                                education: updated,
                                            });
                                        }}
                                    />

                                    <textarea
                                        className="education-input"
                                        rows={1}
                                        ref={setTextareaRef}
                                        value={edu.university}
                                        onInput={(e) => resizeTextarea(e.target)}
                                        onChange={(e) => {
                                            resizeTextarea(e.target);
                                            const updated = [...resumeData.education];
                                            updated[i].university = e.target.value;

                                            setResumeData({
                                                ...resumeData,
                                                education: updated,
                                            });
                                        }}
                                    />



                                    <textarea
                                        className="education-input"
                                        rows={1}
                                        ref={setTextareaRef}
                                        value={edu.year}
                                        onInput={(e) => resizeTextarea(e.target)}
                                        onChange={(e) => {
                                            resizeTextarea(e.target);
                                            const updated = [...resumeData.education];
                                            updated[i].year = e.target.value;

                                            setResumeData({
                                                ...resumeData,
                                                education: updated,
                                            });
                                        }}
                                    />

                                </div>
                            ))}
                        </section>
                        {/* SKILLS */}
                        <section className="skills">
                            <h3 className="skills-heading">SKILLS</h3>

                            <ul className="skills-list">
                                {resumeData.skills.map((skill, i) => (
                                    <li className="skills-bullet" key={i}>
                                        <input
                                            className="skill-input"
                                            value={skill}
                                            onChange={(e) =>
                                                handleArrayChange("skills", i, e.target.value)
                                            }
                                        />
                                        <button
                                            type="button"
                                            className="skill-remove-btn no-pdf"
                                            aria-label="Remove skill"
                                            onClick={() => handleRemoveSkill(i)}
                                        >
                                            x
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </section>

                    </aside>

                    {/* RIGHT */}
                    <main className="florence-right">

                        <section>
                            <h3 className="exp-heading">EXPERIENCE</h3>

                            {resumeData.experience.map((job, i) => (
                                <div key={i} className="job-block">
                                    <div className="exp-title">
                                        <input
                                            value={job.title}
                                            onInput={(e) => handleExperienceChange(i, "title", e.target.value)}
                                            onChange={(e) =>
                                                handleExperienceChange(i, "title", e.target.value)
                                            }
                                        />
                                    </div>
                                    <div className="exp-date">
                                        <input
                                            className="exp-input"
                                            value={`${job.company || ""} | ${job.location || "location"} | ${job.duration || ""}`}
                                            onChange={(e) => {
                                                const parts = e.target.value.split("|");

                                                handleExperienceChange(i, "company", parts[0]?.trim());
                                                handleExperienceChange(i, "location", parts[1]?.trim());
                                                handleExperienceChange(i, "duration", parts[2]?.trim());
                                            }}
                                        />
                                    </div>
                                  
                                    <ul className="experience-bullet">
                                        {job.bullets.map((bullet, bi) => (
                                            <li key={bi}>
                                                <textarea
                                                    className="bullet-input"
                                                    rows={1}
                                                    ref={setTextareaRef}
                                                    value={bullet}
                                                    onInput={(e) => resizeTextarea(e.target)}
                                                    onChange={(e) => {
                                                        resizeTextarea(e.target);
                                                        const updated = [...resumeData.experience];
                                                        updated[i].bullets[bi] = e.target.value;

                                                        setResumeData({
                                                            ...resumeData,
                                                            experience: updated
                                                        });
                                                    }}
                                                />
                                                <button
                                                    type="button"
                                                    className="bullet-remove-btn no-pdf"
                                                    aria-label="Remove bullet"
                                                    onClick={() => handleRemoveBullet(i, bi)}
                                                >
                                                    x
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}

                        </section>

                    </main>

                </div>
            </div>
            </div>

        </TemplateLayout>
    );
}
