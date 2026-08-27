import {
  Document, HorizontalPositionRelativeFrom, ImageRun, Packer, Paragraph,
  VerticalPositionRelativeFrom,
} from "docx";

const C = { navy: "#162436", card: "#111827", white: "#f9fafb", ink: "#111827", body: "#4b5563", muted: "#9ca3af", square: "#5b5563" };
const clean = (value) => String(value ?? "").replace(/\r/g, "").trim();
const items = (value) => Array.isArray(value) ? value.filter(Boolean) : [];
const setFont = (context, size, weight = 400) => { context.font = `${weight} ${size}px "Segoe UI", Arial, sans-serif`; };
const roundRect = (context, x, y, width, height, radius) => { context.beginPath(); context.roundRect(x, y, width, height, radius); };
const wrap = (context, value, width) => {
  const words = clean(value).split(/\s+/).filter(Boolean); const lines = []; let line = "";
  words.forEach((word) => { const next = line ? `${line} ${word}` : word; if (line && context.measureText(next).width > width) { lines.push(line); line = word; } else line = next; });
  if (line) lines.push(line); return lines;
};
const drawLines = (context, value, x, y, width, lineHeight, maxLines = 99) => { const lines = wrap(context, value, width).slice(0, maxLines); lines.forEach((line, index) => context.fillText(line, x, y + index * lineHeight)); return y + lines.length * lineHeight; };
const spacedText = (context, value, x, y, spacing) => { [...clean(value).toUpperCase()].forEach((character) => { context.fillText(character, x, y); x += context.measureText(character).width + spacing; }); };
const loadBitmap = async (source) => { try { const response = await fetch(source); if (!response.ok) return null; return createImageBitmap(await response.blob()); } catch { return null; } };

const drawCoverImage = (context, bitmap, x, y, width, height, radius) => {
  if (!bitmap) { context.fillStyle = "#e5e7eb"; roundRect(context, x, y, width, height, radius); context.fill(); return; }
  context.save(); roundRect(context, x, y, width, height, radius); context.clip(); const scale = Math.max(width / bitmap.width, height / bitmap.height); const imageWidth = bitmap.width * scale; const imageHeight = bitmap.height * scale;
  context.drawImage(bitmap, x + (width - imageWidth) / 2, y + (height - imageHeight) / 2, imageWidth, imageHeight); context.restore();
};
const sideHeading = (context, label, x, y) => { context.fillStyle = C.white; setFont(context, 11, 700); spacedText(context, label, x, y, 2.2); return y + 29; };
const mainHeading = (context, label, x, y) => { context.fillStyle = C.ink; setFont(context, 13, 700); spacedText(context, label, x, y, 2.25); return y + 27; };

const drawQrCard = async (context, source) => {
  const bitmap = source ? await loadBitmap(source) : null;
  const x = 24; const y = 206; const width = 174; const height = bitmap ? 174 : 64; context.fillStyle = C.card; roundRect(context, x, y, width, height, 4); context.fill();
  if (bitmap) { drawCoverImage(context, bitmap, x + 6, y + 6, width - 12, width - 12, 0); bitmap.close(); }
  else { context.fillStyle = "#e5e7eb"; setFont(context, 12); context.textAlign = "center"; context.fillText("QR CODE", x + width / 2, y + 38); context.textAlign = "left"; }
  return y + height + 8;
};

const drawSidebar = async (context, data) => {
  const photo = await loadBitmap(data.profileImage || "/images/engineereliteprofileimage.png"); drawCoverImage(context, photo, 31, 28, 160, 160, 4); if (photo) photo.close(); const engineerIdY = await drawQrCard(context, data.qrDataUrl);
  context.fillStyle = C.card; roundRect(context, 24, engineerIdY, 174, 42, 4); context.fill(); context.fillStyle = C.muted; setFont(context, 9); spacedText(context, "ENGINEER ID", 34, engineerIdY + 17, 1.6);
  context.fillStyle = C.white; setFont(context, 12, 600); spacedText(context, data.info?.engineerId || "ENG-XXXX-XXX", 34, engineerIdY + 33, 0.75);
  const x = 24; const width = 174; let y = engineerIdY + 73; y = sideHeading(context, "SKILLS", x, y); setFont(context, 12); context.fillStyle = C.white;
  items(data.skills).forEach((value) => { context.fillStyle = C.square; context.fillRect(x + 3, y - 8, 6, 6); context.fillStyle = C.white; y = drawLines(context, value, x + 16, y, width - 16, 19, 2) + 6; });
  y += 7; y = sideHeading(context, "TOOLS", x, y); setFont(context, 12); items(data.tools).forEach((value) => { context.fillStyle = C.square; context.fillRect(x + 3, y - 8, 6, 6); context.fillStyle = C.white; y = drawLines(context, value, x + 16, y, width - 16, 19, 2) + 6; });
  y += 7; y = sideHeading(context, "CERTIFICATIONS", x, y); context.fillStyle = C.white; setFont(context, 12); clean(data.certifications).split("\n").filter(Boolean).forEach((line) => { y = drawLines(context, line, x, y, width, 19, 2) + 2; });
};

