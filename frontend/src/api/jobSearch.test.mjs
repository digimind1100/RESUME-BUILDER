import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

function loadSearch(fetch) {
  const source = readFileSync(new URL('./jobSearch.js', import.meta.url), 'utf8')
    .replace('import { apiUrl } from "./apiBase";', '')
    .replace('export function', 'function');
  const context = vm.createContext({ fetch, apiUrl: path => `/api/${path}` });
  vm.runInContext(source, context);
  return context.fetchJobSearch;
}

test('concurrent searches share one request; pages and explicit refresh stay independent', async () => {
  let calls = 0;
  const search = loadSearch(async () => {
    calls++;
    return { ok: true, json: async () => ({ success: true, results: [] }) };
  });
  const params = new URLSearchParams({ country: 'pk', page: '1' });
  const first = search(params);
  assert.equal(search(params), first);
  await first;
  assert.equal(calls, 1);
  await search(params);
  await search(new URLSearchParams({ country: 'pk', page: '2' }));
  assert.equal(calls, 3);
});

test('failed requests clear the shared promise so retry can succeed', async () => {
  let calls = 0;
  const search = loadSearch(async () => {
    calls++;
    return { ok: calls > 1, json: async () => ({ success: calls > 1, message: 'Temporarily unavailable' }) };
  });
  const params = new URLSearchParams();
  await assert.rejects(search(params), /Temporarily unavailable/);
  assert.equal((await search(params)).success, true);
});
