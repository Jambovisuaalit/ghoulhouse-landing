import { createHash } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { validateLead } from '@/lib/lead';
import { storeLead, LeadStorageError } from '@/lib/lead-storage';
import { catalog, product } from '@/commercial/catalog';
import { confirmationPath } from '@/lib/lead-confirmation';
import { createStudioReceipt, studioProductionReady, STUDIO_RECEIPT_COOKIE } from '@/lib/studio-receipt';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function json(
  body: Record<string, unknown>,
  status: number,
  headers: Record<string, string> = {}
) {
  return NextResponse.json(body, {
    status,
    headers: {
      'cache-control': 'no-store, max-age=0',
      ...headers,
    },
  });
}

function redirect(request: NextRequest, destination: string) {
  if (isStudio(request)) return new NextResponse(null, { status: 303, headers: { location: destination, 'cache-control': 'no-store' } });
  return NextResponse.redirect(new URL(destination, request.url), 303);
}

/** All lead errors return to the existing contact section. */
function isStudio(request: NextRequest) { return request.nextUrl.pathname === '/api/studio/leads'; }

function leadFailureRedirect(request: NextRequest, code: string, intent?: unknown, service?: unknown) {
  if (isStudio(request)) return redirect(request, `/studio?lead=${encodeURIComponent(code)}#yhteys`);
  const params = new URLSearchParams({ lead: code });
  if (intent === 'photos') params.set('intent', 'photos');
  if (service === 'websites' || service === 'social' || service === 'seo') params.set('service', service);
  return redirect(request, `/?${params.toString()}#yhteys`);
}

function getClientRateKey(request: NextRequest) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  return createHash('sha256')
    .update(`ghoulhouse-lead-v1:${ip}`)
    .digest('hex');
}

function isCrossSiteRequest(request: NextRequest) {
  const site = request.headers.get('sec-fetch-site');
  return Boolean(site && !['same-origin', 'same-site', 'none'].includes(site));
}

const MAX_BODY_BYTES = 50_000;
class PayloadTooLargeError extends Error {}

async function readBody(request: NextRequest) {
  const reader = request.body?.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  if (reader) {
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_BODY_BYTES) {
          await reader.cancel();
          throw new PayloadTooLargeError();
        }
        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }
  }
  const boundedRequest = new Request(request.url, {
    method: 'POST',
    headers: { 'content-type': request.headers.get('content-type') || '' },
    body: Buffer.concat(chunks),
  });
  const contentType = request.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    const body: unknown = await boundedRequest.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new Error('invalid_payload');
    }
    return {
      htmlForm: false,
      body: body as Record<string, unknown>,
    };
  }

  const formData = await boundedRequest.formData();
  return {
    htmlForm: true,
    body: Object.fromEntries(formData.entries()),
  };
}

