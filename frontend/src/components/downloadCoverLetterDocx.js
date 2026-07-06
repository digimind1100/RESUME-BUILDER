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

const safeText = (value) => String(value || "").replace(/\u00a0/g, " ");

const noneBorder = {
  style: BorderStyle.NONE,
  size: 0,
  color: "FFFFFF",
};

const noBorders = {
  top: noneBorder,
  bottom: noneBorder,
  left: noneBorder,
  right: noneBorder,
  insideHorizontal: noneBorder,
  insideVertical: noneBorder,
};

const border = (color = "242424", size = 6) => ({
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

const createRunsFromNode = (node, inherited = {}) => {
  if (node.nodeType === Node.TEXT_NODE) {
    const text = safeText(node.textContent);

    return text
      ? [
          new TextRun({
            text,
            font: "Arial",
            size: 22,
            bold: inherited.bold,
            italics: inherited.italics,
            underline: inherited.underline ? {} : undefined,
            color: "111827",
          }),
        ]
      : [];
  }

  if (node.nodeType !== Node.ELEMENT_NODE) return [];

  const tagName = node.tagName.toLowerCase();
  const nextStyle = {
    ...inherited,
    bold: inherited.bold || ["b", "strong"].includes(tagName),
    italics: inherited.italics || ["i", "em"].includes(tagName),
    underline: inherited.underline || tagName === "u",
  };

  if (tagName === "br") {
    return [new TextRun({ text: "", break: 1 })];
  }

  return Array.from(node.childNodes).flatMap((childNode) =>
    createRunsFromNode(childNode, nextStyle)
  );
};

const createParagraphFromBlock = (node, options = {}) => {
  const runs = Array.from(node.childNodes).flatMap((childNode) =>
    createRunsFromNode(childNode)
  );

  return new Paragraph({
    children: runs.length
      ? runs
      : [new TextRun({ text: safeText(node.textContent), font: "Arial", size: 22 })],
    alignment: options.alignment,
    spacing: {
      before: options.before || 0,
      after: options.after || 160,
      line: 320,
      lineRule: "auto",
    },
  });
};

const centeredText = (text, options = {}) =>
  new Paragraph({
    children: [
      new TextRun({
        text: safeText(text),
        font: options.font || "Arial",
        size: options.size || 22,
        bold: Boolean(options.bold),
        color: options.color || "111827",
        characterSpacing: options.characterSpacing,
      }),
    ],
    alignment: AlignmentType.CENTER,
    spacing: {
      before: options.before || 0,
      after: options.after || 0,
      line: options.line || 276,
      lineRule: "auto",
    },
  });

const horizontalRule = () =>
  new Paragraph({
    children: [new TextRun({ text: "", font: "Arial", size: 2 })],
    spacing: { before: 0, after: 0, line: 80, lineRule: "auto" },
    border: { bottom: border("242424", 6) },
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
    verticalAlign: VerticalAlign.CENTER,
  });

const CONTACT_ICONS = ["☎", "✉", "⌖"];

const createContactTable = (items) =>
  new Table({
    rows: [
      new TableRow({
        children: items.map((item, index) =>
          tableCell(
            [
              new Paragraph({
                children: [
                  new TextRun({
                    text: `${CONTACT_ICONS[index] || ""} `,
                    font: "Segoe UI Symbol",
                    size: 17,
                    color: "111827",
                  }),
                  new TextRun({
                    text: item,
                    font: "Arial",
                    size: 17,
                    color: "111827",
                  }),
                ],
                alignment: AlignmentType.CENTER,
                spacing: { after: 0, line: 230, lineRule: "auto" },
              }),
            ],
            {
              width: 100 / Math.max(items.length, 1),
              margins: { top: 85, bottom: 85, left: 70, right: 70 },
            }
          )
        ),
      }),
    ],
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: noBorders,
    layout: "fixed",
  });

const splitPlainTextParagraphs = (text) =>
  safeText(text)
    .split(/\n{2,}|\r{2,}/)
    .map((item) => item.trim())
    .filter(Boolean);

const getContentParagraphs = (contentElement) => {
  const blockNodes = Array.from(contentElement.childNodes).filter((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      return safeText(node.textContent).trim();
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return false;

    const tagName = node.tagName.toLowerCase();
    return ["p", "div", "section", "article", "h1", "h2", "h3", "ul", "ol", "li"].includes(tagName);
  });

  if (!blockNodes.length) {
    return splitPlainTextParagraphs(contentElement.innerText).map(
      (text) =>
        new Paragraph({
          children: [new TextRun({ text, font: "Arial", size: 22, color: "111827" })],
          spacing: { after: 160, line: 320, lineRule: "auto" },
        })
    );
  }

  return blockNodes.flatMap((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      return splitPlainTextParagraphs(node.textContent).map(
        (text) =>
          new Paragraph({
            children: [new TextRun({ text, font: "Arial", size: 22, color: "111827" })],
            spacing: { after: 160, line: 320, lineRule: "auto" },
          })
      );
    }

    const tagName = node.tagName.toLowerCase();
    const classList = node.classList;

    if (classList?.contains("cover-signature-gap")) {
      return [
        new Paragraph({
          children: [new TextRun({ text: "", font: "Arial", size: 22 })],
          spacing: { before: 0, after: 760, line: 320, lineRule: "auto" },
        }),
      ];
    }

    if (classList?.contains("cover-letter-spacer")) {
      return [
        new Paragraph({
          children: [new TextRun({ text: "", font: "Arial", size: 8 })],
          spacing: { before: 0, after: 100, line: 120, lineRule: "auto" },
        }),
      ];
    }

    if (tagName === "ul" || tagName === "ol") {
      return Array.from(node.querySelectorAll("li")).map(
        (item) =>
          new Paragraph({
            children: createRunsFromNode(item),
            bullet: { level: 0 },
            spacing: { after: 90, line: 300, lineRule: "auto" },
          })
      );
    }

    return [createParagraphFromBlock(node)];
  });
};

export async function downloadCoverLetterDocx({
  previewElement,
  contentElement,
  fileName = "Cover-Letter.docx",
}) {
  if (!previewElement || !contentElement) return;

  const nameText = safeText(previewElement.querySelector(".cover-letter-head h1")?.textContent);
  const titleText = safeText(previewElement.querySelector(".cover-letter-head p")?.textContent);
  const contactItems = Array.from(
    previewElement.querySelectorAll(".cover-contact-text")
  )
    .map((item) => safeText(item.textContent))
    .filter(Boolean);
  const dateText = safeText(previewElement.querySelector(".cover-letter-date")?.textContent);
  const recipientLines = Array.from(
    previewElement.querySelectorAll(".cover-recipient-block div")
  )
    .map((item) => safeText(item.textContent))
    .filter(Boolean);
  const children = [];

  if (nameText) {
    children.push(
      centeredText(nameText.toUpperCase(), {
        size: 34,
        bold: true,
        characterSpacing: 85,
        after: 90,
      })
    );
  }

  if (titleText) {
    children.push(
      centeredText(titleText.toUpperCase(), {
        size: 19,
        bold: true,
        characterSpacing: 95,
        after: 160,
      })
    );
  }

  if (contactItems.length) {
    children.push(horizontalRule());
    children.push(createContactTable(contactItems));
    children.push(horizontalRule());
  }

  if (dateText) {
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: dateText,
            font: "Arial",
            size: 22,
            color: "111827",
          }),
        ],
        alignment: AlignmentType.LEFT,
        spacing: { before: 430, after: 280, line: 320, lineRule: "auto" },
      })
    );
  }

  if (recipientLines.length) {
    recipientLines.forEach((line, index) => {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: line,
              font: "Arial",
              size: 21,
              color: "111827",
              bold: index === 0,
            }),
          ],
          spacing: {
            after: index === recipientLines.length - 1 ? 360 : 35,
            line: 280,
            lineRule: "auto",
          },
        })
      );
    });
  }

  children.push(...getContentParagraphs(contentElement));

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
              line: 320,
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
              top: 1134,
              right: 1134,
              bottom: 1134,
              left: 1134,
            },
          },
        },
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  downloadBlob(blob, fileName);
}
