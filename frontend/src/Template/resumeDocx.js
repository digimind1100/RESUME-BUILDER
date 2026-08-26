import {
  AlignmentType,
  Document,
  HeadingLevel,
  ImageRun,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from "docx";

const safeText = (value) => String(value || "").replace(/\r/g, "").trim();

const titleCase = (value) =>
  safeText(value)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const asArray = (value) => {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === "string") {
    return value
      .split(/\n|•/g)
      .map(safeText)
      .filter(Boolean);
  }
  return [];
};

const text = (value, options = {}) =>
  new TextRun({
    text: safeText(value),
    bold: Boolean(options.bold),
    italics: Boolean(options.italics),
    size: options.size || 22,
    color: options.color || "222222",
  });

const paragraph = (children, options = {}) =>
  new Paragraph({
    children: Array.isArray(children) ? children : [children],
    alignment: options.alignment,
    heading: options.heading,
    bullet: options.bullet,
    spacing: {
      before: options.before || 0,
      after: options.after ?? 120,
      line: options.line || 276,
    },
  });

const heading = (label, accent = "111111") =>
  paragraph(text(label.toUpperCase(), { bold: true, size: 24, color: accent }), {
    heading: HeadingLevel.HEADING_2,
    before: 180,
    after: 80,
  });

const bullet = (value) =>
  paragraph(text(value), {
    bullet: { level: 0 },
    after: 60,
  });

const itemLines = (item, preferredKeys = []) => {
  if (typeof item === "string") return [safeText(item)];
  if (!item || typeof item !== "object") return [];

  const keys = preferredKeys.length ? preferredKeys : Object.keys(item);
  return keys
    .map((key) => {
      const value = item[key];
      if (Array.isArray(value) || (value && typeof value === "object")) return "";
      return safeText(value);
    })
    .filter(Boolean);
};

const contactLines = (data) => {
  if (Array.isArray(data.contact)) return data.contact.map(safeText).filter(Boolean);

  const contacts = [];
  const contact = data.contact && typeof data.contact === "object" ? data.contact : {};
  const info = data.info && typeof data.info === "object" ? data.info : {};

  [
    contact.email || info.email,
    contact.phone || info.phone || info.telephone,
    contact.location,
    [info.address, info.city, info.state, info.zip].map(safeText).filter(Boolean).join(", "),
    contact.linkedin || info.linkedin,
    contact.github || info.github,
    contact.website || info.portfolio || info.profileLink,
  ]
    .map(safeText)
    .filter(Boolean)
    .forEach((line) => contacts.push(line));

  return [...new Set(contacts)];
};

const activeRoleData = (data) => {
  const activeRole = data.activeRole;
  if (!activeRole || !data.roles || typeof data.roles !== "object") return null;
  return data.roles[activeRole] || null;
};

const buildExperience = (data) => {
  const role = activeRoleData(data);
  return Array.isArray(data.experience)
    ? data.experience
    : Array.isArray(role?.experiences)
      ? role.experiences
      : [];
};

