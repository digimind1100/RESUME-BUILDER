import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
import { defaultData } from '../src/Template/Web2CommunityManagerPhoto/data.js';
import { layoutResume, createPdf, createDocx } from '../src/Template/Web2CommunityManager/layout.js';
import { Packer } from 'docx';
import { renderPageSvg } from '../src/Template/Web2CommunityManager/renderSvg.js';
const candidateData=defaultData;
const output = '../output/web2-community-manager-photo';
fs.mkdirSync(output, { recursive: true });
const pages = layoutResume(candidateData);
for (const name of fs.readdirSync(output)) {
  const match = /^page-(\d+)\.(png|svg)$/.exec(name);
  if (match && Number(match[1]) > pages.length) fs.unlinkSync(output + '/' + name);
}
const svgs = pages.map((page, index) => renderPageSvg(page, index, pages.length));
svgs.forEach((svg,i)=>fs.writeFileSync(`${output}/page-${i+1}.svg`,svg));
fs.writeFileSync('public/images/simple-22.svg',svgs[0]);
fs.writeFileSync(`${output}/preview.html`,`<!doctype html><title>Web2 Community Manager With Photo — preview</title><style>body{background:#e8eef1;margin:24px}svg{display:block;margin:0 auto 24px;max-width:100%;height:auto}@media print{@page{size:A4;margin:0}body{margin:0}svg{width:210mm;height:297mm;margin:0;break-after:page}svg:last-child{break-after:auto}}</style>${svgs.join('')}`);
fs.writeFileSync(`${output}/Web2-Community-Manager-With-Photo.pdf`,Buffer.from(createPdf(candidateData).output('arraybuffer')));
fs.writeFileSync(`${output}/Web2-Community-Manager-With-Photo.docx`,await Packer.toBuffer(createDocx(candidateData)));
console.log(pages.map(p=>({blocks:p.length,bottom:p.at(-1).y+p.at(-1).height})));
