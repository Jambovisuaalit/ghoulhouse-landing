import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers/load-ts.mjs';

test('edge health requires credentials, reachable readiness RPC and healthy notifications', async () => {
  const previous = { Deno: globalThis.Deno, fetch: globalThis.fetch };
  let handler, config = {}, calls = 0;
  globalThis.Deno = { env: { get: name => config[name] }, serve: fn => { handler = fn; } };
  try {
    loadTs('supabase/functions/ghoulhouse-lead-ingest/index.ts', {
      'npm:jose@6.2.12': { createRemoteJWKSet: () => ({}), jwtVerify: async () => ({ payload: {
        environment: 'production', owner_id: 'team_zwsvoePoiBeskRuyl2Iar883',
        project_id: 'prj_4St4iNqJbNIbdpsoOaftanarvDLW', project: 'ghoulhouse-home',
      } }) },
    });
    const request = () => new Request('https://example.invalid', { headers: { authorization: 'Bearer test' } });
    globalThis.fetch = async () => { calls++; throw Error('offline'); };
    assert.equal((await handler(request())).status, 503);
    assert.equal(calls, 0);
    config = { SUPABASE_URL: 'https://example.invalid', SUPABASE_SECRET_KEYS: '{"default":"fake"}' };
    assert.equal((await handler(request())).status, 503);
    globalThis.fetch = async () => new Response('RPC missing', { status: 404 });
    assert.equal((await handler(request())).status, 503);
    globalThis.fetch = async () => Response.json({ ok: true });
    assert.equal((await handler(request())).status, 503);
    globalThis.fetch = async (url, init) => {
      assert.match(url, /rpc\/check_ghoulhouse_lead_readiness$/);
      assert.equal(init.headers.apikey, 'fake');
      return Response.json({ ok: true, storage: { ready: true }, notifications: { ready: true } });
    };
    assert.equal((await handler(request())).status, 200);
    assert.equal((await handler(new Request('https://example.invalid'))).status, 401);
  } finally { globalThis.Deno = previous.Deno; globalThis.fetch = previous.fetch; }
});

test('edge health accepts the current Vercel team slug and rejects mismatched identity', async () => {
  const previous = { Deno: globalThis.Deno, fetch: globalThis.fetch };
  const expectedAudience = 'https://vercel.com/ghoulhouse';
  const baseClaims = {
    environment: 'production', owner_id: 'team_zwsvoePoiBeskRuyl2Iar883',
    project_id: 'prj_4St4iNqJbNIbdpsoOaftanarvDLW', project: 'ghoulhouse-home',
  };
  let handler, calls = 0, claims = baseClaims, audience = expectedAudience;
  let issuer = 'https://oidc.vercel.com/ghoulhouse';
  globalThis.Deno = {
    env: { get: name => ({ SUPABASE_URL: 'https://example.invalid',
      SUPABASE_SECRET_KEYS: '{"default":"fake"}' })[name] },
    serve: fn => { handler = fn; },
  };
  try {
    loadTs('supabase/functions/ghoulhouse-lead-ingest/index.ts', {
      'npm:jose@6.2.12': {
        createRemoteJWKSet: url => url.href,
        jwtVerify: async (_token, jwks, options) => {
          assert.deepEqual(options.algorithms, ['RS256']);
          assert.equal(jwks, `${options.issuer}/.well-known/jwks`);
          if (options.audience !== audience || options.issuer !== issuer) throw Error('claim mismatch');
          return { payload: claims };
        },
      },
    });
    globalThis.fetch = async () => {
      calls++;
      return Response.json({ ok: true, storage: { ready: true }, notifications: { ready: true } });
    };
    const request = () => new Request('https://example.invalid', { headers: { authorization: 'Bearer test' } });
    assert.equal((await handler(request())).status, 200);
    issuer = 'https://oidc.vercel.com';
    assert.equal((await handler(request())).status, 200);
    assert.equal(calls, 2);
    audience = 'https://vercel.com/info-32533854s-projects';
    assert.equal((await handler(request())).status, 401);
    audience = expectedAudience;
    for (const invalid of [
      { owner_id: 'other-team' }, { project_id: 'other-project' },
      { project: 'other-project' }, { environment: 'development' },
    ]) {
      claims = { ...baseClaims, ...invalid };
      assert.equal((await handler(request())).status, 401);
    }
    assert.equal(calls, 2);
  } finally { globalThis.Deno = previous.Deno; globalThis.fetch = previous.fetch; }
});
