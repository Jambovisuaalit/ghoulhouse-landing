import { createHash } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { storeLead, LeadStorageError } from '@/lib/lead-storage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const previewRequests = new Map<string, number[]>();
const previewIds = new Map<string, string>();

function json(body: Record<string, unknown>, status: number, headers: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { 'cache-control': 'no-store, max-age=0', ...headers } });
}

function clean(value: unknown, length: number) {
  return typeof value === 'string' ? value.trim().replace(/\u0000/g, '').slice(0, length) : '';
}

export async function POST(request: NextRequest) {
  const site = request.headers.get('sec-fetch-site');
  if (site && !['same-origin', 'same-site', 'none'].includes(site)) {
    return json({ ok: false, code: 'cross_site_request' }, 403);
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ ok: false, code: 'invalid_payload' }, 400);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, code: 'invalid_payload' }, 400);
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return json({ ok: false, code: 'invalid_payload' }, 400);
  }

  const source = body as Record<string, unknown>;
  if (typeof source.fax === 'string' && source.fax.trim()) {
    return json({ ok: true, id: 'honeypot-accepted' }, 201);
  }

  const company = clean(source.company, 120);
  const name = clean(source.name, 120);
  const email = clean(source.email, 254).toLowerCase();
  const phone = clean(source.phone, 40);
  const website = clean(source.website, 300);
  const service = source.service === 'growth-pilot' || source.service === 'studio-growth' ? source.service : '';
  const message = clean(source.message, 1200);
  const privacy = source.privacy === true || source.privacy === 'on';
  const errors: Record<string, string> = {};

  if (!company) errors.company = 'Yritys on pakollinen.';
  if (!name) errors.name = 'Nimi on pakollinen.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Tarkista sähköpostiosoite.';
  if (!service) errors.service = 'Valitse kiinnostava palvelu.';
  if (!privacy) errors.privacy = 'Tietosuojan hyväksyntä on pakollinen.';

  if (Object.keys(errors).length) {
    return json({ ok: false, code: 'validation_error', errors }, 400);
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const rateKey = createHash('sha256').update(`growth-intake:${ip}`).digest('hex');
  const now = Date.now();
  const windowStart = now - 10 * 60 * 1000;
  const recent = (previewRequests.get(rateKey) || []).filter((time) => time > windowStart);
  if (recent.length >= 5) {
    return json({ ok: false, code: 'rate_limited' }, 429, { 'retry-after': '600' });
  }
  previewRequests.set(rateKey, [...recent, now]);

  const idempotencyKey = request.headers.get('idempotency-key')?.trim() || '';
  if (/^[a-zA-Z0-9_-]{16,128}$/.test(idempotencyKey) && previewIds.has(idempotencyKey)) {
    return json({ ok: true, id: previewIds.get(idempotencyKey) }, 201);
  }

  const production = process.env.GROWTH_INTAKE_MODE === 'production';
  if (!production) {
    const id = idempotencyKey || createHash('sha256').update(`${company}|${name}|${email}|${service}|${message}`).digest('hex').slice(0, 32);
    if (/^[a-zA-Z0-9_-]{16,128}$/.test(idempotencyKey)) previewIds.set(idempotencyKey, id);
    return json({ ok: true, id, adapter: 'preview-mock' }, 201);
  }

  try {
    const id = await storeLead(
      {
        intent: 'booking',
        service: service as 'growth-pilot' | 'studio-growth',
        company,
        name,
        email,
        profile: website || 'Ei verkkosivua',
        noProfile: !website,
        phone,
        website,
        instagram: '',
        message: `[Growth kartoitus: ${service}] ${message}`,
      },
      rateKey,
      request.headers.get('x-vercel-oidc-token')
    );
    return json({ ok: true, id }, 201);
  } catch (error) {
    if (error instanceof LeadStorageError && error.code === 'rate_limited') {
      return json({ ok: false, code: 'rate_limited' }, 429, { 'retry-after': String(error.retryAfterSeconds || 600) });
    }
    return json({ ok: false, code: 'delivery_failed' }, 502);
  }
}
