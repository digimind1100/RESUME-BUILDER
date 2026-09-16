const fs = require('node:fs');
// Execute the literal replacement operations recorded in edit.py using Node.
const script = fs.readFileSync('tmp/jooble-fix/edit.py', 'utf8');
let s, p;
const literal = x => x.startsWith("'''") ? x.slice(3,-3) : JSON.parse('"'+x.slice(1,-1).replace(/"/g,'\\"')+'"');
// The route edits are kept here explicitly for a reviewable transformation.
p='tmp/jooble-fix/jobRoutes.js'; s=fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n');
s=s.replace('provider: "resume-builder",','provider: "resume-builder",\n    sourceType: "internal",\n    hiringStatus: job.hiringStatus,');
s=s.replace('    const [totalCount, jobs] = await Promise.all([','    const internalSearch = Promise.all([');
const routeBody=script.match(/s=s.replace\('    return res.json[\s\S]*?, '''([\s\S]*?)'''\)/)[1];
s=s.replace(/    return res.json\(\{\n      success: true,\n      count: totalCount,[\s\S]*?    \}\);/,routeBody);
s=s.replace('console.error("Job search error:", error.message);','console.error("Job search failed", { errorType: error.name });').replace('message: error.message || "Job search failed.",','message: "Job search failed. Please try again.",');
fs.writeFileSync(p,s);
p='tmp/jooble-fix/jobSearchService.js';s=fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n');
s=s.replace('id: String(job.id || ""),','id: String(job.id || job.link || ""),').replace('source_url: job.link || "",','source_url: /^https?:\\/\\//i.test(job.link || "") ? job.link : "",').replace('provider: "jooble",','provider: "jooble",\n    sourceType: "jooble",').replace('async function searchJoobleJobs({','async function requestJoobleJobs({').replace('    method: "POST",','    method: "POST",\n    signal: AbortSignal.timeout(12000),').replace('      location,\n      page: Number(page),','      location: location || "Pakistan",\n      page: Number(page),');
const start=s.indexOf('  const data = await response.json();',s.indexOf('async function requestJoobleJobs'));
const end=s.indexOf('  const normalizedJobs',start);
s=s.slice(0,start)+script.match(/s=s\[:start\]\+'''([\s\S]*?)'''/)[1]+s.slice(end);
s=s.replace('data.totalCount || 0,','Math.max(0, Number(data.totalCount) || 0),');
const pos=s.indexOf('// --------------------------------------------------\n// ADZUNA: Global jobs');
s=s.slice(0,pos)+script.match(/s=s\[:pos\]\+'''([\s\S]*?)'''/)[1]+s.slice(pos);
fs.writeFileSync(p,s);
