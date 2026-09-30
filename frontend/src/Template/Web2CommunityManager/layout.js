import { jsPDF } from 'jspdf';
import { Document, Packer, Paragraph, TextRun, ExternalHyperlink, Table, TableRow, TableCell, WidthType, BorderStyle } from 'docx';
import { contactIcons } from './icons.js';

export const colors = { navy: '#142840', teal: '#05758c', ink: '#26374a', pale: '#f3f8f9', muted: '#5c7189' };
export const safeUrl = value => /^https?:\/\//i.test(value || '') ? value : undefined;
const present = value => String(value ?? '').trim();
const hasContent = value => typeof value === 'string' ? Boolean(present(value)) : Array.isArray(value) ? value.some(hasContent) : value && typeof value === 'object' ? Object.values(value).some(hasContent) : false;
export const pageGeometry = { width: 595.28, height: 841.89, margin: 40, bottom: 801, leftWidth: 297, rightWidth: 194.28, gutter: 24 };
const borderedBlockPadding = 6;
const achievementBlockPadding = 6;
const bodySectionGap = 7;
const experiencePaddingIncrease = 3 * pageGeometry.width / 794;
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
    const columns=key==='education'?2:3;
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
  if (contact.length) blocks.push({ kind: 'contactRow', column: 'header', cells: contact });
  if (blocks.length) { blocks[0].borderTop = true; blocks[0].borderTopPadding = 0; blocks.at(-1).borderBottom = true; }
  const achievements = (data.achievements || []).map((entry,i) => ({ entry, i })).filter(({entry}) => hasContent(entry) || includeEmpty);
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
    for(let i=0;i<skills.length;i+=3) blocks.push({kind:'skills',column:'skills',groups:skills.slice(i,i+3).map(({entry,i})=>({fields:[field(entry.title,['skills',i,'title'],'pairTitle'),field(entry.detail,['skills',i,'detail'],'pair')]}))});
  }
  const tools=(data.tools || []).map((entry,i)=>({entry,i})).filter(({entry})=>hasContent(entry)||includeEmpty);
  if(tools.length) {
    heading('Tools & Platforms','right','tools');
    const badges = ['C','M','N','Z','arrow','A'];
    // Read the former two-column grid down each column, preserving editable source indices.
    const stackedTools = [...tools.filter(({i})=>i%2===0), ...tools.filter(({i})=>i%2===1)];
    for(let n=0;n<stackedTools.length;n+=3) blocks.push({kind:'tools',column:'right',columns:3,groups:stackedTools.slice(n,n+3).map(({entry,i})=>({badge:badges[i] || entry.title?.charAt(0) || 'T',fields:[field(entry.title,['tools',i,'title'],'toolTitle',{uppercase:true}),field(entry.detail,['tools',i,'detail'],'toolDetail')]}))});
  }
  pairs('Certifications','certifications','right');
  jobs('Additional Experience','additional','right');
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
  const {margin,bottom,leftWidth,rightWidth,gutter}=pageGeometry;
  const fullWidth=leftWidth+gutter+rightWidth;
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
        // A shared 39pt tool row keeps icon spacing even for one- and two-line details.
        // Longer edited content can still expand naturally without overlapping.
        height=Math.max(height,block.kind==='cards'?y+10:block.kind==='skills'?y+4:Math.max(39,y));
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
      const reserve=block.section==='education' && queue[b+1]?Math.max(35,Math.min(bottom-margin-measured.height,measureBlock(queue[b+1],width).height)):block.kind==='heading'?35:block.kind==='job'?44:block.kind==='employer'?28:block.kind==='pairTitle'?18:0;
      if(y+measured.height+reserve>bottom && measured.height<bottom-margin && y>margin)next();
      if(measured.height<=bottom-margin) {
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
  const header=place('header',margin,fullWidth,margin);
  const experience=blocks.filter(b=>b.column==='left');
  let cursor=place('header',margin,fullWidth,header.y+bodySectionGap,header.pageIndex,experience.filter(b=>b.kind==='heading'));
  const jobGroups=[];
  for(const block of experience.filter(b=>b.kind!=='heading')) {
    const index=block.path?.[1];
    if(index!==undefined) { if(jobGroups.at(-1)?.index!==index)jobGroups.push({index,blocks:[]});jobGroups.at(-1).blocks.push(block); }
  }
  const experienceWidth=(fullWidth-gutter)/2;
  for(let i=0;i<jobGroups.length;i+=2) {
    const pair=jobGroups.slice(i,i+2);
    if(i>0) {
      const headingStyle=style('heading'), jobStyle=style('job');
      const visualGap=borderedBlockPadding+headingStyle.pad+headingStyle.size*(1-0.718)-2*pageGeometry.width/794;
      pair.forEach(job=>{job.blocks[0]={...job.blocks[0],borderTop:true,borderWidthRatio:0.25,borderTopPadding:visualGap-jobStyle.pad-jobStyle.size*(1-0.718)};});
    }
    if(i===0) {
      // Match the Summary text-to-divider gap below the Experience divider.
      const headingStyle=style('heading'), jobStyle=style('job');
      const summaryVisualGap=borderedBlockPadding+headingStyle.pad+headingStyle.size*(1-0.718)-2*pageGeometry.width/794;
      const jobVisualGap=2+jobStyle.pad+jobStyle.size*(1-0.718);
      pair.forEach(job=>{job.blocks[0]={...job.blocks[0],paddingTop:summaryVisualGap-jobVisualGap};});
    }
    // Start both jobs together; let long rows flow across pages without wasting the remaining space.
    const startHeight=Math.max(...pair.map(job=>measureBlock(job.blocks[0],experienceWidth).height+44));
    if(startHeight<=bottom-margin && cursor.y+startHeight>bottom && cursor.y>margin) {
      if(i===0) {
        pages[cursor.pageIndex]=pages[cursor.pageIndex].filter(b=>b.section!=='experience');
        cursor=place('header',margin,fullWidth,margin,cursor.pageIndex+1,experience.filter(b=>b.kind==='heading'));
      } else cursor={y:margin,pageIndex:cursor.pageIndex+1};
    }
    const ends=pair.map((job,j)=>place(j?'right':'left',margin+j*(experienceWidth+gutter),experienceWidth,cursor.y,cursor.pageIndex,job.blocks,i/2));
    const pageIndex=Math.max(...ends.map(end=>end.pageIndex));
    cursor={pageIndex,y:Math.max(...ends.filter(end=>end.pageIndex===pageIndex).map(end=>end.y))+8};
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
  const pages=layoutResume(data);
  pages.forEach((page,index)=>{
    if(index)pdf.addPage();
    page.forEach(block=>{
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
        cell.lines.forEach((line,i)=>pdf.text(line,cell.align==='center'?cell.x+cell.width/2:cell.x+cell.pad+cell.inset,cell.y+cell.pad+cell.size+i*cell.lh,{align:cell.align || 'left'}));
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
  const paragraphs=cell=>cell.lines.map((line,i)=>{
    const run=new TextRun({text:line,font:'Arial',size:cell.size*2,bold:cell.bold,color:cell.color.slice(1)});
    return new Paragraph({alignment:cell.align || 'left',children:cell.url?[new ExternalHyperlink({link:cell.url,children:[run]})]:[run],spacing:{before:i===0?Math.round((cell.pad+(cell.paddingTop || 0)+(cell.borderTop?(cell.borderTopPadding ?? borderedBlockPadding):0))*20):0,after:i===cell.lines.length-1?Math.round((cell.pad+(cell.borderBottom?(cell.borderBottomPadding ?? borderedBlockPadding):0))*20):0,line:Math.round(cell.lh*20),lineRule:'exact'},border:{...(cell.borderTop && i===0?{top:divider}:{}),...(cell.borderBottom && i===cell.lines.length-1?{bottom:divider}:{})}});
  });
  const renderBlock=block=>{
    if(block.kind==='cards'||block.kind==='tools'||block.kind==='skills'||block.kind==='contactRow'){
      const groups=block.kind==='contactRow'?block.cells.map(c=>[c]):Array.from({length:block.columns || (block.kind==='cards'||block.kind==='skills'?3:block.groups.length)},(_,i)=>block.cells.filter(c=>c.group===i));
      const widths=block.kind==='contactRow'?block.cells.map(c=>Math.round(c.width*20)):groups.map(()=>Math.round(block.width*20/groups.length));
      return [new Table({width:{size:Math.round(block.width*20),type:WidthType.DXA},columnWidths:widths,borders:{...borders,...(block.borderBottom?{bottom:divider}:{})},rows:[new TableRow({cantSplit:true,children:groups.map((cells,i)=>new TableCell({width:{size:widths[i],type:WidthType.DXA},shading:block.kind==='cards'?{fill:colors.pale.slice(1)}:undefined,margins:{top:block.kind==='cards'?160:(block.paddingTop || 0)*20,bottom:block.kind==='cards'?160:block.borderBottom?borderedBlockPadding*20:0,left:block.kind==='cards'?160:0,right:80},children:cells.length?cells.flatMap(paragraphs):[new Paragraph('')]}))})]}),...(block.paddingBottom?[new Paragraph({children:[],spacing:{before:0,after:0,line:block.paddingBottom*20,lineRule:'exact'}})]:[])];
    }
    const result=block.cells.flatMap(cell=>paragraphs({...cell,borderTop:block.borderTop && !block.borderWidthRatio,borderBottom:block.borderBottom && (!block.borderWidthRatio || block.borderBottomWidthRatio)}));
    if(block.rule)result[0]=new Paragraph({alignment:block.align || 'left',children:[new TextRun({text:block.text,font:'Arial',size:block.size*2,bold:true,color:colors.teal.slice(1)})],spacing:{before:80+((block.paddingTop || 0)+(block.borderTop?(block.borderTopPadding ?? borderedBlockPadding):0))*20,after:80+(block.paddingBottom || 0)*20,line:Math.round(block.cells[0].lh*20),lineRule:'exact'},border:{...(block.borderTop?{top:divider}:{}),bottom:{style:BorderStyle.SINGLE,size:4,color:(block.ruleColor || '#d7e3e9').slice(1)}}});
    if(block.borderWidthRatio) result.unshift(new Paragraph({children:[],indent:{right:Math.round(block.width*(1-block.borderWidthRatio)*20)},spacing:{before:0,after:Math.round(block.borderTopPadding*20),line:1,lineRule:'exact'},border:{top:divider}}));
    return result;
  };
  const children=[];
  layoutResume(data).forEach((page,index)=>{
    if(index)children.push(new Paragraph({pageBreakBefore:true,spacing:{before:0,after:0,line:1},children:[]}));
    page.filter(b=>b.column==='header').forEach(b=>children.push(...renderBlock(b)));
    for(const row of [...new Set(page.filter(b=>b.column==='left'||b.column==='right').map(b=>b.row))]) {
    const rowBlocks=page.filter(b=>b.row===row && (b.column==='left'||b.column==='right'));
    if(row==='skills' || row==='supplemental') { rowBlocks.forEach(block=>children.push(...renderBlock(block))); continue; }
    const widths=row==='supplemental'?[5940,480,3885]:[4912,480,4913];
    const columns=['left','right'].map(column=>{
      const result=[];let bottom=null;
      rowBlocks.filter(b=>b.column===column).forEach(block=>{
        if(bottom!==null && block.y>bottom)result.push(new Paragraph({spacing:{line:Math.round((block.y-bottom)*20),lineRule:'exact',before:0,after:0},children:[]}));
        result.push(...renderBlock(block));bottom=block.y+block.height;
      });return result.length?result:[new Paragraph('')];
    });
    children.push(new Table({width:{size:10305,type:WidthType.DXA},columnWidths:widths,borders,rows:[new TableRow({children:[columns[0],[new Paragraph('')],columns[1]].map((content,i)=>new TableCell({width:{size:widths[i],type:WidthType.DXA},margins:{top:0,bottom:0,left:0,right:0},children:content}))})]}));
    }
    page.filter(b=>b.column==='footer').forEach(b=>children.push(...renderBlock(b)));
  });
  return new Document({sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:800,bottom:800,left:800,right:800}}},children}]});
}
export async function downloadWeb2CommunityManagerDocx(data){const blob=await Packer.toBlob(createDocx(data));const url=URL.createObjectURL(blob),anchor=document.createElement('a');anchor.href=url;anchor.download='Web2-Community-Manager.docx';anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
