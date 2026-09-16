const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
let handler, sent, fail = false;
const env = Object.fromEntries(['EMAIL_HOST', 'EMAIL_USER', 'EMAIL_PASS', 'EMAIL_FROM'].map(k => [k, 'test']));
env.EMAIL_PORT = '587';
vm.runInNewContext(fs.readFileSync(__dirname + '/contactRoutes.js', 'utf8'), {
  require: name => name === 'express' ? { Router: () => ({ post: (path, fn) => { handler = fn; } }) } : {
    createTransport: () => ({ sendMail: async mail => { sent = mail; if (fail) throw new Error('test'); return { accepted: ['support@example.com'] }; } })
  },
  process: { env }, console: { error() {} }, module: { exports: {} }
});
async function submit(body) {
  const res = { code: 200, status(code) { this.code = code; return this; }, json(value) { this.body = value; return this; } };
  await handler({ body }, res);
  return res;
}
(async () => {
  const valid = { name: 'Test', email: 'test@example.com', subject: 'Help', message: 'Test message' };
  assert.equal((await submit(valid)).code, 200);
  assert.equal(sent.to, 'contact@resumebuilder.pk');
  assert.equal(sent.replyTo, valid.email);
  assert.equal((await submit({})).code, 400);
  assert.equal((await submit({ ...valid, email: 'bad' })).code, 400);
  assert.equal((await submit({ ...valid, subject: 'Header\r\nInjection' })).code, 400);
  assert.equal((await submit({ ...valid, message: 'x'.repeat(10001) })).code, 400);
  fail = true;
  assert.equal((await submit(valid)).code, 502);
  delete env.EMAIL_HOST;
  assert.equal((await submit(valid)).code, 503);
  console.log('Contact handler: 8 assertions passed; no email sent.');
})().catch(error => { console.error(error); process.exitCode = 1; });
