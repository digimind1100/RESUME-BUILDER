import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { savePdfAndUploadCopy } from "../../services/resumePdfCopyService";
import { trackResumeDownload } from "../../services/statsService";
import Watermark from "../../components/Watermark";
import "./FreeBasic.css";

const STORAGE_KEY = "FreeBasic-v2";
const INITIAL = {
  name: "Ahmed Khan", title: "Customer Support Specialist",
  phone: "+92 300 1234567", email: "ahmed.khan@example.com", location: "Karachi, Pakistan",
  degree: "Bachelor of Business Administration", university: "University of Karachi", educationDates: "2018 - 2022",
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
  const [status, setStatus] = useState("");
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
      <Watermark show={true} text="DigiMind" />
      <header className="fb-header"><h1 {...editable(["name"], "Full name")}>{data.name}</h1><p {...editable(["title"], "Professional title")}>{data.title}</p></header>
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
