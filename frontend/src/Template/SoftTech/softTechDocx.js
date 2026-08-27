import {
  Document, HorizontalPositionRelativeFrom, ImageRun, Packer, Paragraph,
  VerticalPositionRelativeFrom,
} from "docx";

const C = { blue: "#1a73e8", deepBlue: "#0f4fb1", white: "#ffffff", ink: "#111827", body: "#5a6170", square: "#46424b", ring: "#e5e7eb" };
const clean = (value) => String(value ?? "").replace(/\r/g, "").trim();
const list = (value) => Array.isArray(value) ? value.filter(Boolean) : [];
const font = (context, size, weight = 400) => { context.font = `${weight} ${size}px "Segoe UI", Arial, sans-serif`; };
const rounded = (context, x, y, width, height, radius) => { context.beginPath(); context.roundRect(x, y, width, height, radius); };
const loadBitmap = async (source) => { try { const response = await fetch(source); if (!response.ok) return null; return createImageBitmap(await response.blob()); } catch { return null; } };
const wrap = (context, value, width) => {
  const words = clean(value).split(/\s+/).filter(Boolean); const lines = []; let current = "";
  words.forEach((word) => { const next = current ? `${current} ${word}` : word; if (current && context.measureText(next).width > width) { lines.push(current); current = word; } else current = next; });
  if (current) lines.push(current); return lines;
};
const drawLines = (context, value, x, y, width, lineHeight, maxLines = 99) => { const lines = wrap(context, value, width).slice(0, maxLines); lines.forEach((line, index) => context.fillText(line, x, y + index * lineHeight)); return y + lines.length * lineHeight; };
const tracked = (context, value, x, y, spacing) => { [...clean(value).toUpperCase()].forEach((character) => { context.fillText(character, x, y); x += context.measureText(character).width + spacing; }); };
const coverImage = (context, bitmap, x, y, size) => {
  context.save(); context.beginPath(); context.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2); context.clip();
  if (bitmap) { const scale = Math.max(size / bitmap.width, size / bitmap.height); const width = bitmap.width * scale; const height = bitmap.height * scale; context.drawImage(bitmap, x + (size - width) / 2, y + (size - height) / 2, width, height); }
  else { context.fillStyle = C.ring; context.fillRect(x, y, size, size); }
  context.restore();
};
const heading = (context, label, x, y, color = C.ink) => { context.fillStyle = color; font(context, 12, 700); tracked(context, label, x, y, 2.25); return y + 26; };
const qrCard = async (context, source, y) => {
  const x = 18; const width = 197; const bitmap = source ? await loadBitmap(source) : null; const height = bitmap ? 197 : 54; context.fillStyle = C.deepBlue; rounded(context, x, y, width, height, 4); context.fill();
  if (bitmap) { const inset = 5; context.fillStyle = C.white; context.fillRect(x + inset, y + inset, width - inset * 2, height - inset * 2); context.drawImage(bitmap, x + inset, y + inset, width - inset * 2, height - inset * 2); bitmap.close(); }
  else { context.fillStyle = "#eef2f7"; font(context, 12); context.textAlign = "center"; context.fillText("QR CODE", x + width / 2, y + 34); context.textAlign = "left"; }
  return y + height;
};
const drawSidebar = async (context, data) => {
  const x = 18; const textWidth = 197; const topQrBottom = await qrCard(context, data.qrDataUrl, 22); let y = topQrBottom + 26;
  y = heading(context, "CONTACT", x, y, C.white); context.fillStyle = C.white; font(context, 12);
  [data.contact?.phone, data.contact?.email, data.contact?.location, data.contact?.website].filter(Boolean).forEach((value) => { y = drawLines(context, value, x, y, textWidth, 18, 2) + 8; });
  y += 12; y = heading(context, "SKILLS", x, y, C.white); font(context, 12);
  list(data.skills).forEach((value) => { context.fillStyle = C.square; context.fillRect(x + 4, y - 7, 5, 5); context.fillStyle = C.white; y = drawLines(context, value, x + 15, y, textWidth - 15, 18, 2) + 7; });
  y += 10; y = heading(context, "TECH STACK", x, y, C.white); font(context, 12);
  list(data.techStack).forEach((value) => { context.fillStyle = C.square; context.fillRect(x + 4, y - 7, 5, 5); context.fillStyle = C.white; y = drawLines(context, value, x + 15, y, textWidth - 15, 18, 2) + 7; });
  y += 10; y = heading(context, "CERTIFICATIONS", x, y, C.white); context.fillStyle = C.white; font(context, 12);
  clean(data.certifications).split("\n").filter(Boolean).forEach((value) => { y = drawLines(context, value, x, y, textWidth, 18, 2) + 1; }); await qrCard(context, data.qrDataUrl, data.qrDataUrl ? 868 : 1036);
};
const drawJob = (context, job, x, y, width) => {
  context.fillStyle = C.ink; font(context, 13, 700); context.fillText(clean(job.title), x, y); context.fillStyle = C.body; font(context, 12); context.textAlign = "right"; context.fillText(clean(job.dates), x + width, y); context.textAlign = "left";
  y += 18; context.fillText(clean(job.company), x, y); y += 20; list(job.bullets).forEach((bullet) => { context.fillText("•", x + 9, y); y = drawLines(context, bullet, x + 17, y, width - 17, 18, 2) + 10; }); return y + 5;
};
const drawMain = async (context, data) => {
  const x = 265; const width = 493; const photoSize = 110; const photoX = 648; const photoY = 27;
  context.fillStyle = C.ink; font(context, 30, 800); tracked(context, data.fullName, x, 60, 3.45); context.fillStyle = C.body; font(context, 13); tracked(context, data.jobTitle, x, 90, 3.2); context.fillStyle = C.blue; context.fillRect(x, 102, 248, 2);
  context.fillStyle = C.ring; context.beginPath(); context.arc(photoX + photoSize / 2, photoY + photoSize / 2, photoSize / 2 + 4, 0, Math.PI * 2); context.fill(); const photo = await loadBitmap(data.profileImage || "/images/minimalaccentprofileimage.png"); coverImage(context, photo, photoX, photoY, photoSize); if (photo) photo.close();
  let y = 151; y = heading(context, "ABOUT ME", x, y); context.fillStyle = C.body; font(context, 12.5); y = drawLines(context, data.about, x, y, width, 17, 4) + 32;
  y = heading(context, "EXPERIENCE", x, y); list(data.experience).forEach((job) => { y = drawJob(context, job, x, y, width); }); y += 5;
  y = heading(context, "FEATURED PROJECTS", x, y); list(data.projects).forEach((project) => { context.fillStyle = C.ink; font(context, 13, 700); y = drawLines(context, project.title, x, y, width, 18, 2); context.fillStyle = C.body; font(context, 12); y = drawLines(context, project.description, x, y, width, 18, 3) + 28; });
  y = heading(context, "TOOLS & TECHNOLOGIES", x, y); context.fillStyle = C.body; font(context, 12); y = drawLines(context, data.tools, x, y, width, 18, 3) + 34;
  y = heading(context, "ACHIEVEMENTS", x, y); context.fillStyle = C.body; font(context, 12); list(data.achievements).forEach((achievement) => { context.fillText("•", x + 9, y); y = drawLines(context, achievement, x + 17, y, width - 17, 18, 2) + 10; }); y += 15;
  y = heading(context, "EDUCATION", x, y); list(data.education).forEach((education) => { context.fillStyle = C.ink; font(context, 13, 700); y = drawLines(context, education.degree, x, y, width, 18, 2); context.fillStyle = C.body; font(context, 12); y = drawLines(context, education.meta, x, y, width, 18, 2) + 7; });
};
const renderResume = async (data) => {
  const canvas = document.createElement("canvas"); canvas.width = 1588; canvas.height = 2244; const context = canvas.getContext("2d"); context.scale(2, 2); context.fillStyle = C.white; context.fillRect(0, 0, 794, 1122); context.fillStyle = C.blue; context.fillRect(0, 0, 234, 1122); context.textBaseline = "alphabetic"; await drawSidebar(context, data); await drawMain(context, data);
  return new Promise((resolve) => canvas.toBlob(async (blob) => resolve(blob ? new Uint8Array(await blob.arrayBuffer()) : null), "image/png"));
};
const save = (blob, filename) => { const url = URL.createObjectURL(blob); const anchor = document.createElement("a"); anchor.href = url; anchor.download = filename; document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url); };
export const downloadSoftTechDocx = async (data = {}) => {
  const image = await renderResume(data); const paragraph = new Paragraph({ children: image ? [new ImageRun({ data: image, type: "png", transformation: { width: 794, height: 1122 }, floating: { horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 }, verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 }, allowOverlap: true, behindDocument: false } })] : [], spacing: { before: 0, after: 0, line: 1, lineRule: "exact" } });
  const document = new Document({ sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 0, right: 0, bottom: 0, left: 0, header: 0, footer: 0, gutter: 0 } } }, children: [paragraph] }] }); const blob = await Packer.toBlob(document); const name = clean(data.fullName || "SoftTech").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, ""); save(blob, `${name || "SoftTech"}-Resume.docx`);
};
