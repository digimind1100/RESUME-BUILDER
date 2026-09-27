import { jsPDF } from 'jspdf';
import { Document, Packer, Paragraph, TextRun, ExternalHyperlink, Table, TableRow, TableCell, WidthType, BorderStyle } from 'docx';

export const colors = { navy: '#142d45', teal: '#087f83', pale: '#edf6f6', ink: '#253443' };
export const safeUrl = value => /^https?:\/\//i.test(value || '') ? value : undefined;
const present = value => String(value ?? '').trim();
const hasContent = value => typeof value === 'string' ? Boolean(present(value)) : Array.isArray(value) ? value.some(hasContent) : value && typeof value === 'object' ? Object.values(value).some(hasContent) : false;
const entries = values => (values || []).filter(hasContent);

// All formats consume these same semantic blocks, including profile visibility.
export function contentBlocks(data) {
  const blocks = [];
  const add = (kind, text, extra = {}) => { if (present(text)) blocks.push({ kind, text: present(text), ...extra }); };
  const heading = text => add('heading', text);
  const pairs = (label, list, kind = 'pair') => {
    const visible = entries(list);
    if (!visible.length) return;
    heading(label);
    if (kind === 'cards' || kind === 'tools') blocks.push({ kind, cells: visible.map(x => ({ text: [x.title, x.detail].filter(present).join('\n') })) });
    else visible.forEach(x => add('pair', [x.title, x.detail].filter(present).join('\n')));
  };
  add('name', data.fullName);
  add('role', data.jobTitle);
  add('contact', Object.values(data.contact || {}).filter(present).join('  |  '));
  (data.socials || []).filter(x => x.enabled && present(x.url)).forEach(x => add('social', `${x.label}: ${x.url}`, { url: safeUrl(x.url) }));
  if (present(data.summary)) { heading('Professional Summary'); add('summary', data.summary); }
  pairs('Key Achievements', data.achievements, 'cards');
  const jobs = (label, values) => {
    const visible = entries(values);
    if (!visible.length) return;
    heading(label);
    visible.forEach((job, index) => {
      if (label === 'Career Experience' && index === 2) blocks.push({ kind: 'break' });
      add('job', [job.title, job.employer].filter(present).join(' | '));
      add('meta', [job.location, job.dates].filter(present).join(' | '));
      entries(job.bullets).forEach(bullet => add('bullet', bullet));
      blocks.push({ kind: 'gap' });
    });
  };
  jobs('Career Experience', data.experience);
  const skills = entries(data.skills);
  pairs('Skills', skills.slice(0, 3));
  if (skills.length > 3 || entries(data.tools).length || entries(data.additional).length || entries(data.certifications).length || entries(data.education).length) blocks.push({ kind: 'break' });
  pairs(skills.length > 3 ? 'Skills (continued)' : 'Skills', skills.slice(3));
  pairs('Tools & Platforms', data.tools, 'tools');
  jobs('Additional Experience', data.additional);
  pairs('Certifications', data.certifications);
  pairs('Education', data.education);
  return blocks;
}

const style = kind => ({
  name: { size: 25, bold: true, color: '#ffffff', bg: colors.navy, pad: 10 },
  role: { size: 12, color: '#ffffff', bg: colors.navy, pad: 7 },
  heading: { size: 11, bold: true, color: colors.teal, pad: 6 },
  job: { size: 10, bold: true, color: colors.navy, pad: 2 },
  meta: { size: 8.5, color: '#536170', pad: 2 },
  summary: { size: 9.5, color: colors.ink, bg: colors.pale, pad: 8 },
  cards: { size: 9, color: colors.navy, bg: colors.pale, pad: 7 },
  tools: { size: 9, color: colors.ink, pad: 4 },
  contact: { size: 8.5, color: colors.ink, pad: 5 },
  social: { size: 8.5, color: colors.teal, pad: 2 },
}[kind] || { size: 9.5, color: colors.ink, pad: 3 });

