import QRCode from "qrcode";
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
  red: "E53935",
  deepRed: "B22222",
  white: "FFFFFF",
  rightBg: "F9FAFB",
  cardBg: "FBFBFB",
  body: "333333",
  muted: "727171",
  dark: "111827",
  line: "E5E7EB",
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

const safeText = (value) => String(value || "").trim();

const textRun = (value, options = {}) =>
  new TextRun({
    text: safeText(value),
    font: options.font || "Arial",
    size: options.size || 21,
    color: options.color || COLORS.body,
    bold: Boolean(options.bold),
    characterSpacing: options.characterSpacing,
    break: options.break,
  });

const paragraph = (children = [], options = {}) =>
  new Paragraph({
    children: Array.isArray(children) ? children : [children],
    alignment: options.alignment,
    spacing: {
      before: options.before || 0,
      after: options.after ?? 90,
      line: options.line || 270,
      lineRule: "auto",
    },
    border: options.border,
    indent: options.indent,
    keepNext: options.keepNext,
  });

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
    shading: options.shading,
    wordWrap: options.wordWrap,
    verticalAlign: options.verticalAlign || VerticalAlign.TOP,
  });

const layoutTable = (rows, options = {}) =>
  new Table({
    rows,
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: options.borders || noBorders,
    layout: "fixed",
  });

const sectionTitle = (label, color = COLORS.deepRed) =>
  paragraph(textRun(label, {
    size: 22,
    bold: true,
    color,
    characterSpacing: 35,
  }), {
    alignment: AlignmentType.CENTER,
    after: 120,
    border: {
      bottom: {
        style: BorderStyle.SINGLE,
        size: 12,
        color,
      },
    },
  });

const leftHeading = (label) =>
  paragraph(textRun(label, {
    size: 20,
    bold: true,
    color: COLORS.white,
    characterSpacing: 35,
  }), {
    before: 230,
    after: 120,
  });

const listLine = (value, color = COLORS.body) =>
  paragraph(textRun(`- ${value}`, { color, size: 20 }), {
    after: 45,
    line: 250,
    indent: {
      left: 120,
      hanging: 120,
    },
  });

const fetchImageData = async (imageSource, options = {}) => {
  if (!imageSource) return null;

  try {
    const response = await fetch(imageSource);
    if (!response.ok) return null;

    const blob = await response.blob();

    if (!options.circular) {
      return {
        data: await blob.arrayBuffer(),
        type: "png",
      };
    }

    const bitmap = await createImageBitmap(blob);
    const sourceSize = Math.min(bitmap.width, bitmap.height);
    const outputSize = 260;
    const canvas = document.createElement("canvas");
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
      (bitmap.width - sourceSize) / 2,
      (bitmap.height - sourceSize) / 2,
      sourceSize,
      sourceSize,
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
    console.error("CreativeBold image could not be added to Word document:", error);
    return null;
  }
};

