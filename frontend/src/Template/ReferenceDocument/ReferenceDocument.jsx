import React, { useEffect, useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import TemplateLayout from "../TemplateLayout";
import { savePdfAndUploadCopy } from "../../services/resumePdfCopyService";
import { downloadReferenceDocx } from "./referenceDocx";
import "./ReferenceDocument.css";

const STORAGE_KEY = "ReferenceDocument";
const TEMPLATE_ID = "ReferenceDocument";

const defaultData = {
  fullName: "MICHAEL ANDERSON",
  documentTitle: "REFERENCE PAGE",
  references: [
    {
      name: "John Smith",
      title: "Senior Engineering Manager",
      company: "TechNova Solutions",
      location: "Austin, Texas",
      email: "john.smith@email.com",
      phone: "+1 (512) 555-1234",
      relationship: "Direct Manager",
    },
    {
      name: "Sarah Johnson",
      title: "Technical Lead",
      company: "Digital Innovations Inc.",
      location: "Dallas, Texas",
      email: "sarah.johnson@email.com",
      phone: "+1 (214) 555-4321",
      relationship: "Team Lead",
    },
    {
      name: "David Wilson",
      title: "Professor of Computer Science",
      company: "University of Texas",
      location: "Austin, Texas",
      email: "david.wilson@email.com",
      phone: "+1 (512) 555-6789",
      relationship: "Academic Advisor",
    },
  ],
};

const normalizeReferenceData = (data = {}) => ({
  ...defaultData,
  ...data,
  references: Array.isArray(data.references) && data.references.length
    ? data.references.map((reference, index) => ({
        ...defaultData.references[index % defaultData.references.length],
        ...reference,
      }))
    : defaultData.references,
});

export default function ReferenceDocument() {
  const pageRef = useRef(null);
  const [referenceData, setReferenceData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? normalizeReferenceData(JSON.parse(saved)) : defaultData;
    } catch {
      return defaultData;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(referenceData));
  }, [referenceData]);

  const handleChange = (field, value) => {
    setReferenceData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleReferenceChange = (index, field, value) => {
    setReferenceData((prev) => ({
      ...prev,
      references: prev.references.map((reference, referenceIndex) =>
        referenceIndex === index
          ? { ...reference, [field]: value }
          : reference
      ),
    }));
  };

  const handleSaveReference = async () => {
    try {
      const token = localStorage.getItem("token");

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
            templateId: TEMPLATE_ID,
            data: referenceData,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Save failed");
        return;
      }

      alert("Reference document saved successfully");
    } catch (error) {
      console.error("Save reference document error:", error);
      alert("Save failed");
    }
  };

  const handleResetReference = () => {
    setReferenceData(defaultData);
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleDownloadPDF = async () => {
    if (!pageRef.current) return;

    const clonedPage = pageRef.current.cloneNode(true);
    const wrapper = document.createElement("div");

    clonedPage.querySelectorAll(".reference-header input").forEach((input) => {
      const textNode = document.createElement("div");
      textNode.className = input.className;
      textNode.textContent = input.value || input.getAttribute("value") || "";
      input.replaceWith(textNode);
    });

    wrapper.style.position = "fixed";
    wrapper.style.left = "0";
    wrapper.style.top = "0";
    wrapper.style.width = "794px";
    wrapper.style.background = "#ffffff";
    wrapper.style.pointerEvents = "none";
    wrapper.style.opacity = "0";
    wrapper.appendChild(clonedPage);
    document.body.appendChild(wrapper);

    let canvas;

    try {
      canvas = await html2canvas(clonedPage, {
        scale: 3,
        backgroundColor: "#ffffff",
        useCORS: true,
      });
    } finally {
      if (document.body.contains(wrapper)) {
        document.body.removeChild(wrapper);
      }
    }

    const pdf = new jsPDF({
      orientation: "p",
      unit: "mm",
      format: "a4",
      compress: true,
      precision: 16,
    });

    pdf.addImage(
      canvas.toDataURL("image/jpeg", 0.96),
      "JPEG",
      0,
      0,
      210,
      297,
      undefined,
      "SLOW"
    );

    await savePdfAndUploadCopy({
      pdf,
      fileName: "Reference-Document.pdf",
      templateId: TEMPLATE_ID,
      downloadType: "nonAi",
    });
  };

  const handleDownloadWordDocx = async () => {
    try {
      await downloadReferenceDocx(referenceData);
    } catch (error) {
      console.error("Reference DOCX download error:", error);
      alert("Could not generate Word document right now.");
    }
  };

  return (
    <TemplateLayout
      templateId={TEMPLATE_ID}
      handleSaveResume={handleSaveReference}
      saveButtonLabel="Save Reference Doc"
      onReset={handleResetReference}
      onDownloadPDF={handleDownloadPDF}
      onDownloadWordDocx={handleDownloadWordDocx}
      wordDownloadButtonLabel="Download Word Doc"
    >
      <div className="reference-page-wrap">
        <div className="reference-page" ref={pageRef}>
          <div className="reference-page-border">
            <header className="reference-header">
              <div className="reference-header-rule" />
              <input
                className="reference-name-input"
                value={referenceData.fullName}
                onChange={(event) => handleChange("fullName", event.target.value)}
                aria-label="Candidate name"
              />
              <input
                className="reference-title-input"
                value={referenceData.documentTitle}
                onChange={(event) =>
                  handleChange("documentTitle", event.target.value)
                }
                aria-label="Document title"
              />
            </header>

            <main className="reference-list">
              {referenceData.references.map((reference, index) => (
                <section className="reference-entry" key={index}>
                  <div className="reference-entry-index">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="reference-entry-body">
                    <input
                      className="reference-person-input"
                      value={reference.name}
                      onChange={(event) =>
                        handleReferenceChange(index, "name", event.target.value)
                      }
                      aria-label={`Reference ${index + 1} name`}
                    />

                    <div className="reference-detail-stack">
                      {["title", "company", "location", "email", "phone"].map((field) => (
                        <input
                          key={field}
                          className={`reference-field-input reference-field-${field}`}
                          value={reference[field]}
                          onChange={(event) =>
                            handleReferenceChange(index, field, event.target.value)
                          }
                          aria-label={`Reference ${index + 1} ${field}`}
                        />
                      ))}
                    </div>

                    <div className="reference-relation-row">
                      <span className="reference-relation-label">Relationship</span>
                      <input
                        className="reference-relation-input"
                        value={reference.relationship}
                        onChange={(event) =>
                          handleReferenceChange(
                            index,
                            "relationship",
                            event.target.value
                          )
                        }
                        aria-label={`Reference ${index + 1} relationship`}
                      />
                    </div>
                  </div>
                </section>
              ))}
            </main>
          </div>
        </div>
      </div>
    </TemplateLayout>
  );
}
