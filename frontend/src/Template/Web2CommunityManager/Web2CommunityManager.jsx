import React, { useEffect, useMemo, useRef, useState } from 'react';
import TemplateLayout from '../TemplateLayout';
import useResumeTemplate from '../../hooks/useResumeTemplate';
import { savePdfAndUploadCopy } from '../../services/resumePdfCopyService';
import { defaultData as web2DefaultData } from './data';
import { createPdf, downloadWeb2CommunityManagerDocx, layoutResume } from './layout';
import { renderPageContent } from './renderSvg';
import { upgradeTemplateData as upgradeWeb2TemplateData } from './upgradeTemplateData';
import './Web2CommunityManager.css';

const labels = { achievements: 'Key Achievements', experience: 'Experience', skills: 'Skills', tools: 'Tools & Platforms', additional: 'Additional Experience', certifications: 'Certifications', education: 'Education' };
const blankPair = { title: '', detail: '' };
const blankJob = { title: '', employer: '', location: '', dates: '', bullets: [''] };

export default function Web2CommunityManager({ templateId = 'Web2CommunityManager', defaultData = web2DefaultData, upgradeTemplateData = upgradeWeb2TemplateData, fileName = 'Web2-Community-Manager' }) {
  const { resumeData, setResumeData, handleSaveResume, loadResume } = useResumeTemplate(templateId, defaultData, upgradeTemplateData);
  const data = useMemo(() => upgradeTemplateData(resumeData), [resumeData, upgradeTemplateData]);
  useEffect(() => { if (data !== resumeData) setResumeData(data); }, [data, resumeData, setResumeData]);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState('');
  const busy = useRef(false);
  const pages = useMemo(() => layoutResume(data, { includeEmpty: true }), [data]);
  const loadRef = useRef(loadResume);
  loadRef.current = loadResume;
  useEffect(() => { const reload = () => loadRef.current(); window.addEventListener('userLoggedIn', reload); return () => window.removeEventListener('userLoggedIn', reload); }, []);
  const commitData = next => {
    try { layoutResume(next, { includeEmpty: true }); setResumeData(next); setError(''); }
    catch (failure) { setError(failure.message); }
  };
  const uploadPhoto = async event => {
    const file=event.target.files?.[0]; if(!file)return;
    try {
      if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw new Error('Choose a JPG, PNG or WebP image.');
      if(file.size>5*1024*1024)throw new Error('Choose an image smaller than 5 MB.');
      const bitmap=await createImageBitmap(file);
      const canvas=document.createElement('canvas');canvas.width=512;canvas.height=512;
      const side=Math.min(bitmap.width,bitmap.height);
      canvas.getContext('2d').drawImage(bitmap,(bitmap.width-side)/2,(bitmap.height-side)/2,side,side,0,0,512,512);bitmap.close();
      commitData({...data,profilePhoto:canvas.toDataURL('image/png')});
    } catch(failure){setError(failure.message);}
    event.target.value='';
  };
  const change = (key, value) => commitData({ ...data, [key]: value });
  const updatePath = (path, value) => {
    const next = structuredClone(data);
    let target = next;
    path.slice(0, -1).forEach(key => { target = target[key]; });
    target[path.at(-1)] = value;
    commitData(next);
  };
  const move = (items, index, delta) => { const next = [...items]; [next[index], next[index + delta]] = [next[index + delta], next[index]]; return next; };
  const controls = (items, index, onChange, label) => <span className="wcm-entry-controls">
    <button type="button" aria-label={`Move ${label} up`} disabled={!index} onClick={() => onChange(move(items, index, -1))}>↑</button>
    <button type="button" aria-label={`Move ${label} down`} disabled={index === items.length - 1} onClick={() => onChange(move(items, index, 1))}>↓</button>
    <button type="button" aria-label={`Remove ${label}`} onClick={() => onChange(items.filter((_, i) => i !== index))}>Remove</button>
  </span>;
  const download = async () => {
    if (busy.current) return;
    busy.current = true; setError('');
    try { await savePdfAndUploadCopy({ pdf: createPdf(data), fileName: `${fileName}.pdf`, templateId, downloadType: 'nonAi' }); }
    catch { setError('PDF download failed. Please try again.'); }
    finally { busy.current = false; }
  };
  const downloadWordDocx = async () => {
    try { await downloadWeb2CommunityManagerDocx(data, `${fileName}.docx`); }
    catch { setError('Word DOCX download failed. Please try again.'); }
  };
  return <TemplateLayout templateId={templateId} resumeData={data} handleSaveResume={handleSaveResume} onDownloadPDF={download} onDownloadWordDocx={downloadWordDocx} onReset={() => { setEditing(null); setResumeData(structuredClone(defaultData)); }}>
    <div className="wcm-workspace">
      {error && <p className="no-pdf" role="alert">{error}</p>}
      <div className="wcm-pages" aria-label="Editable CV">
        {pages.map((page, index) => { let activeEditor = null; return <svg className="wcm-page" key={index} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595.28 841.89" aria-label={`Editable CV page ${index + 1}`}>
          <rect width="595.28" height="841.89" fill="white" />
          <g dangerouslySetInnerHTML={{ __html: renderPageContent(page) }} />
          {page.map((block, b) => <g key={`${block.path?.join('.') || block.kind}-${b}`}>
            {block.cells.map((cell, c) => {
              const fieldId = `${cell.path?.join('.')}-${index}-${block.fragment}`;
              const active = editing === fieldId;
              if (active) activeEditor = <foreignObject className="wcm-active-editor no-pdf" x={cell.x} y={cell.y} width={cell.width} height={Math.max(45, Math.min(350, Math.max(cell.height + 10, Math.ceil(draft.length / (cell.width / (cell.size * .5))) * cell.lh + 20)))}>
                  <textarea xmlns="http://www.w3.org/1999/xhtml" autoFocus aria-label={`Editing ${cell.path.join(' ')}`} value={draft} style={{ fontSize: cell.size, lineHeight: `${cell.lh}px`, fontWeight: cell.bold ? 700 : 400, color: cell.color }} onChange={event => setDraft(event.target.value)} onBlur={() => { updatePath(cell.path, draft); setEditing(null); }} onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); setEditing(null); } }} />
                </foreignObject>;
              return <g key={c} className={cell.path ? 'wcm-inline-field' : undefined}>
                {cell.path && <rect className="wcm-edit-hit no-pdf" x={cell.x} y={cell.y} width={cell.width} height={cell.height} tabIndex={0} role="button" aria-label={`Edit ${cell.path.join(' ')}`} onClick={() => { setEditing(fieldId); setDraft(cell.source || ''); }} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setEditing(fieldId); setDraft(cell.source || ''); } }}><title>Click to edit</title></rect>}

              </g>;
            })}
          </g>)}
          {index===0 && data.profilePhotoEnabled && page.find(block=>block.photo) && (()=>{const photo=page.find(block=>block.photo).photo;return <foreignObject className="no-pdf" x={photo.x} y={photo.y} width={photo.width} height={photo.height}><label xmlns="http://www.w3.org/1999/xhtml" style={{display:'block',width:'100%',height:'100%',cursor:'pointer'}} title="Upload or replace profile photo"><input aria-label="Upload profile photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadPhoto} style={{opacity:0,width:'100%',height:'100%',cursor:'pointer'}} /></label></foreignObject>;})()}
          {activeEditor}
          <text x="555" y="822" textAnchor="end" fontFamily="Arial" fontSize="8" fill="#777">{index + 1} / {pages.length}</text>
        </svg>; })}
      </div>
      <div className="wcm-options no-pdf">
        <p>Click any text on the CV to edit it. Click outside the field to apply your change.</p>
        {data.profilePhotoEnabled && <div><label>Profile photo <input type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadPhoto} /></label>{data.profilePhoto && <button type="button" onClick={()=>change('profilePhoto','')}>Remove photo</button>}</div>}
        <details><summary>Social profiles</summary>
          {(data.socials || []).map((profile, i) => <div className="wcm-profile-option" key={i}>
            <label><input type="checkbox" checked={profile.enabled} onChange={e => updatePath(['socials', i, 'enabled'], e.target.checked)} />Show</label>
            <input aria-label={`Profile ${i + 1} label`} value={profile.label} onChange={e => updatePath(['socials', i, 'label'], e.target.value)} />
            <input aria-label={`Profile ${i + 1} display text`} placeholder="Display text" value={profile.display || ''} onChange={e => updatePath(['socials', i, 'display'], e.target.value)} />
            <input aria-label={`Profile ${i + 1} URL`} placeholder="https://..." value={profile.url} onChange={e => updatePath(['socials', i, 'url'], e.target.value)} />
            {controls(data.socials, i, value => change('socials', value), `profile ${i + 1}`)}
          </div>)}
          <button type="button" onClick={() => change('socials', [...data.socials, { label: 'Other', enabled: true, url: '' }])}>Add profile</button>
        </details>
        <details><summary>Add, remove or reorder entries</summary>
          {Object.entries(labels).map(([key, label]) => <details key={key}><summary>{label}</summary>
            {(data[key] || []).map((entry, i) => <div className="wcm-entry-option" key={i}>
              <span>{entry.title || `${label} ${i + 1}`}</span>{controls(data[key], i, value => change(key, value), `${label} ${i + 1}`)}
              {entry.bullets && <details><summary>Bullets</summary>{entry.bullets.map((bullet, j) => <div className="wcm-bullet-option" key={j}><span>{bullet || 'New bullet'}</span>{controls(entry.bullets, j, value => updatePath([key, i, 'bullets'], value), `bullet ${j + 1}`)}</div>)}<button type="button" onClick={() => updatePath([key, i, 'bullets'], [...entry.bullets, ''])}>Add bullet</button></details>}
            </div>)}
            <button type="button" onClick={() => change(key, [...(data[key] || []), structuredClone(key === 'experience' || key === 'additional' ? blankJob : blankPair)])}>Add {label} entry</button>
          </details>)}
        </details>
      </div>
    </div>
  </TemplateLayout>;
}
