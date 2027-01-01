import { NextRequest, NextResponse } from 'next/server';
import {
  SITE_HOST,
  shouldIndexRequest,
  shouldRedirectToCanonical,
} from './lib/seo';

export function middleware(request: NextRequest) {
  // This branch is preview-only. Fail closed on every hosted deployment, even if system env is missing.
  const protect = process.env.VERCEL_ENV !== 'development';
  if (protect) {
    const password = process.env.GH_STUDIO_PREVIEW_PASSWORD;
    const expected = password ? 'Basic ' + btoa('studio:' + password) : '';
    if (!expected || request.headers.get('authorization') !== expected) {
      return new NextResponse('Protected GhoulHouse Studio preview', {status:401,headers:{
        'WWW-Authenticate':'Basic realm="GhoulHouse Studio Preview", charset="UTF-8"',
        'Cache-Control':'private, no-store', 'X-Robots-Tag':'noindex, nofollow, noarchive'
      }});
    }
  }
  if (/^\/api\/(leads|stripe|internal|health)(\/|$)/.test(request.nextUrl.pathname)) {
    return NextResponse.json({ok:false,code:'preview_disabled'},{status:503,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}});
  }

  const requestHost =
    request.headers.get('x-forwarded-host') || request.headers.get('host');

  if (shouldRedirectToCanonical(requestHost)) {
    const canonicalUrl = request.nextUrl.clone();
    canonicalUrl.protocol = 'https';
    canonicalUrl.hostname = SITE_HOST;
    canonicalUrl.port = '';

    return NextResponse.redirect(canonicalUrl, 308);
  }

  const response = NextResponse.next();
  if (protect) response.headers.set('Cache-Control', 'private, no-store');

  if (!shouldIndexRequest(requestHost)) {
    response.headers.set(
      'X-Robots-Tag',
      'noindex, nofollow, noarchive, noimageindex'
    );
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'
  ],
};
