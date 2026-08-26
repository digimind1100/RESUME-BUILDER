import {
  AlignmentType, BorderStyle, Document, Footer, ImageRun, Packer, Paragraph, ShadingType,
  Table, TableCell, TableRow, TextRun, VerticalAlign, WidthType,
} from "docx";

const C = { navy: "0F172A", dark: "111827", blue: "93C5FD", pale: "BFDBFE", soft: "DBEAFE", body: "374151", muted: "6B7280", white: "FFFFFF" };
const none = Object.fromEntries(["top", "bottom", "left", "right", "insideHorizontal", "insideVertical"].map((key) => [key, { style: BorderStyle.NONE, size: 0, color: C.white }]));
const clean = (value) => String(value || "").replace(/\r/g, "").trim();
const items = (value) => Array.isArray(value) ? value.filter(Boolean) : [];
const text = (value, options = {}) => new TextRun({ text: clean(value), font: "Segoe UI", size: options.size || 19, bold: Boolean(options.bold), color: options.color || C.body, allCaps: Boolean(options.allCaps), characterSpacing: options.spacing });
const p = (children, options = {}) => new Paragraph({ children: Array.isArray(children) ? children : [children], alignment: options.alignment, bullet: options.bullet, spacing: { before: options.before || 0, after: options.after ?? 80, line: options.line || 260 } });
const title = (value, side = false) => p(text(value, { bold: true, size: side ? 17 : 20, color: side ? C.blue : C.navy, allCaps: true, spacing: 38 }), { before: side ? 115 : 145, after: side ? 75 : 85 });
const bullet = (value, side = false) => p(text(value, { size: 18, color: side ? "E5E7EB" : C.body }), { bullet: { level: 0 }, after: 60, line: 255 });

const loadBytes = async (source) => {
  if (!source) return null;
  try { const response = await fetch(source); return response.ok ? new Uint8Array(await response.arrayBuffer()) : null; }
  catch (error) { console.warn("TeacherElite image could not be loaded:", error); return null; }
};

// Rasterizing the crop makes the portrait remain circular in Word and LibreOffice.
const circlePortrait = async (source) => {
  try {
    const response = await fetch(source);
    if (!response.ok) return null;
    const bitmap = await createImageBitmap(await response.blob());
    const size = 360;
    const canvas = document.createElement("canvas");
    canvas.width = size; canvas.height = size;
    const context = canvas.getContext("2d");
    context.beginPath(); context.arc(180, 180, 165, 0, Math.PI * 2); context.fillStyle = `#${C.soft}`; context.fill();
    context.save(); context.beginPath(); context.arc(180, 180, 153, 0, Math.PI * 2); context.clip();
    const scale = Math.max(306 / bitmap.width, 306 / bitmap.height);
    const width = bitmap.width * scale; const height = bitmap.height * scale;
    context.drawImage(bitmap, (size - width) / 2, (size - height) / 2, width, height); context.restore();
    context.beginPath(); context.arc(180, 180, 154, 0, Math.PI * 2); context.lineWidth = 18; context.strokeStyle = `#${C.white}`; context.stroke(); bitmap.close();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    return blob ? new Uint8Array(await blob.arrayBuffer()) : null;
  } catch (error) { console.warn("TeacherElite circular portrait could not be created:", error); return loadBytes(source); }
};

const roundedQr = async (source) => {
  if (!source) return null;
  try {
    const response = await fetch(source);
    if (!response.ok) return null;
    const bitmap = await createImageBitmap(await response.blob());
    const size = 360;
    const inset = 24;
    const radius = 34;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext("2d");

    context.beginPath();
    context.roundRect(0, 0, size, size, radius);
    context.fillStyle = `#${C.white}`;
    context.fill();
    context.save();
    context.beginPath();
    context.roundRect(inset, inset, size - inset * 2, size - inset * 2, 18);
    context.clip();
    context.drawImage(bitmap, inset, inset, size - inset * 2, size - inset * 2);
    context.restore();
    bitmap.close();

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    return blob ? new Uint8Array(await blob.arrayBuffer()) : null;
  } catch (error) {
    console.warn("TeacherElite rounded QR code could not be created:", error);
    return loadBytes(source);
  }
};

const image = (bytes, width, height) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0 }, children: bytes ? [new ImageRun({ data: bytes, type: "png", transformation: { width, height } })] : [] });
const sideSection = (heading, values) => [title(heading, true), ...items(values).map((value) => bullet(value, true))];
const compactSection = (heading, values) => [title(heading), ...items(values).map((value) => p(text(value, { size: 18 }), { after: 60, line: 250 }))];

const experience = (job) => [
  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, borders: none, rows: [new TableRow({ children: [
    new TableCell({ width: { size: 70, type: WidthType.PERCENTAGE }, borders: none, children: [p(text(job.title, { bold: true, size: 20, color: C.navy }), { after: 20 })] }),
    new TableCell({ width: { size: 30, type: WidthType.PERCENTAGE }, borders: none, children: [p(text(job.dates, { size: 18, color: C.muted }), { alignment: AlignmentType.RIGHT, after: 20 })] }),
  ] })] }),
  p(text(job.school, { size: 18, color: C.muted }), { after: 35 }),
  ...items(job.bullets).map((value) => bullet(value)), p(text(""), { after: 40 }),
];

