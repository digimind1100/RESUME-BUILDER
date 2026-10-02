import { defaultData } from './data.js';

import { previousContent } from './previousContent.js';

const candidateRevision = '2026-10-01-experience-v2';
const normalized = value => String(value || '').trim().toLowerCase().replace(/\s+/g,' ');

export function repairSaeedCandidate(data) {
  // Only this named candidate with matching contact details and the six source employers.
  // Do not identify people by template defaults, employer names or version numbers alone.
  const nameMatches=normalized(data.fullName)==='muhammad saeed';
  const emailMatches=normalized(data.contact?.email)==='talkwithsaeed@gmail.com';
  const phoneMatches=String(data.contact?.phone || '').replace(/\D/g,'')==='923033221100';
  const employers=(data.experience || []).map(job=>normalized(job.employer));
  const rolesMatch=employers.length===6 && defaultData.experience.every(job=>employers.includes(normalized(job.employer)));
  if(!nameMatches || !emailMatches || !phoneMatches || !rolesMatch)return data;
  if(data._web2SaeedRevision===candidateRevision) {
    let next=data;
    if(next._web2SaeedSummaryRevision!==2)next={...next,summary:defaultData.summary,_web2SaeedSummaryRevision:2};
    if(next._web2SaeedHealthAcademyRevision!==1)next={...next,experience:next.experience.map(job=>normalized(job.employer)==='health tech academy'?{...job,bullets:[...defaultData.experience.find(entry=>entry.employer==='Health Tech Academy').bullets]}:job),_web2SaeedHealthAcademyRevision:1};
    if(next._web2SaeedRemainingRolesRevision!==1) {
      const revisedEmployers=['dameta1','opus.ai','vingt.io','piratepets','authentium'];
      next={...next,experience:next.experience.map(job=>revisedEmployers.includes(normalized(job.employer))?{...job,bullets:[...defaultData.experience.find(entry=>normalized(entry.employer)===normalized(job.employer)).bullets]}:job),_web2SaeedRemainingRolesRevision:1};
    }
    return next;
  }
  return {...data,summary:defaultData.summary,experience:structuredClone(defaultData.experience),_web2SaeedRevision:candidateRevision,_web2SaeedSummaryRevision:2,_web2SaeedHealthAcademyRevision:1,_web2SaeedRemainingRolesRevision:1};
}

function upgradeContent(data) {
  if(data._web2ContentVersion===1)return repairSaeedCandidate(data);
  const next=structuredClone(data);
  next._web2ContentVersion=1;
  if(next.fullName==='YOUR NAME')next.fullName=defaultData.fullName;
  if(next.summary===previousContent.summary)next.summary=defaultData.summary;
  next.experience=(next.experience || []).map(job=>{
    const old=previousContent.experience.find(entry=>entry.employer===job.employer);
    return old && JSON.stringify(job)===JSON.stringify(old)?structuredClone(defaultData.experience.find(entry=>entry.employer===job.employer)):job;
  });
  return repairSaeedCandidate(next);
}

// Upgrade only the previous stock sample values. Personal edits remain untouched.
export function upgradeTemplateData(data) {
  if (data._web2LayoutVersion === 2) return upgradeContent(data);
  const next = structuredClone(data);
  next._web2LayoutVersion = 2;
  if (next.jobTitle === 'Web2 Community Manager') next.jobTitle = defaultData.jobTitle;
  const contacts = { phone: '+00 000 000 0000', email: 'your.name@example.com', location: 'Your city, country' };
  for (const [key, old] of Object.entries(contacts)) if (next.contact?.[key] === old) next.contact[key] = defaultData.contact[key];
  for (const profile of next.socials || []) {
    if (profile.label === 'LinkedIn' && profile.url === 'https://www.linkedin.com/in/your-profile') {
      profile.url = defaultData.socials[0].url;
      profile.display = defaultData.socials[0].display;
    }
  }
  const oldAchievements = ['5,000 active members', '42% better retention', '4 hours to 20 minutes'];
  const oldDetails = ['Health Tech Academy: grew Circle.so from zero in six months.', 'Health Tech Academy: improved 30-day member retention.', 'PIRATEPETS: reduced community response time.'];
  (next.achievements || []).forEach(entry => {
    const i = oldAchievements.indexOf(entry.title);
    if (i >= 0 && entry.detail === oldDetails[i]) Object.assign(entry, defaultData.achievements[i]);
  });
  const oldTools = ['Circle.so, Facebook Groups, LinkedIn Groups, Reddit', 'Meta Business Suite, Canva, Buffer', 'Notion, Jira, Confluence, Zoom, Google Workspace', 'Zendesk, HubSpot CRM', 'n8n - editable example; confirm your own experience', 'GA4, native platform insights, surveys'];
  (next.tools || []).forEach(entry => { const i = oldTools.indexOf(entry.detail); if (i >= 0) { entry.detail = defaultData.tools[i].detail; if (entry.title === 'Automation (example)') entry.title = 'Automation'; } });
  const oldEducation = ['Comsats University | 02/2015 - 03/2019 | Sahiwal, Pakistan | Marketing', 'GC University | 04/2019 - 05/2021 | Lahore, Pakistan | Marketing'];
  (next.education || []).forEach(entry => {
    const i = oldEducation.indexOf(entry.detail);
    if (i >= 0) { entry.detail = defaultData.education[i].detail; entry.title = entry.title.replace(', BBA', ' - BBA').replace(', MBA', ' - MBA'); }
  });
  return upgradeContent(JSON.stringify(next) === JSON.stringify(data) ? data : next);
}
