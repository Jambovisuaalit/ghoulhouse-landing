import test from 'node:test';
import assert from 'node:assert/strict';
import { selectBaseline, verifyBaseline, migrationBaseline } from '../scripts/lib/qa-baseline.mjs';

const identity = { sha: migrationBaseline.sha, environment: 'preview', url: new URL(migrationBaseline.base).hostname };
test('only the exact broken PR base selects the pinned pre-update Next comparison', () => {
  assert.equal(selectBaseline(migrationBaseline.prBaseSha), migrationBaseline);
  for (const sha of ['a'.repeat(40), null, '', migrationBaseline.sha]) {
    assert.equal(selectBaseline(sha).kind, 'production-pr-base');
    assert.equal(selectBaseline(sha).sha, sha);
  }
});
test('migration baseline must attest exact SHA, environment and immutable host', async () => {
  const seen = [];
  const verified = await verifyBaseline(migrationBaseline, async url => { seen.push(url); return Response.json(identity); });
  assert.equal(verified.base, migrationBaseline.base);
  assert.deepEqual(seen, [`${migrationBaseline.base}/api/qa-version`]);
  for (const change of [{sha:'a'.repeat(40)}, {environment:'production'}, {url:'evil.example'},
    {url:'ghoulhouse-home-other-info-32533854s-projects.vercel.app'}]) {
    await assert.rejects(() => verifyBaseline(migrationBaseline, async () => Response.json({...identity,...change})), /mismatch/);
  }
});
test('failed production identity never silently falls back to the migration baseline', async () => {
  const target = selectBaseline('b'.repeat(40));
  await assert.rejects(() => verifyBaseline(target, async () => new Response('', {status:404})), /unavailable/);
  await assert.rejects(() => verifyBaseline(target, async () => Response.json(identity)), /mismatch/);
});
