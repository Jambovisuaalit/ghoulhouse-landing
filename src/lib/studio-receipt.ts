import { hasOSCatalogBinding } from "@/commercial/catalog";
import { createHmac, timingSafeEqual } from 'node:crypto';
export const STUDIO_RECEIPT_COOKIE = 'gh_studio_receipt';
const TTL_MS = 10 * 60 * 1000;
export function studioProductionReady() {
  return hasOSCatalogBinding() && process.env.GH_SERVICE_INTAKE_VERIFIED === 'true' && process.env.GH_FIREWALL_VERIFIED === 'true' && process.env.GH_RELEASE_APPROVED === 'true' && process.env.VERCEL_ENV === 'production' && process.env.STUDIO_LEADS_ENABLED === 'true' && process.env.STUDIO_INTAKE_APPROVED === 'true' && process.env.STUDIO_PRIVACY_APPROVED === 'true' && (process.env.STUDIO_RECEIPT_SECRET?.length || 0) >= 32;
}
export function createStudioReceipt(id: string, now = Date.now()) {
  const secret = process.env.STUDIO_RECEIPT_SECRET;
  if (!secret || secret.length < 32 || !/^[0-9a-f-]{36}$/i.test(id)) throw new Error('Studio receipt unavailable');
  const payload = Buffer.from(JSON.stringify({ id, time: now })).toString('base64url');
  return `${payload}.${createHmac('sha256', secret).update(payload).digest('base64url')}`;
}
export function studioReceiptStatus(value: string | undefined, now = Date.now()): 'preview' | 'received' | null {
  if (process.env.VERCEL_ENV !== 'production') return value === 'preview' ? 'preview' : null;
  if (!studioProductionReady() || !value) return null;
  try {
    const [payload, signature, extra] = value.split('.');
    if (!payload || !signature || extra) return null;
    const actual = Buffer.from(signature, 'base64url');
    const expected = createHmac('sha256', process.env.STUDIO_RECEIPT_SECRET!).update(payload).digest();
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    return typeof data.time === 'number' && now >= data.time && now - data.time < TTL_MS && /^[0-9a-f-]{36}$/i.test(data.id) ? 'received' : null;
  } catch { return null; }
}
