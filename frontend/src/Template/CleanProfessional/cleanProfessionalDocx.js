import {
  AlignmentType, BorderStyle, Document, HorizontalPositionRelativeFrom, ImageRun,
  Packer, Paragraph, ShadingType, Table, TableCell, TableRow, TextRun,
  VerticalAlign, VerticalPositionRelativeFrom, WidthType,
} from "docx";

const C = { navy: "13294B", blue: "0D3F8C", icon: "1F4F8B", text: "444B5A", dark: "222222", muted: "777F90", rule: "D9DDE9", white: "FFFFFF" };
const noBorders = Object.fromEntries(["top", "bottom", "left", "right", "insideHorizontal", "insideVertical"].map((key) => [key, { style: BorderStyle.NONE, size: 0, color: C.white }]));
const clean = (value) => String(value || "").replace(/\r/g, "").trim();
const list = (value) => Array.isArray(value) ? value.filter(Boolean) : [];
const run = (value, options = {}) => new TextRun({ text: clean(value), font: "Segoe UI", size: options.size || 18, bold: Boolean(options.bold), color: options.color || C.text, allCaps: Boolean(options.allCaps), characterSpacing: options.spacing });
const para = (children, options = {}) => new Paragraph({ children: Array.isArray(children) ? children : [children], alignment: options.alignment, bullet: options.bullet, spacing: { before: options.before || 0, after: options.after ?? 75, line: options.line || 270 } });
const bullet = (value) => para(run(value, { size: 18 }), { bullet: { level: 0 }, after: 65, line: 285 });
const jobBullet = (value) => para(run(value, { size: 18 }), { bullet: { level: 0 }, after: 90, line: 330 });

const sectionHeading = (value, narrow = false) => new Table({
  width: { size: narrow ? 62 : 100, type: WidthType.PERCENTAGE },
  borders: noBorders,
  rows: [new TableRow({ children: [new TableCell({
    borders: { ...noBorders, bottom: { style: BorderStyle.SINGLE, size: 8, color: C.rule } },
    margins: { top: 0, bottom: 75, left: 0, right: 0 },
    children: [para(run(value, { bold: true, size: 19, color: C.navy, allCaps: true, spacing: 45 }), { after: 0 })],
  })] })],
});

const headerBanner = async (data, source) => {
  try {
    const response = await fetch(source);
    const bitmap = response.ok ? await createImageBitmap(await response.blob()) : null;
    const canvas = document.createElement("canvas");
    canvas.width = 1588; canvas.height = 500;
    const context = canvas.getContext("2d"); context.scale(2, 2);
    context.fillStyle = `#${C.white}`; context.fillRect(0, 0, 794, 250);
    context.fillStyle = `#${C.blue}`; context.fillRect(0, 197, 794, 4);
    context.fillStyle = `#${C.white}`; context.beginPath(); context.arc(145, 125, 105, 0, Math.PI * 2); context.fill();
    if (bitmap) {
      context.save(); context.beginPath(); context.arc(145, 125, 100, 0, Math.PI * 2); context.clip();
      const scale = Math.max(200 / bitmap.width, 200 / bitmap.height);
      const width = bitmap.width * scale; const height = bitmap.height * scale;
      context.drawImage(bitmap, 145 - width / 2, 125 - height / 2, width, height); context.restore(); bitmap.close();
      context.beginPath(); context.arc(145, 125, 102, 0, Math.PI * 2); context.lineWidth = 5; context.strokeStyle = `#${C.white}`; context.stroke();
    }
    context.fillStyle = "#0F2D52"; context.font = "800 35px 'Segoe UI', Arial, sans-serif";
    context.fillText(clean(data.fullName || "ANTHONY ROBERTS").toUpperCase(), 320, 118);
    context.fillStyle = "#4D5563"; context.font = "16px 'Segoe UI', Arial, sans-serif";
    context.fillText(clean(data.jobTitle || "Senior Project Manager"), 320, 148);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    return blob ? new Uint8Array(await blob.arrayBuffer()) : null;
  } catch (error) { console.warn("CleanProfessional header could not be created:", error); return null; }
};

const pageBackdrop = async () => {
  const canvas = document.createElement("canvas"); canvas.width = 1588; canvas.height = 2246;
  const context = canvas.getContext("2d"); context.scale(2, 2);
  context.fillStyle = `#${C.white}`; context.fillRect(0, 0, 794, 1123);
  context.fillStyle = "#E2E5F0"; context.fillRect(269, 250, 1, 873);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  return blob ? new Uint8Array(await blob.arrayBuffer()) : null;
};