const buildSections = (data, options = {}) => {
  const role = activeRoleData(data);
  const sections = [];
  const summary = safeText(data.summary || data.profile || data.about || role?.summary || data.tagline);

  if (summary) {
    sections.push(heading("Profile", options.accent));
    sections.push(paragraph(text(summary)));
  }

  const contacts = contactLines(data);
  if (contacts.length) {
    sections.push(heading("Contact", options.accent));
    contacts.forEach((line) => sections.push(bullet(line)));
  }

  const listSections = [
    ["Skills", data.skills],
    ["Technical Skills", data.tools || data.software || data.techStack],
    ["Highlights", data.highlights || role?.highlights],
    ["Licenses", data.licenses],
    ["Languages", data.languages],
    ["Specializations", data.specializations],
    ["Achievements", data.achievements],
    ["Certifications", data.certifications],
    ["Competencies", data.competencies],
    ["Methods", data.methods],
  ];

  listSections.forEach(([label, value]) => {
    const items = asArray(value);
    if (!items.length) return;
    sections.push(heading(label, options.accent));
    items.forEach((item) => sections.push(bullet(item)));
  });

  const experience = buildExperience(data);
  if (experience.length) {
    sections.push(heading("Experience", options.accent));
    experience.forEach((job) => {
      const lines = itemLines(job, ["title", "company", "location", "dates", "duration"]);
      if (lines.length) {
        sections.push(paragraph(text(lines.join(" | "), { bold: true }), { after: 60 }));
      }

      asArray(job.bullets).forEach((line) => sections.push(bullet(line)));

      if (job.description) {
        sections.push(paragraph(text(job.description), { after: 80 }));
      }
    });
  }

  const projects = asArray(data.projects);
  if (projects.length) {
    sections.push(heading("Projects", options.accent));
    projects.forEach((project) => {
      const lines = itemLines(project, ["title", "year", "description"]);
      if (lines.length) sections.push(bullet(lines.join(" - ")));
    });
  }

  const education = asArray(data.education || data.sidebarEducation);
  if (education.length) {
    sections.push(heading("Education", options.accent));
    education.forEach((item) => {
      const lines = itemLines(item, ["degree", "school", "university", "subject", "meta", "year", "duration", "description"]);
      if (lines.length) sections.push(bullet(lines.join(" - ")));
    });
  }

  const references = asArray(data.references);
  if (references.length) {
    sections.push(heading("References", options.accent));
    references.forEach((item) => {
      const lines = itemLines(item, ["name", "title", "contact"]);
      if (lines.length) sections.push(bullet(lines.join(" - ")));
    });
  }

  return sections;
};

const buildTwoColumnBody = (data, options = {}) => {
  const accent = options.accent || "111111";
  const sidebarChildren = [];
  const mainChildren = [];
  const summary = safeText(data.summary || data.profile || data.about || activeRoleData(data)?.summary || data.tagline);

  const contacts = contactLines(data);
  if (contacts.length) {
    sidebarChildren.push(heading("Contact", accent));
    contacts.forEach((line) => sidebarChildren.push(paragraph(text(line, { size: 19 }), { after: 70 })));
  }

  [
    ["Skills", data.skills],
    ["Technical Skills", data.tools || data.software || data.techStack],
    ["Certifications", data.certifications],
    ["Languages", data.languages],
    ["Licenses", data.licenses],
  ].forEach(([label, value]) => {
    const items = asArray(value);
    if (!items.length) return;
    sidebarChildren.push(heading(label, accent));
    items.forEach((item) => sidebarChildren.push(bullet(item)));
  });

  const sidebarEducation = asArray(data.sidebarEducation);
  if (sidebarEducation.length) {
    sidebarChildren.push(heading("Education", accent));
    sidebarEducation.forEach((item) => {
      const lines = itemLines(item, ["degree", "school", "year", "duration"]);
      if (lines.length) sidebarChildren.push(paragraph(text(lines.join(" - "), { size: 19 }), { after: 90 }));
    });
  }

  if (summary) {
    mainChildren.push(heading("Profile", accent));
    mainChildren.push(paragraph(text(summary)));
  }

  const experience = buildExperience(data);
  if (experience.length) {
    mainChildren.push(heading("Experience", accent));
    experience.forEach((job) => {
      const lines = itemLines(job, ["title", "company", "school", "location", "dates", "duration"]);
      if (lines.length) mainChildren.push(paragraph(text(lines.join(" | "), { bold: true }), { after: 60 }));
      asArray(job.bullets).forEach((line) => mainChildren.push(bullet(line)));
      if (job.description) mainChildren.push(paragraph(text(job.description), { after: 90 }));
    });
  }

  [
    ["Projects", data.projects, ["title", "year", "description"]],
    ["Education", data.education, ["degree", "school", "university", "subject", "year", "duration", "description"]],
    ["References", data.references, ["name", "title", "contact"]],
  ].forEach(([label, value, keys]) => {
    const items = asArray(value);
    if (!items.length || (label === "Education" && sidebarEducation.length)) return;
    mainChildren.push(heading(label, accent));
    items.forEach((item) => {
      const lines = itemLines(item, keys);
      if (lines.length) mainChildren.push(bullet(lines.join(" - ")));
    });
  });

  const role = activeRoleData(data);
  const highlights = asArray(data.highlights || role?.highlights);
  if (highlights.length) {
    mainChildren.push(heading("Highlights", accent));
    highlights.forEach((item) => mainChildren.push(bullet(item)));
  }

  if (!sidebarChildren.length) sidebarChildren.push(paragraph(text("")));
  if (!mainChildren.length) mainChildren.push(paragraph(text("")));

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    columnWidths: [2900, 6200],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 2900, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, fill: options.sidebar || "F2F2F2", color: "auto" },
            margins: { top: 180, bottom: 220, left: 220, right: 220 },
            verticalAlign: VerticalAlign.TOP,
            children: sidebarChildren,
          }),
          new TableCell({
            width: { size: 6200, type: WidthType.DXA },
            margins: { top: 180, bottom: 220, left: 320, right: 180 },
            verticalAlign: VerticalAlign.TOP,
            children: mainChildren,
          }),
        ],
      }),
    ],
  });
};

