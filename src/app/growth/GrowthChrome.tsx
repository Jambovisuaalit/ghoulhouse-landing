import Link from 'next/link';
import Image from 'next/image';
import styles from './growth.module.css';

const nav = [
  ['Toimintamalli', '/growth/toimintamalli'],
  ['Palvelut', '/growth/palvelut'],
  ['Hinnoittelu', '/growth/hinnoittelu'],
  ['ROI-laskuri', '/growth/roi-laskuri'],
  ['Raportointi', '/growth/raportointi'],
];

export function GrowthHeader() {
  return (
    <header className={`${styles.shell} ${styles.header}`}>
      <Link className={styles.brand} href="/growth" aria-label="Growth by GhoulHouse – etusivu">
        <Image src="/ghoulhouse-logo.svg" alt="" width={175} height={58} priority />
        <span>Growth</span>
      </Link>
      <nav className={styles.nav} aria-label="Growth-navigaatio">
        {nav.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
        <Link className={styles.navCta} href="/growth/kartoitus">Kartoitus</Link>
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
        <Link href="/growth/tietosuoja">Tietosuoja</Link>
        <Link href="/growth/kartoitus">Pyydä kartoitus</Link>
      </div>
    </footer>
  );
}
