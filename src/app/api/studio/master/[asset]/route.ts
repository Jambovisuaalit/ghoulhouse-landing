import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { isStudioPricingReview } from '@/lib/studio-preview';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(_request: Request, { params }: { params: Promise<{ asset: string }> }) {
  // The actual master assets are not public static files. They are served only
  // to the same explicitly isolated review, protected by Vercel SSO remotely; never production.
  if (!isStudioPricingReview()) return new Response(null, { status: 404 });
  const { asset } = await params;
  if (asset !== 'horizontal' && asset !== 'favicon') return new Response(null, { status: 404 });
  const file = asset === 'horizontal' ? 'gh-horizontal.svg' : 'favicon.svg';
  const data = await readFile(join(process.cwd(), 'src/app/studio/master-assets', file), 'utf8');
  return new Response(data, { headers: {
    'content-type': 'image/svg+xml; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox",
  } });
}
