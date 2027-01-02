import Link from 'next/link';
import styles from './growth.module.css';

const nav = [
  ['Toimintamalli', '/toimintamalli'],
  ['Palvelut', '/palvelut'],
  ['Hinnoittelu', '/hinnoittelu'],
  ['ROI-laskuri', '/roi-laskuri'],
  ['Raportointi', '/raportointi'],
];

export function GrowthHeader() {
  return (
    <header className={`${styles.shell} ${styles.header}`}>
      <Link className={styles.brand} href="/">Growth by GhoulHouse</Link>
      <nav className={styles.nav} aria-label="Growth-navigaatio">
        {nav.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
        <Link className={styles.navCta} href="/kartoitus">Kartoitus</Link>
      </nav>
    </header>
  );
}

export function GrowthFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.shell} ${styles.footerInner}`}>
        <strong>Growth by GhoulHouse · GhoulHouse Oy</strong>
        <span>Y-tunnus 3651127-5</span>
        <Link href="/tietosuoja">Tietosuoja</Link>
        <Link href="/kartoitus">Pyydä kartoitus</Link>
      </div>
    </footer>
  );
}
