import assert from 'node:assert/strict';
import { test } from 'node:test';
import JSZip from 'jszip';
import { Packer } from 'docx';
import { jsPDF } from 'jspdf';
import { upgradeTemplateData } from '../src/Template/Web2CommunityManager/upgradeTemplateData.js';
import { renderPageSvg } from '../src/Template/Web2CommunityManager/renderSvg.js';
import { defaultData } from '../src/Template/Web2CommunityManager/data.js';
import revisedContent from './fixtures/web2-revised-content.json' with { type: 'json' };
import { previousContent } from '../src/Template/Web2CommunityManager/previousContent.js';
import { resolveTemplateData } from '../src/hooks/resumeTemplateData.js';
import { staleCandidate } from './fixtures/web2-stale-candidate.js';
import { contentBlocks, layoutResume, createPdf, createDocx, safeUrl, pageGeometry } from '../src/Template/Web2CommunityManager/layout.js';

const text = data => layoutResume(data).flatMap(page => page.flatMap(block => block.cells.flatMap(cell => cell.lines))).join(' ');
const xml = async data => (await JSZip.loadAsync(await Packer.toBuffer(createDocx(data)))).file('word/document.xml').async('string');
function verifyBounds(data) {
  const pdf = new jsPDF({ unit: 'pt' });
  for (const page of layoutResume(data)) {
    assert.ok(page.length);
    const bottoms = { header: pageGeometry.margin, left: pageGeometry.margin, right: pageGeometry.margin, footer: pageGeometry.margin };
    for (const block of page) {
      assert.ok(block.y >= bottoms[block.column] - .01, 'blocks must not overlap within a column');
      bottoms[block.column] = block.y + block.height;
      assert.ok(bottoms[block.column] <= pageGeometry.bottom + .01, 'content stays inside print margins');
      for (const cell of block.cells) {
        pdf.setFont('helvetica', cell.bold ? 'bold' : 'normal'); pdf.setFontSize(cell.size);
        assert.ok(cell.y + cell.height <= pageGeometry.bottom + .01, 'field stays on the page');
        for (const line of cell.lines) assert.ok(pdf.getTextWidth(line) <= cell.width - cell.pad * 2 - cell.inset + .1, 'wrapped text stays inside its column');
      }
    }
    assert.ok(!['heading','job','meta'].includes(page.at(-1).kind), `no orphaned heading: ${page.at(-1).text}`);
  }
}
test('sample with the expanded experience has three A4 pages with complete employer-attributed results', () => {
  assert.equal(layoutResume(defaultData).length, 3);
  assert.equal(createPdf(defaultData).getNumberOfPages(), 3);
  verifyBounds(defaultData);
  const output = text(defaultData);
  for (const result of ['5,000', '42%', '$2M+', '38,000', '3,500', '3,000+', '1,400+', '$50,000', '14,000', '70%', '20 minutes']) assert.ok(output.includes(result), result);
  for (const job of defaultData.experience) assert.ok(output.includes(job.employer));
  assert.equal(contentBlocks(defaultData).filter(b => b.kind === 'bullet').length, defaultData.experience.reduce((n,j)=>n+j.bullets.length,0) + 1);
});
test('social selection survives serialization and is shared by every output', async () => {
  const data = structuredClone(defaultData);
  data.socials = [{ label: 'LinkedIn', enabled: false, url: 'https://example.com/hidden' }, { label: 'Website', enabled: true, url: 'https://example.com/visible' }, { label: 'X', enabled: true, url: '' }];
  const restored = JSON.parse(JSON.stringify(data));
  assert.deepEqual(restored.socials,data.socials);
  assert.equal(contentBlocks(restored).flatMap(b=>b.cells || []).filter(c=>c.kind==='social').length,1);
  assert.ok(!text(restored).includes('hidden'));
  const word = await xml(restored);
  assert.ok(!word.includes('hidden')); assert.ok(word.includes('visible'));
  const zip = await JSZip.loadAsync(await Packer.toBuffer(createDocx(restored)));
  const rels = await zip.file('word/_rels/document.xml.rels').async('string');
  assert.ok(rels.includes('https://example.com/visible')); assert.ok(!rels.includes('hidden'));
  const rawPdf = createPdf(restored).output();
  assert.ok(rawPdf.includes('https://example.com/visible')); assert.ok(!rawPdf.includes('hidden'));
  assert.equal(safeUrl('javascript:alert(1)'),undefined);
});
test('empty optional fields and sections produce no labels or gaps', () => {
  const data = { fullName: 'Name', jobTitle: '', contact: {}, socials: [], summary: '', experience: [], achievements: [], skills: [], tools: [], additional: [], certifications: [], education: [] };
  assert.equal(layoutResume(data).length,1); assert.equal(contentBlocks(data).length,1);
  assert.equal(text(data),'Name');
  data.experience = [{ title: '', employer: '', location: '', dates: '', bullets: ['Standalone achievement'] }];
  assert.ok(text(data).includes('Standalone achievement'));
});
test('long fields, links, cards and extra bullets paginate without loss or overflow', () => {
  const data = structuredClone(defaultData);
  data.fullName = 'A very long candidate name '.repeat(8);
  data.summary = 'An extended summary with community experience and measurable impact. '.repeat(120);
  data.socials[0].url = 'https://example.com/' + 'longpath'.repeat(45);
  data.achievements[0].detail = 'An extended achievement description. '.repeat(80);
  data.experience[0].title = 'A longer professional title '.repeat(16);
  data.experience[0].bullets.push(...Array.from({length:35},(_,i)=>`Additional achievement ${i} with a distinct ending ${i}.`));
  verifyBounds(data);
  assert.ok(text(data).includes('distinct ending 34.'));
  assert.ok(layoutResume(data).length > 3);
});
test('Word uses native single-column experience, protected bullets, hyperlinks and page breaks', async () => {
  const word = await xml(defaultData);
  assert.equal((word.match(/w:pageBreakBefore/g)||[]).length,2);
  assert.ok(!word.includes('<w:drawing'));
  const zip = await JSZip.loadAsync(await Packer.toBuffer(createDocx(defaultData)));
  assert.equal(Object.keys(zip.files).filter(name => /^word\/media\//.test(name)).length,0);
  for (const icon of ['☎','✉','in','⌖']) assert.ok(word.includes(icon), icon);
  assert.ok(word.includes('ACTIVE CIRCLE MEMBERS')); assert.ok(word.includes('Comsats University'));
  assert.ok(word.includes('w:hyperlink'));
  for (const heading of ['SUMMARY','KEY ACHIEVEMENTS','EXPERIENCE','SKILLS','TOOLS &amp; PLATFORMS','ADDITIONAL EXPERIENCE','CERTIFICATIONS','EDUCATION']) assert.ok(word.includes(heading), heading);


  assert.ok(!word.includes('w:gridCol w:w="4912"'));
  assert.ok(word.includes('w:keepNext'));
  assert.ok(word.includes('w:keepLines'));
});

test('single-column experience keeps headings and first two bullets together, with attributed continuations', () => {
  const pages=layoutResume(defaultData);
  const jobs=pages.flatMap((page,pageIndex)=>page.filter(b=>b.kind==='job' && b.path?.[0]==='experience').map(b=>({...b,pageIndex})));
  assert.equal(jobs.length,6);
  for(let i=0;i<jobs.length;i++) {
    assert.equal(jobs[i].path[1],i);
    assert.equal(jobs[i].x,pageGeometry.margin);
    assert.equal(jobs[i].width,pageGeometry.width-2*pageGeometry.margin);
    const firstTwo=pages[jobs[i].pageIndex].filter(b=>b.kind==='bullet' && b.path?.[0]==='experience' && b.path[1]===i && b.path[3]<2);
    assert.equal(firstTwo.length,2);
  }
  for(const [pageIndex,page] of pages.entries()) {
    const experience=page.filter(b=>b.path?.[0]==='experience');
    if(pageIndex && experience.length && experience[0].kind!=='job') {
      assert.equal(experience[0].continuation,true);
      assert.equal(experience[0].text,defaultData.experience[experience[0].path[1]].employer+' (continued)');
    }
    assert.ok(experience.filter(b=>b.kind==='bullet').every(b=>b.fragment===0));
  }
});

test('revised content matches the supplied source and old default content upgrades only once', () => {
  for(const key of ['fullName','summary','experience'])assert.deepEqual(defaultData[key],revisedContent[key]);
  const old={...structuredClone(defaultData),...structuredClone(previousContent),fullName:'YOUR NAME',_web2LayoutVersion:2};
  const next=upgradeTemplateData(old);
  for(const key of ['fullName','summary','experience'])assert.deepEqual(next[key],revisedContent[key]);
  for(const key of ['education','skills','tools','certifications'])assert.deepEqual(next[key],old[key]);
  old.experience[0].bullets[0]='My personal achievement';
  old.fullName='Another candidate';
  assert.equal(upgradeTemplateData(old).experience[0].bullets[0],'My personal achievement');
  next.experience[0].bullets[0]='Edited after migration';
  assert.equal(upgradeTemplateData(next),next);
});

test('mixed saved Saeed candidate replaces complete arrays after local and server merges, once only', () => {
  const stale=staleCandidate();
  const local=resolveTemplateData(defaultData,JSON.parse(JSON.stringify(stale)),upgradeTemplateData);
  const server=resolveTemplateData(defaultData,stale,upgradeTemplateData);
  assert.deepEqual(local,server);
  assert.deepEqual(local.experience,revisedContent.experience);
  assert.deepEqual(local.experience.map(job=>job.bullets.length),[8,7,8,6,4,5]);
  assert.equal(local.summary,revisedContent.summary);
  for(const key of ['skills','tools','education','certifications','additional'])assert.deepEqual(local[key],stale[key]);
  assert.deepEqual(stale,staleCandidate(),'repair does not mutate a stored object');
  local.experience[0].bullets[0]='An intentional subsequent edit';
  assert.equal(upgradeTemplateData(local),local);
  assert.equal(resolveTemplateData(defaultData,local,upgradeTemplateData).experience[0].bullets[0],'An intentional subsequent edit');
});

test('candidate repair does not replace other users saved resumes', () => {
  for(const key of ['fullName','email','phone']) {
    const other=staleCandidate();
    if(key==='fullName')other.fullName='Another candidate';
    else other.contact[key]=key==='email'?'another@example.com':'+12025550123';
    assert.equal(upgradeTemplateData(other),other);
    assert.deepEqual(resolveTemplateData(defaultData,other,upgradeTemplateData),other);
  }
  const unrelated={fullName:'Someone Else',experience:[{employer:'Other Employer',bullets:['Keep this']} ]};
  assert.deepEqual(resolveTemplateData(defaultData,unrelated).experience,unrelated.experience,'shared hook default remains unchanged');
});

test('long roles repeat employer labels and never split bullets; oversized bullets fail explicitly', () => {
  const data=structuredClone(defaultData);
  data.experience[0].bullets.push(...Array.from({length:40},(_,i)=>`Extra complete bullet ${i}: `+'Member support and engagement. '.repeat(8)));
  const pages=layoutResume(data);
  assert.ok(pages.flat().some(b=>b.continuation && b.text==='Health Tech Academy (continued)'));
  for(let i=0;i<data.experience.length;i++) {
    const entries=pages.flatMap((page,pageIndex)=>page.filter(b=>b.path?.[0]==='experience' && b.path[1]===i).map(b=>({...b,pageIndex})));
    const bullets=entries.filter(b=>b.kind==='bullet');
    assert.equal(bullets.length,data.experience[i].bullets.length);
    assert.ok(bullets.every(b=>b.fragment===0));
    const heading=entries.find(b=>b.kind==='job');
    assert.equal(bullets[0].pageIndex,heading.pageIndex);
    assert.equal(bullets[1].pageIndex,heading.pageIndex);
    for(const pageIndex of new Set(entries.map(b=>b.pageIndex))) {
      if(pageIndex===heading.pageIndex)continue;
      const first=entries.find(b=>b.pageIndex===pageIndex);
      assert.equal(first.text,data.experience[i].employer+' (continued)');
    }
  }
  data.experience[0].bullets[4]='A bullet longer than a whole page. '.repeat(500);
  assert.throws(()=>layoutResume(data),/too long for one page/);
});

test('natural flow fills the first page and every editable field has a source path', () => {
  const pages = layoutResume(defaultData);
  for (const column of ['left', 'right'].filter(column => pages.slice(1).some(page => page.some(block => block.column === column)))) {
    const blocks = pages[0].filter(b => b.column === column);
    // Allow the next job heading and its first lines to stay together.
    assert.ok(Math.max(...blocks.map(b=>b.y+b.height)) > pageGeometry.bottom - 110);
  }
  assert.ok(!contentBlocks(defaultData).some(b=>b.kind==='break'));
  for (const page of pages) for (const block of page) for (const cell of block.cells) {
    if (block.kind === 'heading') continue;
    assert.ok(cell.path?.length);
    const value = cell.path.reduce((obj, key) => obj[key], defaultData);
    assert.equal(cell.source, value);
  }
  const edited = structuredClone(defaultData);
  edited.experience.push({title:'',employer:'',dates:'',location:'',bullets:['']});
  const editorPages = layoutResume(edited, { includeEmpty: true });
  assert.ok(editorPages.flat().some(b=>b.path?.[1]===6));
});

test('requested header, vector icons, metric cards and single-column sections match the new blocks', () => {
  const pages = layoutResume(defaultData);
  for (const block of contentBlocks(defaultData).filter(b=>b.kind==='skills'||b.kind==='tools')) { assert.equal(block.columns,1); assert.equal(block.groups.length,1); }
  assert.equal(defaultData.jobTitle, 'COMMUNITY & SOCIAL MEDIA MANAGER');
  const row = pages[0].find(b=>b.kind==='contactRow');
  assert.deepEqual(row.cells.map(c=>c.text), ['+923033221100','TalkwithSaeed@gmail.com','LinkedIn/TalkwithSaeed','Sahiwal, Punjab, Pakistan']);
  assert.deepEqual(row.cells.map(c=>c.icon), ['phone','email','linkedin','location']);
  assert.equal(row.cells[1].url,'mailto:TalkwithSaeed@gmail.com');
  assert.equal(row.cells[2].url,'https://www.linkedin.com/in/TalkwithSaeed');
  const cards = pages[0].find(b=>b.kind==='cards');
  assert.equal(cards.rects.length,3);
  assert.deepEqual(cards.cells.filter(c=>c.kind==='metric').map(c=>c.text),['5K','42%','20 MIN']);
  const tools = pages.flat().filter(b=>b.kind==='tools');
  assert.equal(tools.length,6);
  tools.forEach(row=>{assert.equal(row.badges.length,1);assert.equal(row.groups.length,1);assert.ok(row.badges.every(b=>b.y===row.badges[0].y));});
  assert.deepEqual(tools.flatMap(row=>row.badges.map(b=>b.label)),['C','N','arrow','M','Z','A']);
  assert.deepEqual(pages.flat().filter(b=>b.row==='supplemental' && b.kind==='heading').map(b=>b.section),['tools','certifications','additional']);
  const skillRows=pages.flat().filter(b=>b.kind==='skills' && b.row==='skills');
  assert.equal(skillRows.length,defaultData.skills.length);
  for(const row of skillRows) {
    const titles=row.cells.filter(c=>c.kind==='pairTitle');
    assert.equal(titles.length,1);
    assert.ok(titles.every(c=>c.y===titles[0].y));
    assert.equal(row.columns,1);
  }
  const rendered = renderPageSvg(pages[0],0,pages.length);
  assert.ok(rendered.includes('viewBox="0 0 448 512"'), 'LinkedIn icon is present');
  assert.ok(rendered.includes('rx="8"'), 'achievement cards have rounded corners');
  assert.ok(defaultData.education.every(e=>e.detail.endsWith('\nMarketing')));
});

test('old stock content upgrades once without replacing personal edits or deleted entries', () => {
  const data = structuredClone(defaultData);
  data.jobTitle = 'Web2 Community Manager';
  data.contact = { phone: '+00 000 000 0000', email: 'my-edited@example.com', location: '' };
  data.achievements = [{title:'42% better retention',detail:'Health Tech Academy: improved 30-day member retention.'}, {title:'My custom result',detail:'My own wording'}];
  data.socials[0].url='https://www.linkedin.com/in/your-profile';
  data.socials[0].enabled=false;
  data.education=[];
  const next=upgradeTemplateData(data);
  assert.equal(next.jobTitle,defaultData.jobTitle);
  assert.equal(next.contact.phone,defaultData.contact.phone);
  assert.equal(next.contact.email,'my-edited@example.com');
  assert.equal(next.contact.location,'');
  assert.equal(next.achievements[0].title,'42%');
  assert.equal(next.achievements[1].title,'My custom result');
  assert.deepEqual(next.education,[]);
  assert.equal(next.socials[0].enabled,false);
  next.jobTitle='Web2 Community Manager';
  assert.equal(upgradeTemplateData(next),next,'later edits are never auto-replaced');
});

test('rendered editable content escapes markup while keeping links', () => {
  const data=structuredClone(defaultData);
  data.fullName='<script>alert("test")</script>';
  const svg=renderPageSvg(layoutResume(data)[0],0,2);
  assert.ok(!svg.includes('<script>'));
  assert.ok(svg.includes('&lt;script&gt;'));
  assert.ok(svg.includes('mailto:TalkwithSaeed@gmail.com'));
});
