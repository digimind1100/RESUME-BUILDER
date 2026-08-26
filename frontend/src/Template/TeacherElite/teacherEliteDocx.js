import {
  AlignmentType, BorderStyle, Document, HorizontalPositionRelativeFrom, ImageRun,
  Packer, Paragraph, ShadingType, Table, TableCell, TableRow, TextRun,
  VerticalAlign, VerticalPositionRelativeFrom, WidthType,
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

const spacedText = (context, value, x, y, spacing) => {
  let cursor = x;
  for (const character of clean(value)) {
    context.fillText(character, cursor, y);
    cursor += context.measureText(character).width + spacing;
  }
};

// The decorative React header uses gradients and overlapping circles that Word
// tables cannot reproduce. A high-resolution banner preserves that design exactly.
const headerBanner = async (data, source) => {
  try {
    const response = await fetch(source);
    const bitmap = response.ok ? await createImageBitmap(await response.blob()) : null;
    const canvas = document.createElement("canvas");
    canvas.width = 1588;
    canvas.height = 360;
    const context = canvas.getContext("2d");
    context.scale(2, 2);

    const gradient = context.createLinearGradient(0, 0, 794, 0);
    gradient.addColorStop(0, "#dbeafe");
    gradient.addColorStop(0.52, "#bfdbfe");
    gradient.addColorStop(1, "#93c5fd");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 794, 180);

    context.fillStyle = "rgba(219, 234, 254, 0.88)";
    context.beginPath(); context.arc(710, 116, 108, 0, Math.PI * 2); context.fill();
    context.fillStyle = "rgba(191, 219, 254, 0.92)";
    context.beginPath(); context.arc(695, 104, 68, 0, Math.PI * 2); context.fill();

    if (bitmap) {
      context.save();
      context.beginPath(); context.arc(695, 99, 51, 0, Math.PI * 2); context.clip();
      const scale = Math.max(102 / bitmap.width, 102 / bitmap.height);
      const width = bitmap.width * scale; const height = bitmap.height * scale;
      context.drawImage(bitmap, 695 - width / 2, 99 - height / 2, width, height);
      context.restore();
      context.beginPath(); context.arc(695, 99, 54, 0, Math.PI * 2);
      context.lineWidth = 5; context.strokeStyle = `#${C.white}`; context.stroke();
      bitmap.close();
    }

    const contact = data.contact || {};
    context.fillStyle = `#${C.navy}`;
    context.font = "700 30px Georgia, 'Times New Roman', serif";
    context.fillText(clean(data.fullName || "EMMA ROBERTS"), 42, 58);
    context.font = "13px Georgia, 'Times New Roman', serif";
    spacedText(context, data.jobTitle || "HIGH SCHOOL TEACHER", 42, 82, 2.5);
    context.font = "13px Georgia, 'Times New Roman', serif";
    context.fillStyle = `#${C.body}`;
    context.fillText(clean(contact.phone), 42, 108);
    context.fillText(clean(contact.email), 42, 128);
    context.fillText(clean(contact.location), 42, 148);

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    return blob ? new Uint8Array(await blob.arrayBuffer()) : null;
  } catch (error) { console.warn("TeacherElite header banner could not be created:", error); return null; }
};

const pageBackdrop = async () => {
  const canvas = document.createElement("canvas");
  canvas.width = 1588;
  canvas.height = 2246;
  const context = canvas.getContext("2d");
  context.scale(2, 2);
  context.fillStyle = `#${C.white}`;
  context.fillRect(0, 0, 794, 1123);
  context.fillStyle = `#${C.dark}`;
  context.fillRect(0, 180, 236, 943);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  return blob ? new Uint8Array(await blob.arrayBuffer()) : null;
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
  const banner = await headerBanner(data, data.profileImage || "/images/minimalaccentprofileimage.png");
  const backdrop = await pageBackdrop();
  const qr = await roundedQr(data.qrImage);
  const header = new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 0 },
    children: [
      ...(backdrop ? [new ImageRun({
        data: backdrop,
        type: "png",
        transformation: { width: 794, height: 1123 },
        floating: {
          horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 },
          verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 },
          behindDocument: true,
          allowOverlap: true,
        },
      })] : []),
      ...(banner ? [new ImageRun({ data: banner, type: "png", transformation: { width: 794, height: 180 } })] : []),
    ],
  });

  const sidebar = [
    ...(qr ? [image(qr, 106, 106), p(text(""), { after: 80 })] : []),
    ...sideSection("CORE TEACHING SKILLS", data.skills), ...sideSection("CERTIFICATIONS", data.certifications),
    ...sideSection("LANGUAGES", data.languages), ...sideSection("ACHIEVEMENTS", data.achievements),
    ...(qr ? [p(text(""), { after: 80 }), image(qr, 106, 106)] : []),
  ];
  const main = [
    title("PROFESSIONAL SUMMARY"), p(text(data.summary, { size: 19 }), { after: 130, line: 360 }),
    title("TEACHING EXPERIENCE"), ...items(data.experience).flatMap(experience),
    new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [3000, 3000], borders: none, rows: [new TableRow({ children: [
      new TableCell({ borders: none, margins: { top: 0, bottom: 0, left: 0, right: 180 }, children: [...compactSection("EDUCATION", data.education), ...compactSection("WORKSHOPS & TRAININGS", data.trainings)] }),
      new TableCell({ borders: none, margins: { top: 0, bottom: 0, left: 180, right: 0 }, children: [...compactSection("SUBJECTS TAUGHT", data.subjects), ...compactSection("SCHOOL PROJECTS & ACTIVITIES", data.projects), ...compactSection("EXTRA ACTIVITIES", data.activities)] }),
    ] })] }),
  ];
  const body = new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [2700, 6400], borders: none, rows: [new TableRow({ children: [
    new TableCell({ width: { size: 2700, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: C.dark, color: "auto" }, verticalAlign: VerticalAlign.TOP, borders: none, margins: { top: 260, bottom: 300, left: 260, right: 220 }, children: sidebar.length ? sidebar : [p(text(""))] }),
    new TableCell({ width: { size: 6400, type: WidthType.DXA }, verticalAlign: VerticalAlign.TOP, borders: none, margins: { top: 260, bottom: 300, left: 420, right: 380 }, children: main }),
  ] })] });
  const pageTail = new Paragraph({
    children: [new TextRun({ text: "", font: "Segoe UI", size: 2 })],
    spacing: { before: 0, after: 0, line: 1, lineRule: "exact" },
  });
  const doc = new Document({ styles: { default: { document: { run: { font: "Segoe UI", size: 19 } } } }, sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 0, right: 0, bottom: 0, left: 0, header: 0, footer: 0, gutter: 0 } } }, children: [header, body, pageTail] }] });
  const blob = await Packer.toBlob(doc);
  const stem = clean(data.fullName || "TeacherElite").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
  save(blob, `${stem || "TeacherElite"}-Resume.docx`);
};
