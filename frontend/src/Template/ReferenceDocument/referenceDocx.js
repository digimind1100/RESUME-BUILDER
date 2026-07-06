import {
  AlignmentType,
  BorderStyle,
  Document,
  Packer,
  PageOrientation,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from "docx";

const COLORS = {
  navy: "16213A",
  gold: "BF8F44",
  goldDark: "8A6A36",
  body: "1F2933",
  muted: "374151",
  softLine: "D8DDE6",
  paleGold: "F7F0E4",
  white: "FFFFFF",
};

const PAGE_WIDTH = 11906;
const PAGE_HEIGHT = 16838;
const PAGE_SHELL_HEIGHT = 15880;

const safeText = (value) => String(value || "").trim();

const noneBorder = {
  style: BorderStyle.NONE,
  size: 0,
  color: COLORS.white,
};

const noBorders = {
  top: noneBorder,
  bottom: noneBorder,
  left: noneBorder,
  right: noneBorder,
  insideHorizontal: noneBorder,
  insideVertical: noneBorder,
};

const border = (color = COLORS.softLine, size = 6) => ({
  style: BorderStyle.SINGLE,
  size,
  color,
});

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
    font: options.font || "Arial",
    size: options.size || 22,
    bold: Boolean(options.bold),
    color: options.color || COLORS.body,
    characterSpacing: options.characterSpacing,
    allCaps: Boolean(options.allCaps),
  });

const paragraph = (children = [], options = {}) =>
  new Paragraph({
    children: Array.isArray(children) ? children : [children],
    alignment: options.alignment,
    spacing: {
      before: options.before || 0,
      after: options.after || 0,
      line: options.line || 276,
      lineRule: "auto",
    },
    border: options.border,
    keepNext: options.keepNext,
  });

const tableCell = (children, options = {}) =>
  new TableCell({
    children,
    width: options.width
      ? { size: options.width, type: options.widthType || WidthType.PERCENTAGE }
      : undefined,
    margins: options.margins || {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    },
    borders: options.borders || noBorders,
    shading: options.fill ? { fill: options.fill } : undefined,
    verticalAlign: options.verticalAlign || VerticalAlign.TOP,
  });

const table = (rows, options = {}) =>
  new Table({
    rows,
    width: {
      size: options.width || 100,
      type: options.widthType || WidthType.PERCENTAGE,
    },
    borders: options.borders || noBorders,
    layout: options.layout || "fixed",
  });

const centeredDivider = (width = 11, color = COLORS.gold, size = 14) => {
  const sideWidth = (100 - width) / 2;

  return table(
    [
      new TableRow({
        children: [
          tableCell([paragraph(textRun("", { size: 2 }))], {
            width: sideWidth,
          }),
          tableCell([paragraph(textRun("", { size: 2 }))], {
            width,
            borders: {
              ...noBorders,
              bottom: border(color, size),
            },
          }),
          tableCell([paragraph(textRun("", { size: 2 }))], {
            width: sideWidth,
          }),
        ],
      }),
    ],
    { width: 100 }
  );
};

const fullDivider = (color = COLORS.gold, size = 8) =>
  table(
    [
      new TableRow({
        children: [
          tableCell([paragraph(textRun("", { size: 2 }))], {
            width: 100,
            borders: {
              ...noBorders,
              bottom: border(color, size),
            },
          }),
        ],
      }),
    ],
    { width: 100 }
  );

const header = (referenceData) => [
  centeredDivider(11, COLORS.gold, 16),
  paragraph(
    textRun(safeText(referenceData.fullName).toUpperCase(), {
      font: "Georgia",
      size: 38,
      bold: true,
      color: COLORS.navy,
      characterSpacing: 70,
    }),
    {
      alignment: AlignmentType.CENTER,
      before: 240,
      after: 110,
      line: 310,
    }
  ),
  paragraph(
    textRun(safeText(referenceData.documentTitle).toUpperCase(), {
      font: "Arial",
      size: 16,
      bold: true,
      color: COLORS.goldDark,
      characterSpacing: 180,
    }),
    {
      alignment: AlignmentType.CENTER,
      after: 430,
      line: 260,
    }
  ),
];

const detailParagraph = (value, options = {}) =>
  paragraph(
    textRun(value, {
      font: "Arial",
      size: options.size || 18,
      color: options.color || COLORS.muted,
      bold: options.bold,
    }),
    {
      after: options.after ?? 28,
      line: 235,
      keepNext: options.keepNext,
    }
  );

