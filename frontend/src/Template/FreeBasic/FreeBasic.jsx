import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { savePdfAndUploadCopy } from "../../services/resumePdfCopyService";
import { trackResumeDownload } from "../../services/statsService";
import Watermark from "../../components/Watermark";
import "./FreeBasic.css";

const STORAGE_KEY = "FreeBasic-v2";
const AI_SUMMARY_USED_KEY = "FreeBasic-summary-ai-used";
const AI_SUMMARY_ATTEMPTS_KEY = "FreeBasic-summary-ai-attempts";
const AI_SUMMARY_MAX_ATTEMPTS = 2;

const getApiBaseUrl = () => {
  const rawUrl = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";
  return rawUrl.replace(/\/+$/, "").replace(/\/api$/, "");
};

const cleanAiSummary = (summary) => {
  const text = typeof summary === "string" ? summary : summary?.text || summary?.summary || summary?.title || "";
  return text.replace(/\*\*/g, "").replace(/^[-\s]+/, "").trim();
};

const getInitialAiAttempts = () => {
  const savedAttempts = Number(localStorage.getItem(AI_SUMMARY_ATTEMPTS_KEY));
  if (Number.isFinite(savedAttempts) && savedAttempts > 0) return Math.min(savedAttempts, AI_SUMMARY_MAX_ATTEMPTS);
  return localStorage.getItem(AI_SUMMARY_USED_KEY) === "1" ? 1 : 0;
};

