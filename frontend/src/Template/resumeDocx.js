import {
  AlignmentType,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  TextRun,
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

const heading = (label) =>
  paragraph(text(label, { bold: true, size: 24, color: "111111" }), {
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

const buildSections = (data) => {
  const role = activeRoleData(data);
  const sections = [];
  const summary = safeText(data.summary || data.profile || data.about || role?.summary || data.tagline);

  if (summary) {
    sections.push(heading("Profile"));
    sections.push(paragraph(text(summary)));
  }

  const contacts = contactLines(data);
  if (contacts.length) {
    sections.push(heading("Contact"));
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
    sections.push(heading(label));
    items.forEach((item) => sections.push(bullet(item)));
  });

  const experience = buildExperience(data);
  if (experience.length) {
    sections.push(heading("Experience"));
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
    sections.push(heading("Projects"));
    projects.forEach((project) => {
      const lines = itemLines(project, ["title", "year", "description"]);
      if (lines.length) sections.push(bullet(lines.join(" - ")));
    });
  }

  const education = asArray(data.education || data.sidebarEducation);
  if (education.length) {
    sections.push(heading("Education"));
    education.forEach((item) => {
      const lines = itemLines(item, ["degree", "school", "university", "subject", "meta", "year", "duration", "description"]);
      if (lines.length) sections.push(bullet(lines.join(" - ")));
    });
  }

  const references = asArray(data.references);
  if (references.length) {
    sections.push(heading("References"));
    references.forEach((item) => {
      const lines = itemLines(item, ["name", "title", "contact"]);
      if (lines.length) sections.push(bullet(lines.join(" - ")));
    });
  }

  return sections;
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
          paragraph(text(fullName, { bold: true, size: 34, color: "111111" }), {
            alignment: AlignmentType.CENTER,
            after: 80,
          }),
          ...(jobTitle
            ? [
                paragraph(text(titleCase(jobTitle), { size: 24, color: "555555" }), {
                  alignment: AlignmentType.CENTER,
                  after: 180,
                }),
              ]
            : []),
          ...buildSections(data),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  downloadBlob(blob, `${fileStem || options.templateId || "Resume"}-Resume.docx`);
};
