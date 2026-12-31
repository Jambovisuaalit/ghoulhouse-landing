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
