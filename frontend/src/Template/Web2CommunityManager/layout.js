import { jsPDF } from 'jspdf';
import { ImageRun, Document, Packer, Paragraph, TextRun, ExternalHyperlink, Table, TableRow, TableCell, WidthType, BorderStyle, HeightRule, VerticalAlignTable } from 'docx';
import { contactIcons } from './icons.js';

export const colors = { navy: '#142840', teal: '#05758c', ink: '#26374a', pale: '#f3f8f9', muted: '#5c7189' };
export const safeUrl = value => /^https?:\/\//i.test(value || '') ? value : undefined;
const present = value => String(value ?? '').trim();
const hasContent = value => typeof value === 'string' ? Boolean(present(value)) : Array.isArray(value) ? value.some(hasContent) : value && typeof value === 'object' ? Object.values(value).some(hasContent) : false;
export const pageGeometry = { width: 595.28, height: 841.89, margin: 28, bottom: 813.89, leftWidth: 297, rightWidth: 194.28, gutter: 24 };
const borderedBlockPadding = 4;
const achievementBlockPadding = 4;
const bodySectionGap = 5;
const experiencePaddingIncrease = 2 * pageGeometry.width / 794;
const field = (text, path, kind, extra = {}) => ({ text: present(text), source: String(text ?? ''), path, kind, ...extra });

