'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { studioNavigation } from '@/data/studio/content';
import styles from '@/app/studio/studio.module.css';

export default function StudioHeader() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { setEnhanced(true); }, []);

  function closeMenu() {
    const node = dialog.current;
    if (node?.open) node.close();
    opener.current?.focus();
  }

  function openMenu() {
    const node = dialog.current;
    if (!node || node.open) return;
    node.showModal();
    setMenuOpen(true);
    closeButton.current?.focus();
  }

  const links = (onClick?: () => void) => studioNavigation.map(({ href, label }) => (
    <a key={href} href={href} aria-current={pathname?.replace(/\/$/, '') === href ? 'page' : href === '/studio/work' && pathname?.startsWith('/studio/work/') ? 'location' : undefined} onClick={onClick}>{label}</a>
  ));

  return (
    <header className={styles.header} data-studio-header>
      <div className={styles.shell + ' ' + styles.headerInner}>
        <a className={styles.brand} href="/studio">GhoulHouse <span>Studio</span></a>
        <nav className={styles.desktopNav} aria-label="Studio-navigaatio">{links()}</nav>
        {enhanced ? <button className={styles.menuButton} type="button" ref={opener} aria-haspopup="dialog" aria-expanded={menuOpen} aria-controls="studio-menu" onClick={openMenu}>
          Valikko <span aria-hidden="true">☰</span>
        </button> : <nav className={styles.fallbackNav} aria-label="Studio-valikko">{links()}</nav>}
      </div>
      <dialog id="studio-menu" className={styles.menu} ref={dialog} aria-labelledby="studio-menu-title" onClose={() => { setMenuOpen(false); opener.current?.focus(); }}>
        <div className={styles.menuInner}>
          <div className={styles.menuTop}>
            <p id="studio-menu-title" className={styles.brand}>GhoulHouse Studio</p>
            <button type="button" className={styles.menuClose} ref={closeButton} onClick={closeMenu}>Sulje <span aria-hidden="true">×</span></button>
          </div>
          <nav aria-label="Koko näytön Studio-valikko" className={styles.menuLinks}>{links(closeMenu)}</nav>
        </div>
      </dialog>
    </header>
  );
}