const contactRow = (label, value) => new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [850, 4300], borders: noBorders, rows: [new TableRow({ children: [
  new TableCell({ width: { size: 850, type: WidthType.DXA }, borders: noBorders, children: [para(run(label, { size: 15, color: C.icon, allCaps: true, spacing: 15 }), { after: 35 })] }),
  new TableCell({ width: { size: 4300, type: WidthType.DXA }, borders: noBorders, children: [para(run(value, { size: 19 }), { after: 35 })] }),
] })] });

const educationEntry = (entry) => [para(run(entry.degree, { bold: true, size: 19, color: C.dark }), { after: 20 }), para(run(entry.year, { size: 18, color: C.muted }), { after: 90 })];
const jobBlock = (job) => [
  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [3700, 1450], borders: noBorders, rows: [new TableRow({ children: [
    new TableCell({ borders: noBorders, children: [para(run(job.title, { bold: true, size: 20, color: C.dark }), { after: 20 }), para(run(job.company, { size: 18, color: C.muted }), { after: 35 })] }),
    new TableCell({ borders: noBorders, verticalAlign: VerticalAlign.TOP, children: [para(run(job.dates, { size: 18, color: C.text }), { alignment: AlignmentType.RIGHT, after: 20 })] }),
  ] })] }),
  ...list(job.bullets).map(jobBullet), para(run(""), { after: 100 }),
];

const save = (blob, fileName) => { const url = URL.createObjectURL(blob); const anchor = document.createElement("a"); anchor.href = url; anchor.download = fileName; document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url); };

export const downloadCleanProfessionalDocx = async (data = {}) => {
  const banner = await headerBanner(data, data.profileImage || "/images/cleanprofileimage.png");
  const backdrop = await pageBackdrop();
  const header = new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0 }, children: [
    ...(backdrop ? [new ImageRun({ data: backdrop, type: "png", transformation: { width: 794, height: 1123 }, floating: { horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 }, verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 }, behindDocument: true, allowOverlap: true } })] : []),
    ...(banner ? [new ImageRun({ data: banner, type: "png", transformation: { width: 794, height: 250 } })] : []),
  ] });
  const contact = data.contact || {};
  const sidebar = [
    sectionHeading("PROFILE SUMMARY", true), para(run(data.summary, { size: 18 }), { before: 120, after: 230, line: 380 }),
    para(run(""), { before: 140, after: 0, line: 1 }), sectionHeading("EDUCATION", true), para(run(""), { after: 100 }), ...list(data.sidebarEducation).flatMap(educationEntry),
    para(run(""), { before: 160, after: 0, line: 1 }), sectionHeading("SKILLS", true), para(run(""), { after: 90 }), ...list(data.skills).map(bullet),
  ];
  const main = [
    contactRow("PHONE", contact.phone), contactRow("EMAIL", contact.email), contactRow("CITY", contact.location), contactRow("IN", contact.linkedin),
    para(run(""), { after: 120 }), sectionHeading("EXPERIENCE"), para(run(""), { after: 90 }),
    ...list(data.experience).flatMap(jobBlock), sectionHeading("EDUCATION"), para(run(""), { after: 80 }),
    ...list(data.education).flatMap((entry) => [new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [4000, 1150], borders: noBorders, rows: [new TableRow({ children: [
      new TableCell({ borders: noBorders, children: [para(run(entry.degree, { bold: true, size: 19, color: C.dark }), { after: 70 })] }),
      new TableCell({ borders: noBorders, children: [para(run(entry.year, { size: 18 }), { alignment: AlignmentType.RIGHT, after: 70 })] }),
    ] })] })]),
  ];
  const body = new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [3100, 6000], borders: noBorders, rows: [new TableRow({ children: [
    new TableCell({ width: { size: 3100, type: WidthType.DXA }, borders: { ...noBorders, right: { style: BorderStyle.SINGLE, size: 5, color: "E2E5F0" } }, margins: { top: 400, bottom: 260, left: 520, right: 520 }, verticalAlign: VerticalAlign.TOP, children: sidebar }),
    new TableCell({ width: { size: 6000, type: WidthType.DXA }, borders: noBorders, margins: { top: 400, bottom: 260, left: 720, right: 720 }, verticalAlign: VerticalAlign.TOP, children: main }),
  ] })] });
  const tail = new Paragraph({ children: [new TextRun({ text: "", size: 2 })], spacing: { before: 0, after: 0, line: 1, lineRule: "exact" } });
  const doc = new Document({ styles: { default: { document: { run: { font: "Segoe UI", size: 18 } } } }, sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 0, right: 0, bottom: 0, left: 0, header: 0, footer: 0, gutter: 0 } } }, children: [header, body, tail] }] });
  const blob = await Packer.toBlob(doc);
  const stem = clean(data.fullName || "CleanProfessional").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
  save(blob, `${stem || "CleanProfessional"}-Resume.docx`);
};