export function contentBlocks(data, includeEmpty = false) {
  const blocks = [];
  const add = (kind, text, path, column, extra = {}) => { if (present(text) || (includeEmpty && path)) blocks.push({ ...field(text, path, kind, extra), column }); };
  const heading = (text, column, section) => {
    const framedHeading=['skills','tools','certifications','additional','education'].includes(section);
    const extra = { section, align: framedHeading || ['summary','experience'].includes(section) ? 'center' : 'left' };
    if(framedHeading) Object.assign(extra,{borderTop:true,borderTopPadding:bodySectionGap,ruleColor:'#9bafb9',ruleWidth:0.5});
    if (section === 'experience' || framedHeading) {
      // Keep both headings aligned; reduce the bottom gap by 4px at the 794px preview width.
      const headingStyle = style('heading');
      const topGap = bodySectionGap + headingStyle.pad + headingStyle.size * (1 - 0.718);
      const bottomGap = headingStyle.pad + headingStyle.size * 0.18 - 2;
      extra.paddingBottom = topGap - bottomGap - 4 * pageGeometry.width / 794;
    }
    add('heading', text.toUpperCase(), null, column, extra);
  };
  const pairs = (label, key, column) => {
    const list = data[key] || [];
    if (!list.some(hasContent) && !includeEmpty) return;
    heading(label, column, key);
    const entries=list.map((entry,i)=>({entry,i})).filter(({entry})=>hasContent(entry)||includeEmpty);
    const columns=1;
    for(let i=0;i<entries.length;i+=columns) blocks.push({kind:'skills',column,columns,groups:entries.slice(i,i+columns).map(({entry,i})=>({fields:[field(entry.title,[key,i,'title'],'pairTitle'),field(entry.detail,[key,i,'detail'],'pair')]}))});
  };
  add('name', data.fullName, ['fullName'], 'header');
  add('role', data.jobTitle, ['jobTitle'], 'header');
  const contact = [];
  for (const key of ['phone', 'email']) if (present(data.contact?.[key]) || includeEmpty) contact.push(field(data.contact?.[key], ['contact',key], 'contact', { icon: key, weight: key === 'phone' ? 20 : 29, url: key === 'email' && present(data.contact?.email) ? `mailto:${data.contact.email}` : key === 'phone' && present(data.contact?.phone) ? `tel:${data.contact.phone.replace(/[^+\d]/g,'')}` : undefined }));
  (data.socials || []).forEach((profile, i) => {
    if (!profile.enabled || (!present(profile.url) && !includeEmpty)) return;
    const hasDisplay = present(profile.display);
    contact.push(field(hasDisplay ? profile.display : profile.url, ['socials',i,hasDisplay ? 'display' : 'url'], 'social', { icon: profile.label === 'LinkedIn' ? 'linkedin' : undefined, url: safeUrl(profile.url), weight: 26 }));
  });
  if (present(data.contact?.location) || includeEmpty) contact.push(field(data.contact?.location, ['contact','location'], 'contact', { icon: 'location', weight: 25 }));
  if(data.profilePhotoEnabled) {
    const primary=contact.filter(cell=>['phone','email'].includes(cell.path?.[1]));
    const secondary=contact.filter(cell=>!primary.includes(cell));
    for(const cells of [primary,secondary])if(cells.length)blocks.push({kind:'contactRow',column:'header',cells:cells.map(cell=>({...cell,weight:1})),paddingTop:4});
  } else if (contact.length) blocks.push({ kind: 'contactRow', column: 'header', cells: contact });
  if (blocks.length) { blocks[0].borderTop = true; blocks[0].borderTopPadding = 0; blocks.at(-1).borderBottom = true; }
  const hiddenSections = new Set(data.hiddenSections || []);
  const achievements = hiddenSections.has('achievements') ? [] : (data.achievements || []).map((entry,i) => ({ entry, i })).filter(({entry}) => hasContent(entry) || includeEmpty);
  if (achievements.length) {
    const headingStyle = style('heading');
    // Match visible uppercase text bounds (Helvetica Bold cap height: 718/1000).
    const visibleGap = achievementBlockPadding + headingStyle.pad + headingStyle.size * (1 - 0.718);
    heading('Key Achievements', 'header', 'achievements');
    blocks.at(-1).paddingTop = achievementBlockPadding;
    blocks.at(-1).paddingBottom = visibleGap - (headingStyle.pad + headingStyle.size * 0.18);
    for (let i=0;i<achievements.length;i+=3) blocks.push({kind:'cards',column:'header', groups: achievements.slice(i,i+3).map(({entry,i}) => ({ fields: [field(entry.title,['achievements',i,'title'],'metric'),field(entry.detail,['achievements',i,'detail'],'metricLabel')] }))});
    blocks.at(-1).paddingBottom = visibleGap;
  }
  if (present(data.summary) || includeEmpty) {
    heading('Summary','header','summary'); blocks.at(-1).borderTop = true;
    const headingStyle = style('heading'), summaryStyle = style('summary');
    const visibleTopGap = borderedBlockPadding + headingStyle.pad + headingStyle.size * (1 - 0.718);
    // Account for descending letters, then reduce the bottom gap by 2px at the 794px preview width.
    const borderBottomPadding = visibleTopGap - summaryStyle.pad - summaryStyle.size * (0.18 - 0.207) - 2 * pageGeometry.width / 794;
    add('summary',data.summary,['summary'],'header',{borderBottom:true,borderBottomPadding});
  }
  const jobs = (label, key, column) => {
    if (!(data[key] || []).some(hasContent) && !includeEmpty) return;
    heading(label, column, key);
    (data[key] || []).forEach((job,i) => {
      if (!hasContent(job) && !includeEmpty) return;
      const jobStart=blocks.length;
      add('job',job.title,[key,i,'title'],column);
      add('employer',job.employer,[key,i,'employer'],column);
      add('meta',job.dates,[key,i,'dates'],column);
      add('meta',job.location,[key,i,'location'],column);
      const headingStyle=style('heading');
      const titleGap=borderedBlockPadding+headingStyle.pad+headingStyle.size*(1-0.718)-2*pageGeometry.width/794;
      for(const block of blocks.slice(jobStart)) {
        if(block.kind==='job' || block.path?.at(-1)==='location') {
          const s=style(block.kind), gap=block.kind==='job'?titleGap:6.5-style('job').pad-style('job').size*(0.18-0.207)+experiencePaddingIncrease;
          Object.assign(block,{borderBottom:true,borderBottomWidthRatio:1,borderBottomPadding:gap-s.pad-s.size*(0.18-0.207)});
        }
      }
      // Equal visible gaps between metadata lines, accounting for font size and descenders.
      for(let n=jobStart+1;n<blocks.length;n++) {
        const previous=style(blocks[n-1].kind), current=style(blocks[n].kind);
        const visualGap=previous.pad+previous.size*(0.18-0.207)+current.pad+current.size*(1-0.718);
        blocks[n].paddingTop=6.5-visualGap+(blocks[n].kind==='employer'?experiencePaddingIncrease:0);
      }
      const bulletStart=blocks.length;
      (job.bullets || []).forEach((bullet,j)=>add('bullet',bullet,[key,i,'bullets',j],column,{prefix:'• '}));
      if(blocks.length>bulletStart) blocks[bulletStart].paddingTop=4*pageGeometry.width/794;
      blocks.push({kind:'gap',column});
    });
  };
  jobs('Experience','experience','left');
  const skills=(data.skills || []).map((entry,i)=>({entry,i})).filter(({entry})=>hasContent(entry)||includeEmpty);
  if(skills.length || includeEmpty) {
    heading('Skills','skills','skills');
    for(let i=0;i<skills.length;i++) blocks.push({kind:'skills',column:'skills',columns:1,groups:skills.slice(i,i+1).map(({entry,i})=>({fields:[field(entry.title,['skills',i,'title'],'pairTitle'),field(entry.detail,['skills',i,'detail'],'pair')]}))});
  }
  const tools=hiddenSections.has('tools') ? [] : (data.tools || []).map((entry,i)=>({entry,i})).filter(({entry})=>hasContent(entry)||includeEmpty);
  if(tools.length) {
    heading('Tools & Platforms','right','tools');
    const badges = ['C','M','N','Z','arrow','A'];
    // Read the former two-column grid down each column, preserving editable source indices.
    const stackedTools = [...tools.filter(({i})=>i%2===0), ...tools.filter(({i})=>i%2===1)];
    for(let n=0;n<stackedTools.length;n++) blocks.push({kind:'tools',column:'right',columns:1,groups:stackedTools.slice(n,n+1).map(({entry,i})=>({badge:badges[i] || entry.title?.charAt(0) || 'T',fields:[field(entry.title,['tools',i,'title'],'toolTitle',{uppercase:true}),field(entry.detail,['tools',i,'detail'],'toolDetail')]}))});
  }
  if (!hiddenSections.has('certifications')) pairs('Certifications','certifications','right');
  if (!hiddenSections.has('additional')) jobs('Additional Experience','additional','right');
  pairs('Education','education','footer');
  return blocks;
}
const style = kind => ({
  name:{size:23,bold:true,color:colors.navy,pad:1.5},role:{size:12,bold:true,color:colors.teal,pad:1.5},
  heading:{size:10,bold:true,color:colors.teal,pad:4,rule:true},job:{size:10,bold:true,color:colors.navy,pad:1},
  employer:{size:9.5,bold:true,color:'#1685e6',pad:1},meta:{size:8,color:'#535353',pad:.5},
  pairTitle:{size:9,bold:true,color:colors.navy,pad:1},contact:{size:7.3,color:colors.ink,pad:2},social:{size:7.3,color:colors.ink,pad:2},
  metric:{size:22,bold:true,color:colors.navy,pad:1},metricLabel:{size:8.2,bold:true,color:colors.muted,pad:2},
  toolTitle:{size:7.5,bold:true,color:colors.teal,pad:1},toolDetail:{size:8.5,color:colors.navy,pad:1},
}[kind] || {size:9,color:colors.ink,pad:1});

