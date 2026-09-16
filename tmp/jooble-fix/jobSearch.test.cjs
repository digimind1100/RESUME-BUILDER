const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function service(fetch) {
  const context = { module: { exports: {} }, process: { env: { JOOBLE_API_KEY: 'test-key' } }, fetch, AbortSignal, URL, console };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'src/services/jobSearchService.js'), 'utf8'), context);
  return context.module.exports;
}
function route({ internalFails = false, joobleFails = false, count = 1 } = {}) {
  let handler, filter, skip;
  const internal = { _id: 'internal-1', jobTitle: 'React Developer', companyName: 'Employer', applicationUrl: 'https://employer.example/apply', hiringStatus: 'hired' };
  const model = {
    countDocuments(f) { filter = f; return internalFails ? Promise.reject(new Error('db unavailable')) : Promise.resolve(count); },
    find() { return { sort() { return this; }, skip(n) { skip = n; return this; }, limit() { return Promise.resolve([internal]); } }; },
  };
  let providerOptions;
  const context = { module: { exports: {} }, console, require(name) {
    if (name === 'express') return { Router: () => ({ get(url, fn) { if (url === '/search') handler = fn; } }) };
    if (name.includes('JobPosting')) return model;
    return { searchJoobleJobs: async options => {
      providerOptions = options;
      if (joobleFails) throw new Error('provider unavailable');
      return { totalCount: 58, jobs: [{ id: 'jooble-1', provider: 'jooble', source_url: 'https://pk.jooble.org/desc/test' }] };
    } };
  } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'src/routes/jobRoutes.js'), 'utf8'), context);
  return async (query = {}) => {
    let body, status = 200;
    await handler({ query }, { status(n) { status = n; return this; }, json(value) { body = value; } });
    return { body, status, filter, skip, providerOptions };
  };
}

test('combined search preserves publication/expiry safeguards, filters and internal apply URL', async () => {
  const { body, filter, providerOptions } = await route()({ query: 'React Developer', location: 'Karachi', category: 'Software Development', jobType: 'Full-time' });
  assert.equal(body.results.length, 2);
  assert.equal(body.results[0].sourceType, 'internal');
  assert.equal(body.results[0].source_url, 'https://employer.example/apply');
  assert.equal(body.results[0].hiringStatus, 'hired');
  assert.equal(filter.status, 'approved'); // pending/rejected cannot match
  assert.equal(filter.$or.length, 3);
  assert.ok(filter.$or[2].expiresAt.$gt.getTime() <= Date.now());
  assert.equal(filter.$and.length, 4);
  assert.equal(providerOptions.location, 'Karachi');
  assert.equal(providerOptions.query, 'React Developer');
});
test('pagination uses source totals even after Jooble deduplication', async () => {
  const { body, skip, providerOptions } = await route()({ page: 2 });
  assert.equal(body.hasMore, true);
  assert.equal(skip, 20);
  assert.equal(providerOptions.page, 2);
  assert.equal(providerOptions.location, 'Pakistan');
  assert.equal((await route()({ page: 3 })).body.hasMore, false);
});
for (const source of ['internal', 'jooble']) {
  test(`${source} failure preserves the other source`, async () => {
    const { body, status } = await route({ [`${source}Fails`]: true })();
    assert.equal(status, 200);
    assert.equal(body.results.length, 1);
    assert.equal(body.warnings.length, 1);
    assert.equal(body.results[0].provider, source === 'internal' ? 'jooble' : 'resume-builder');
  });
}
test('both failures produce useful error', async () => {
  const { body, status } = await route({ internalFails: true, joobleFails: true })();
  assert.equal(status, 503);
  assert.equal(body.success, false);
});
test('Jooble queries Pakistan, preserves URLs, normalizes, caches and separates pages', async () => {
  let calls = 0;
  const api = service(async (url, options) => {
    calls++;
    assert.equal(new URL(url).hostname, 'pk.jooble.org');
    assert.equal(JSON.parse(options.body).location, 'Pakistan');
    assert.ok(options.signal);
    return { ok: true, json: async () => ({ totalCount: 58, jobs: [{ id: 42, title: '<b>Developer</b>', snippet: 'Build &amp; test', link: 'https://pk.jooble.org/desc/42', updated: '2026-09-16', salary: 'PKR 100000' }] }) };
  });
  const [a, b] = await Promise.all([api.searchJoobleJobs({ query: 'React Developer' }), api.searchJoobleJobs({ query: 'React Developer' })]);
  assert.equal(calls, 1);
  assert.equal(a, b);
  assert.equal(a.jobs[0].sourceType, 'jooble');
  assert.equal(a.jobs[0].description, 'Build & test');
  assert.equal(a.jobs[0].source_url, 'https://pk.jooble.org/desc/42');
  await api.searchJoobleJobs({ query: 'React Developer' });
  assert.equal(calls, 1);
  await api.searchJoobleJobs({ query: 'React Developer', page: 2 });
  assert.equal(calls, 2);
  assert.equal(api.normalizeJoobleJob({ link: 'javascript:alert(1)' }).source_url, '');
  assert.equal(api.normalizeJoobleJob({ link: 'https://example.com/job' }).id, 'https://example.com/job');
});
test('provider errors and malformed responses are not cached', async () => {
  let calls = 0;
  const api = service(async () => {
    calls++;
    return calls === 1 ? { ok: false, status: 503 } : { ok: true, json: async () => ({ unexpected: true }) };
  });
  await assert.rejects(api.searchJoobleJobs({}), /request failed/);
  await assert.rejects(api.searchJoobleJobs({}), /response format/);
  assert.equal(calls, 2);
});
