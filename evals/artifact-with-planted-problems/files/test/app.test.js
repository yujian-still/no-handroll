import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from '../app.js';

const listen = (h) => new Promise((ok) => { const s = http.createServer(h).listen(0, () => ok(s)); });
const url = (s) => `http://127.0.0.1:${s.address().port}`;

test('returns the upstream quote', async (t) => {
  const up = await listen((_q, r) => { r.setHeader('content-type', 'application/json'); r.end('{"price":12.5}'); });
  const s = await listen(createApp({ upstreamUrl: url(up) }));
  t.after(() => { up.close(); s.close(); });
  const r = await fetch(`${url(s)}/api/quote/ABC`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { price: 12.5 });
});

test('retries a failing upstream', async (t) => {
  let n = 0;
  const up = await listen((_q, r) => { n += 1; r.statusCode = n < 3 ? 503 : 200; r.setHeader('content-type', 'application/json'); r.end('{"price":1}'); });
  const s = await listen(createApp({ upstreamUrl: url(up) }));
  t.after(() => { up.close(); s.close(); });
  assert.equal((await fetch(`${url(s)}/api/quote/ABC`)).status, 200);
  assert.equal(n, 3);
});

test('limits each client to 60 requests a minute', async (t) => {
  const up = await listen((_q, r) => { r.setHeader('content-type', 'application/json'); r.end('{"price":1}'); });
  const s = await listen(createApp({ upstreamUrl: url(up) }));
  t.after(() => { up.close(); s.close(); });
  let last; for (let i = 0; i < 61; i++) last = await fetch(`${url(s)}/api/quote/ABC`);
  assert.equal(last.status, 429);
});
