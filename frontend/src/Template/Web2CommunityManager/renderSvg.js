import { contactIcons } from './icons.js';
const esc = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function renderPageContent(page) {
  return page.map(block => {
    const backgrounds = block.rects.map(r => `<rect x="${r.x}" y="${r.y}" width="${r.width}" height="${r.height}" rx="${r.radius}" fill="${r.fill}"/>`).join('');
    const badges = block.badges.map(b => `<rect x="${b.x}" y="${b.y}" width="${b.size}" height="${b.size}" rx="5" fill="#142840"/>${b.label === 'arrow' ? `<path d="M${b.x+8} ${b.y+14}l6 -6m-4 0h4v4" fill="none" stroke="white" stroke-width="1.1"/>` : `<text x="${b.x+b.size/2}" y="${b.y+14}" text-anchor="middle" font-family="Arial" font-size="9" font-weight="700" fill="white">${esc(b.label)}</text>`}`).join('');
    const cells = block.cells.map(cell => {
      const icon = contactIcons[cell.icon];
      const iconSvg = icon ? `<svg x="${cell.x+cell.pad}" y="${cell.y+cell.pad+.3}" width="9" height="9" viewBox="${icon.viewBox}" fill="#05758c">${icon.paths.map(d=>`<path d="${d}"/>`).join('')}</svg>` : '';
      const lines = cell.lines.map((line,i) => `<text x="${cell.align==='center'?cell.x+cell.width/2:cell.x+cell.pad+cell.inset}" text-anchor="${cell.align==='center'?'middle':'start'}" y="${cell.y+cell.pad+cell.size+i*cell.lh}" font-family="Arial,Helvetica,sans-serif" font-size="${cell.size}" font-weight="${cell.bold?700:400}" fill="${cell.color}">${esc(line)}</text>`).join('');
      return iconSvg + (cell.url ? `<a href="${esc(cell.url)}">${lines}</a>` : lines);
    }).join('');
    const rule = block.rule ? `<line x1="${block.x}" x2="${block.x+block.width}" y1="${block.y+block.height-2}" y2="${block.y+block.height-2}" stroke="${block.ruleColor || '#d7e3e9'}" stroke-width="${block.ruleWidth ?? .7}"/>` : '';
    const dividers = [block.borderTop ? block.y : null, block.borderBottom ? block.y+block.height : null].filter(y=>y!==null).map(y=>`<line x1="${block.x}" x2="${block.x+block.width*((y===block.y?block.borderWidthRatio:block.borderBottomWidthRatio) || block.borderWidthRatio || 1)}" y1="${y}" y2="${y}" stroke="#9bafb9" stroke-width=".5"/>`).join('');
    const photo=block.photo;
    const portrait=photo?(photo.src?`<image x="${photo.x}" y="${photo.y}" width="${photo.width}" height="${photo.height}" href="${esc(photo.src)}"/>`:`<rect x="${photo.x}" y="${photo.y}" width="${photo.width}" height="${photo.height}" rx="4" fill="#f3f8f9" stroke="#9bafb9"/><text x="${photo.x+photo.width/2}" y="${photo.y+photo.height/2}" text-anchor="middle" font-family="Arial" font-size="8" fill="#5c7189">Profile photo</text>`):'';
    return backgrounds + badges + cells + rule + dividers + portrait;
  }).join('');
}
export function renderPageSvg(page,index,count) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595.28 841.89" width="794" height="1123"><rect width="595.28" height="841.89" fill="white"/>${renderPageContent(page)}<text x="555" y="822" text-anchor="end" font-family="Arial" font-size="8" fill="#777">${index+1} / ${count}</text></svg>`;
}
