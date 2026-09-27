import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
import { defaultData } from '../src/Template/Web2CommunityManager/data.js';
import { layoutResume, createPdf, createDocx } from '../src/Template/Web2CommunityManager/layout.js';
import { Packer } from 'docx';
const output = '../output/web2-community-manager';
fs.mkdirSync(output, { recursive: true });
const pages = layoutResume(defaultData);
for (const name of fs.readdirSync(output)) {
  const match = /^page-(\d+)\.(png|svg)$/.exec(name);
  if (match && Number(match[1]) > pages.length) fs.unlinkSync(output + '/' + name);
}
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const svgs = pages.map((page, index) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595.28 841.89" width="794" height="1123"><rect width="595.28" height="841.89" fill="white"/>${page.map(b=>(b.rule ? `<line x1="${b.x}" x2="${b.x+b.width}" y1="${b.y+b.height-2}" y2="${b.y+b.height-2}" stroke="#111" stroke-width=".7"/>` : '')+b.cells.map(c=>`${b.bg ? `<rect x="${c.x}" y="${b.y}" width="${c.width}" height="${b.height}" fill="${b.bg}"/>` : ''}${c.lines.map((line,i)=>`<text x="${c.x+b.pad}" y="${b.y+b.pad+b.size+i*b.lh}" font-family="Arial,Helvetica,sans-serif" font-size="${b.size}" font-weight="${b.bold?700:400}" fill="${b.color}">${esc(line)}</text>`).join('')}`).join('')).join('')}<text x="552" y="817" text-anchor="end" font-family="Arial" font-size="8" fill="#536170">${index+1} / ${pages.length}</text></svg>`);
svgs.forEach((svg,i)=>fs.writeFileSync(`${output}/page-${i+1}.svg`,svg));
fs.writeFileSync('public/images/simple-20.svg',svgs[0]);
fs.writeFileSync(`${output}/preview.html`,`<!doctype html><title>Web2 Community Manager — preview</title><style>body{background:#e8eef1;margin:24px}svg{display:block;margin:0 auto 24px;max-width:100%;height:auto}@media print{@page{size:A4;margin:0}body{margin:0}svg{width:210mm;height:297mm;margin:0;break-after:page}svg:last-child{break-after:auto}}</style>${svgs.join('')}`);
fs.writeFileSync(`${output}/Web2-Community-Manager.pdf`,Buffer.from(createPdf(defaultData).output('arraybuffer')));
fs.writeFileSync(`${output}/Web2-Community-Manager.docx`,await Packer.toBuffer(createDocx(defaultData)));
console.log(pages.map(p=>({blocks:p.length,bottom:p.at(-1).y+p.at(-1).height})));
