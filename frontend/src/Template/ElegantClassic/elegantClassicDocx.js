import {
  AlignmentType, BorderStyle, Document, HorizontalPositionRelativeFrom, ImageRun,
  Packer, Paragraph, ShadingType, Table, TableCell, TableRow, TextRun,
  VerticalAlign, VerticalPositionRelativeFrom, WidthType,
} from "docx";

const C = { navy: "1F2C3B", gold: "D1B57A", ink: "111827", body: "4B5563", rule: "E5E7EB", white: "FFFFFF" };
const FONT = "Aptos";
const clean = (value) => String(value ?? "").replace(/\r/g, "").trim();
const items = (value) => Array.isArray(value) ? value.filter(Boolean) : [];
const noBorders = Object.fromEntries(["top", "bottom", "left", "right", "insideHorizontal", "insideVertical"].map((side) => [side, { style: BorderStyle.NONE, size: 0, color: C.white }]));
const text = (value, options = {}) => new TextRun({ text: clean(value), font: FONT, size: options.size ?? 18, bold: Boolean(options.bold), color: options.color ?? C.body, allCaps: Boolean(options.allCaps), characterSpacing: options.spacing });
const p = (children, options = {}) => new Paragraph({ children: Array.isArray(children) ? children : [children], alignment: options.alignment, bullet: options.bullet, keepNext: options.keepNext, keepLines: options.keepLines, spacing: { before: options.before ?? 0, after: options.after ?? 0, line: options.line ?? 240, lineRule: options.lineRule }, indent: options.indent });
const blank = (after = 0) => p(text("", { size: 2 }), { after, line: 20 });

const heading = (label, sidebar = false) => [
  p(text(label, { bold: true, size: sidebar ? 16 : 19, color: sidebar ? C.body : C.navy, allCaps: true, spacing: sidebar ? 42 : 55 }), { before: sidebar ? 150 : 100, after: 55, keepNext: true }),
  new Table({ width: { size: sidebar ? 100 : 24, type: WidthType.PERCENTAGE }, borders: noBorders, rows: [new TableRow({ height: { value: 28, rule: "exact" }, children: [new TableCell({ borders: noBorders, shading: { type: ShadingType.CLEAR, fill: sidebar ? C.rule : C.gold }, children: [blank()] })] })] }),
  blank(sidebar ? 70 : 90),
];

const pageBackdrop = async () => {
  const canvas = document.createElement("canvas"); canvas.width = 1588; canvas.height = 2246;
  const context = canvas.getContext("2d"); context.scale(2, 2); context.fillStyle = `#${C.white}`; context.fillRect(0, 0, 794, 1123); context.fillStyle = `#${C.navy}`; context.fillRect(0, 0, 794, 112);
  return new Promise((resolve) => canvas.toBlob(async (blob) => resolve(blob ? new Uint8Array(await blob.arrayBuffer()) : null), "image/png"));
};

const sideEducation = (education) => items(education).flatMap((entry) => [
  p(text(entry.degree, { bold: true, size: 17, color: C.ink }), { after: 35, keepNext: true }),
  ...clean(entry.meta).split("\n").filter(Boolean).map((line) => p(text(line, { size: 17 }), { after: 30, line: 264 })),
  blank(120),
]);

const job = (entry) => [
  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [4400, 1700], borders: noBorders, rows: [new TableRow({ children: [
    new TableCell({ width: { size: 72, type: WidthType.PERCENTAGE }, borders: noBorders, margins: { top: 0, bottom: 0, left: 0, right: 70 }, children: [p(text(entry.title, { bold: true, size: 18, color: C.ink }), { after: 25, keepNext: true }), p(text(entry.company, { size: 16 }), { keepNext: true })] }),
    new TableCell({ width: { size: 28, type: WidthType.PERCENTAGE }, borders: noBorders, verticalAlign: VerticalAlign.TOP, children: [p(text(entry.dates, { size: 16 }), { alignment: AlignmentType.RIGHT })] }),
  ] })] }),
  ...items(entry.bullets).map((bullet) => p(text(bullet, { size: 18 }), { bullet: { level: 0 }, after: 60, line: 372, indent: { left: 270, hanging: 150 }, keepLines: true })),
  blank(90),
];

