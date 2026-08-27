import {
  Document, HorizontalPositionRelativeFrom, ImageRun, Packer, Paragraph,
  VerticalPositionRelativeFrom,
} from "docx";

const C = { navy: "#1c4e80", navyDark: "#163d63", cyan: "#43c1d9", ink: "#111111", body: "#444444", muted: "#777777", white: "#ffffff" };
const clean = (value) => String(value ?? "").replace(/\r/g, "").trim();
const items = (value) => Array.isArray(value) ? value.filter(Boolean) : [];
const setFont = (context, size, weight = 400) => { context.font = `${weight} ${size}px "Times New Roman", Times, serif`; };
const wrap = (context, value, width) => {
  const words = clean(value).split(/\s+/).filter(Boolean); const lines = []; let line = "";
  words.forEach((word) => { const next = line ? `${line} ${word}` : word; if (line && context.measureText(next).width > width) { lines.push(line); line = word; } else line = next; });
  if (line) lines.push(line); return lines;
};
const drawLines = (context, value, x, y, width, lineHeight, maxLines = 99) => {
  const lines = wrap(context, value, width).slice(0, maxLines); lines.forEach((line, index) => context.fillText(line, x, y + index * lineHeight)); return y + lines.length * lineHeight;
};
const spacedText = (context, value, x, y, spacing) => {
  [...clean(value).toUpperCase()].forEach((character) => { context.fillText(character, x, y); x += context.measureText(character).width + spacing; });
};
const sectionTitle = (context, label, x, y, sidebar = false) => {
  context.fillStyle = sidebar ? C.white : C.navy; setFont(context, sidebar ? 12 : 14, 700); spacedText(context, label, x, y, sidebar ? 1.8 : 1.65); return y + (sidebar ? 33 : 29);
};
const loadBitmap = async (source) => {
  try { const response = await fetch(source); if (!response.ok) return null; return createImageBitmap(await response.blob()); } catch { return null; }
};

const drawProfilePhoto = async (context, source) => {
  const bitmap = await loadBitmap(source); const centerX = 127; const centerY = 100; const outerRadius = 80; const innerRadius = 75;
  context.fillStyle = C.cyan; context.beginPath(); context.arc(centerX, centerY, outerRadius, 0, Math.PI * 2); context.fill();
  context.fillStyle = C.white; context.beginPath(); context.arc(centerX, centerY, innerRadius, 0, Math.PI * 2); context.fill();
  if (!bitmap) return;
  context.save(); context.beginPath(); context.arc(centerX, centerY, innerRadius - 2, 0, Math.PI * 2); context.clip();
  const diameter = (innerRadius - 2) * 2; const scale = Math.max(diameter / bitmap.width, diameter / bitmap.height); const width = bitmap.width * scale; const height = bitmap.height * scale;
  context.drawImage(bitmap, centerX - width / 2, centerY - height / 2, width, height); context.restore(); bitmap.close();
};

const drawSidebar = async (context, data) => {
  await drawProfilePhoto(context, data.profileImage || "/images/medicalelitesprofileimage.png");
  context.textAlign = "center"; context.fillStyle = C.white; setFont(context, 20, 800); context.fillText(clean(data.fullName).toUpperCase(), 127, 237);
  setFont(context, 12, 400); context.fillText(clean(data.jobTitle).toUpperCase(), 127, 259); context.textAlign = "left";
  const x = 24; const width = 206; let y = 305; y = sectionTitle(context, "CONTACT", x, y, true);
  const contact = data.contact || {}; setFont(context, 12); [["PHONE", contact.phone], ["MAIL", contact.email], ["LOC", contact.location], ["WEB", contact.website]].filter(([, value]) => clean(value)).forEach(([label, value]) => {
    context.fillStyle = C.cyan; setFont(context, 10); context.fillText(label, x, y); context.fillStyle = C.white; setFont(context, 12); y = drawLines(context, value, x + 42, y, width - 42, 17, 2) + 7;
  });
  y += 14; y = sectionTitle(context, "SPECIALTIES", x, y, true); context.fillStyle = C.white; setFont(context, 12);
  items(data.specialties).forEach((value) => { y = drawLines(context, value, x, y, width, 17, 2) + 7; });
  y += 14; y = sectionTitle(context, "CERTIFICATIONS", x, y, true); context.fillStyle = C.white; setFont(context, 12);
  items(data.certifications).forEach((value) => { y = drawLines(context, value, x, y, width, 17, 2) + 7; });
  y += 14; y = sectionTitle(context, "MEMBERSHIPS", x, y, true); context.fillStyle = C.white; setFont(context, 12);
  items(data.memberships).forEach((value) => { y = drawLines(context, value, x, y, width, 17, 2) + 8; });
};

