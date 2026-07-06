import {
  AlignmentType,
  Document,
  Packer,
  Paragraph,
  TextRun,
} from "docx";

const safeText = (value) => String(value || "").trim();

const downloadBlob = (blob, fileName) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

const textRun = (text, options = {}) =>
  new TextRun({
    text: safeText(text),
    font: "Arial",
    size: options.size || 22,
    bold: Boolean(options.bold),
    color: options.color || "111827",
    characterSpacing: options.characterSpacing,
  });

const paragraph = (children, options = {}) =>
  new Paragraph({
    children: Array.isArray(children) ? children : [children],
    alignment: options.alignment,
    spacing: {
      before: options.before || 0,
      after: options.after || 0,
      line: options.line || 276,
      lineRule: "auto",
    },
  });

const referenceParagraphs = (reference) => [
  paragraph(textRun(reference.name, { bold: true, size: 23 }), { after: 60 }),
  paragraph(textRun(reference.title), { after: 35 }),
  paragraph(textRun(reference.company), { after: 35 }),
  paragraph(textRun(reference.location), { after: 35 }),
  paragraph(textRun(reference.email), { after: 35 }),
  paragraph(textRun(reference.phone), { after: 35 }),
  paragraph([
    textRun("Relationship: ", { bold: true }),
    textRun(reference.relationship),
  ], { after: 360 }),
];

export const downloadReferenceDocx = async (referenceData) => {
  const references = Array.isArray(referenceData.references)
    ? referenceData.references
    : [];

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: "Arial",
            size: 22,
            color: "111827",
          },
          paragraph: {
            spacing: {
              line: 276,
              lineRule: "auto",
            },
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: {
              width: 11906,
              height: 16838,
            },
            margin: {
              top: 900,
              right: 1200,
              bottom: 900,
              left: 1200,
            },
          },
        },
        children: [
          paragraph(
            textRun(referenceData.fullName, {
              bold: true,
              size: 34,
              characterSpacing: 60,
            }),
            { alignment: AlignmentType.CENTER, after: 120 }
          ),
          paragraph(
            textRun(referenceData.documentTitle, {
              bold: true,
              size: 24,
              characterSpacing: 90,
            }),
            { alignment: AlignmentType.CENTER, after: 560 }
          ),
          ...references.flatMap(referenceParagraphs),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileStem = safeText(referenceData.fullName)
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-+|-+$/g, "");

  downloadBlob(blob, `${fileStem || "Reference"}-Reference-Page.docx`);
};
