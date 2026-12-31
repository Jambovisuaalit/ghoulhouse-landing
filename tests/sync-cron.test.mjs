import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GET } from '../src/app/api/internal/lead-sync/route.js';
import { createRequire } from 'node:module';
const pg = createRequire(new URL('../sync/worker.mjs', import.meta.url))('pg');

test('cron fails closed and only probes until enabled', async (t) => {
  const request = (token) =>
    new Request('https://localhost/', { headers: { authorization: 'Bearer ' + token } });
  const secret = 'a'.repeat(64);
  process.env.CRON_SECRET = secret;
  delete process.env.LANDING_SYNC_ENABLED;
  process.env.LANDING_DISPATCH_URL = process.env.OS_RECEIVER_URL =
    'postgresql://test:test@localhost/postgres';
  const calls = [];
  t.mock.method(pg.Pool.prototype, 'query', async (sql) => {
    calls.push(sql);
    return { rows: [{ ready: true }] };
  });
  assert.equal((await GET(request('b'.repeat(64)))).status, 401);
  assert.equal(calls.length, 0);
  assert.equal((await GET(request(secret))).status, 204);
  assert.equal(calls.length, 2);
  assert(calls.every((sql) => sql.startsWith('select has_function_privilege')));
});

import { X509Certificate } from 'node:crypto';
import { pool } from '../sync/worker.mjs';

test('Supavisor verifies the server with the Supabase root', async () => {
  const db = pool('test','postgresql://test:test@aws-1-eu-central-1.pooler.supabase.com:6543/postgres');
  assert.equal(db.options.ssl.rejectUnauthorized,true);
  assert.equal(new X509Certificate(db.options.ssl.ca).fingerprint256,
    '80:70:25:AD:50:D4:ED:21:9D:2C:9C:7D:29:9C:00:4F:82:4E:B0:0C:F7:F6:5A:FE:F6:07:D0:7B:72:E6:CA:FA');
  await db.end();
});

test('delivery cannot start outside Frankfurt', async (t) => {
  const secret = 'x'.repeat(64);
  process.env.CRON_SECRET = secret;
  process.env.LANDING_SYNC_ENABLED = 'true';
  process.env.VERCEL_REGION = 'iad1';
  const query = t.mock.method(pg.Pool.prototype, 'query', async () => {});
  const res = await GET(new Request('https://localhost/', {
    headers: { authorization: 'Bearer ' + secret }
  }));
  assert.equal(res.status, 503);
  assert.equal(query.mock.calls.length, 0);
});
