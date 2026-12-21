import test from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server.js';
import { loadTs } from './helpers/load-ts.mjs';

test('lead POST returns 400 for non-object JSON without touching storage', async () => {
  let calls = 0;
  const { POST } = loadTs('src/app/api/leads/route.ts', {
    '@/lib/lead-storage': { storeLead: async () => { calls++; }, LeadStorageError: class extends Error {} },
  });
  for (const body of ['null', '[]', '"text"', '42', 'true', '{', '{}']) {
    const response = await POST(new NextRequest('https://ghoulhouse.fi/api/leads', {
      method: 'POST', headers: { 'content-type': 'application/json' }, body,
    }));
    assert.equal(response.status, 400, body);
  }
  assert.equal(calls, 0);
});

test('upstream validation errors remain 400 and native forms return to the correct intent', async () => {
  const { LeadStorageError } = loadTs('src/lib/lead-storage.ts');
  const { POST } = loadTs('src/app/api/leads/route.ts', {
    '@/lib/lead-storage': { LeadStorageError, storeLead: async () => {
      throw new LeadStorageError('invalid_payload', 'invalid_company');
    } },
  });
  const payload = { intent: 'photos', service: 'social', company: 'QA', name: 'QA', contact: 'qa@example.com' };
  const json = await POST(new NextRequest('https://ghoulhouse.fi/api/leads', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload),
  }));
  assert.equal(json.status, 400);
  assert.equal((await json.json()).code, 'validation_error');
  const html = await POST(new NextRequest('https://ghoulhouse.fi/api/leads', {
    method: 'POST', body: new URLSearchParams(payload),
  }));
  assert.equal(html.status, 303);
  const destination = new URL(html.headers.get('location'));
  assert.equal(destination.hash, '#yhteys');
  assert.equal(destination.searchParams.get('intent'), 'photos');
  assert.equal(destination.searchParams.get('lead'), 'validation');
});

test('missing or invalid service is rejected for JSON and native forms before storage', async () => {
  let calls = 0;
  const { POST } = loadTs('src/app/api/leads/route.ts', {
    '@/lib/lead-storage': { storeLead: async () => { calls++; }, LeadStorageError: class extends Error {} },
  });
  for (const service of ['', 'unsupported']) {
    const payload = { intent: 'booking', company: 'QA', name: 'QA', contact: 'qa@example.com', service };
    const json = await POST(new NextRequest('https://ghoulhouse.fi/api/leads', {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload),
    }));
    assert.equal(json.status, 400);
    assert.ok((await json.json()).errors.service);
    const html = await POST(new NextRequest('https://ghoulhouse.fi/api/leads', {
      method: 'POST', body: new URLSearchParams(payload),
    }));
    assert.equal(html.status, 303);
    assert.equal(new URL(html.headers.get('location')).searchParams.get('lead'), 'validation');
  }
  assert.equal(calls, 0);
});

test('body limit counts actual bytes for JSON, native forms and chunked bodies', async () => {
  let calls = 0;
  const { POST } = loadTs('src/app/api/leads/route.ts', {
    '@/lib/lead-storage': { storeLead: async () => { calls++; }, LeadStorageError: class extends Error {} },
  });
  for (const [type, body] of [
    ['application/json', JSON.stringify({ padding: 'x'.repeat(50000) })],
    ['application/json', JSON.stringify({ padding: '€'.repeat(17000) })],
    ['application/x-www-form-urlencoded', 'fax=bot&padding=' + 'x'.repeat(50000)],
    ['multipart/form-data; boundary=test', '--test\r\n' + 'x'.repeat(50000)],
  ]) {
    const req = new NextRequest('https://ghoulhouse.fi/api/leads', {
      method: 'POST', headers: { 'content-type': type }, body,
    });
    assert.equal(req.headers.get('content-length'), null);
    assert.equal((await POST(req)).status, 413);
  }
  let cancelled = false;
  const stream = new ReadableStream({ pull(controller) { controller.enqueue(new Uint8Array(10001)); }, cancel() { cancelled = true; } });
  const response = await POST(new NextRequest('https://ghoulhouse.fi/api/leads', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: stream, duplex: 'half',
  }));
  assert.equal(response.status, 413);
  assert.equal(cancelled, true);
  const exactBody = JSON.stringify({ fax: 'bot', padding: '' });
  for (const size of [50000, 50001]) {
    const body = JSON.stringify({ fax: 'bot', padding: 'x'.repeat(size - exactBody.length) });
    assert.equal(Buffer.byteLength(body), size);
    const response = await POST(new NextRequest('https://ghoulhouse.fi/api/leads', {
      method: 'POST', headers: { 'content-type': 'application/json' }, body,
    }));
    assert.equal(response.status, size === 50000 ? 201 : 413);
  }
  assert.equal(calls, 0);
});

