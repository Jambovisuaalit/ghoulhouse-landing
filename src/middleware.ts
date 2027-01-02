import { NextRequest, NextResponse } from 'next/server';
import {
  SITE_HOST,
  shouldIndexRequest,
  shouldRedirectToCanonical,
} from './lib/seo';

export function middleware(request: NextRequest) {
  if (process.env.VERCEL_ENV === 'preview') {
    if (!['GET','HEAD'].includes(request.method) || request.nextUrl.pathname !== '/growth') return new NextResponse('Preview route unavailable',{status:404,headers:{'X-Robots-Tag':'noindex, nofollow','Cache-Control':'no-store'}});
    const response = NextResponse.next();
    response.headers.set('X-Robots-Tag','noindex, nofollow, noarchive, noimageindex');
    response.headers.set('Cache-Control','no-store');
    return response;
  }
  if (/\.(svg|png|jpg|jpeg|gif|webp|ico)$/.test(request.nextUrl.pathname) || request.nextUrl.pathname.startsWith('/_next/image')) return NextResponse.next();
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

  if (!shouldIndexRequest(requestHost)) {
    response.headers.set(
      'X-Robots-Tag',
      'noindex, nofollow, noarchive, noimageindex'
    );
  }

  return response;
}

export const config = { matcher: ['/((?!_next/static).*)'] };