export function layoutResume(data,{includeEmpty=false}={}) {
  const measure=new jsPDF({unit:'pt',format:'a4'}), pages=[[]];
  const {margin,bottom}=pageGeometry;
  const fullWidth=pageGeometry.width-2*margin;
  const blocks=contentBlocks(data,includeEmpty);
  const measureCell=(cell,width)=>{
    const s=style(cell.kind); const inset=cell.icon ? 13 : 0;
    measure.setFont('helvetica',s.bold?'bold':'normal'); measure.setFontSize(s.size);
    const text=cell.text ? `${cell.prefix || ''}${cell.uppercase ? cell.text.toUpperCase():cell.text}` : includeEmpty && cell.path ? 'Click to edit' : '';
    const lines=measure.splitTextToSize(text,width-s.pad*2-inset);
    const lh=s.size*1.18;
    return {...cell,...s,width,lines,lh,inset,height:lines.length*lh+s.pad*2};
  };
  const measureBlockContent=(block,width)=>{
    const cells=[],rects=[],badges=[];
    if(block.groups) {
      const cols=block.columns || (block.kind==='cards'||block.kind==='skills'?3:1), gap=block.kind==='cards'?9:20,cw=(width-gap*(cols-1))/cols;
      let height=0;
      block.groups.forEach((group,i)=>{
        const dx=i*(cw+gap), inset=block.kind==='cards'?12:block.kind==='skills'?0:32;
        let y=block.kind==='cards'?10:block.kind==='skills'?0:6;
        group.fields.forEach(f=>{
          if(!present(f.text)&&!includeEmpty)return;
          const cell=measureCell(f,cw-inset-(block.kind==='cards'?10:0));
          cells.push({...cell,x:dx+inset,y,group:i});y+=cell.height;
        });
        // A shared 30pt tool row keeps icon spacing even for one- and two-line details.
        // Longer edited content can still expand naturally without overlapping.
        height=Math.max(height,block.kind==='cards'?y+10:block.kind==='skills'?y+2:Math.max(30,y));
        if(group.badge)badges.push({x:dx,y:7,size:22,label:group.badge});
      });
      if(block.kind==='cards')block.groups.forEach((_,i)=>rects.push({x:i*(cw+gap),y:0,width:cw,height,fill:colors.pale,radius:8}));
      return {cells,rects,badges,height};
    }
    if(block.kind==='contactRow') {
      const total=block.cells.reduce((n,c)=>n+c.weight,0); let x=0;
      block.cells.forEach(c=>{const cell=measureCell(c,width*c.weight/total);cells.push({...cell,x,y:0});x+=cell.width;});
      return {cells,rects,badges,height:Math.max(...cells.map(c=>c.height))};
    }
    const cell=measureCell(block,width); return {cells:[{...cell,x:0,y:0}],rects,badges,height:cell.height};
  };
  const measureBlock=(block,width)=>{
    const measured=measureBlockContent(block,width);
    const top=(block.paddingTop || 0)+(block.borderTop?(block.borderTopPadding ?? borderedBlockPadding):0);
    const bottom=(block.paddingBottom || 0)+(block.borderBottom?(block.borderBottomPadding ?? borderedBlockPadding):0);
    return {...measured,height:measured.height+top+bottom,cells:measured.cells.map(cell=>({...cell,y:cell.y+top})),rects:measured.rects.map(rect=>({...rect,y:rect.y+top})),badges:measured.badges.map(badge=>({...badge,y:badge.y+top}))};
  };
  const firstSkillsRow=blocks.find(b=>b.kind==='skills' && b.column==='skills');
  if(firstSkillsRow) firstSkillsRow.paddingTop=3*pageGeometry.width/794;
  const place=(column,x,width,start,startPage=0,source=null,row=null)=>{
    let pageIndex=startPage,y=start;
    pages[pageIndex] ||= [];
    const next=()=>{pageIndex++;pages[pageIndex] ||= [];y=margin;};
    const queue=(source || blocks.filter(b=>b.column===column)).map(block=>({...block,column,row}));
    for(let b=0;b<queue.length;b++) {
      const block=queue[b];if(block.kind==='gap'){y+=4;continue;}
      let measured=measureBlock(block,width);
      // Exceptionally long cards/rows fall back to flowing fields, never clipped content.
      if(measured.height>bottom-margin && (block.groups || block.cells)) {
        const fields=block.groups?block.groups.flatMap(g=>g.fields):block.cells;
        queue.splice(b,1,...fields.map(f=>({...f,column})));b--;continue;
      }
      const reserve=row==='experience'?0:block.kind==='heading' && queue[b+1]?Math.max(35,Math.min(bottom-margin-measured.height,measureBlock(queue[b+1],width).height+(queue[b+1].kind==='job'?44:queue[b+1].kind==='employer'?28:0))):block.kind==='heading'?35:block.kind==='job'?44:block.kind==='employer'?28:block.kind==='pairTitle'?18:0;
      const followsHeading=queue[b-1]?.kind==='heading';
      const needsSplitAfterHeading=followsHeading && !block.groups && !block.cells && measured.height+measureBlock(queue[b-1],width).height>bottom-margin;
      if(!needsSplitAfterHeading && y+measured.height+reserve>bottom && measured.height<bottom-margin && y>margin)next();
      if(measured.height<=bottom-margin && !needsSplitAfterHeading) {
        if(y+measured.height>bottom)next();
        pages[pageIndex].push({...block,...style(block.kind),x,y,width,height:measured.height,fragment:0,cells:measured.cells.map(c=>({...c,x:x+c.x,y:y+c.y})),rects:measured.rects.map(r=>({...r,x:x+r.x,y:y+r.y})),badges:measured.badges.map(r=>({...r,x:x+r.x,y:y+r.y}))});y+=measured.height;
      } else {
        const cell=measured.cells[0];let lineIndex=0;
        while(lineIndex<cell.lines.length){
          const take=Math.min(cell.lines.length-lineIndex,Math.floor((bottom-y-cell.pad*2)/cell.lh));
          if(take<1){next();continue;}
          const height=take*cell.lh+cell.pad*2;
          pages[pageIndex].push({...block,...style(block.kind),x,y,width,height,fragment:lineIndex,cells:[{...cell,x,y,height,lines:cell.lines.slice(lineIndex,lineIndex+take)}],rects:[],badges:[]});y+=height;lineIndex+=take;if(lineIndex<cell.lines.length)next();
        }
      }
    }
    return {y,pageIndex};
  };
  let header;
  if(data.profilePhotoEnabled) {
    const headerBlocks=blocks.filter(b=>b.column==='header');
    const personal=headerBlocks.filter(b=>['name','role','contactRow'].includes(b.kind));
    const textWidth=fullWidth-92-14;
    const personalEnd=place('header',margin,textWidth,margin+5,0,personal);
    const photoSize=Math.min(92,personalEnd.y-(margin+5));
    const photo={x:margin+fullWidth-photoSize,y:margin+5,width:photoSize,height:photoSize,src:/^data:image\/png;base64,/.test(data.profilePhoto || '')?data.profilePhoto:''};
    if(pages[0]?.[0])pages[0][0].photo=photo;
    header=place('header',margin,fullWidth,Math.max(personalEnd.y,photo.y+photoSize)+6,personalEnd.pageIndex,headerBlocks.filter(b=>!personal.includes(b)));
  } else header=place('header',margin,fullWidth,margin);
  const experience=blocks.filter(b=>b.column==='left');
  let cursor=place('header',margin,fullWidth,header.y+bodySectionGap,header.pageIndex,experience.filter(b=>b.kind==='heading'));
  const jobGroups=[];
  for(const block of experience.filter(b=>b.kind!=='heading')) {
    const index=block.path?.[1];
    if(index!==undefined) { if(jobGroups.at(-1)?.index!==index)jobGroups.push({index,blocks:[]});jobGroups.at(-1).blocks.push(block); }
  }
  for(let i=0;i<jobGroups.length;i++) {
    const job=jobGroups[i], jobStyle=style('job'), headingStyle=style('heading');
    const visualGap=borderedBlockPadding+headingStyle.pad+headingStyle.size*(1-0.718)-2*pageGeometry.width/794;
    if(i>0)job.blocks[0]={...job.blocks[0],borderTop:true,borderWidthRatio:0.25,borderTopPadding:visualGap-jobStyle.pad-jobStyle.size*(1-0.718)};
    else job.blocks[0]={...job.blocks[0],paddingTop:visualGap-(2+jobStyle.pad+jobStyle.size*(1-0.718))};
    const bulletIndices=job.blocks.flatMap((block,index)=>block.kind==='bullet'?[index]:[]);
    const keepThrough=bulletIndices[Math.min(1,bulletIndices.length-1)] ?? job.blocks.length-1;
    job.blocks.forEach((block,index)=>{block.keepNext=index<keepThrough;});
    const startHeight=job.blocks.slice(0,keepThrough+1).reduce((sum,block)=>sum+measureBlock(block,fullWidth).height,0);
    if(startHeight>bottom-margin)throw new Error('The job heading and first two bullets are too long for one page. Shorten this role before exporting.');
    if(cursor.y+startHeight>bottom) {
      if(i===0) {
        pages[cursor.pageIndex]=pages[cursor.pageIndex].filter(block=>block.section!=='experience');
        cursor=place('header',margin,fullWidth,margin,cursor.pageIndex+1,experience.filter(block=>block.kind==='heading'));
        if(cursor.y+startHeight>bottom)throw new Error('The first role and Experience heading are too long for one page.');
      } else cursor={y:margin,pageIndex:cursor.pageIndex+1};
    }
    for(let n=0;n<job.blocks.length;n++) {
      const block=job.blocks[n], height=measureBlock(block,fullWidth).height;
      if(height>bottom-margin)throw new Error('An experience bullet is too long for one page. Shorten it before exporting; bullets are never split.');
      if(cursor.y+height>bottom) {
        const employer=data.experience[job.index].employer;
        const continued={...field(employer,['experience',job.index,'employer'],'employer'),text:employer+' (continued)',continuation:true,keepNext:true};
        const continuedHeight=measureBlock(continued,fullWidth).height;
        if(continuedHeight+height>bottom-margin)throw new Error('An experience bullet and its continuation label are too long for one page.');
        cursor=place('left',margin,fullWidth,margin,cursor.pageIndex+1,[continued],'experience');
      }
      cursor=place('left',margin,fullWidth,cursor.y,cursor.pageIndex,[block],'experience');
    }
    cursor.y+=8;
  }
  cursor=place('left',margin,fullWidth,cursor.y,cursor.pageIndex,blocks.filter(b=>b.column==='skills'),'skills');
  const right=place('left',margin,fullWidth,cursor.y,cursor.pageIndex,blocks.filter(b=>b.column==='right'),'supplemental');
  const lastPage=right.pageIndex;
  const footerY=right.y+9;
  place('footer',margin,fullWidth,footerY,lastPage);
  for (const page of pages) for (const block of page) {
    if (block.section === 'summary') block.rule = false;
  }
  return pages.filter(page=>page.length);
}

