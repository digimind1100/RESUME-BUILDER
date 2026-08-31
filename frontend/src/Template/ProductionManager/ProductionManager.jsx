import React, { useEffect, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import TemplateLayout from "../TemplateLayout";
import useResumeTemplate from "../../hooks/useResumeTemplate";
import { useAuth } from "../../context/AuthContext";
import { savePdfAndUploadCopy } from "../../services/resumePdfCopyService";
import "./ProductionManager.css";
import "./ProductionManagerReadable.css";

const defaultData = {
  fullName: "MIKE RICHERD",
  jobTitle: "PROFESSIONAL TITLE",
  profile: "Senior production leader with extensive experience directing high-volume manufacturing, improving operational efficiency, and building high-performing teams. Recognized for a practical, data-led approach to quality, safety, cost control, and continuous improvement.",
  contact: { phone: "+000 123 456 789", email: "info@example.com", website: "www.yourwebsite.com", location: "New York, USA" },
  education: [
    { years: "2014 - 2018", degree: "DEGREE TO MAJOR", school: "University Name, Location" },
    { years: "2010 - 2014", degree: "OTHER MAJOR DEGREE", school: "University Name, Location" },
  ],
  skills: ["PRODUCTION", "Public Relations", "Resource Management", "Team Leadership", "Social Media Marketing", "Content Creation", "Budgeting and Planning", "Safety Policies", "IT Applications"],
  achievements: [{ years: "2019", title: "AWARD / ACHIEVEMENT", detail: "Add company name / location" }, { years: "2016", title: "LEADERSHIP AWARD", detail: "Add company name / location" }],
  experience: [
    { title: "JOB POSITION HERE", company: "Company Name | 2022 - Present", bullets: ["Directed daily production schedules, staffing, and resource allocation across a fast-paced operation.", "Introduced lean workflows that improved output while maintaining safety and quality standards.", "Partnered with maintenance and quality teams to reduce downtime and resolve recurring issues.", "Prepared performance reports and coached supervisors against clear operational targets."] },
    { title: "JOB POSITION HERE", company: "Company Name | 2018 - 2022", bullets: ["Led shift teams and coordinated production planning to meet customer delivery requirements.", "Monitored material usage, labor efficiency, and quality performance throughout each run.", "Standardized handovers and work instructions to improve consistency between shifts."] },
    { title: "JOB POSITION HERE", company: "Company Name | 2015 - 2018", bullets: ["Supported production operations, daily reporting, and continuous improvement activities.", "Trained new team members in standard work, safety procedures, and quality checks.", "Worked with cross-functional teams to address bottlenecks and improve throughput."] },
  ],
};

const Field = ({ value, onChange, className }) => <input className={className} value={value || ""} onChange={(e) => onChange(e.target.value)} />;
const Area = ({ value, onChange, className }) => <textarea className={className} value={value || ""} onChange={(e) => onChange(e.target.value)} rows="1" />;

export default function ProductionManager() {
  const busy = useRef(false);
  const { isAuthenticated } = useAuth();
  const { resumeData, setResumeData, handleChange, handleContactChange, handleSaveResume, checkPaymentStatus, loadResume } = useResumeTemplate("ProductionManager", defaultData);
  const data = { ...defaultData, ...resumeData, contact: { ...defaultData.contact, ...(resumeData.contact || {}) }, education: resumeData.education || defaultData.education, skills: resumeData.skills || defaultData.skills, achievements: resumeData.achievements || defaultData.achievements, experience: resumeData.experience || defaultData.experience };

  useEffect(() => { if (isAuthenticated) setTimeout(loadResume, 500); }, [isAuthenticated]);
  useEffect(() => { window.addEventListener("userLoggedIn", loadResume); return () => window.removeEventListener("userLoggedIn", loadResume); }, []);

  const update = (section, index, field, value) => {
    const list = [...data[section]];
    list[index] = field ? { ...list[index], [field]: value } : value;
    setResumeData({ ...resumeData, [section]: list });
  };
  const updateBullet = (jobIndex, bulletIndex, value) => {
    const list = [...data.experience];
    const bullets = [...list[jobIndex].bullets]; bullets[bulletIndex] = value;
    list[jobIndex] = { ...list[jobIndex], bullets };
    setResumeData({ ...resumeData, experience: list });
  };
  const reset = () => { localStorage.removeItem("ProductionManager_resumeData"); setResumeData(defaultData); };
  const replaceFieldsForPdf = (original, clone) => {
    const originalFields = original.querySelectorAll("input,textarea");
    clone.querySelectorAll("input,textarea").forEach((field, index) => {
      const source = originalFields[index];
      const computed = window.getComputedStyle(source);
      const text = document.createElement("div");
      text.className = field.className;
      text.textContent = field.value || "";
      Object.assign(text.style, {
        boxSizing: "border-box",
        display: computed.display,
        width: computed.width,
        height: computed.height,
        minHeight: computed.minHeight,
        margin: computed.margin,
        padding: computed.padding,
        border: "none",
        background: "transparent",
        color: computed.color,
        fontFamily: computed.fontFamily,
        fontSize: computed.fontSize,
        fontStyle: computed.fontStyle,
        fontWeight: computed.fontWeight,
        letterSpacing: computed.letterSpacing,
        lineHeight: computed.lineHeight,
        textAlign: computed.textAlign,
        textTransform: computed.textTransform,
        whiteSpace: field.tagName === "TEXTAREA" ? "pre-wrap" : "normal",
        overflowWrap: "break-word",
        overflow: "hidden",
      });
      field.replaceWith(text);
    });
  };
  const download = async () => {
    if (busy.current) return; busy.current = true; let host;
    try {
      const original = document.querySelector(".pm-a4");
      const clone = original.cloneNode(true);
      replaceFieldsForPdf(original, clone);
      host = document.createElement("div"); Object.assign(host.style, { position: "fixed", left: "-99999px", top: "0", width: "794px", height: "1122px" });
      Object.assign(clone.style, { width: "794px", minWidth: "794px", height: "1122px", minHeight: "1122px", transform: "none", margin: "0", boxShadow: "none" }); host.appendChild(clone); document.body.appendChild(host);
      const canvas = await html2canvas(clone, { scale: 2, useCORS: true, backgroundColor: "#f1f2f3", width: 794, height: 1122 });
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true }); pdf.addImage(canvas.toDataURL("image/jpeg", .98), "JPEG", 0, 0, 210, 297);
      await savePdfAndUploadCopy({ pdf, fileName: "Production-Manager-resume.pdf", templateId: "ProductionManager", downloadType: "nonAi" });
    } finally { if (host) host.remove(); busy.current = false; }
  };

  return <TemplateLayout templateId="ProductionManager" handleSaveResume={handleSaveResume} resumeData={resumeData} setResumeData={setResumeData} checkPaymentStatus={checkPaymentStatus} onReset={reset} onLoadResume={loadResume} onDownloadPDF={download}>
    <div className="pm-wrapper"><div className="resume-mobile-wrap pm-preview"><section className="resume-a4 pm-a4" aria-label="Production manager resume">
      <div className="pm-topline"><span>RESUME</span></div>
      <header className="pm-header"><div><Field className="pm-name" value={data.fullName} onChange={(v) => handleChange("fullName", v)} /><Field className="pm-role" value={data.jobTitle} onChange={(v) => handleChange("jobTitle", v)} /></div><div className="pm-contact">
        {[["phone","⌕"],["email","✉"],["website","◆"],["location","⌖"]].map(([key, icon]) => <label key={key}><b>{icon}</b><Field value={data.contact[key]} onChange={(v) => handleContactChange(key, v)} /></label>)}
      </div></header>
      <div className="pm-body"><aside>
        <section><h2>EDUCATION</h2>{data.education.map((x,i)=><article className="pm-edu" key={i}><Field value={x.years} onChange={v=>update("education",i,"years",v)} /><Field className="strong" value={x.degree} onChange={v=>update("education",i,"degree",v)} /><Field value={x.school} onChange={v=>update("education",i,"school",v)} /></article>)}</section>
        <section><h2>SKILLS</h2><ul>{data.skills.map((x,i)=><li key={i}><Field value={x} onChange={v=>update("skills",i,null,v)} /></li>)}</ul></section>
        <section><h2>ACHIEVEMENT</h2>{data.achievements.map((x,i)=><article className="pm-ach" key={i}><Field value={x.years} onChange={v=>update("achievements",i,"years",v)} /><Field className="strong" value={x.title} onChange={v=>update("achievements",i,"title",v)} /><Field value={x.detail} onChange={v=>update("achievements",i,"detail",v)} /></article>)}</section>
      </aside><main><section><h2>PROFILE</h2><Area className="pm-profile" value={data.profile} onChange={v=>handleChange("profile",v)} /></section><section><h2>WORK EXPERIENCE</h2>{data.experience.map((x,i)=><article className="pm-job" key={i}><Field className="strong" value={x.title} onChange={v=>update("experience",i,"title",v)} /><Field className="pm-company" value={x.company} onChange={v=>update("experience",i,"company",v)} /><ul>{x.bullets.map((b,j)=><li key={j}><Area value={b} onChange={v=>updateBullet(i,j,v)} /></li>)}</ul></article>)}</section></main></div>
    </section></div></div>
  </TemplateLayout>;
}
