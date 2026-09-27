import { jsPDF } from 'jspdf';
import { Document, Packer, Paragraph, TextRun, ExternalHyperlink, Table, TableRow, TableCell, WidthType, BorderStyle } from 'docx';

export const colors = { navy: '#111111', teal: '#1685e6', ink: '#333333' };
export const safeUrl = value => /^https?:\/\//i.test(value || '') ? value : undefined;
const present = value => String(value ?? '').trim();
const hasContent = value => typeof value === 'string' ? Boolean(present(value)) : Array.isArray(value) ? value.some(hasContent) : value && typeof value === 'object' ? Object.values(value).some(hasContent) : false;
export const pageGeometry = { width: 595.28, height: 841.89, margin: 40, bottom: 801, leftWidth: 297, rightWidth: 194.28, gutter: 24 };

// Source paths make the displayed CV itself editable without a separate form.
export function contentBlocks(data, includeEmpty = false) {
  const blocks = [];
  const add = (kind, text, path, column, extra = {}) => {
    if (present(text) || (includeEmpty && path)) blocks.push({ kind, text: present(text), source: String(text ?? ''), path, column, ...extra });
  };
  const heading = (text, column, section) => add('heading', text.toUpperCase(), null, column, { section });
  const pairs = (label, key, column) => {
    const list = data[key] || [];
    if (!list.some(hasContent) && !includeEmpty) return;
    heading(label, column, key);
    list.forEach((entry, i) => {
      if (!hasContent(entry) && !includeEmpty) return;
      add('pairTitle', entry.title, [key, i, 'title'], column);
      add('pair', entry.detail, [key, i, 'detail'], column);
      blocks.push({ kind: 'gap', column });
    });
  };
  add('name', data.fullName, ['fullName'], 'header');
  add('role', data.jobTitle, ['jobTitle'], 'header');
  const contactCells = Object.entries(data.contact || {}).filter(([, value]) => present(value) || includeEmpty).map(([key,value]) => ({ text: present(value), source: String(value || ''), path: ['contact', key] }));
  if (contactCells.length) blocks.push({ kind: 'contact', cells: contactCells, column: 'header' });
  (data.socials || []).forEach((profile, i) => {
    if (profile.enabled && (present(profile.url) || includeEmpty)) add('social', profile.url, ['socials', i, 'url'], 'header', { prefix: `${profile.label}: `, url: safeUrl(profile.url) });
  });
  const jobs = (label, key, column) => {
    if (!(data[key] || []).some(hasContent) && !includeEmpty) return;
    heading(label, column, key);
    (data[key] || []).forEach((job, i) => {
      if (!hasContent(job) && !includeEmpty) return;
      add('job', job.title, [key, i, 'title'], column);
      add('employer', job.employer, [key, i, 'employer'], column);
      add('meta', job.dates, [key, i, 'dates'], column);
      add('meta', job.location, [key, i, 'location'], column);
      (job.bullets || []).forEach((bullet, j) => add('bullet', bullet, [key, i, 'bullets', j], column, { prefix: '• ' }));
      blocks.push({ kind: 'gap', column });
    });
  };
  jobs('Experience', 'experience', 'left');
  pairs('Education', 'education', 'left');
  if (present(data.summary) || includeEmpty) { heading('Summary', 'right', 'summary'); add('summary', data.summary, ['summary'], 'right'); }
  pairs('Key Achievements', 'achievements', 'right');
  pairs('Skills', 'skills', 'right');
  jobs('Additional Experience', 'additional', 'right');
  pairs('Tools & Platforms', 'tools', 'right');
  pairs('Certifications', 'certifications', 'right');
  return blocks;
}

const style = kind => ({
  name: { size: 23, bold: true, color: colors.navy, pad: 1.5 },
  role: { size: 12, bold: true, color: colors.teal, pad: 1.5 },
  heading: { size: 11.5, bold: true, color: colors.navy, pad: 4, rule: true },
  job: { size: 10, bold: true, color: colors.navy, pad: 1 },
  employer: { size: 9.5, bold: true, color: colors.teal, pad: 1 },
  meta: { size: 8, color: '#535353', pad: .5 },
  pairTitle: { size: 9, bold: true, color: colors.navy, pad: 1 },
  contact: { size: 8, color: colors.ink, pad: 2 },
  social: { size: 8, color: colors.teal, pad: 1 },
}[kind] || { size: 9, color: colors.ink, pad: 1 });

