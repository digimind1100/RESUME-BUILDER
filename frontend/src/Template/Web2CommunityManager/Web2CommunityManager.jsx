import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FaLinkedin, FaInstagram, FaFacebook, FaGlobe, FaLink, FaUsers, FaBullhorn, FaTasks, FaHeadset, FaBolt, FaChartBar } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import TemplateLayout from '../TemplateLayout';
import useResumeTemplate from '../../hooks/useResumeTemplate';
import { savePdfAndUploadCopy } from '../../services/resumePdfCopyService';
import { defaultData } from './data';
import { createPdf, layoutResume } from './layout';
import './Web2CommunityManager.css';

const icons = { LinkedIn: FaLinkedin, X: FaXTwitter, Instagram: FaInstagram, Facebook: FaFacebook, Website: FaGlobe, Other: FaLink, Community: FaUsers, Social: FaBullhorn, Operations: FaTasks, 'Support & CRM': FaHeadset, 'Automation (example)': FaBolt, Measurement: FaChartBar };
const labels = { achievements: 'Key Achievements', experience: 'Career Experience', skills: 'Skills', tools: 'Tools & Platforms', additional: 'Additional Experience', certifications: 'Certifications', education: 'Education' };
const blankPair = { title: '', detail: '' };
const blankJob = { title: '', employer: '', location: '', dates: '', bullets: [''] };
function Field({ label, value, onChange }) {
  return <label className="wcm-field"><span>{label}</span><textarea rows={2} value={value || ''} onChange={event => onChange(event.target.value)} /></label>;
}
function ListControls({ name, index, length, onMove, onRemove }) {
  return <div className="wcm-list-controls"><button type="button" aria-label={`Move ${name} ${index + 1} up`} disabled={!index} onClick={() => onMove(-1)}>Up</button><button type="button" aria-label={`Move ${name} ${index + 1} down`} disabled={index === length - 1} onClick={() => onMove(1)}>Down</button><button type="button" aria-label={`Remove ${name} ${index + 1}`} onClick={onRemove}>Remove</button></div>;
}
export default function Web2CommunityManager() {
  const { resumeData: data, setResumeData, handleSaveResume, loadResume } = useResumeTemplate('Web2CommunityManager', defaultData);
  const [error, setError] = useState('');
  const busy = useRef(false);
  const pages = useMemo(() => layoutResume(data), [data]);
  const loadRef = useRef(loadResume);
  loadRef.current = loadResume;
  useEffect(() => { const reload = () => loadRef.current(); window.addEventListener('userLoggedIn', reload); return () => window.removeEventListener('userLoggedIn', reload); }, []);
  const change = (key, value) => setResumeData(previous => ({ ...previous, [key]: value }));
  const update = (key, index, field, value) => change(key, data[key].map((item, i) => i === index ? { ...item, [field]: value } : item));
  const move = (items, index, delta) => { const next = [...items]; [next[index], next[index + delta]] = [next[index + delta], next[index]]; return next; };
  const download = async () => {
    if (busy.current) return;
    busy.current = true; setError('');
    try { await savePdfAndUploadCopy({ pdf: createPdf(data), fileName: 'Web2-Community-Manager.pdf', templateId: 'Web2CommunityManager', downloadType: 'nonAi' }); }
    catch { setError('PDF download failed. Please try again.'); }
    finally { busy.current = false; }
  };
  return <TemplateLayout templateId="Web2CommunityManager" resumeData={data} handleSaveResume={handleSaveResume} onDownloadPDF={download} onReset={() => setResumeData(structuredClone(defaultData))}>
    <div className="wcm-workspace">
      <div className="wcm-editor no-pdf">
        <h1>Web2 Community Manager</h1>
        <p>Edit your CV below. Changes save on this device automatically. The sample outcomes retain the supplied employer attribution; replace them with your own experience. Tools are editable examples.</p>
        {error && <p role="alert">{error}</p>}
        <details><summary>Header & contact details</summary>
          <Field label="Full name" value={data.fullName} onChange={value => change('fullName', value)} />
          <Field label="Professional title" value={data.jobTitle} onChange={value => change('jobTitle', value)} />
          {Object.entries(data.contact || {}).map(([key, value]) => <Field key={key} label={key} value={value} onChange={next => change('contact', { ...data.contact, [key]: next })} />)}
        </details>
        <details><summary>Social profiles</summary>
          {(data.socials || []).map((social, i) => <fieldset key={i}><legend>{social.label || 'Profile'}</legend>
            <label><input type="checkbox" checked={social.enabled} onChange={e => update('socials', i, 'enabled', e.target.checked)} /> Show profile</label>
            <Field label="Profile label" value={social.label} onChange={value => update('socials', i, 'label', value)} />
            <Field label="Profile URL (https://...)" value={social.url} onChange={value => update('socials', i, 'url', value)} />
            <ListControls name="profile" index={i} length={data.socials.length} onMove={delta => change('socials', move(data.socials, i, delta))} onRemove={() => change('socials', data.socials.filter((_, n) => n !== i))} />
          </fieldset>)}<button type="button" onClick={() => change('socials', [...data.socials, { label: 'Other', enabled: true, url: '' }])}>Add profile</button>
        </details>
        <details><summary>Professional Summary</summary><Field label="Summary" value={data.summary} onChange={value => change('summary', value)} /></details>
        {Object.entries(labels).map(([key, label]) => <details key={key}><summary>{label}</summary>
          {(data[key] || []).map((entry, index) => <fieldset key={index}><legend>{label} {index + 1}</legend>
            {Object.entries(entry).filter(([field]) => field !== 'bullets').map(([field, value]) => <Field key={field} label={field} value={value} onChange={next => update(key, index, field, next)} />)}
            {entry.bullets && <div>{entry.bullets.map((bullet, j) => <div key={j}><Field label={`Bullet ${j + 1}`} value={bullet} onChange={value => update(key, index, 'bullets', entry.bullets.map((b, n) => n === j ? value : b))} /><ListControls name="bullet" index={j} length={entry.bullets.length} onMove={delta => update(key, index, 'bullets', move(entry.bullets, j, delta))} onRemove={() => update(key, index, 'bullets', entry.bullets.filter((_, n) => n !== j))} /></div>)}<button type="button" onClick={() => update(key, index, 'bullets', [...entry.bullets, ''])}>Add bullet</button></div>}
            <ListControls name={label} index={index} length={data[key].length} onMove={delta => change(key, move(data[key], index, delta))} onRemove={() => change(key, data[key].filter((_, i) => i !== index))} />
          </fieldset>)}<button type="button" onClick={() => change(key, [...(data[key] || []), structuredClone(key === 'experience' || key === 'additional' ? blankJob : blankPair)])}>Add {label} entry</button>
        </details>)}
        <p>{pages.length} A4 pages · PDF and Word exports contain selectable text.</p>
      </div>
      <div className="wcm-pages" aria-label="CV preview">
        {pages.map((page, index) => <svg className="wcm-page" key={index} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595.28 841.89" role="img" aria-label={`CV page ${index + 1} of ${pages.length}`}>
          <rect width="595.28" height="841.89" fill="white" />
          {page.map((block, b) => <g key={b}>{block.cells.map((cell, c) => {
            const Icon = block.kind === 'social' ? icons[cell.text.split(':')[0]] || FaLink : block.kind === 'tools' ? icons[cell.text.split('\n')[0]] || FaTasks : null;
            return <g key={c}>{block.bg && <rect x={cell.x} y={block.y} width={cell.width} height={block.height} fill={block.bg} />}
              {Icon && <Icon x={cell.x - 9} y={block.y + block.pad + 1} width={8} height={8} color={block.color} />}
              <a href={cell.url} target={cell.url ? '_blank' : undefined} rel="noreferrer">{cell.lines.map((line, l) => <text key={l} x={cell.x + block.pad} y={block.y + block.pad + block.size + l * block.lh} fontFamily="Arial, Helvetica, sans-serif" fontSize={block.size} fontWeight={block.bold ? 700 : 400} fill={block.color}>{line}</text>)}</a>
            </g>;
          })}</g>)}
          <text x="552" y="817" textAnchor="end" fontFamily="Arial" fontSize="8" fill="#536170">{index + 1} / {pages.length}</text>
        </svg>)}
      </div>
    </div>
  </TemplateLayout>;
}