const relationshipBadge = (relationship) =>
  table(
    [
      new TableRow({
        children: [
          tableCell(
            [
              paragraph(
                [
                  textRun("RELATIONSHIP  ", {
                    font: "Arial",
                    size: 14,
                    bold: true,
                    color: COLORS.goldDark,
                    characterSpacing: 55,
                  }),
                  textRun(relationship, {
                    font: "Arial",
                    size: 17,
                    bold: true,
                    color: COLORS.body,
                  }),
                ],
                { line: 220 }
              ),
            ],
            {
              width: 100,
              margins: { top: 72, bottom: 72, left: 145, right: 145 },
              fill: COLORS.paleGold,
              borders: {
                top: border("E3CFAD", 4),
                bottom: border("E3CFAD", 4),
                left: border("E3CFAD", 4),
                right: border("E3CFAD", 4),
                insideHorizontal: noneBorder,
                insideVertical: noneBorder,
              },
            }
          ),
        ],
      }),
    ],
    { width: 55 }
  );

const referenceEntry = (reference, index) => {
  const detailRows = [
    reference.title,
    reference.company,
    reference.location,
    reference.email,
    reference.phone,
  ].filter(Boolean);

  return table(
    [
      new TableRow({
        children: [
          tableCell(
            [
              table(
                [
                  new TableRow({
                    children: [
                      tableCell(
                        [
                          paragraph(
                            textRun(String(index + 1).padStart(2, "0"), {
                              font: "Arial",
                              size: 16,
                              bold: true,
                              color: COLORS.goldDark,
                              characterSpacing: 70,
                            }),
                            {
                              alignment: AlignmentType.CENTER,
                              before: 125,
                              after: 100,
                              line: 220,
                            }
                          ),
                        ],
                        {
                          width: 100,
                          margins: { top: 0, bottom: 0, left: 0, right: 0 },
                          borders: {
                            top: border("D7B77B", 6),
                            bottom: border("D7B77B", 6),
                            left: border("D7B77B", 6),
                            right: border("D7B77B", 6),
                            insideHorizontal: noneBorder,
                            insideVertical: noneBorder,
                          },
                        }
                      ),
                    ],
                  }),
                ],
                { width: 82 }
              ),
            ],
            {
              width: 12,
              margins: { top: 225, bottom: 0, left: 0, right: 180 },
            }
          ),
          tableCell(
            [
              paragraph(
                textRun(reference.name, {
                  font: "Georgia",
                  size: 27,
                  bold: true,
                  color: COLORS.navy,
                }),
                {
                  before: 180,
                  after: 70,
                  line: 300,
                  keepNext: true,
                }
              ),
              ...detailRows.map((value, detailIndex) =>
                detailParagraph(value, {
                  bold: detailIndex < 2,
                  color: detailIndex < 2 ? "263445" : COLORS.muted,
                })
              ),
              paragraph([], { after: 90 }),
              relationshipBadge(reference.relationship),
            ],
            {
              width: 88,
              margins: { top: 0, bottom: 170, left: 0, right: 0 },
              borders: {
                ...noBorders,
                top: border(index === 0 ? "D7B77B" : COLORS.softLine, 5),
              },
            }
          ),
        ],
      }),
    ],
    { width: 100 }
  );
};

const innerCanvas = (referenceData, references) =>
  table(
    [
      new TableRow({
        children: [
          tableCell(
            [
              fullDivider(COLORS.gold, 8),
              paragraph([], { after: 120 }),
              ...header(referenceData),
              ...references.map(referenceEntry),
              paragraph([], {
                before: 40,
                border: { bottom: border(COLORS.gold, 8) },
              }),
            ],
            {
              width: 100,
              margins: { top: 300, bottom: 250, left: 760, right: 760 },
              fill: COLORS.white,
              borders: {
                top: border("CDD4DE", 5),
                bottom: border("CDD4DE", 5),
                left: border("CDD4DE", 5),
                right: border("CDD4DE", 5),
                insideHorizontal: noneBorder,
                insideVertical: noneBorder,
              },
            }
          ),
        ],
      }),
    ],
    { width: 100 }
  );

const pageShell = (referenceData, references) =>
  table(
    [
      new TableRow({
        height: { value: PAGE_SHELL_HEIGHT, rule: "exact" },
        children: [
          tableCell([paragraph(textRun("", { size: 2 }))], {
            width: 3,
            fill: COLORS.navy,
            verticalAlign: VerticalAlign.CENTER,
          }),
          tableCell([innerCanvas(referenceData, references)], {
            width: 97,
            margins: { top: 430, bottom: 430, left: 550, right: 630 },
            fill: "FAFBFF",
          }),
        ],
      }),
    ],
    { width: 100 }
  );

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
            size: 18,
            color: COLORS.body,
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
              width: PAGE_WIDTH,
              height: PAGE_HEIGHT,
              orientation: PageOrientation.PORTRAIT,
            },
            margin: {
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
            },
          },
        },
        children: [pageShell(referenceData, references)],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileStem = safeText(referenceData.fullName)
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-+|-+$/g, "");

  downloadBlob(blob, `${fileStem || "Reference"}-Reference-Page.docx`);
};