export function layoutResume(data, { includeEmpty = false } = {}) {
  const measure = new jsPDF({ unit: 'pt', format: 'a4' });
  const pages = [[]];
  const { margin, bottom, leftWidth, rightWidth, gutter } = pageGeometry;
  const blocks = contentBlocks(data, includeEmpty);
  let headerEnd = margin;
  const place = (column, x, width, start) => {
    let pageIndex = 0, y = start;
    const next = () => { pageIndex++; pages[pageIndex] ||= []; y = margin; };
    for (const block of blocks.filter(b => b.column === column)) {
      if (block.kind === 'gap') { y += 4; continue; }
      const s = style(block.kind), lh = s.size * 1.18;
      measure.setFont('helvetica', s.bold ? 'bold' : 'normal'); measure.setFontSize(s.size);
      const cells = block.cells || [{ text: `${block.prefix || ''}${block.text}`, source: block.source, path: block.path, url: block.url }];
      const cw = width / cells.length;
      const row = cells.map(cell => ({ ...cell, lines: measure.splitTextToSize(cell.text || (includeEmpty && cell.path ? 'Click to edit' : ''), cw - s.pad * 2) }));
      const count = Math.max(...row.map(cell => cell.lines.length));
      const height = count * lh + s.pad * 2;
      const reserve = block.kind === 'heading' ? 35 : block.kind === 'job' ? 44 : block.kind === 'employer' ? 28 : block.kind === 'pairTitle' ? 18 : 0;
      if (y + height + reserve > bottom && height < bottom - margin && pages[pageIndex].some(b => b.column === column)) next();
      let lineIndex = 0;
      while (lineIndex < count) {
        const take = Math.min(count - lineIndex, Math.floor((bottom - y - s.pad * 2) / lh));
        if (take < 1) { next(); continue; }
        const h = take * lh + s.pad * 2;
        pages[pageIndex].push({ ...block, ...s, x, y, width, height: h, lh, fragment: lineIndex, cells: row.map((cell, i) => ({ ...cell, x: x + i * cw, width: cw, lines: cell.lines.slice(lineIndex, lineIndex + take) })) });
        y += h; lineIndex += take;
        if (lineIndex < count) next();
      }
    }
    return { y, pageIndex };
  };
  const header = place('header', margin, leftWidth + gutter + rightWidth, margin);
  headerEnd = header.y + 7;
  // An exceptionally long edited header may occupy full pages before the columns.
  const headerPages = pages.splice(0, header.pageIndex);
  place('left', margin, leftWidth, headerEnd);
  place('right', margin + leftWidth + gutter, rightWidth, headerEnd);
  return [...headerPages, ...pages].filter(page => page.length);
}

export function createPdf(data) {
  const pdf = new jsPDF({ unit: 'pt', format: 'a4', compress: true });
  const pages = layoutResume(data);
  pages.forEach((page, index) => {
    if (index) pdf.addPage();
    page.forEach(block => {
      pdf.setFont('helvetica', block.bold ? 'bold' : 'normal'); pdf.setFontSize(block.size); pdf.setTextColor(block.color);
      block.cells.forEach(cell => {
        cell.lines.forEach((line, i) => pdf.text(line, cell.x + block.pad, block.y + block.pad + block.size + i * block.lh));
        if (cell.url) pdf.link(cell.x, block.y, cell.width, block.height, { url: cell.url });
      });
      if (block.rule) { pdf.setDrawColor('#111111'); pdf.setLineWidth(.7); pdf.line(block.x, block.y + block.height - 2, block.x + block.width, block.y + block.height - 2); }
    });
    pdf.setFontSize(8); pdf.setTextColor('#777777'); pdf.text(`${index + 1} / ${pages.length}`, 555, 822, { align: 'right' });
  });
  return pdf;
}

export function createDocx(data) {
  const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const borders = { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none };
  const paragraphs = block => block.cells.flatMap(cell => cell.lines.map((line, i) => {
    const run = new TextRun({ text: line, font: 'Arial', size: block.size * 2, bold: block.bold, color: block.color.slice(1) });
    return new Paragraph({ children: cell.url ? [new ExternalHyperlink({ link: cell.url, children: [run] })] : [run], spacing: { before: i === 0 ? Math.round(block.pad * 20) : 0, after: i === cell.lines.length - 1 ? Math.round(block.pad * 20) : 0, line: Math.round(block.lh * 20), lineRule: 'exact' }, border: block.rule ? { bottom: { style: BorderStyle.SINGLE, size: 6, color: '111111' } } : undefined });
  }));
  const children = [];
  layoutResume(data).forEach((page, index) => {
    if (index) children.push(new Paragraph({ pageBreakBefore: true, spacing: { before: 0, after: 0, line: 1 }, children: [] }));
    page.filter(b => b.column === 'header').forEach(block => {
      if (block.kind !== 'contact') { children.push(...paragraphs(block)); return; }
      const width = Math.round(10305 / block.cells.length);
      children.push(new Table({ width: { size: 10305, type: WidthType.DXA }, columnWidths: block.cells.map(() => width), borders, rows: [new TableRow({ children: block.cells.map(cell => new TableCell({ width: { size: width, type: WidthType.DXA }, margins: { top: 0, bottom: 0, left: 0, right: 0 }, children: paragraphs({ ...block, cells: [cell] }) })) })] }));
    });
    const columns = ['left', 'right'].map(column => {
      const result = []; let bottom = null;
      page.filter(b => b.column === column).forEach(block => {
        if (bottom !== null && block.y > bottom) result.push(new Paragraph({ spacing: { line: Math.round((block.y - bottom) * 20), lineRule: 'exact', before: 0, after: 0 }, children: [] }));
        result.push(...paragraphs(block)); bottom = block.y + block.height;
      });
      return result.length ? result : [new Paragraph('')];
    });
    children.push(new Table({ width: { size: 10305, type: WidthType.DXA }, columnWidths: [5940, 480, 3885], borders, rows: [new TableRow({ children: [columns[0], [new Paragraph('')], columns[1]].map((content, i) => new TableCell({ width: { size: [5940,480,3885][i], type: WidthType.DXA }, margins: { top: 0, bottom: 0, left: 0, right: 0 }, children: content })) })] }));
  });
  return new Document({ sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 800, bottom: 800, left: 800, right: 800 } } }, children }] });
}
export async function downloadWeb2CommunityManagerDocx(data) {
  const blob = await Packer.toBlob(createDocx(data));
  const url = URL.createObjectURL(blob), anchor = document.createElement('a');
  anchor.href = url; anchor.download = 'Web2-Community-Manager.docx'; anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
