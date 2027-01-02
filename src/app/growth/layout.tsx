import type { Metadata, Viewport } from 'next';
import styles from './growth.module.css';
import { GrowthFooter, GrowthHeader } from './GrowthChrome';

export const metadata: Metadata = {
  title: {
    default: 'Growth by GhoulHouse',
    template: '%s | Growth by GhoulHouse',
  },
  metadataBase: new URL('https://growth.ghoulhouse.fi'),
  alternates: { canonical: '/' },
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F7F4EF',
};

export default function GrowthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#growth-main">Siirry pääsisältöön</a>
      <GrowthHeader />
      <main id="growth-main" tabIndex={-1}>{children}</main>
      <GrowthFooter />
    </div>
  );
}
