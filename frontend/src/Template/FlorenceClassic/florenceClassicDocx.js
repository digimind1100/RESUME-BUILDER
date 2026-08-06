import {
  AlignmentType,
  BorderStyle,
  Document,
  ImageRun,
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
  body: "333333",
  muted: "535353",
  line: "797878",
  lightLine: "B4B3B3",
  white: "FFFFFF",
};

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

const thinBorder = (color = COLORS.line, size = 6) => ({
  style: BorderStyle.SINGLE,
  size,
  color,
});

const safeText = (value) => String(value || "").trim();

const textRun = (text, options = {}) =>
  new TextRun({
    text: safeText(text),
    font: options.font || "Arial",
    size: options.size || 21,
    color: options.color || COLORS.body,
    bold: Boolean(options.bold),
    characterSpacing: options.characterSpacing,
    position: options.position,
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
    bullet: options.bullet,
    border: options.border,
    keepNext: options.keepNext,
  });

const sectionHeading = (text, options = {}) =>
  paragraph(
    textRun(text, {
      font: "Arial",
      size: 21,
      bold: true,
      characterSpacing: 45,
    }),
    {
      before: options.before || 0,
      after: options.after ?? 130,
      border: options.underline
        ? { bottom: thinBorder(COLORS.lightLine, 4) }
        : undefined,
    }
  );

const tableCell = (children, options = {}) =>
  new TableCell({
    children,
    width: options.width
      ? { size: options.width, type: WidthType.PERCENTAGE }
      : undefined,
    margins: options.margins || {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    },
    borders: options.borders || noBorders,
    verticalAlign: VerticalAlign.TOP,
  });

const layoutTable = (rows, borders = noBorders) =>
  new Table({
    rows,
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders,
    layout: "fixed",
  });

const shortDivider = (width = 6) =>
  new Table({
    rows: [
      new TableRow({
        children: [
          tableCell([paragraph(textRun("", { size: 2 }))], {
            width: 100,
            borders: {
              ...noBorders,
              bottom: thinBorder(COLORS.lightLine, 4),
            },
          }),
        ],
      }),
    ],
    width: { size: width, type: WidthType.PERCENTAGE },
    borders: noBorders,
    layout: "fixed",
  });

const bulletParagraph = (text) =>
  paragraph(textRun(text), {
    bullet: { reference: "resume-bullets", level: 0 },
    after: 35,
    line: 276,
  });

const fetchImageData = async (imageSource) => {
  if (!imageSource) return null;

  try {
    const response = await fetch(imageSource);

    if (!response.ok) return null;

    const blob = await response.blob();
    const bitmap = await createImageBitmap(blob);
    const size = Math.min(bitmap.width, bitmap.height);
    const canvas = document.createElement("canvas");
    const outputSize = 248;
    const context = canvas.getContext("2d");

    canvas.width = outputSize;
    canvas.height = outputSize;

    context.clearRect(0, 0, outputSize, outputSize);
    context.save();
    context.beginPath();
    context.arc(outputSize / 2, outputSize / 2, outputSize / 2, 0, Math.PI * 2);
    context.closePath();
    context.clip();
    context.drawImage(
      bitmap,
      (bitmap.width - size) / 2,
      (bitmap.height - size) / 2,
      size,
      size,
      0,
      0,
      outputSize,
      outputSize
    );
    context.restore();

    const circularBlob = await new Promise((resolve) => {
      canvas.toBlob(resolve, "image/png");
    });

    bitmap.close?.();

    return {
      data: await circularBlob.arrayBuffer(),
      type: "png",
    };
  } catch (error) {
    console.error("Profile image could not be added to Word document:", error);
    return null;
  }
};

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

const createHeader = (resumeData) => [
  paragraph(
    textRun(safeText(resumeData.fullName).toUpperCase(), {
      font: "Georgia",
      size: 48,
      bold: true,
      characterSpacing: 90,
    }),
    {
      alignment: AlignmentType.CENTER,
      before: 215,
      after: 85,
      line: 288,
    }
  ),
  paragraph(
    textRun(safeText(resumeData.jobTitle).toUpperCase(), {
      font: "Arial",
      size: 24,
      color: COLORS.muted,
      characterSpacing: 45,
    }),
    {
      alignment: AlignmentType.CENTER,
      after: 150,
      line: 288,
    }
  ),
  paragraph([], {
    after: 270,
    border: { bottom: thinBorder() },
  }),
];

const createProfileImageCell = (imageData) => {
  const children = imageData
    ? [
      paragraph(
        new ImageRun({
          type: imageData.type,
          data: imageData.data,
          transformation: {
            width: 160,
            height: 160,
          },
          altText: {
            title: "Profile photo",
            description: "Candidate profile photo",
            name: "Profile photo",
          },
        }),
        {
          alignment: AlignmentType.CENTER,
          before: 120,
        }
      ),
    ]
    : [paragraph(textRun("", { size: 2 }))];

  return tableCell(children, {
    width: 31,
    margins: { top: 0, bottom: 0, left: 0, right: 290 },
    borders: {
      ...noBorders,
      bottom: thinBorder(),
    },
  });
};

