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
