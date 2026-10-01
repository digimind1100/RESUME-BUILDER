import fs from 'node:fs';
import assert from 'node:assert/strict';
import { getDocument, OPS } from '../../output/web2-community-manager/qa-runtime/node_modules/pdfjs-dist/legacy/build/pdf.mjs';
import JSZip from 'jszip';
import source from './fixtures/web2-revised-content.json' with { type: 'json' };
import { defaultData } from '../src/Template/Web2CommunityManager/data.js';
import { layoutResume, createPdf } from '../src/Template/Web2CommunityManager/layout.js';
import { previousContent } from '../src/Template/Web2CommunityManager/previousContent.js';
import { staleCandidate } from './fixtures/web2-stale-candidate.js';
import { resolveTemplateData } from '../src/hooks/resumeTemplateData.js';
import { upgradeTemplateData } from '../src/Template/Web2CommunityManager/upgradeTemplateData.js';
const output=new URL('../../output/web2-community-manager/',import.meta.url);
const normalize=text=>text.replace(/\s+/g,' ').trim();
const loadingTask=getDocument({data:new Uint8Array(fs.readFileSync(new URL('Web2-Community-Manager.pdf',output))),useSystemFonts:true});
const pdf=await loadingTask.promise;
const extracted=[];
for(let p=1;p<=pdf.numPages;p++) {
  const page=await pdf.getPage(p), content=await page.getTextContent();
  const operators=await page.getOperatorList();
  for(const [name,value] of [['setCharSpacing',0],['setWordSpacing',0],['setHScale',100]]) {
    const values=operators.fnArray.flatMap((fn,i)=>fn===OPS[name]?[operators.argsArray[i][0]]:[]);
    assert.ok(values.length>0 && values.every(actual=>actual===value),'PDF uses natural '+name);
  }
  extracted.push(content.items.map(item=>item.str ?? '').join('\n'));
}
fs.writeFileSync(new URL('extracted-text.txt',output),extracted.map((page,i)=>`PAGE ${i+1}\n${page}`).join('\n\n'));
const word=await JSZip.loadAsync(fs.readFileSync(new URL('Web2-Community-Manager.docx',output)));
const xml=await word.file('word/document.xml').async('string');
const wordText=xml.replace(/<w:br\b[^>]*\/>|<\/w:p>/g,' ').replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&apos;',"'");
function verify(text,label) {
  text=normalize(text);
  assert.ok(text.includes(source.fullName),label+' name');
  assert.ok(text.includes(normalize(source.summary)),label+' exact summary');
  let previous=text.indexOf('EXPERIENCE');
  assert.ok(previous>=0,label+' experience heading');
  const results=source.experience.map((job,i)=>{
    const position=text.indexOf(job.employer,previous+1);
    assert.ok(position>previous,label+' employer order: '+job.employer);
    const next=i+1<source.experience.length?text.indexOf(source.experience[i+1].employer,position+1):text.indexOf('SKILLS',position+1);
    assert.ok(next>position,label+' following section');
    const segment=text.slice(position,next);
    assert.equal(segment.split('•').length-1,job.bullets.length,label+' exact bullet count: '+job.employer);
    assert.ok(segment.includes(job.dates),label+' dates: '+job.employer);
    assert.ok(segment.includes(job.location),label+' location: '+job.employer);
    let lastBullet=-1;
    for(const bullet of job.bullets) {
      const needle=normalize(bullet), index=segment.indexOf(needle);
      assert.ok(index>lastBullet,label+' missing/misordered/misattributed bullet: '+bullet);
      assert.equal(text.split(needle).length-1,1,label+' duplicate bullet: '+bullet);
      lastBullet=index;
    }
    assert.ok(text.slice(Math.max(0,position-100),position).includes(job.title),label+' exact job title');
    previous=position;
    return {employer:job.employer,bullets:job.bullets.length};
  });
  assert.ok(!text.includes('$50K'),label+' obsolete $50K shorthand absent');
  for(const old of previousContent.experience)for(const bullet of old.bullets) {
    if(!source.experience.some(job=>job.bullets.includes(bullet)))assert.ok(!text.includes(normalize(bullet)),label+' obsolete bullet absent');
  }
  return results;
}
const roles=verify(extracted.join(' '),'PDF');
verify(wordText,'DOCX');
const saved=staleCandidate(), repaired=resolveTemplateData(defaultData,saved,upgradeTemplateData);
assert.deepEqual(repaired.experience,source.experience,'saved override corrected before export');
const pages=layoutResume(defaultData);
assert.deepEqual(layoutResume(defaultData,{includeEmpty:true}),pages,'editor and exports share sample pagination and source fields');
for(let i=0;i<source.experience.length;i++) {
  const headingPage=pages.findIndex(page=>page.some(b=>b.kind==='job' && b.path?.[0]==='experience' && b.path[1]===i));
  const header=source.experience[i];
  const pageText=normalize(extracted[headingPage]);
  assert.ok(pageText.includes(header.title) && pageText.includes(header.employer));
  header.bullets.slice(0,2).forEach(bullet=>assert.ok(pageText.includes(normalize(bullet))));
  header.bullets.forEach(bullet=>assert.equal(extracted.filter(page=>normalize(page).includes(normalize(bullet))).length,1,'each complete bullet is on exactly one page'));
}
const stress=structuredClone(defaultData);
stress.experience[0].bullets.push(...Array.from({length:36},(_,i)=>`Continuation check ${i}: `+'Community support and reporting. '.repeat(8)));
const stressTask=getDocument({data:new Uint8Array(createPdf(stress).output('arraybuffer')),useSystemFonts:true});
const stressPdf=await stressTask.promise;
const stressPages=[];
for(let p=1;p<=stressPdf.numPages;p++)stressPages.push(normalize((await (await stressPdf.getPage(p)).getTextContent()).items.map(item=>item.str ?? '').join(' ')));
const stressLayout=layoutResume(stress);
let continuations=0;
for(const [index,page] of stressLayout.entries()) {
  for(const block of page.filter(b=>b.continuation)) {
    assert.ok(stressPages[index].startsWith(block.text),'exported continuation label starts the page');
    continuations++;
  }
}
assert.ok(continuations>0);
for(const job of stress.experience)for(const bullet of job.bullets)assert.equal(stressPages.filter(page=>page.includes(normalize(bullet))).length,1,'stress PDF bullet remains complete and unique');
await stressTask.destroy();
const report={pages:pdf.numPages,roles,totalBullets:roles.reduce((n,role)=>n+role.bullets,0),savedDataReproduction:{before:saved.experience.map(job=>job.bullets.length),after:repaired.experience.map(job=>job.bullets.length)},checks:['Exact source name and summary','All six roles ordered newest to oldest','Exact dates, locations and bullet text','Every bullet under the correct employer, once only','Exact bullet counts; obsolete bullets and $50K shorthand absent','PDF operators use zero character/word spacing and 100% horizontal scale','Mixed saved candidate corrected before export','Job heading and first two bullets share a PDF page','No PDF bullet split across pages','DOCX extracted text matches source','Editor and PDF use identical sample layout','Long-role PDF extraction confirms employer continuation labels and unbroken bullets'],problems:[],limitations:['No browser session was available to inspect the actual user saved record; the mixed state was reproduced.','DOCX visual rendering unavailable: Word/LibreOffice is not installed.']};
fs.writeFileSync(new URL('content-verification.json',output),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
await loadingTask.destroy();