export function createPdf(data) {
  const pdf=new jsPDF({unit:'pt',format:'a4',compress:true});
  pdf.setCharSpace(0);
  const pages=layoutResume(data);
  pages.forEach((page,index)=>{
    if(index)pdf.addPage();
    // Reset word spacing too: use natural font advances, never justified body text.
    pdf.internal.write('0 Tw');
    page.forEach(block=>{
      if(block.photo?.src)pdf.addImage(block.photo.src,'PNG',block.photo.x,block.photo.y,block.photo.width,block.photo.height);
      block.rects.forEach(r=>{pdf.setFillColor(r.fill);pdf.roundedRect(r.x,r.y,r.width,r.height,r.radius,r.radius,'F');});
      block.badges.forEach(b=>{
        pdf.setFillColor(colors.navy);pdf.roundedRect(b.x,b.y,b.size,b.size,5,5,'F');pdf.setTextColor('#ffffff');pdf.setFont('helvetica','bold');pdf.setFontSize(9);
        if(b.label==='arrow'){pdf.setDrawColor('#ffffff');pdf.setLineWidth(1.1);pdf.line(b.x+8,b.y+14,b.x+14,b.y+8);pdf.line(b.x+10,b.y+8,b.x+14,b.y+8);pdf.line(b.x+14,b.y+8,b.x+14,b.y+12);}else pdf.text(b.label,b.x+b.size/2,b.y+14,{align:'center'});
      });
      block.cells.forEach(cell=>{
        pdf.setFont('helvetica',cell.bold?'bold':'normal');pdf.setFontSize(cell.size);pdf.setTextColor(cell.color);
        if(cell.icon && contactIcons[cell.icon]){
          const icon=contactIcons[cell.icon], dims=icon.viewBox.split(' ').map(Number), scale=9/Math.max(dims[2],dims[3]);
          const x=cell.x+cell.pad,y=cell.y+cell.pad+.3;
          pdf.setFillColor(colors.teal);pdf.path(icon.ops.map(op=>({op:op.op,c:op.c.map((v,i)=>v*scale+(i%2?y:x))}))).fill();
        }
        cell.lines.forEach((line,i)=>pdf.text(line,cell.align==='center'?cell.x+cell.width/2:cell.x+cell.pad+cell.inset,cell.y+cell.pad+cell.size+i*cell.lh,{align:cell.align==='center'?'center':'left',charSpace:0,horizontalScale:1}));
        if(cell.url)pdf.link(cell.x,cell.y,cell.width,cell.height,{url:cell.url});
      });
      if(block.borderTop || block.borderBottom){
        pdf.setDrawColor('#9bafb9');pdf.setLineWidth(.5);
        if(block.borderTop)pdf.line(block.x,block.y,block.x+block.width*(block.borderWidthRatio || 1),block.y);
        if(block.borderBottom)pdf.line(block.x,block.y+block.height,block.x+block.width*(block.borderBottomWidthRatio || block.borderWidthRatio || 1),block.y+block.height);
      }
      if(block.rule){pdf.setDrawColor(block.ruleColor || '#d7e3e9');pdf.setLineWidth(block.ruleWidth ?? .7);pdf.line(block.x,block.y+block.height-2,block.x+block.width,block.y+block.height-2);}
    });
    pdf.setFontSize(8);pdf.setTextColor('#777777');pdf.text(`${index+1} / ${pages.length}`,555,822,{align:'right'});
  });return pdf;
}

