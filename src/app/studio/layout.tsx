import type { Metadata } from 'next';
import StudioHeader from '@/components/studio/StudioHeader';
import styles from './studio.module.css';

export const metadata: Metadata = {
  applicationName: 'GhoulHouse Studio',
  robots: { index: false, follow: false, noarchive: true, noimageindex: true },
  openGraph: null,
  twitter: null,
  icons: { icon: [], apple: [] },
  manifest: null,
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return <div className={styles.studio} data-studio-shell>
    <a className={styles.skip} href="#studio-main">Siirry pääsisältöön</a>
    <StudioHeader />
    <main id="studio-main" tabIndex={-1}>{children}</main>
    <footer className={styles.footer} data-studio-footer>
      <div className={styles.shell + ' ' + styles.footerInner}>
        <div><a className={styles.brand} href="/studio">GhoulHouse Studio</a><p>GhoulHouse Oy</p></div>
        <nav aria-label="Studio-alatunniste"><a href="/studio/services">Palvelut</a><a href="/studio/work">Projektit</a><a href="/studio/about">Studio</a><a href="/studio/contact">Yhteys</a><a href="/studio/contact#tietosuoja">Tietosuoja tässä esikatselussa</a></nav>
      </div>
    </footer>
  </div>;
}
