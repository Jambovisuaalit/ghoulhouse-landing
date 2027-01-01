'use client';

import { StudioChrome } from '@/components/studio/StudioChrome';
import MotionOverlayMenu from '@/components/MotionOverlayMenu';

import ArrowUpRight from '@/components/ArrowUpRight';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { getInquiryCta, isNavigationActive, siteNavigation } from '@/data/site-navigation';
import LiquidGlassFooter from '@/components/LiquidGlassFooter';

/** One common navigation and footer on every inner route.
 * The homepage keeps its existing anchored Swiss-editorial navigation.
 */
export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (!pathname) return <>{children}</>;
  if (pathname === '/' || ['/palvelut','/tyot','/studio','/hinnasto','/growth-pilot','/journal','/yhteys','/evasteet'].some(prefix => pathname === prefix || pathname.startsWith(prefix + '/'))) return <StudioChrome>{children}</StudioChrome>;
  const inquiryCta = getInquiryCta(pathname);


  return (
    <>
      <a className="skipLink" href="#site-content">Siirry pääsisältöön</a>
      <header className="ghGlobalHeader">
        <div className="ghGlobalShell ghGlobalHeaderInner">
          <Link className="ghGlobalBrand" href="/" aria-label="GhoulHouse — etusivu">
            <Image className="ghOfficialHeaderLogo" src="/ghoulhouse-logo.svg" alt="" width={175} height={58} />
            <span className="ghOfficialMobileLockup" aria-hidden="true">
              <Image className="ghOfficialMobileMark" src="/favicon.svg" alt="" width={35} height={35} />
              <Image className="ghOfficialMobileWordmark" src="/ghoulhouse-wordmark-black.svg" alt="" width={148} height={30} />
            </span>
          </Link>
          <nav className="ghGlobalDesktopNav" aria-label="Päänavigaatio">
            {siteNavigation.map(({ href, label }) => (
              <Link key={href} href={href} aria-current={isNavigationActive(pathname, href) ? 'page' : undefined}>{label}</Link>
            ))}
          </nav>
          <Link className="ghGlobalInquiry" href={inquiryCta.href}>{inquiryCta.label} <span aria-hidden="true"><ArrowUpRight /></span></Link>
          <MotionOverlayMenu />
        </div>
      </header>
      <div id="site-content" className="ghGlobalContent" tabIndex={-1}>{children}</div>
      <div id="gh-consent-inflow" className="ghConsentSlot ghInnerConsentSlot ghGlobalShell" />
      <LiquidGlassFooter inquiryHref={inquiryCta.href} inquiryLabel={inquiryCta.label} />
    </>
  );
}
