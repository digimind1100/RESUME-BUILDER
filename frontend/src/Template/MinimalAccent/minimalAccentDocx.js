import {
  AlignmentType, BorderStyle, Document, HorizontalPositionRelativeFrom, ImageRun,
  Packer, Paragraph, ShadingType, Table, TableCell, TableRow, TextRun,
  VerticalAlign, VerticalPositionRelativeFrom, WidthType,
} from "docx";

const C = { blue: "0E6BA8", pale: "BFDBFE", navy: "0B1727", body: "4B5563", muted: "6B7280", white: "FFFFFF", card: "F7FAFC" };
const noBorders = Object.fromEntries(["top", "bottom", "left", "right", "insideHorizontal", "insideVertical"].map((key) => [key, { style: BorderStyle.NONE, size: 0, color: C.white }]));
const clean = (value) => String(value || "").replace(/\r/g, "").trim();
const list = (value) => Array.isArray(value) ? value.filter(Boolean) : [];
const run = (value, options = {}) => new TextRun({ text: clean(value), font: "Segoe UI", size: options.size || 19, bold: Boolean(options.bold), color: options.color || C.body, allCaps: Boolean(options.allCaps), characterSpacing: options.spacing });
const p = (children, options = {}) => new Paragraph({ children: Array.isArray(children) ? children : [children], alignment: options.alignment, spacing: { before: options.before || 0, after: options.after ?? 75, line: options.line || 270 } });
const heading = (value, side = false) => p(run(value, { bold: true, size: side ? 18 : 20, color: side ? C.pale : C.navy, allCaps: true, spacing: 45 }), { before: side ? 170 : 120, after: 100 });

const bytesFromCanvas = (canvas) => new Promise((resolve) => canvas.toBlob(async (blob) => resolve(blob ? new Uint8Array(await blob.arrayBuffer()) : null), "image/png"));
const loadBitmap = async (source) => { try { const response = await fetch(source); return response.ok ? createImageBitmap(await response.blob()) : null; } catch { return null; } };

const circularPhoto = async (source) => {
  const bitmap = await loadBitmap(source); if (!bitmap) return null;
  const canvas = document.createElement("canvas"); canvas.width = 400; canvas.height = 400;
  const context = canvas.getContext("2d"); context.beginPath(); context.arc(200, 200, 196, 0, Math.PI * 2); context.fillStyle = `#${C.white}`; context.fill();
  context.save(); context.beginPath(); context.arc(200, 200, 184, 0, Math.PI * 2); context.clip();
  const scale = Math.max(368 / bitmap.width, 368 / bitmap.height); const width = bitmap.width * scale; const height = bitmap.height * scale;
  context.drawImage(bitmap, 200 - width / 2, 200 - height / 2, width, height); context.restore(); bitmap.close();
  return bytesFromCanvas(canvas);
};

const pageBackdrop = async () => {
  const canvas = document.createElement("canvas"); canvas.width = 1588; canvas.height = 2246;
  const context = canvas.getContext("2d"); context.scale(2, 2); context.fillStyle = `#${C.white}`; context.fillRect(0, 0, 794, 1123);
  context.fillStyle = `#${C.blue}`; context.fillRect(0, 0, 254, 1123); return bytesFromCanvas(canvas);
};

const contactCard = async (contact = {}) => {
  const canvas = document.createElement("canvas"); canvas.width = 440; canvas.height = 250;
  const context = canvas.getContext("2d"); context.scale(2, 2); context.beginPath(); context.roundRect(0, 0, 220, 125, 8);
  context.fillStyle = "rgba(255,255,255,0.10)"; context.fill(); context.fillStyle = "#ffffff"; context.font = "12px 'Segoe UI', Arial";
  [contact.address, contact.city, contact.phone, contact.email].filter(Boolean).forEach((line, index) => context.fillText(clean(line), 14, 25 + index * 25));
  return bytesFromCanvas(canvas);
};

const wrap = (context, value, maxWidth) => { const words = clean(value).split(/\s+/); const lines = []; let line = ""; words.forEach((word) => { const next = line ? `${line} ${word}` : word; if (line && context.measureText(next).width > maxWidth) { lines.push(line); line = word; } else line = next; }); if (line) lines.push(line); return lines; };
const timelineCard = async (item, isLast = false) => {
  const canvas = document.createElement("canvas"); canvas.width = 1000; canvas.height = 250;
  const context = canvas.getContext("2d"); context.scale(2, 2);
  context.save(); context.translate(20, 15); context.rotate(Math.PI / 4); context.fillStyle = `#${C.blue}`; context.fillRect(-5, -5, 10, 10); context.restore();
  context.fillStyle = `#${C.blue}`; context.fillRect(19, 28, 2, isLast ? 45 : 95);
  context.fillStyle = "rgba(14,107,168,0.035)"; context.beginPath(); context.roundRect(40, 0, 460, 120, 10); context.fill();
  context.fillStyle = "rgba(14,107,168,0.35)"; context.fillRect(40, 0, 3, 120);
  context.fillStyle = "#111827"; context.font = "700 13px 'Segoe UI', Arial";
  const title = item.duration ? `${clean(item.title || item.degree)} – (${clean(item.duration)})` : clean(item.title || item.degree); context.fillText(title, 55, 25);
  context.fillStyle = `#${C.blue}`; context.font = "600 12px 'Segoe UI', Arial"; context.fillText(clean(item.company || item.school), 55, 50);
  context.fillStyle = `#${C.body}`; context.font = "13px 'Segoe UI', Arial";
  wrap(context, item.description, 425).slice(0, 3).forEach((line, index) => context.fillText(line, 55, 76 + index * 20));
  return { data: await bytesFromCanvas(canvas), width: 455, height: 114 };
};