const drawJob = (context, entry, x, y, width) => {
  context.fillStyle = C.ink; setFont(context, 13, 700); context.fillText(clean(entry.title), x, y); context.fillStyle = C.body; setFont(context, 12); context.textAlign = "right"; context.fillText(clean(entry.dates), x + width, y); context.textAlign = "left";
  y += 19; context.fillText(clean(entry.company), x, y); y += 21; items(entry.bullets).forEach((bullet) => { context.fillText("•", x + 10, y); y = drawLines(context, bullet, x + 20, y, width - 20, 18, 2) + 11; }); return y + 7;
};

const drawMain = (context, data) => {
  const x = 262; const width = 492; context.fillStyle = C.ink; setFont(context, 30, 800); spacedText(context, data.fullName, x, 64, 3.6); context.fillStyle = C.body; setFont(context, 13); spacedText(context, data.jobTitle, x, 92, 3.25);
  context.fillStyle = "#1e293b"; context.fillRect(x, 104, width, 2); let y = 139; y = mainHeading(context, "SUMMARY", x, y); context.fillStyle = C.body; setFont(context, 13); y = drawLines(context, data.summary, x, y, width, 21, 6) + 44;
  y = mainHeading(context, "EXPERIENCE", x, y); items(data.experience).forEach((entry) => { y = drawJob(context, entry, x, y, width); }); y += 4;
  y = mainHeading(context, "PROJECTS", x, y); items(data.projects).forEach((entry) => { context.fillStyle = C.ink; setFont(context, 13, 700); context.fillText(clean(entry.title), x, y); context.fillStyle = C.body; setFont(context, 12); context.textAlign = "right"; context.fillText(clean(entry.year), x + width, y); context.textAlign = "left"; y += 19; y = drawLines(context, entry.description, x, y, width, 20, 3) + 38; });
  y = mainHeading(context, "EDUCATION", x, y); items(data.education).forEach((entry) => { context.fillStyle = C.ink; setFont(context, 13, 700); y = drawLines(context, entry.degree, x, y, width, 18, 2); context.fillStyle = C.body; setFont(context, 12); y = drawLines(context, entry.meta, x, y, width, 18, 2) + 7; });
};

const renderResume = async (data) => {
  const canvas = document.createElement("canvas"); canvas.width = 1588; canvas.height = 2244; const context = canvas.getContext("2d"); context.scale(2, 2); context.fillStyle = "#ffffff"; context.fillRect(0, 0, 794, 1122); context.fillStyle = C.navy; context.fillRect(0, 0, 222, 1122); context.textBaseline = "alphabetic";
  await drawSidebar(context, data); drawMain(context, data); return new Promise((resolve) => canvas.toBlob(async (blob) => resolve(blob ? new Uint8Array(await blob.arrayBuffer()) : null), "image/png"));
};
const save = (blob, filename) => { const url = URL.createObjectURL(blob); const anchor = document.createElement("a"); anchor.href = url; anchor.download = filename; document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url); };

export const downloadEngineerEliteDocx = async (data = {}) => {
  const image = await renderResume(data); const page = new Paragraph({ children: image ? [new ImageRun({ data: image, type: "png", transformation: { width: 794, height: 1122 }, floating: { horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 }, verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 }, allowOverlap: true, behindDocument: false } })] : [], spacing: { before: 0, after: 0, line: 1, lineRule: "exact" } });
  const doc = new Document({ sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 0, right: 0, bottom: 0, left: 0, header: 0, footer: 0, gutter: 0 } } }, children: [page] }] });
  const blob = await Packer.toBlob(doc); const filename = clean(data.fullName || "EngineerElite").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, ""); save(blob, `${filename || "EngineerElite"}-Resume.docx`);
};
