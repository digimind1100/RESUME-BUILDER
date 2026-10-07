import fs from 'node:fs';
import assert from 'node:assert/strict';
import { Packer } from 'docx';
import JSZip from 'jszip';
import { getDocument } from '../../output/web2-community-manager/qa-runtime/node_modules/pdfjs-dist/legacy/build/pdf.mjs';
import { defaultData } from '../src/Template/Web3SeniorCommunityManager/data.js';
import { defaultData as web2 } from '../src/Template/Web2CommunityManager/data.js';
import source from './fixtures/web3-revised-content.json' with { type: 'json' };
import { layoutResume, createDocx, pageGeometry } from '../src/Template/Web2CommunityManager/layout.js';
import { TEMPLATE_IDS, TEMPLATE_ROUTES, NON_AI_TEMPLATE_GALLERY } from '../src/config/templateCatalog.js';
const output=new URL('../../output/web3-senior-community-manager/',import.meta.url);
assert.deepEqual(defaultData,source);
for(const key of ['skills','tools','education','certifications','achievements','contact','socials'])assert.deepEqual(defaultData[key],web2[key],key+' preserved');
assert.equal(TEMPLATE_IDS[21],'Web3SeniorCommunityManager');
assert.equal(TEMPLATE_ROUTES[21],'/web3-senior-community-manager');
assert.ok(NON_AI_TEMPLATE_GALLERY.some(t=>t.id===TEMPLATE_IDS[21]&&t.thumbnail==='/images/simple-21.svg'));
const pages=layoutResume(defaultData);assert.equal(pages.length,3);
for(const page of pages)for(const block of page){assert.ok(block.y+block.height<=pageGeometry.bottom+.01);for(const cell of block.cells)if(cell.path)assert.equal(cell.source,cell.path.reduce((value,key)=>value[key],defaultData));}
const pdf=await getDocument({data:new Uint8Array(fs.readFileSync(new URL('Web3-Senior-Community-Manager.pdf',output))),useSystemFonts:true}).promise;
const texts=[];for(let i=1;i<=pdf.numPages;i++){const p=await pdf.getPage(i);texts.push((await p.getTextContent()).items.map(x=>x.str||'').join(' '));}
const zip=await JSZip.loadAsync(await Packer.toBuffer(createDocx(defaultData)));
const xml=await zip.file('word/document.xml').async('string');
const word=xml.replace(/<w:br\b[^>]*\/>|<\/w:p>/g,' ').replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&apos;',"'").replaceAll('&quot;','"');
const norm=s=>s.replace(/\s+/g,' ').trim();
for(const [label,raw] of [['PDF',texts.join(' ')],['DOCX',word]]){
const text=norm(raw);assert.ok(text.includes(norm(source.summary)),label+' summary');
let pos=text.indexOf('EXPERIENCE');
const roles=[...source.experience,...source.additional];
for(let i=0;i<roles.length;i++){
const job=roles[i],start=text.indexOf(job.employer,pos),end=i+1<roles.length?text.indexOf(roles[i+1].employer,start+job.employer.length):text.indexOf('EDUCATION',start);
assert.ok(start>pos&&end>start,label+' employer order');const segment=text.slice(start,end);
assert.ok(segment.includes(job.dates),label+' dates');assert.ok(segment.includes(job.location),label+' location');
for(const bullet of job.bullets){assert.ok(segment.includes(norm(bullet)),label+' bullet '+bullet);assert.equal(text.split(norm(bullet)).length-1,1,label+' duplicate');if(label==='PDF')assert.ok(texts.some(page=>norm(page).includes(norm(bullet))),'unbroken bullet');}
pos=start;
}
}
fs.writeFileSync(new URL('extracted-text.txt',output),texts.map((s,i)=>'PAGE '+(i+1)+'\n'+s).join('\n\n'));
const report={pages:pdf.numPages,roles:source.experience.map(j=>({employer:j.employer,bullets:j.bullets.length})),additionalBullets:source.additional[0].bullets.length,checks:['Exact summary and all bullets in PDF/DOCX','Correct employer order, dates and locations','No duplicated or split bullets','Supporting content unchanged from Web2','Editable field source paths','Independent catalog ID and route'],problems:[]};
fs.writeFileSync(new URL('content-verification.json',output),JSON.stringify(report,null,2)+'\n');console.log(report);