export function createDocx(data) {
  const none={style:BorderStyle.NONE,size:0,color:'FFFFFF'},borders={top:none,bottom:none,left:none,right:none,insideHorizontal:none,insideVertical:none};
  const divider={style:BorderStyle.SINGLE,size:4,color:'9BAFB9'};
  const headingHeight=360;
  const docxIconRun=iconKey=>{
    const iconText={phone:'☎',email:'✉',linkedin:'in',location:'⌖'}[iconKey];
    if(!iconText)return null;
    return new TextRun({text:iconText,font:iconKey==='linkedin'?'Arial':'Segoe UI Symbol',size:iconKey==='linkedin'?12:14,bold:true,color:colors.teal.slice(1)});
  };
  const textRuns=cell=>cell.lines.map((line,i)=>new TextRun({text:line,break:i?1:0,font:'Arial',size:cell.size*2,bold:cell.bold,color:cell.color.slice(1)}));
  const contactChildren=cell=>{
    const icon=docxIconRun(cell.icon);
    const children=icon?[icon,new TextRun({text:' ',font:'Arial',size:cell.size*2})]:[];
    children.push(...textRuns(cell));
    return children;
  };
  const paragraphChildren=cell=>cell.icon?contactChildren(cell):textRuns(cell);
  const paragraphs=cell=>[new Paragraph({
    ...(cell.docxRightIndent?{indent:{right:cell.docxRightIndent}}:{}),
    alignment:cell.align || 'left',keepLines:cell.kind==='bullet' || Boolean(cell.keepNext),keepNext:Boolean(cell.keepNext),
    children:cell.url?[new ExternalHyperlink({link:cell.url,children:paragraphChildren(cell)})]:paragraphChildren(cell),
    spacing:{before:Math.round((cell.pad+(cell.paddingTop || 0)+(cell.borderTop?(cell.borderTopPadding ?? borderedBlockPadding):0))*20),after:Math.round((cell.pad+(cell.borderBottom?(cell.borderBottomPadding ?? borderedBlockPadding):0))*20),line:Math.round(cell.lh*20),lineRule:'exact'},
    border:{...(cell.borderTop?{top:divider}:{}),...(cell.borderBottom?{bottom:divider}:{})}
  })];
  const renderBlock=block=>{
    if(block.rule){
      return [new Table({width:{size:Math.round(block.width*20),type:WidthType.DXA},columnWidths:[Math.round(block.width*20)],borders,rows:[new TableRow({cantSplit:true,height:{value:headingHeight,rule:HeightRule.EXACT},children:[new TableCell({width:{size:Math.round(block.width*20),type:WidthType.DXA},verticalAlign:VerticalAlignTable.CENTER,margins:{top:0,bottom:0,left:0,right:0},borders:{top:block.borderTop?divider:none,bottom:{style:BorderStyle.SINGLE,size:4,color:(block.ruleColor || '#d7e3e9').slice(1)},left:none,right:none},children:[new Paragraph({keepNext:true,alignment:block.align || 'left',children:[new TextRun({text:block.text,font:'Arial',size:block.size*2,bold:true,color:colors.teal.slice(1)})],spacing:{before:0,after:0,line:Math.round(block.cells[0].lh*20),lineRule:'exact'}})]})]})]})];
    }
    if(block.kind==='cards'||block.kind==='tools'||block.kind==='skills'||block.kind==='contactRow'){
      const groups=block.kind==='contactRow'?block.cells.map(c=>[c]):Array.from({length:block.columns || (block.kind==='cards'||block.kind==='skills'?3:block.groups.length)},(_,i)=>block.cells.filter(c=>c.group===i));
      const widths=block.kind==='contactRow'?block.cells.map(c=>Math.round(c.width*20)):groups.map(()=>Math.round(block.width*20/groups.length));
      return [new Table({width:{size:Math.round(block.width*20),type:WidthType.DXA},columnWidths:widths,borders:{...borders,...(block.borderBottom?{bottom:divider}:{})},rows:[new TableRow({cantSplit:true,children:groups.map((cells,i)=>new TableCell({width:{size:widths[i],type:WidthType.DXA},shading:block.kind==='cards'?{fill:colors.pale.slice(1)}:undefined,margins:{top:block.kind==='cards'?160:block.kind==='contactRow'?44:(block.paddingTop || 0)*20,bottom:block.kind==='cards'?160:block.kind==='contactRow'?72:block.borderBottom?borderedBlockPadding*20:0,left:block.kind==='cards'?160:block.kind==='contactRow'?0:0,right:block.kind==='contactRow'?40:80},children:cells.length?cells.flatMap(paragraphs):[new Paragraph('')]}))})]}),...(block.paddingBottom?[new Paragraph({children:[],spacing:{before:0,after:0,line:block.paddingBottom*20,lineRule:'exact'}})]:[])];
    }
    const result=block.cells.flatMap(cell=>paragraphs({...cell,docxRightIndent:block.photo?Math.round((pageGeometry.width-2*pageGeometry.margin-block.width)*20):0,borderTop:block.borderTop && !block.borderWidthRatio,borderBottom:block.borderBottom && (!block.borderWidthRatio || block.borderBottomWidthRatio)}));
    if(block.borderWidthRatio) result.unshift(new Paragraph({keepNext:true,children:[],indent:{right:Math.round(block.width*(1-block.borderWidthRatio)*20)},spacing:{before:0,after:Math.round(block.borderTopPadding*20),line:1,lineRule:'exact'},border:{top:divider}}));
    return result;
  };
  const children=[];
  layoutResume(data).forEach((page,index)=>{
    if(index)children.push(new Paragraph({pageBreakBefore:true,spacing:{before:0,after:0,line:1},children:[]}));
    let previousBottom=null;
    for(const block of page) {
      if(previousBottom!==null && block.y>previousBottom)children.push(new Paragraph({children:[],keepNext:true,spacing:{before:0,after:0,line:Math.round((block.y-previousBottom)*20),lineRule:'exact'}}));
      const rendered=renderBlock(block);
      if(block.photo?.src) {
        const photo=block.photo;
        const image=new ImageRun({type:'png',data:Uint8Array.from(atob(photo.src.split(',')[1]),c=>c.charCodeAt(0)),transformation:{width:photo.width*4/3,height:photo.height*4/3},floating:{horizontalPosition:{relative:'page',offset:Math.round(photo.x*12700)},verticalPosition:{relative:'page',offset:Math.round(photo.y*12700)},wrap:{type:'none'},allowOverlap:true,behindDocument:false}});
        if(rendered[0] instanceof Paragraph)rendered[0].addChildElement(image);
      }
      children.push(...rendered);
      previousBottom=block.y+block.height;
    }
  });
  return new Document({sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:pageGeometry.margin*20,bottom:pageGeometry.margin*20,left:pageGeometry.margin*20,right:pageGeometry.margin*20}}},children}]});
}
export async function downloadWeb2CommunityManagerDocx(data,fileName='Web2-Community-Manager.docx'){const blob=await Packer.toBlob(createDocx(data));const url=URL.createObjectURL(blob),anchor=document.createElement('a');anchor.href=url;anchor.download=fileName;anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