const INITIAL = {
  name: "Ahmed Khan", title: "Customer Support Specialist",
  phone: "+92 300 1234567", email: "ahmed.khan@example.com", location: "Karachi, Pakistan",
  degree: "Bachelor of Business Administration", university: "University of Karachi", educationDates: "2018 - 2022",
  summaryHeading: "Professional Summary",
  summary: "Customer support specialist with experience handling customer enquiries, maintaining accurate records, coordinating follow-ups, and supporting teams to improve response quality. Skilled in communication, Microsoft Office, time management, and problem solving.",
  contactHeading: "Contact", educationHeading: "Education", experienceHeading: "Work Experience", skillsHeading: "Skills",
  jobs: [
    { title: "Customer Support Specialist", company: "ABC Services | Karachi", dates: "2023 - Present", bullets: ["Resolve customer enquiries through email and phone.", "Maintain accurate records and follow up on open cases.", "Coordinate with teams to improve response times."] },
    { title: "Customer Support Associate", company: "XYZ Solutions | Karachi", dates: "2022 - 2023", bullets: ["Assisted customers with product and account questions.", "Escalated complex cases to the appropriate team.", "Prepared weekly reports on customer feedback."] },
    { title: "Customer Service Intern", company: "City Retail | Karachi", dates: "2021 - 2022", bullets: ["Supported daily customer service operations.", "Updated customer records and service logs.", "Helped the team organise routine follow-ups."] },
  ],
  skills: ["Customer Service", "Microsoft Office", "Communication", "Time Management", "Problem Solving", "Team Collaboration"],
};
function loadResume() {
  try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); return saved?.jobs && saved?.skills ? { ...INITIAL, ...saved } : INITIAL; }
  catch { return INITIAL; }
}
export default function FreeBasic() {
  const resumeRef = useRef(null);
  const navigate = useNavigate();
  const [data, setData] = useState(loadResume);
  const [revision, setRevision] = useState(0);
  const [busy, setBusy] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiAttempts, setAiAttempts] = useState(getInitialAiAttempts);
  const [status, setStatus] = useState("");
  const aiAttemptsRemaining = Math.max(0, AI_SUMMARY_MAX_ATTEMPTS - aiAttempts);
  const update = (path, value) => {
    setData(previous => {
      const next = structuredClone(previous);
      let target = next;
      path.slice(0, -1).forEach(key => { target = target[key]; });
      target[path.at(-1)] = value;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); setStatus("Changes saved on this device"); }
      catch { setStatus("Device storage unavailable. Download your resume to keep a copy."); }
      return next;
    });
  };
  const editable = (path, label) => ({ contentEditable: !busy, suppressContentEditableWarning: true, role: "textbox", "aria-label": label,
    onBlur: event => update(path, event.currentTarget.innerText.trim()),
    onPaste: event => { event.preventDefault(); document.execCommand("insertText", false, event.clipboardData.getData("text/plain")); },
  });
  const buildFallbackSummary = () => {
    const firstJob = data.jobs?.[0];
    const title = data.title || firstJob?.title || "Professional";
    const skillText = data.skills?.filter(Boolean).slice(0, 4).join(", ") || "communication, organization, and problem solving";
    const focus = firstJob?.bullets?.[0]?.replace(/\.$/, "").toLowerCase() || `supporting ${title.toLowerCase()} responsibilities`;
    return `${title} focused on ${focus}. Brings practical experience aligned with ${title.toLowerCase()} roles, strong ${skillText} skills, and a clear approach to reliable service, organized follow-up, and team collaboration.`;
  };
  const writeAiSummary = async () => {
    if (aiAttemptsRemaining <= 0) {
      setStatus("Both free AI summary attempts have been used on this device.");
      return;
    }

    setAiLoading(true);
    setStatus(`Writing your free AI summary for ${data.title || "your job title"}...`);
    try {
      let generated = "";
      try {
        const response = await fetch(`${getApiBaseUrl()}/api/suggest`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "summary",
            jobTitle: data.title,
            targetJobTitle: data.title,
            currentSummary: data.summary,
            experience: data.jobs,
            skills: data.skills,
            instruction: `Write a concise professional resume summary specifically for the job title "${data.title}". Use the candidate experience and skills, and keep it editable and ATS friendly.`,
          }),
        });

        if (response.ok) {
          const result = await response.json();
          const rawItems = Array.isArray(result.items) ? result.items : [result.summary, result.text].filter(Boolean);
          generated = rawItems.map(cleanAiSummary).find(Boolean) || "";
        }
      } catch (error) {
        console.warn("Free AI summary fallback used:", error);
      }

      update(["summary"], generated || buildFallbackSummary());
      const nextAttempts = Math.min(aiAttempts + 1, AI_SUMMARY_MAX_ATTEMPTS);
      localStorage.setItem(AI_SUMMARY_ATTEMPTS_KEY, String(nextAttempts));
      localStorage.setItem(AI_SUMMARY_USED_KEY, nextAttempts > 0 ? "1" : "0");
      setAiAttempts(nextAttempts);
      setStatus(`AI summary added for ${data.title || "your job title"}. ${AI_SUMMARY_MAX_ATTEMPTS - nextAttempts} attempt${AI_SUMMARY_MAX_ATTEMPTS - nextAttempts === 1 ? "" : "s"} left.`);
    } finally {
      setAiLoading(false);
    }
  };
  const download = async () => {
    document.activeElement?.blur();
    setBusy(true); setStatus("Preparing your PDF...");
    try {
      await document.fonts.ready;
      const canvas = await html2canvas(resumeRef.current, { scale: 2, useCORS: true, backgroundColor: "#ffffff", onclone: doc => doc.querySelector(".fb-a4")?.classList.add("fb-export") });
      const pdf = new jsPDF("p", "mm", "a4");
      const pageHeight = Math.floor(canvas.width * 297 / 210);
      for (let top = 0; top < canvas.height; top += pageHeight) {
        if (top) pdf.addPage();
        const slice = document.createElement("canvas");
        slice.width = canvas.width; slice.height = Math.min(pageHeight, canvas.height - top);
        slice.getContext("2d").drawImage(canvas, 0, top, canvas.width, slice.height, 0, 0, canvas.width, slice.height);
        pdf.addImage(slice.toDataURL("image/png"), "PNG", 0, 0, 210, slice.height * 210 / canvas.width);
      }
      await savePdfAndUploadCopy({ pdf, fileName: "free-basic-resume.pdf", templateId: "FreeBasic", downloadType: "nonAi" });
      void trackResumeDownload("nonAi"); setStatus("Your PDF is ready");
    } catch (error) { console.error(error); setStatus("Could not create the PDF. Please try again."); }
    finally { setBusy(false); }
  };
  const reset = () => {
    if (!window.confirm("Reset this resume to the example? Your saved edits will be removed.")) return;
    localStorage.removeItem(STORAGE_KEY); setData(INITIAL); setRevision(value => value + 1); setStatus("Example restored");
  };
  return <div className="fb-wrapper">
    <div className="fb-toolbar">
      <div><span className="fb-free-badge">FREE TEMPLATE</span><h1>Elegant Essentials</h1><p>Click any text to personalise your resume. Your edits save on this device.</p></div>
      <div className="fb-buttons"><button onClick={download} disabled={busy}>{busy ? "Preparing PDF..." : "Download free PDF"}</button><button onClick={() => navigate("/templates")}>Templates</button><button onClick={reset} disabled={busy}>Reset</button></div>
    </div>
    <p className="fb-status" role="status" aria-live="polite">{status || "Free to edit and download"}</p>
    <div className="fb-paper-scroll"><article key={revision} className="fb-a4" ref={resumeRef} aria-label="Editable resume">
      <Watermark show={true} />
      <header className="fb-header"><h1 {...editable(["name"], "Full name")}>{data.name}</h1><p {...editable(["title"], "Professional title")}>{data.title}</p></header>
      <section className="fb-summary">
        <div className="fb-section-title-row">
          <h2 {...editable(["summaryHeading"], "Summary heading")}>{data.summaryHeading}</h2>
          <button type="button" className="fb-ai-summary-btn" onClick={writeAiSummary} disabled={busy || aiLoading || aiAttemptsRemaining <= 0}>{aiLoading ? "Writing..." : aiAttemptsRemaining <= 0 ? "AI limit used" : `Write with AI (${aiAttemptsRemaining})`}</button>
        </div>
        <p {...editable(["summary"], "Professional summary")}>{data.summary}</p>
      </section>
      <div className="fb-body">
        <aside className="fb-sidebar">
          <section><h2 {...editable(["contactHeading"], "Contact heading")}>{data.contactHeading}</h2><p {...editable(["phone"], "Phone")}>{data.phone}</p><p {...editable(["email"], "Email")}>{data.email}</p><p {...editable(["location"], "Location")}>{data.location}</p></section>
          <section><h2 {...editable(["educationHeading"], "Education heading")}>{data.educationHeading}</h2><h3 {...editable(["degree"], "Degree")}>{data.degree}</h3><p {...editable(["university"], "University")}>{data.university}</p><p {...editable(["educationDates"], "Education dates")}>{data.educationDates}</p></section>
        </aside>
        <div className="fb-main">
          <section><h2 {...editable(["experienceHeading"], "Experience heading")}>{data.experienceHeading}</h2>
            {data.jobs.map((job, index) => <div className="fb-job" key={index}><h3 {...editable(["jobs", index, "title"], "Job title")}>{job.title}</h3><p {...editable(["jobs", index, "company"], "Company and location")}>{job.company}</p><p className="fb-dates" {...editable(["jobs", index, "dates"], "Employment dates")}>{job.dates}</p><ul>{job.bullets.map((bullet, i) => <li key={i} {...editable(["jobs", index, "bullets", i], "Responsibility")}>{bullet}</li>)}</ul></div>)}
          </section>
          <section className="fb-skills"><h2 {...editable(["skillsHeading"], "Skills heading")}>{data.skillsHeading}</h2><ul>{data.skills.map((skill, index) => <li key={index} {...editable(["skills", index], "Skill")}>{skill}</li>)}</ul></section>
        </div>
      </div>
    </article></div>
  </div>;
}
