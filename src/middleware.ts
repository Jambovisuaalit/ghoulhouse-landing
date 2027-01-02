import { NextRequest, NextResponse } from 'next/server';
import {
  SITE_HOST,
  shouldIndexRequest,
  shouldRedirectToCanonical,
} from './lib/seo';

export function middleware(request: NextRequest) {
  const requestHost =
    request.headers.get('x-forwarded-host') || request.headers.get('host');
  const host = requestHost?.split(',')[0].trim().toLowerCase().replace(/:\d+$/, '');

  if (host === 'growth.ghoulhouse.fi') {
    const allowedGrowthPaths = new Set([
      '/',
      '/growth',
      '/toimintamalli',
      '/palvelut',
      '/hinnoittelu',
      '/roi-laskuri',
      '/raportointi',
      '/kartoitus',
      '/tietosuoja',
      '/kiitos',
      '/growth/toimintamalli',
      '/growth/palvelut',
      '/growth/hinnoittelu',
      '/growth/roi-laskuri',
      '/growth/raportointi',
      '/growth/kartoitus',
      '/growth/tietosuoja',
      '/growth/kiitos',
    ]);

    if (allowedGrowthPaths.has(request.nextUrl.pathname)) {
      const publicPath = request.nextUrl.pathname.startsWith('/growth/')
        ? request.nextUrl.pathname.slice('/growth'.length)
        : request.nextUrl.pathname;
      const rewritePath =
        publicPath === '/' || publicPath === '/growth'
          ? '/growth'
          : `/growth${publicPath}`;
      const response = NextResponse.rewrite(
        new URL(rewritePath, request.url)
      );
      if (!shouldIndexRequest(requestHost)) {
        response.headers.set(
          'X-Robots-Tag',
          'noindex, nofollow, noarchive, noimageindex'
        );
      }
      return response;
    }

    return NextResponse.redirect(new URL('/', `https://growth.ghoulhouse.fi`), 308);
  }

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

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'
  ],
};