const save = (blob, fileName) => { const url = URL.createObjectURL(blob); const anchor = document.createElement("a"); anchor.href = url; anchor.download = fileName; document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url); };

export const downloadTeacherEliteDocx = async (data = {}) => {
  const contact = data.contact || {};
  const portrait = await circlePortrait(data.profileImage || "/images/minimalaccentprofileimage.png");
  const qr = await roundedQr(data.qrImage);
  const header = new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [6500, 2600], borders: none, rows: [new TableRow({ height: { value: 2700, rule: "atLeast" }, children: [
    new TableCell({ width: { size: 6500, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: C.pale, color: "auto" }, verticalAlign: VerticalAlign.CENTER, borders: none, margins: { top: 260, bottom: 220, left: 460, right: 180 }, children: [
      p(text(data.fullName || "EMMA ROBERTS", { bold: true, size: 44, color: C.navy, spacing: 55 }), { after: 55 }),
      p(text(data.jobTitle || "HIGH SCHOOL TEACHER", { size: 20, color: C.body, allCaps: true, spacing: 90 }), { after: 100 }),
      p(text(contact.phone, { size: 19 }), { after: 20 }), p(text(contact.email, { size: 19 }), { after: 20 }), p(text(contact.location, { size: 19 }), { after: 0 }),
    ] }),
    new TableCell({ width: { size: 2600, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: C.soft, color: "auto" }, verticalAlign: VerticalAlign.CENTER, borders: none, margins: { top: 150, bottom: 150, left: 120, right: 220 }, children: [image(portrait, 126, 126)] }),
  ] })] });

  const sidebar = [
    ...(qr ? [image(qr, 96, 96), p(text(""), { after: 80 })] : []),
    ...sideSection("CORE TEACHING SKILLS", data.skills), ...sideSection("CERTIFICATIONS", data.certifications),
    ...sideSection("LANGUAGES", data.languages), ...sideSection("ACHIEVEMENTS", data.achievements),
    ...(qr ? [p(text(""), { after: 80 }), image(qr, 96, 96)] : []),
  ];
  const main = [
    title("PROFESSIONAL SUMMARY"), p(text(data.summary, { size: 19 }), { after: 130, line: 360 }),
    title("TEACHING EXPERIENCE"), ...items(data.experience).flatMap(experience),
    new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [3000, 3000], borders: none, rows: [new TableRow({ children: [
      new TableCell({ borders: none, margins: { top: 0, bottom: 0, left: 0, right: 180 }, children: [...compactSection("EDUCATION", data.education), ...compactSection("WORKSHOPS & TRAININGS", data.trainings)] }),
      new TableCell({ borders: none, margins: { top: 0, bottom: 0, left: 180, right: 0 }, children: [...compactSection("SUBJECTS TAUGHT", data.subjects), ...compactSection("SCHOOL PROJECTS & ACTIVITIES", data.projects), ...compactSection("EXTRA ACTIVITIES", data.activities)] }),
    ] })] }),
  ];
  const body = new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [2700, 6400], borders: none, rows: [new TableRow({ height: { value: 12700, rule: "atLeast" }, children: [
    new TableCell({ width: { size: 2700, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: C.dark, color: "auto" }, verticalAlign: VerticalAlign.TOP, borders: none, margins: { top: 260, bottom: 300, left: 260, right: 220 }, children: sidebar.length ? sidebar : [p(text(""))] }),
    new TableCell({ width: { size: 6400, type: WidthType.DXA }, verticalAlign: VerticalAlign.TOP, borders: none, margins: { top: 260, bottom: 300, left: 420, right: 380 }, children: main }),
  ] })] });
  const pageTail = new Paragraph({
    children: [new TextRun({ text: "", font: "Segoe UI", size: 2 })],
    spacing: { before: 0, after: 0, line: 1, lineRule: "exact" },
  });
  const bottomEdge = new Footer({ children: [
    new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [2700, 6400], borders: none, rows: [new TableRow({ height: { value: 240, rule: "exact" }, children: [
      new TableCell({ width: { size: 2700, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: C.dark, color: "auto" }, borders: none, margins: { top: 0, bottom: 0, left: 0, right: 0 }, children: [p(text(""), { after: 0, line: 1 })] }),
      new TableCell({ width: { size: 6400, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: C.white, color: "auto" }, borders: none, margins: { top: 0, bottom: 0, left: 0, right: 0 }, children: [p(text(""), { after: 0, line: 1 })] }),
    ] })] }),
    pageTail,
  ] });
  const doc = new Document({ styles: { default: { document: { run: { font: "Segoe UI", size: 19 } } } }, sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 0, right: 0, bottom: 0, left: 0, footer: 0 } } }, footers: { default: bottomEdge }, children: [header, body, pageTail] }] });
  const blob = await Packer.toBlob(doc);
  const stem = clean(data.fullName || "TeacherElite").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
  save(blob, `${stem || "TeacherElite"}-Resume.docx`);
};
