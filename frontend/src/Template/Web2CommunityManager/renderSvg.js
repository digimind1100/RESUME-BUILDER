import { contactIcons } from './icons.js';
import { colors, contactIcon } from './layout.js';
const esc = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function renderPageContent(page) {
  return page.map(block => {
    const backgrounds = block.rects.map(r => `<rect x="${r.x}" y="${r.y}" width="${r.width}" height="${r.height}" rx="${r.radius}" fill="${r.fill}"/>`).join('');
    const badges = block.badges.map(b => `<rect x="${b.x}" y="${b.y}" width="${b.size}" height="${b.size}" rx="5" fill="#142840"/>${b.label === 'arrow' ? `<path d="M${b.x+8} ${b.y+14}l6 -6m-4 0h4v4" fill="none" stroke="white" stroke-width="1.1"/>` : `<text x="${b.x+b.size/2}" y="${b.y+14}" text-anchor="middle" font-family="Arial" font-size="9" font-weight="700" fill="white">${esc(b.label)}</text>`}`).join('');
    const cells = block.cells.map(cell => {
      const icon = contactIcons[cell.icon];
      const iconX = cell.x + cell.pad;
      const iconY = cell.y + (cell.height - contactIcon.frame) / 2;
      const glyphX = iconX + (contactIcon.frame - contactIcon.glyph) / 2;
      const glyphY = iconY + (contactIcon.frame - contactIcon.glyph) / 2;
      const iconSvg = icon ? `<circle cx="${iconX + contactIcon.frame / 2}" cy="${iconY + contactIcon.frame / 2}" r="${contactIcon.frame / 2}" fill="${colors.teal}"/><svg x="${glyphX}" y="${glyphY}" width="${contactIcon.glyph}" height="${contactIcon.glyph}" viewBox="${icon.viewBox}" fill="#ffffff">${icon.paths.map(d=>`<path d="${d}"/>`).join('')}</svg>` : '';
      const lines = cell.lines.map((line,i) => `<text x="${cell.align==='center'?cell.x+cell.width/2:cell.x+cell.pad+cell.inset}" text-anchor="${cell.align==='center'?'middle':'start'}" y="${cell.y+cell.pad+cell.size+i*cell.lh}" font-family="Arial,Helvetica,sans-serif" font-size="${cell.size}" font-weight="${cell.bold?700:400}" fill="${cell.color}">${esc(line)}</text>`).join('');
      return iconSvg + (cell.url ? `<a href="${esc(cell.url)}">${lines}</a>` : lines);
    }).join('');
    const rule = block.rule ? `<line x1="${block.x}" x2="${block.x+block.width}" y1="${block.y+block.height-2}" y2="${block.y+block.height-2}" stroke="${block.ruleColor || '#d7e3e9'}" stroke-width="${block.ruleWidth ?? .7}"/>` : '';
    const dividers = [block.borderTop ? block.y : null, block.borderBottom ? block.y+block.height : null].filter(y=>y!==null).map(y=>`<line x1="${block.x}" x2="${block.x+block.width*((y===block.y?block.borderWidthRatio:block.borderBottomWidthRatio) || block.borderWidthRatio || 1)}" y1="${y}" y2="${y}" stroke="#9bafb9" stroke-width=".5"/>`).join('');
    return backgrounds + badges + cells + rule + dividers;
  }).join('');
}
export function renderPageSvg(page,index,count) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595.28 841.89" width="794" height="1123"><rect width="595.28" height="841.89" fill="white"/>${renderPageContent(page)}<text x="555" y="822" text-anchor="end" font-family="Arial" font-size="8" fill="#777">${index+1} / ${count}</text></svg>`;
}