export async function POST(request: NextRequest) {
  const studio = isStudio(request);
  const preview = process.env.VERCEL_ENV !== 'production';
  if (studio && !preview && !studioProductionReady()) return json({ ok: false, code: 'studio_unavailable' }, 503);
  if (isCrossSiteRequest(request)) {
    return json({ ok: false, code: 'cross_site_request' }, 403);
  }

  const contentLength = Number(request.headers.get('content-length') || 0);

  if (contentLength > MAX_BODY_BYTES) {
    return json({ ok: false, code: 'payload_too_large' }, 413);
  }

  const contentType = request.headers.get('content-type') || '';
  const htmlForm = !contentType.includes('application/json');

  let parsed: { htmlForm: boolean; body: Record<string, unknown> };

  try {
    parsed = await readBody(request);
  } catch (error) {
    if (error instanceof PayloadTooLargeError) {
      return json({ ok: false, code: 'payload_too_large' }, 413);
    }
    if (htmlForm) return leadFailureRedirect(request, 'invalid');
    return json({ ok: false, code: 'invalid_payload' }, 400);
  }

  if (typeof parsed.body.fax === 'string' && parsed.body.fax.trim()) {
    return parsed.htmlForm ? redirect(request, studio ? '/studio?lead=preview#yhteys' : '/kiitos') : json({ ok: true, ...(studio ? { mode: 'preview' } : {}) }, 201);
  }

  if (studio && parsed.body.productCode !== undefined && parsed.body.productCode !== 'STUDIO_CORE') return json({ ok: false, code: 'invalid_product' }, 400);
  const enriched = studio && parsed.body.productCode === 'STUDIO_CORE' && parsed.body.service === 'social' ? { ...parsed.body, message: `[${product('STUDIO_CORE').code}; hintaprojektio ${catalog.revision}, ei OS-julkaisu-ID] ${typeof parsed.body.message === 'string' ? parsed.body.message : ''}` } : parsed.body;
  if (studio && typeof enriched.message === 'string' && enriched.message.length > 1200) return parsed.htmlForm ? leadFailureRedirect(request, 'validation') : json({ ok: false, code: 'validation_error' }, 400);
  const validation = validateLead(studio ? { ...enriched, intent: 'booking' } : parsed.body);

  if (!validation.ok || !validation.data) {
    if (parsed.htmlForm) {
      return leadFailureRedirect(request, 'validation', parsed.body.intent, parsed.body.service);
    }

    return json(
      {
        ok: false,
        code: 'validation_error',
        errors: validation.errors || {},
      },
      400
    );
  }

  if (studio && preview) {
    const response = parsed.htmlForm ? redirect(request, '/studio?lead=preview#yhteys') : json({ ok: true, mode: 'preview' }, 202);
    response.cookies.set(STUDIO_RECEIPT_COOKIE, 'preview', { httpOnly: true, secure: process.env.NODE_ENV === 'production' && request.nextUrl.protocol === 'https:', sameSite: 'strict', path: '/studio', maxAge: 600 });
    return response;
  }

  // Keep input validation and honeypot protections intact; non-production can never persist a generic request.
  if (!studio && preview) return json({ ok:false,code:'preview_delivery_blocked' },503);

  try {
    const receiptId = await storeLead(
      validation.data,
      getClientRateKey(request),
      request.headers.get('x-vercel-oidc-token'),
      studio ? 'ghoulhouse_studio' : undefined
    );

    if (studio) {
      const receipt = createStudioReceipt(receiptId);
      const response = parsed.htmlForm ? redirect(request, '/studio?lead=received#yhteys') : json({ ok: true, mode: 'received' }, 201);
      response.cookies.set(STUDIO_RECEIPT_COOKIE, receipt, { httpOnly: true, secure: true, sameSite: 'strict', path: '/studio', maxAge: 600 });
      return response;
    }
    if (parsed.htmlForm) return redirect(request, confirmationPath(validation.data.intent, validation.data.service));
    return json({ ok: true }, 201);
  } catch (error) {
    if (error instanceof LeadStorageError) {
      if (error.code === 'invalid_payload') {
        if (parsed.htmlForm) {
          return leadFailureRedirect(request, 'validation', parsed.body.intent, parsed.body.service);
        }
        return json({ ok: false, code: 'validation_error', errors: { form: 'Tarkista lomakkeen tiedot.' } }, 400);
      }
      if (error.code === 'rate_limited') {
        if (parsed.htmlForm) {
          return leadFailureRedirect(request, 'rate_limited', parsed.body.intent, parsed.body.service);
        }

        return json(
          { ok: false, code: 'rate_limited' },
          429,
          { 'retry-after': String(error.retryAfterSeconds || 600) }
        );
      }

      if (parsed.htmlForm) {
        return leadFailureRedirect(request, 'delivery', parsed.body.intent, parsed.body.service);
      }

      return json(
        {
          ok: false,
          code:
            error.code === 'not_configured'
              ? 'delivery_unavailable'
              : error.code === 'storage_timeout'
                ? 'delivery_timeout'
                : 'delivery_failed',
        },
        error.code === 'not_configured' ? 503 : error.code === 'storage_timeout' ? 504 : 502
      );
    }

    if (parsed.htmlForm) {
      return leadFailureRedirect(request, 'delivery', parsed.body.intent, parsed.body.service);
    }

    return json({ ok: false, code: 'delivery_failed' }, 502);
  }
}
