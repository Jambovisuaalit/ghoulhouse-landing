import { timingSafeEqual } from 'node:crypto';
import { runScheduled } from '../../../../../sync/scheduled.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;
export const preferredRegion = 'fra1';

export async function GET(request) {
  if (process.env.VERCEL_ENV === 'preview' || (process.env.VERCEL_ENV !== 'production' && process.env.STUDIO_PREVIEW_MODE === 'true')) return new Response(null, { status: 404 });
  const secret = process.env.CRON_SECRET;
  const given = Buffer.from(request.headers.get('authorization') || '');
  const expected = Buffer.from('Bearer ' + secret);
  if (
    !secret ||
    secret.length < 32 ||
    given.length !== expected.length ||
    !timingSafeEqual(given, expected)
  )
    return new Response(null, { status: 401 });
  if (process.env.LANDING_SYNC_ENABLED === 'true' && process.env.VERCEL_REGION !== 'fra1') {
    console.error('lead-sync blocked outside fra1');
    return new Response(null, { status: 503 });
  }
  try {
    const report = await runScheduled(process.env.LANDING_SYNC_ENABLED === 'true');
    console.info('lead-sync', process.env.VERCEL_REGION, report);
    return new Response(null, { status: report.errors || report.alerts ? 503 : 204 });
  } catch (error) {
    console.error(
      'lead-sync unavailable',
      error.stage || 'config',
      /^[A-Z0-9_]{3,48}$/.test(error.code) ? error.code : 'unknown'
    );
    return new Response(null, { status: 503 });
  }
}