const mainEducation = (education) => items(education).flatMap((entry) => [p(text(entry.degree, { bold: true, size: 17, color: C.ink }), { after: 25, keepNext: true }), p(text(entry.meta, { size: 16 }), { after: 60, line: 220 })]);
const save = (blob, filename) => { const url = URL.createObjectURL(blob); const anchor = document.createElement("a"); anchor.href = url; anchor.download = filename; document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url); };

export const downloadElegantClassicDocx = async (data = {}) => {
  const backdrop = await pageBackdrop();
  const background = new Paragraph({ children: backdrop ? [new ImageRun({ data: backdrop, type: "png", transformation: { width: 794, height: 1123 }, floating: { horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 }, verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 }, behindDocument: true, allowOverlap: true } })] : [], spacing: { before: 0, after: 0, line: 1, lineRule: "exact" } });
  const header = new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [3350, 8556], borders: noBorders, rows: [new TableRow({ height: { value: 1770, rule: "exact" }, children: [
    new TableCell({ width: { size: 28, type: WidthType.PERCENTAGE }, borders: noBorders, shading: { type: ShadingType.CLEAR, fill: C.navy }, verticalAlign: VerticalAlign.CENTER, margins: { top: 150, bottom: 100, left: 600, right: 600 }, children: [
      p(text(data.fullName, { bold: true, size: 42, color: C.white, allCaps: true, spacing: 145 }), { alignment: AlignmentType.CENTER, after: 90, line: 300 }),
      p(text(data.jobTitle, { size: 18, color: C.gold, allCaps: true, spacing: 125 }), { alignment: AlignmentType.CENTER, line: 240 }),
    ] }),
    new TableCell({ width: { size: 72, type: WidthType.PERCENTAGE }, borders: noBorders, shading: { type: ShadingType.CLEAR, fill: C.navy }, children: [blank()] }),
  ] })] });
  const contact = data.contact || {};
  const sidebar = [
    ...heading("CONTACT", true),
    ...[["@", contact.email], ["Ph", contact.phone], ["Loc", contact.location], ["in", contact.linkedin]].filter(([, value]) => clean(value)).map(([icon, value]) => p([text(icon, { bold: true, size: 15, color: C.gold }), text(`   ${value}`, { size: 18 })], { after: 120, line: 288 })),
    ...heading("SKILLS", true),
    ...items(data.skills).map((skill) => p([text("•  ", { size: 18, color: C.gold }), text(skill, { size: 18 })], { after: 60, line: 288 })),
    ...heading("EDUCATION", true), ...sideEducation(data.sidebarEducation),
  ];
  const main = [
    ...heading("SUMMARY"), p(text(data.summary, { size: 20 }), { after: 330, line: 384, keepLines: true }),
    ...heading("CORE COMPETENCIES"),
    ...clean(data.competencies).split("\n").filter(Boolean).map((line) => p(text(line.replace(/â€¢|•/g, "•"), { size: 20 }), { after: 36, line: 384 })), blank(180),
    ...heading("PROFESSIONAL EXPERIENCE"), ...items(data.experience).flatMap(job),
    ...heading("EDUCATION"), ...mainEducation(data.education),
  ];
  const body = new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: [3350, 8556], borders: noBorders, rows: [new TableRow({ children: [
    new TableCell({ width: { size: 28, type: WidthType.PERCENTAGE }, borders: { ...noBorders, right: { style: BorderStyle.SINGLE, size: 5, color: C.rule } }, verticalAlign: VerticalAlign.TOP, margins: { top: 420, bottom: 480, left: 600, right: 480 }, children: sidebar }),
    new TableCell({ width: { size: 72, type: WidthType.PERCENTAGE }, borders: noBorders, verticalAlign: VerticalAlign.TOP, margins: { top: 420, bottom: 480, left: 480, right: 600 }, children: main }),
  ] })] });
  const doc = new Document({ styles: { default: { document: { run: { font: FONT, size: 18, color: C.body } } } }, sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 0, right: 0, bottom: 0, left: 0, header: 0, footer: 0, gutter: 0 } } }, children: [background, header, body] }] });
  const blob = await Packer.toBlob(doc); const filename = clean(data.fullName || "ElegantClassic").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, ""); save(blob, `${filename || "ElegantClassic"}-Resume.docx`);
};