test('validated JSON and native forms reach the real storage adapter with workload identity', async (t) => {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    calls.push({ url: String(url), init });
    return Response.json({ ok: true, id: '11111111-1111-4111-8111-111111111111' }, { status: 201 });
  });
  const { POST } = loadTs('src/app/api/leads/route.ts');
  const payload = { intent: 'photos', service: 'social', company: ' QA Oy ', name: 'QA', contact: 'qa@example.invalid' };
  const headers = { 'x-vercel-oidc-token': 'local-test-identity', 'x-forwarded-for': '192.0.2.1', 'sec-fetch-site': 'same-origin' };
  const json = await POST(new NextRequest('https://ghoulhouse.fi/api/leads', {
    method: 'POST', headers: { ...headers, 'content-type': 'application/json' }, body: JSON.stringify(payload),
  }));
  assert.equal(json.status, 201);
  assert.deepEqual(await json.json(), { ok: true });
  const html = await POST(new NextRequest('https://ghoulhouse.fi/api/leads', {
    method: 'POST', headers, body: new URLSearchParams(payload),
  }));
  assert.equal(html.status, 303);
  const destination = new URL(html.headers.get('location'));
  assert.equal(destination.pathname, '/kiitos');
  assert.equal(destination.searchParams.get('intent'), 'photos');
  assert.equal(calls.length, 2);
  for (const { url, init } of calls) {
    assert.match(url, /\/functions\/v1\/ghoulhouse-lead-ingest$/);
    assert.equal(init.headers.authorization, 'Bearer local-test-identity');
    assert.match(init.headers['x-gh-client-key'], /^[a-f0-9]{64}$/);
    const lead = JSON.parse(init.body);
    assert.equal(lead.company, 'QA Oy');
    assert.equal(lead.email, 'qa@example.invalid');
    assert.equal(lead.service, 'social');
  }
});

test('real storage failures never return a successful lead confirmation', async (t) => {
  let upstreamCalls = 0;
  let upstreamStatus = 502;
  t.mock.method(globalThis, 'fetch', async () => {
    upstreamCalls++;
    return Response.json({ ok: false }, { status: upstreamStatus, headers: { 'retry-after': '123' } });
  });
  const { POST } = loadTs('src/app/api/leads/route.ts');
  const payload = { intent: 'booking', service: 'social', company: 'QA', name: 'QA', contact: 'qa@example.invalid' };
  const send = (token = true, native = false) => POST(new NextRequest('https://ghoulhouse.fi/api/leads', {
    method: 'POST',
    headers: { ...(token ? { 'x-vercel-oidc-token': 'local-test-identity' } : {}), ...(native ? {} : { 'content-type': 'application/json' }) },
    body: native ? new URLSearchParams(payload) : JSON.stringify(payload),
  }));
  assert.equal((await send(false)).status, 503);
  assert.equal(upstreamCalls, 0);
  for (const [upstream, expected] of [[400, 400], [401, 502], [429, 429], [500, 502]]) {
    upstreamStatus = upstream;
    const response = await send();
    assert.equal(response.status, expected);
    assert.equal((await response.json()).ok, false);
    if (upstream === 429) assert.equal(response.headers.get('retry-after'), '123');
  }
  upstreamStatus = 500;
  const html = await send(true, true);
  assert.equal(html.status, 303);
  const location = new URL(html.headers.get('location'));
  assert.equal(location.pathname, '/');
  assert.equal(location.searchParams.get('lead'), 'delivery');
});

test('partnership inquiry retains explicit service and context with a generic native confirmation', async () => {
  const seen = [];
  const { POST } = loadTs('src/app/api/leads/route.ts', {
    '@/lib/lead-storage': { storeLead: async lead => { seen.push(lead); }, LeadStorageError: class extends Error {} },
  });
  const payload = { intent: 'booking', inquiryContext: 'marketing-partnership', service: 'social',
    company: 'QA', name: 'QA', contact: 'qa@example.invalid', message: 'Kartoitus' };
  const response = await POST(new NextRequest('https://ghoulhouse.fi/api/leads', {
    method: 'POST', body: new URLSearchParams(payload),
  }));
  assert.equal(response.status, 303);
  const destination = new URL(response.headers.get('location'));
  assert.equal(destination.pathname, '/kiitos');
  assert.equal(destination.searchParams.get('service'), null, 'Must not show the SOME 12 confirmation');
  assert.equal(seen[0].service, 'social');
  assert.equal(seen[0].message, 'Markkinointikumppanuus – kartoituspyyntö\nKartoitus');
  const invalid = await POST(new NextRequest('https://ghoulhouse.fi/api/leads', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...payload, service: '' }),
  }));
  assert.equal(invalid.status, 400, 'Context must not infer or bypass service selection');
  assert.equal(seen.length, 1);
  const tooLong = await POST(new NextRequest('https://ghoulhouse.fi/api/leads', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...payload, message: 'x'.repeat(1200) }),
  }));
  assert.equal(tooLong.status, 400, 'Context prefix must not exceed the storage limit');
  assert.equal(seen.length, 1);
});


test('construction assessment keeps explicit service and stored context without a package confirmation', async () => {
  let seen;
  const { POST } = loadTs('src/app/api/leads/route.ts', {
    '@/lib/lead-storage': { storeLead: async lead => { seen = lead; }, LeadStorageError: class extends Error {} },
  });
  const payload = { intent: 'booking', service: 'social', inquiryContext: 'construction-marketing', company: 'QA', name: 'QA', contact: 'qa@example.invalid', message: 'Kohteet' };
  const response = await POST(new NextRequest('https://ghoulhouse.fi/api/leads', { method: 'POST', body: new URLSearchParams(payload) }));
  assert.equal(response.status, 303);
  assert.equal(new URL(response.headers.get('location')).searchParams.get('service'), null);
  assert.equal(seen.service, 'social');
  assert.equal(seen.message, 'Rakennusalan markkinointi – kartoituspyyntö\nKohteet');
});