const createSummaryBand = (resumeData, imageData) =>
  layoutTable(
    [
      new TableRow({
        children: [
          createProfileImageCell(imageData),
          tableCell(
            [
              sectionHeading("SUMMARY", {
                before: 235,
                after: 0,
              }),
              shortDivider(7),
              paragraph([], { after: 85 }),
              paragraph(textRun(resumeData.summary), {
                after: 185,
                line: 334,
              }),
            ],
            {
              width: 69,
              borders: {
                ...noBorders,
                bottom: thinBorder(),
              },
            }
          ),
        ],
      }),
    ],
    {
      ...noBorders,
      bottom: thinBorder(),
    }
  );

const createLeftColumn = (resumeData) => {
  const education = Array.isArray(resumeData.education)
    ? resumeData.education
    : [];
  const primaryEducation = education[0] || {};
  const educationLines = [
    primaryEducation.degree,
    primaryEducation.subject,
    primaryEducation.university,
    primaryEducation.year,
  ].filter(Boolean);
  const contactRows = [
    ["☎", resumeData.contact?.phone],
    ["✉", resumeData.contact?.email],
    ["⌖", resumeData.contact?.location, true],
    ["in", resumeData.contact?.linkedin],
    ["Git", resumeData.contact?.github],
  ].filter(([, value]) => Boolean(value));

  return [
    sectionHeading("CONTACT", { after: 110 }),
    layoutTable(
      contactRows.map(
        ([icon, value, isLocation]) =>
          new TableRow({
            children: [
              tableCell(
                [
                  paragraph(
                    textRun(icon, {
                      font: isLocation ? "Segoe UI Symbol" : "Arial",
                      size: isLocation
                        ? 24
                        : icon === "in"
                          ? 18
                          : icon === "Git"
                            ? 20
                            : 21,
                      bold: isLocation || icon === "in" || icon === "Git",
                      color: COLORS.muted,
                      position: undefined,
                    }),
                    {
                      after: isLocation ? 10 : 55,
                      line: isLocation ? 220 : 276,
                    }
                  ),
                ],
                {
                  width: 16,
                  margins: { top: 0, bottom: 0, left: 0, right: 40 },
                }
              ),
              tableCell(
                [
                  paragraph(textRun(value), {
                    after: isLocation ? 10 : 55,
                    line: 276,
                  }),
                ],
                {
                  width: 84,
                }
              ),
            ],
          })
      )
    ),
    paragraph([], { after: 195 }),
    paragraph([], { border: { bottom: thinBorder(COLORS.lightLine, 4) } }),
    sectionHeading("EDUCATION", { before: 235, after: 110 }),
    ...educationLines.map((item, index) =>
      paragraph(textRun(item, { bold: index === 0 }), {
        after: index === educationLines.length - 1 ? 260 : 55,
        line: 276,
      })
    ),
    paragraph([], { border: { bottom: thinBorder(COLORS.lightLine, 4) } }),
    sectionHeading("SKILLS", { before: 235, after: 110 }),
    ...(Array.isArray(resumeData.skills) ? resumeData.skills : [])
      .filter(Boolean)
      .map((skill) => bulletParagraph(skill)),
  ];
};

const createRightColumn = (resumeData) => {
  const children = [
    sectionHeading("EXPERIENCE", {
      before: 135,
      after: 135,
    }),
  ];

  (Array.isArray(resumeData.experience) ? resumeData.experience : []).forEach(
    (job) => {
      const meta = [job.company, job.location, job.duration]
        .filter(Boolean)
        .join(" | ");

      children.push(
        paragraph(textRun(job.title, { bold: true }), {
          after: 45,
          keepNext: true,
        })
      );
      children.push(
        paragraph(textRun(meta, { bold: true }), {
          after: 105,
          keepNext: true,
        })
      );

      (Array.isArray(job.bullets) ? job.bullets : [])
        .filter(Boolean)
        .forEach((bullet) => {
          children.push(bulletParagraph(bullet));
        });

      children.push(paragraph([], { after: 125 }));
    }
  );

  return children;
};

const createBody = (resumeData) =>
  layoutTable([
    new TableRow({
      children: [
        tableCell(createLeftColumn(resumeData), {
          width: 30,
          margins: { top: 0, bottom: 0, left: 240, right: 260 },
          borders: {
            ...noBorders,
            right: thinBorder(),
          },
        }),
        tableCell(createRightColumn(resumeData), {
          width: 70,
          margins: { top: 0, bottom: 0, left: 280, right: 0 },
        }),
      ],
    }),
  ]);

export const downloadFlorenceClassicDocx = async (resumeData) => {
  const imageData = await fetchImageData(resumeData.profileImage);
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: "Arial",
            size: 21,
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
    numbering: {
      config: [
        {
          reference: "resume-bullets",
          levels: [
            {
              level: 0,
              format: "bullet",
              text: "•",
              alignment: AlignmentType.LEFT,
              style: {
                paragraph: {
                  indent: {
                    left: 260,
                    hanging: 130,
                  },
                },
              },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            size: {
              width: 11906,
              height: 16838,
              orientation: PageOrientation.PORTRAIT,
            },
            margin: {
              top: 420,
              right: 510,
              bottom: 420,
              left: 510,
            },
          },
        },
        children: [
          ...createHeader(resumeData),
          createSummaryBand(resumeData, imageData),
          paragraph([], { after: 210 }),
          createBody(resumeData),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileStem = safeText(resumeData.fullName)
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-+|-+$/g, "");

  downloadBlob(blob, `${fileStem || "FlorenceClassic"}-Resume.docx`);
};
