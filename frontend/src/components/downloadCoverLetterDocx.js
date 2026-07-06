import {
  AlignmentType,
  Document,
  Packer,
  PageOrientation,
  Paragraph,
  TextRun,
} from "docx";

const safeText = (value) => String(value || "").replace(/\u00a0/g, " ");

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

  const dateText = safeText(previewElement.querySelector(".cover-date")?.textContent);
  const children = [];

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
        alignment: AlignmentType.RIGHT,
        spacing: { after: 420, line: 320, lineRule: "auto" },
      })
    );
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