const drawJob = (context, entry, x, y, width) => {
  context.fillStyle = C.ink; setFont(context, 18, 700); context.fillText(clean(entry.title), x, y); context.textAlign = "right";
  const dateLines = /present/i.test(clean(entry.dates)) ? clean(entry.dates).replace(/\s+Present$/i, "\nPresent").split("\n") : [clean(entry.dates)];
  dateLines.forEach((line, index) => context.fillText(line, x + width, y + index * 18)); context.textAlign = "left";
  y += 29; context.fillStyle = C.muted; setFont(context, 12); context.fillText(clean(entry.location), x, y); y += 23; context.fillStyle = C.body; setFont(context, 12.5);
  items(entry.bullets).forEach((bullet) => { context.fillText("•", x + 10, y); y = drawLines(context, bullet, x + 20, y, width - 20, 19, 2) + 10; }); return y + 6;
};

const drawMain = (context, data) => {
  const x = 294; const width = 460; let y = 53; y = sectionTitle(context, "SUMMARY", x, y); context.fillStyle = C.body; setFont(context, 13); y = drawLines(context, data.summary, x, y, width, 21, 6) + 31;
  y = sectionTitle(context, "EXPERIENCE", x, y); items(data.experience).forEach((entry) => { y = drawJob(context, entry, x, y, width); }); y += 4;
  y = sectionTitle(context, "RESEARCH & PUBLICATIONS", x, y); context.fillStyle = C.body; setFont(context, 12.5);
  items(data.research).forEach((entry) => { context.fillText("•", x + 10, y); y = drawLines(context, entry, x + 20, y, width - 20, 19, 2) + 10; }); y += 17;
  y = sectionTitle(context, "EDUCATION", x, y); items(data.education).forEach((entry) => {
    context.fillStyle = C.ink; setFont(context, 14, 700); y = drawLines(context, entry.degree, x, y, width, 18, 2);
    context.fillStyle = C.muted; setFont(context, 12); y = drawLines(context, entry.meta, x, y, width, 17, 2) + 2;
  });
};

const renderResume = async (data) => {
  const canvas = document.createElement("canvas"); canvas.width = 1588; canvas.height = 2244; const context = canvas.getContext("2d"); context.scale(2, 2);
  context.fillStyle = C.white; context.fillRect(0, 0, 794, 1122); const gradient = context.createLinearGradient(0, 0, 0, 1122); gradient.addColorStop(0, C.navy); gradient.addColorStop(1, C.navyDark); context.fillStyle = gradient; context.fillRect(0, 0, 254, 1122);
  context.textBaseline = "alphabetic"; await drawSidebar(context, data); drawMain(context, data);
  return new Promise((resolve) => canvas.toBlob(async (blob) => resolve(blob ? new Uint8Array(await blob.arrayBuffer()) : null), "image/png"));
};
const save = (blob, filename) => { const url = URL.createObjectURL(blob); const anchor = document.createElement("a"); anchor.href = url; anchor.download = filename; document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url); };

export const downloadMedicalEliteDocx = async (data = {}) => {
  const image = await renderResume(data); const page = new Paragraph({ children: image ? [new ImageRun({ data: image, type: "png", transformation: { width: 794, height: 1122 }, floating: { horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 }, verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 }, allowOverlap: true, behindDocument: false } })] : [], spacing: { before: 0, after: 0, line: 1, lineRule: "exact" } });
  const doc = new Document({ sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 0, right: 0, bottom: 0, left: 0, header: 0, footer: 0, gutter: 0 } } }, children: [page] }] });
  const blob = await Packer.toBlob(doc); const filename = clean(data.fullName || "MedicalElite").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, ""); save(blob, `${filename || "MedicalElite"}-Resume.docx`);
};
