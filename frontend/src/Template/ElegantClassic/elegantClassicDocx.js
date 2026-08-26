import {
  Document, HorizontalPositionRelativeFrom, ImageRun, Packer, Paragraph,
  VerticalPositionRelativeFrom,
} from "docx";

const C = { navy: "#1f2c3b", gold: "#d1b57a", ink: "#111827", body: "#4b5563", rule: "#e5e7eb", white: "#ffffff" };
const clean = (value) => String(value ?? "").replace(/\r/g, "").trim();
const items = (value) => Array.isArray(value) ? value.filter(Boolean) : [];

const font = (context, size, weight = 400) => { context.font = `${weight} ${size}px "Segoe UI", Arial, sans-serif`; };
const spacedWidth = (context, value, spacing) => context.measureText(value).width + Math.max(0, value.length - 1) * spacing;
const spacedText = (context, value, centerX, y, spacing) => {
  const label = clean(value).toUpperCase(); let x = centerX - spacedWidth(context, label, spacing) / 2;
  [...label].forEach((character) => { context.fillText(character, x, y); x += context.measureText(character).width + spacing; });
};
const wrap = (context, value, width) => {
  const words = clean(value).split(/\s+/).filter(Boolean); const lines = []; let line = "";
  words.forEach((word) => { const next = line ? `${line} ${word}` : word; if (line && context.measureText(next).width > width) { lines.push(line); line = word; } else line = next; });
  if (line) lines.push(line); return lines;
};
const drawLines = (context, value, x, y, width, lineHeight, maxLines = 99) => {
  const lines = wrap(context, value, width).slice(0, maxLines); lines.forEach((line, index) => context.fillText(line, x, y + index * lineHeight));
  return y + lines.length * lineHeight;
};
const sectionTitle = (context, label, x, y, sidebar = false) => {
  context.fillStyle = sidebar ? C.body : C.navy; font(context, sidebar ? 11 : 13, 700);
  const title = clean(label).toUpperCase(); let cursor = x;
  [...title].forEach((character) => { context.fillText(character, cursor, y); cursor += context.measureText(character).width + (sidebar ? 1.8 : 2.1); });
  context.fillStyle = sidebar ? C.rule : C.gold; context.fillRect(x, y + 8, sidebar ? 182 : 70, sidebar ? 1 : 2);
  return y + (sidebar ? 27 : 30);
};

const drawHeader = (context, data) => {
  context.fillStyle = C.navy; context.fillRect(0, 0, 794, 110); context.textBaseline = "alphabetic";
  context.fillStyle = C.white; font(context, 28, 700); spacedText(context, data.fullName, 397, 48, 5);
  context.fillStyle = C.gold; font(context, 12, 400); spacedText(context, data.jobTitle, 397, 77, 3);
};

const drawSidebar = (context, data) => {
  const x = 40; const width = 182; let y = 158; const contact = data.contact || {};
  y = sectionTitle(context, "CONTACT", x, y, true); font(context, 12); context.fillStyle = C.body;
  [["@", contact.email], ["Ph", contact.phone], ["Loc", contact.location], ["in", contact.linkedin]].filter(([, value]) => clean(value)).forEach(([icon, value]) => {
    context.strokeStyle = C.gold; context.lineWidth = 1; context.beginPath(); context.arc(x + 10, y - 4, 10, 0, Math.PI * 2); context.stroke();
    context.fillStyle = C.gold; font(context, 8, 600); context.textAlign = "center"; context.fillText(icon, x + 10, y - 1); context.textAlign = "left";
    context.fillStyle = C.body; font(context, 12); y = drawLines(context, value, x + 28, y, width - 28, 17, 2) + 5;
  });
  y += 8; y = sectionTitle(context, "SKILLS", x, y, true); context.fillStyle = C.body; font(context, 12);
  items(data.skills).forEach((skill) => { context.fillStyle = C.gold; context.fillText("•", x, y); context.fillStyle = C.body; y = drawLines(context, skill, x + 12, y, width - 12, 17, 2) + 4; });
  y += 8; y = sectionTitle(context, "EDUCATION", x, y, true);
  items(data.sidebarEducation).forEach((entry) => {
    context.fillStyle = C.ink; font(context, 12, 600); y = drawLines(context, entry.degree, x, y, width, 17, 2) + 3;
    context.fillStyle = C.body; font(context, 11); clean(entry.meta).split("\n").filter(Boolean).forEach((line) => { y = drawLines(context, line, x, y, width, 15, 2); }); y += 10;
  });
};

