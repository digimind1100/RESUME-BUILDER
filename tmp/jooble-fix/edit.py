from pathlib import Path
p=Path('tmp/jooble-fix/jobRoutes.js')
s=p.read_text()
s=s.replace('provider: "resume-builder",','provider: "resume-builder",\n    sourceType: "internal",\n    hiringStatus: job.hiringStatus,')
s=s.replace('    const [totalCount, jobs] = await Promise.all([','    const internalSearch = Promise.all([')
s=s.replace('    return res.json({\n      success: true,\n      count: totalCount,\n      results: jobs.map(normalizeResumeBuilderJob),\n    });', '''    const [internal, jooble] = await Promise.allSettled([
      internalSearch,
      searchJoobleJobs({ query, location: location || "Pakistan", page: normalizedPage, resultsPerPage: limit }),
    ]);
    const warnings = [];
    for (const [source, result] of [["ResumeBuilder", internal], ["Jooble", jooble]]) {
      if (result.status === "rejected") {
        // Never log provider response bodies or URLs containing credentials.
        console.warn("Job search source unavailable", { source, errorType: result.reason?.name || "Error" });
        warnings.push(`${source} jobs are temporarily unavailable. Please try again.`);
      }
    }
    if (internal.status === "rejected" && jooble.status === "rejected") {
      return res.status(503).json({ success: false, message: "Job search is temporarily unavailable. Please try again." });
    }
    const [internalCount, internalJobs] = internal.status === "fulfilled" ? internal.value : [0, []];
    const external = jooble.status === "fulfilled" ? jooble.value : { totalCount: 0, jobs: [] };
    return res.json({
      success: true,
      count: internalCount + external.totalCount,
      // Each source advances independently; a page includes up to limit jobs per source.
      hasMore: normalizedPage * limit < Math.max(internalCount, external.totalCount),
      results: [...internalJobs.map(normalizeResumeBuilderJob), ...external.jobs],
      warnings,
    });''')
s=s.replace('console.error("Job search error:", error.message);','console.error("Job search failed", { errorType: error.name });').replace('message: error.message || "Job search failed.",','message: "Job search failed. Please try again.",')
p.write_text(s)
p=Path('tmp/jooble-fix/jobSearchService.js');s=p.read_text()
s=s.replace('id: String(job.id || ""),','id: String(job.id || job.link || ""),',1)
s=s.replace('source_url: job.link || "",','source_url: /^https?:\\/\\//i.test(job.link || "") ? job.link : "",',1)
s=s.replace('provider: "jooble",','provider: "jooble",\n    sourceType: "jooble",',1)
s=s.replace('async function searchJoobleJobs({','async function requestJoobleJobs({',1)
s=s.replace('    method: "POST",','    method: "POST",\n    signal: AbortSignal.timeout(12000),',1)
s=s.replace('      location,\n      page: Number(page),','      location: location || "Pakistan",\n      page: Number(page),',1)
start=s.index('  const data = await response.json();',s.index('async function requestJoobleJobs'))
end=s.index('  const normalizedJobs',start)
s=s[:start]+'''  if (!response.ok) {
    console.warn("Jooble request failed", { status: response.status });
    throw new Error("Jooble API request failed.");
  }
  const data = await response.json();
  if (!Array.isArray(data.jobs) || !Number.isFinite(Number(data.totalCount))) {
    throw new Error("Unexpected Jooble response format.");
  }

'''+s[end:]
s=s.replace('data.totalCount || 0,','Math.max(0, Number(data.totalCount) || 0),',1)
pos=s.index('// --------------------------------------------------\n// ADZUNA: Global jobs')
s=s[:pos]+'''// Short-lived, bounded cache also shares concurrent identical provider requests.
const joobleCache = new Map();
function searchJoobleJobs(options = {}) {
  const normalized = {
    query: String(options.query ?? "").trim(),
    location: String(options.location || "Pakistan").trim() || "Pakistan",
    page: Math.max(1, Math.floor(Number(options.page) || 1)),
    resultsPerPage: Math.min(50, Math.max(1, Math.floor(Number(options.resultsPerPage) || 20))),
  };
  const key = JSON.stringify(normalized);
  const cached = joobleCache.get(key);
  if (cached && cached.expires > Date.now()) return cached.promise;
  if (joobleCache.size >= 100) joobleCache.delete(joobleCache.keys().next().value);
  const entry = { expires: Date.now() + 60000 };
  entry.promise = requestJoobleJobs(normalized).catch(error => {
    if (joobleCache.get(key) === entry) joobleCache.delete(key);
    throw error;
  });
  joobleCache.set(key, entry);
  return entry.promise;
}

'''+s[pos:];p.write_text(s)
