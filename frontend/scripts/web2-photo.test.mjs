import test from 'node:test';
import { encode } from 'fast-png';
import assert from 'node:assert/strict';
import { Packer } from 'docx';
import JSZip from 'jszip';
import { defaultData } from '../src/Template/Web2CommunityManagerPhoto/data.js';
import { defaultData as original } from '../src/Template/Web2CommunityManager/data.js';
import { layoutResume,createPdf,createDocx,pageGeometry } from '../src/Template/Web2CommunityManager/layout.js';
import { renderPageSvg } from '../src/Template/Web2CommunityManager/renderSvg.js';
const pixel='data:image/png;base64,'+Buffer.from(encode({width:16,height:16,channels:4,data:new Uint8Array(16*16*4).fill(180)})).toString('base64');
test('photo copy preserves all existing content and paginates without overflow',()=>{
const {profilePhoto,profilePhotoEnabled,...rest}=defaultData;assert.deepEqual(rest,original);assert.equal(profilePhotoEnabled,true);assert.equal(profilePhoto,'');
const pages=layoutResume(defaultData);assert.equal(pages.length,3);
for(const p of pages)for(const b of p)assert.ok(b.y+b.height<=pageGeometry.bottom+.01);
const portrait=pages[0][0].photo;assert.equal(portrait.width,portrait.height);
const headerBottom=pages[0].filter(b=>b.kind==='contactRow').at(-1);assert.equal(portrait.y+portrait.height,headerBottom.y+headerBottom.height);
const rows=pages[0].filter(b=>b.kind==='contactRow');assert.deepEqual(rows.map(row=>row.cells.map(c=>c.icon)),[['phone','email'],['linkedin','location']]);
assert.equal(rows[0].cells[0].x,rows[1].cells[0].x);assert.equal(rows[0].cells[1].x,rows[1].cells[1].x);for(const b of pages[0].filter(b=>['name','role','contactRow'].includes(b.kind)))for(const c of b.cells)assert.ok(c.x+c.width<portrait.x);
});
test('uploaded photo is rendered in SVG, PDF and Word; removal omits image',async()=>{
const data={...defaultData,profilePhoto:pixel};const pages=layoutResume(data);
assert.ok(renderPageSvg(pages[0],0,pages.length).includes('<image '));
assert.ok(createPdf(data).output().includes('/Subtype /Image'));
const zip=await JSZip.loadAsync(await Packer.toBuffer(createDocx(data)));
const xml=await zip.file('word/document.xml').async('string');assert.ok(xml.includes('wp:anchor'));
const nameParagraph=xml.match(/<w:p[ >][\s\S]*?<\/w:p>/)[0];assert.ok(nameParagraph.includes('w:right="2120"'),'Word top divider uses the same text-column width as the contact bottom divider');assert.ok(Object.keys(zip.files).some(k=>k.startsWith('word/media/')&&k.endsWith('.png')));
const removed=await JSZip.loadAsync(await Packer.toBuffer(createDocx(defaultData)));assert.ok(!(await removed.file('word/document.xml').async('string')).includes('wp:anchor'));
});