export function layoutResume(data) {
  const measure = new jsPDF({ unit: 'pt', format: 'a4' });
  const pages = [[]];
  const margin = 43, width = 509, bottom = 793;
  let y = margin;
  const next = () => { if (pages.at(-1).length) { pages.push([]); y = margin; } };
  for (const block of contentBlocks(data)) {
    if (block.kind === 'break') { if (y > 400) next(); continue; }
    if (block.kind === 'gap') { y += 6; continue; }
    const s = style(block.kind), lh = s.size * 1.25;
    measure.setFont('helvetica', s.bold ? 'bold' : 'normal'); measure.setFontSize(s.size);
    const cols = block.kind === 'cards' ? 3 : block.kind === 'tools' ? 2 : 1;
    const cells = block.cells || [{ text: block.kind === 'bullet' ? `• ${block.text}` : block.text, url: block.url }];
    const cw = (width - (cols - 1) * 8) / cols;
    for (let offset = 0; offset < cells.length; offset += cols) {
      const row = cells.slice(offset, offset + cols).map(cell => ({ ...cell, lines: measure.splitTextToSize(cell.text, cw - s.pad * 2) }));
      let lineIndex = 0;
      const lineCount = Math.max(...row.map(cell => cell.lines.length));
      // Keep headings with following content, and ordinary paragraphs/bullets intact.
      const height = lineCount * lh + s.pad * 2;
      const reserve = block.kind === 'heading' ? 55 : block.kind === 'job' ? 45 : block.kind === 'meta' ? 22 : 0;
      if (y + height + reserve > bottom && height < bottom - margin) next();
      while (lineIndex < lineCount) {
        let take = Math.min(lineCount - lineIndex, Math.floor((bottom - y - s.pad * 2) / lh));
        if (take < 1) { next(); continue; }
        const h = take * lh + s.pad * 2;
        pages.at(-1).push({ ...block, ...s, x: margin, y, width, height: h, lh, cells: row.map((cell, i) => ({ ...cell, x: margin + i * (cw + 8), width: cw, lines: cell.lines.slice(lineIndex, lineIndex + take) })) });
        y += h; lineIndex += take;
        if (lineIndex < lineCount) next();
      }
    }
  }
  return pages.filter(page => page.length);
}

export function createPdf(data) {
  const pdf = new jsPDF({ unit: 'pt', format: 'a4', compress: true });
  const pages = layoutResume(data);
  pages.forEach((page, index) => {
    if (index) pdf.addPage();
    page.forEach(block => {
      pdf.setFont('helvetica', block.bold ? 'bold' : 'normal'); pdf.setFontSize(block.size);
      block.cells.forEach(cell => {
        if (block.bg) { pdf.setFillColor(block.bg); pdf.rect(cell.x, block.y, cell.width, block.height, 'F'); }
        pdf.setTextColor(block.color);
        cell.lines.forEach((line, i) => pdf.text(line, cell.x + block.pad, block.y + block.pad + block.size + i * block.lh));
        if (cell.url) pdf.link(cell.x, block.y, cell.width, block.height, { url: cell.url });
      });
    });
    pdf.setFontSize(8); pdf.setTextColor('#536170'); pdf.text(`${index + 1} / ${pages.length}`, 552, 817, { align: 'right' });
  });
  return pdf;
}

export function createDocx(data) {
  const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const children = [];
  layoutResume(data).forEach((page, pageIndex) => {
    let previousY = 43;
    page.forEach((block, index) => {
      const paragraphs = cell => cell.lines.map((line, i) => {
        const run = new TextRun({ text: line, font: 'Arial', size: block.size * 2, bold: block.bold, color: block.color.slice(1) });
        return new Paragraph({ children: cell.url ? [new ExternalHyperlink({ link: cell.url, children: [run] })] : [run], spacing: { before: i === 0 ? Math.round(block.pad * 20) : 0, after: i === cell.lines.length - 1 ? Math.round(block.pad * 20) : 0, line: Math.round(block.lh * 20), lineRule: 'exact' }, keepNext: i < cell.lines.length - 1 });
      });
      if (pageIndex && index === 0) children.push(new Paragraph({ pageBreakBefore: true, spacing: { before: 0, after: 0, line: 1 }, children: [] }));
      if (block.y > previousY) children.push(new Paragraph({ spacing: { before: 0, after: 0, line: Math.round((block.y - previousY) * 20), lineRule: 'exact' }, children: [] }));
      children.push(new Table({ width: { size: 10180, type: WidthType.DXA }, columnWidths: block.cells.map(cell => Math.round(cell.width * 20)), borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none }, rows: [new TableRow({ cantSplit: true, children: block.cells.map(cell => new TableCell({ width: { size: Math.round(cell.width * 20), type: WidthType.DXA }, shading: block.bg ? { fill: block.bg.slice(1) } : undefined, margins: { top: 0, bottom: 0, left: Math.round(block.pad * 20), right: Math.round(block.pad * 20) }, children: paragraphs(cell) })) })] }));
      previousY = block.y + block.height;
    });
  });
  return new Document({ sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 860, bottom: 860, left: 860, right: 860 } } }, children }] });
}

export async function downloadWeb2CommunityManagerDocx(data) {
  const blob = await Packer.toBlob(createDocx(data));
  const url = URL.createObjectURL(blob), anchor = document.createElement('a');
  anchor.href = url; anchor.download = 'Web2-Community-Manager.docx'; anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