const imageP = (data, width, height, after = 0) => p(data ? new ImageRun({ data, type: "png", transformation: { width, height } }) : run(""), { alignment: AlignmentType.CENTER, after });
const skillBar = (skill, index) => [p(run(skill, { size: 17, color: C.white }), { after: 40 }), new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, borders: noBorders, rows: [new TableRow({ height: { value: 70, rule: "exact" }, children: [
  new TableCell({ width: { size: 90 - index * 10, type: WidthType.PERCENTAGE }, shading: { type: ShadingType.CLEAR, fill: C.white }, borders: noBorders, children: [p(run(""), { after: 0, line: 1 })] }),
  new TableCell({ width: { size: 10 + index * 10, type: WidthType.PERCENTAGE }, shading: { type: ShadingType.CLEAR, fill: "245A7E" }, borders: noBorders, children: [p(run(""), { after: 0, line: 1 })] }),
] })] }), p(run(""), { after: 85, line: 1 })];

const save = (blob, name) => { const url = URL.createObjectURL(blob); const anchor = document.createElement("a"); anchor.href = url; anchor.download = name; document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url); };

export const downloadMinimalAccentDocx = async (data = {}) => {
  const [photo, backdrop, contact, experience, education] = await Promise.all([
    circularPhoto(data.profileImage || "/images/minimalaccentprofileimage.png"), pageBackdrop(), contactCard(data.contact),
    Promise.all(list(data.experience).map((item, index, values) => timelineCard(item, index === values.length - 1))),
    Promise.all(list(data.education).map((item, index, values) => timelineCard(item, index === values.length - 1))),
  ]);
  const background = new Paragraph({ children: backdrop ? [new ImageRun({ data: backdrop, type: "png", transformation: { width: 794, height: 1123 }, floating: { horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 }, verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 }, behindDocument: true, allowOverlap: true } })] : [], spacing: { before: 0, after: 0, line: 1, lineRule: "exact" } });
  const sidebar = [imageP(photo, 170, 170, 210), imageP(contact, 205, 116, 220), heading("SKILLS", true), ...list(data.skills).flatMap(skillBar), heading("REFERENCES", true)];
  list(data.references).forEach((reference) => sidebar.push(p(run(reference.name, { bold: true, size: 18, color: C.white }), { after: 30 }), p(run(reference.title, { size: 16, color: C.white }), { after: 20 }), p(run(reference.contact, { size: 16, color: C.white }), { after: 100 })));
  const main = [p(run(data.fullName, { bold: true, size: 38, color: C.navy, allCaps: true, spacing: 70 }), { alignment: AlignmentType.CENTER, after: 55 }), p(run(data.jobTitle, { size: 19, color: C.muted, allCaps: true, spacing: 70 }), { alignment: AlignmentType.CENTER, after: 45 }), new Table({ width: { size: 14, type: WidthType.PERCENTAGE }, borders: noBorders, rows: [new TableRow({ height: { value: 45, rule: "exact" }, children: [new TableCell({ shading: { type: ShadingType.CLEAR, fill: C.blue }, borders: noBorders, children: [p(run(""), { after: 0, line: 1 })] })] })] }), p(run(""), { after: 170 }), heading("PROFILE"), p(run(data.profile, { size: 19 }), { after: 220, line: 320 }), heading("EXPERIENCE"), ...experience.map((card) => imageP(card.data, card.width, card.height, 20)), heading("EDUCATION"), ...education.map((card) => imageP(card.data, card.width, card.height, 20))];
  const layout = new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [2900, 6200], borders: noBorders, rows: [new TableRow({ children: [new TableCell({ width: { size: 32, type: WidthType.PERCENTAGE }, shading: { type: ShadingType.CLEAR, fill: C.blue }, borders: noBorders, margins: { top: 520, bottom: 400, left: 340, right: 340 }, verticalAlign: VerticalAlign.TOP, children: sidebar }), new TableCell({ width: { size: 68, type: WidthType.PERCENTAGE }, shading: { type: ShadingType.CLEAR, fill: C.white }, borders: noBorders, margins: { top: 520, bottom: 400, left: 600, right: 600 }, verticalAlign: VerticalAlign.TOP, children: main })] })] });
  const doc = new Document({ styles: { default: { document: { run: { font: "Segoe UI", size: 19 } } } }, sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 0, right: 0, bottom: 0, left: 0, header: 0, footer: 0, gutter: 0 } } }, children: [background, layout] }] });
  const blob = await Packer.toBlob(doc); const stem = clean(data.fullName || "MinimalAccent").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, ""); save(blob, `${stem || "MinimalAccent"}-Resume.docx`);
};