const createQrImage = async (resumeData) => {
  const contact = resumeData.contact || {};
  const qrValue = [
    `Phone: ${safeText(contact.phone)}`,
    `Email: ${safeText(contact.email)}`,
    `Location: ${safeText(contact.location)}`,
    `LinkedIn: ${safeText(contact.linkedin)}`,
  ]
    .filter((line) => !line.endsWith(": "))
    .join("\n");

  try {
    const dataUrl = await QRCode.toDataURL(qrValue || safeText(resumeData.fullName), {
      margin: 1,
      width: 160,
      color: {
        dark: `#${COLORS.white}`,
        light: `#${COLORS.red}`,
      },
    });

    return fetchImageData(dataUrl);
  } catch (error) {
    console.error("CreativeBold QR code could not be added to Word document:", error);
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

const splitJobTitle = (jobTitle) => {
  const parts = safeText(jobTitle).split(/\s+/).filter(Boolean);
  return [parts[0] || "", parts.slice(1).join(" ")];
};

const createLeftColumn = (resumeData, profileImage, qrImage) => {
  const contact = resumeData.contact || {};
  const [titleFirst, titleRest] = splitJobTitle(resumeData.jobTitle);
  const children = [];

  if (profileImage) {
    children.push(
      paragraph(
        new ImageRun({
          type: profileImage.type,
          data: profileImage.data,
          transformation: {
            width: 130,
            height: 130,
          },
          altText: {
            title: "Profile photo",
            description: "Candidate profile photo",
            name: "Profile photo",
          },
        }),
        {
          alignment: AlignmentType.CENTER,
          after: 180,
        }
      )
    );
  }

  if (qrImage) {
    children.push(
      paragraph(
        new ImageRun({
          type: qrImage.type,
          data: qrImage.data,
          transformation: {
            width: 82,
            height: 82,
          },
          altText: {
            title: "Contact QR code",
            description: "QR code with candidate contact details",
            name: "Contact QR code",
          },
        }),
        {
          alignment: AlignmentType.CENTER,
          before: 120,
          after: 260,
        }
      )
    );
  }

  [titleFirst, titleRest].filter(Boolean).forEach((line) => {
    children.push(
      paragraph(textRun(line.toUpperCase(), {
        size: 38,
        bold: true,
        color: COLORS.white,
        characterSpacing: 50,
      }), {
        alignment: AlignmentType.CENTER,
        after: 30,
        line: 310,
      })
    );
  });

  children.push(leftHeading("CONTACT"));
  [contact.phone, contact.email, contact.location, contact.linkedin]
    .filter(Boolean)
    .forEach((item) => children.push(listLine(item, COLORS.white)));

  children.push(
    paragraph([], {
      after: 130,
      border: {
        bottom: {
          style: BorderStyle.SINGLE,
          size: 4,
          color: "FCA5A5",
        },
      },
    })
  );

  children.push(leftHeading("SKILLS"));
  (Array.isArray(resumeData.skills) ? resumeData.skills : [])
    .filter(Boolean)
    .forEach((skill) => children.push(listLine(skill, COLORS.white)));

  return children;
};

const createCard = (children, railImage) =>
  layoutTable([
    new TableRow({
      children: [
        tableCell([
          paragraph(railImage ? new ImageRun({
            data: railImage,
            type: "png",
            transformation: { width: 12, height: 92 },
          }) : textRun("", { size: 2 }), { alignment: AlignmentType.CENTER, after: 0 }),
        ], {
          width: 2,
          shading: { fill: COLORS.cardBg },
        }),
        tableCell(children, {
          width: 98,
          shading: { fill: COLORS.cardBg },
          margins: {
            top: 45,
            bottom: 35,
            left: 170,
            right: 170,
          },
        }),
      ],
    }),
  ]);

const createExperienceCard = (job, railImage) => {
  const children = [
    paragraph(textRun(job.title, {
      size: 24,
      bold: true,
      color: COLORS.muted,
    }), {
      after: 40,
      keepNext: true,
    }),
  ];

  if (job.duration) {
    children.push(
      paragraph(textRun(job.duration, {
        size: 20,
        bold: true,
        color: COLORS.deepRed,
      }), {
        after: 45,
        keepNext: true,
      })
    );
  }

  if (job.company) {
    children.push(
      paragraph(textRun(job.company, {
        size: 20,
        color: COLORS.body,
      }), {
        after: 45,
      })
    );
  }

  if (job.description) {
    children.push(paragraph(textRun(job.description, { size: 20 }), {
      after: 10,
      line: 260,
    }));
  }

  return createCard(children, railImage);
};

const createEducationCard = (education, railImage) => {
  const children = [
    paragraph(textRun(education.institute || education.school || education.university, {
      size: 24,
      bold: true,
      color: COLORS.muted,
    }), {
      after: 40,
      keepNext: true,
    }),
  ];

  [education.degree, education.duration, education.location]
    .filter(Boolean)
    .forEach((line, index) => {
      children.push(
        paragraph(textRun(line, {
          size: 20,
          bold: index === 1,
          color: index === 1 ? COLORS.deepRed : COLORS.body,
        }), {
          after: 35,
        })
      );
    });

  if (education.description) {
    children.push(paragraph(textRun(education.description, { size: 20 }), {
      after: 10,
      line: 260,
    }));
  }

  return createCard(children, railImage);
};

const createSummaryBox = (summary) => layoutTable([new TableRow({ children: [tableCell([
  paragraph(textRun(summary, { size: 20 }), { after: 0, line: 440 }),
], {
  shading: { fill: "FFF8F8" },
  borders: {
    top: { style: BorderStyle.SINGLE, size: 4, color: COLORS.line },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: COLORS.line },
    left: { style: BorderStyle.SINGLE, size: 14, color: COLORS.deepRed },
    right: { style: BorderStyle.SINGLE, size: 4, color: COLORS.line },
  },
  margins: { top: 300, bottom: 300, left: 260, right: 260 },
})] })]);

const createRightColumn = (resumeData, railImage) => {
  const children = [
    paragraph(textRun(safeText(resumeData.fullName).toUpperCase(), {
      size: 50,
      bold: true,
      color: COLORS.muted,
    }), {
      alignment: AlignmentType.CENTER,
      before: 80,
      after: 380,
      line: 330,
    }),
    sectionTitle("PROFILE SUMMARY"),
    createSummaryBox(resumeData.summary),
    paragraph([], { after: 280 }),
    sectionTitle("WORK EXPERIENCE"),
  ];

  (Array.isArray(resumeData.experience) ? resumeData.experience : [])
    .filter(Boolean)
    .forEach((job) => {
      children.push(createExperienceCard(job, railImage));
    });

  children.push(sectionTitle("EDUCATION"));

  (Array.isArray(resumeData.education) ? resumeData.education : [])
    .filter(Boolean)
    .forEach((education) => {
      children.push(createEducationCard(education, railImage));
      children.push(paragraph([], { after: 100 }));
    });

  return children;
};

export const downloadCreativeBoldDocx = async (resumeData) => {
  const createRailImage = async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 48;
    canvas.height = 368;
    const context = canvas.getContext("2d");
    context.strokeStyle = `#${COLORS.deepRed}`;
    context.lineWidth = 8;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    context.moveTo(44, 4);
    context.lineTo(18, 4);
    context.quadraticCurveTo(4, 4, 4, 18);
    context.lineTo(4, 350);
    context.quadraticCurveTo(4, 364, 18, 364);
    context.lineTo(44, 364);
    context.stroke();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    return blob ? await blob.arrayBuffer() : null;
  };

  const [profileImage, qrImage, railImage] = await Promise.all([
    fetchImageData(resumeData.profileImage, { circular: true }),
    createQrImage(resumeData),
    createRailImage(),
  ]);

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
              line: 270,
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
        children: [
          layoutTable([
            new TableRow({
              children: [
                tableCell(createLeftColumn(resumeData, profileImage, qrImage), {
                  width: 33,
                  shading: { fill: COLORS.red },
                  wordWrap: false,
                  margins: {
                    top: 520,
                    bottom: 520,
                    left: 340,
                    right: 340,
                  },
                }),
                tableCell(createRightColumn(resumeData, railImage), {
                  width: 67,
                  shading: { fill: COLORS.rightBg },
                  margins: {
                    top: 620,
                    bottom: 520,
                    left: 620,
                    right: 620,
                  },
                }),
              ],
            }),
          ]),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileStem = safeText(resumeData.fullName)
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-+|-+$/g, "");

  downloadBlob(blob, `${fileStem || "CreativeBold"}-Resume.docx`);
};