const imageType = (source = "") =>
  /\.jpe?g(?:\?|$)/i.test(source) || /^data:image\/jpe?g/i.test(source)
    ? "jpg"
    : "png";

const loadImage = async (source) => {
  if (!source) return null;
  try {
    const response = await fetch(source);
    if (!response.ok) return null;
    return {
      data: new Uint8Array(await response.arrayBuffer()),
      type: imageType(source),
    };
  } catch (error) {
    console.warn("Profile picture could not be added to the Word document:", error);
    return null;
  }
};

const buildHeader = (fullName, jobTitle, options, profileImage) => {
  const accent = options.accent || "111111";
  const nameAndTitle = [
    paragraph(text(fullName, { bold: true, size: 34, color: "FFFFFF" }), {
      after: 70,
    }),
    ...(jobTitle
      ? [paragraph(text(titleCase(jobTitle), { size: 23, color: "FFFFFF" }), { after: 0 })]
      : []),
  ];

  if (!profileImage) {
    return [
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: [
              new TableCell({
                shading: { type: ShadingType.CLEAR, fill: accent, color: "auto" },
                margins: { top: 260, bottom: 260, left: 320, right: 320 },
                children: nameAndTitle,
              }),
            ],
          }),
        ],
      }),
      paragraph(text(""), { after: 80 }),
    ];
  }

  return [
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      columnWidths: [1800, 7300],
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: 1800, type: WidthType.DXA },
              verticalAlign: VerticalAlign.CENTER,
              shading: { type: ShadingType.CLEAR, fill: options.sidebar || accent, color: "auto" },
              margins: { top: 150, bottom: 150, left: 150, right: 150 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new ImageRun({
                      data: profileImage.data,
                      type: profileImage.type,
                      transformation: { width: 92, height: 92 },
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 7300, type: WidthType.DXA },
              verticalAlign: VerticalAlign.CENTER,
              shading: { type: ShadingType.CLEAR, fill: accent, color: "auto" },
              margins: { top: 260, bottom: 260, left: 360, right: 300 },
              children: nameAndTitle,
            }),
          ],
        }),
      ],
    }),
    paragraph(text(""), { after: 80 }),
  ];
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

export const downloadResumeDocx = async (resumeData, options = {}) => {
  const data = resumeData || {};
  const fullName = safeText(data.fullName || data.info?.fullName || options.templateId || "Resume");
  const jobTitle = safeText(data.jobTitle || activeRoleData(data)?.title);
  const fileStem = fullName.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
  const profileImage = options.photo
    ? await loadImage(data.profileImage || data.photo || data.info?.profileImage)
    : null;

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720,
              right: 720,
              bottom: 720,
              left: 720,
            },
          },
        },
        children: [
          ...buildHeader(fullName, jobTitle, options, profileImage),
          ...(options.sidebar
            ? [buildTwoColumnBody(data, options)]
            : buildSections(data, options)),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  downloadBlob(blob, `${fileStem || options.templateId || "Resume"}-Resume.docx`);
};