const drawExperience = (context, experience, x, y, width) => {
  items(experience).forEach((entry) => {
    context.fillStyle = C.ink; font(context, 13, 600); context.fillText(clean(entry.title), x, y);
    context.fillStyle = C.body; font(context, 12); const date = clean(entry.dates); context.textAlign = "right"; context.fillText(date, x + width, y); context.textAlign = "left";
    y += 18; context.fillText(clean(entry.company), x, y); y += 18;
    items(entry.bullets).forEach((bullet) => { context.fillText("•", x + 2, y); y = drawLines(context, bullet, x + 16, y, width - 16, 18, 3) + 3; }); y += 7;
  });
  return y;
};

const drawMain = (context, data) => {
  const x = 286; const width = 468; let y = 158;
  y = sectionTitle(context, "SUMMARY", x, y); context.fillStyle = C.body; font(context, 13); y = drawLines(context, data.summary, x, y, width, 21, 6) + 18;
  y = sectionTitle(context, "CORE COMPETENCIES", x, y); context.fillStyle = C.body; font(context, 13);
  clean(data.competencies).replace(/â€¢/g, "•").split("\n").filter(Boolean).forEach((line) => { y = drawLines(context, line, x, y, width, 20, 3); }); y += 17;
  y = sectionTitle(context, "PROFESSIONAL EXPERIENCE", x, y); y = drawExperience(context, data.experience, x, y, width) + 6;
  y = sectionTitle(context, "EDUCATION", x, y); items(data.education).forEach((entry) => {
    context.fillStyle = C.ink; font(context, 13, 600); y = drawLines(context, entry.degree, x, y, width, 18, 2) + 2;
    context.fillStyle = C.body; font(context, 12); y = drawLines(context, entry.meta, x, y, width, 17, 2) + 7;
  });
};

const renderResume = async (data) => {
  const canvas = document.createElement("canvas"); canvas.width = 1588; canvas.height = 2246;
  const context = canvas.getContext("2d"); context.scale(2, 2); context.fillStyle = C.white; context.fillRect(0, 0, 794, 1123);
  drawHeader(context, data); context.strokeStyle = C.rule; context.lineWidth = 1; context.beginPath(); context.moveTo(254, 138); context.lineTo(254, 1091); context.stroke();
  drawSidebar(context, data); drawMain(context, data);
  return new Promise((resolve) => canvas.toBlob(async (blob) => resolve(blob ? new Uint8Array(await blob.arrayBuffer()) : null), "image/png"));
};

const save = (blob, filename) => { const url = URL.createObjectURL(blob); const anchor = document.createElement("a"); anchor.href = url; anchor.download = filename; document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url); };

export const downloadElegantClassicDocx = async (data = {}) => {
  const image = await renderResume(data); const page = new Paragraph({ children: image ? [new ImageRun({ data: image, type: "png", transformation: { width: 794, height: 1123 }, floating: { horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 }, verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 }, allowOverlap: true, behindDocument: false } })] : [], spacing: { before: 0, after: 0, line: 1, lineRule: "exact" } });
  const doc = new Document({ sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 0, right: 0, bottom: 0, left: 0, header: 0, footer: 0, gutter: 0 } } }, children: [page] }] });
  const blob = await Packer.toBlob(doc); const filename = clean(data.fullName || "ElegantClassic").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, ""); save(blob, `${filename || "ElegantClassic"}-Resume.docx`);
};
