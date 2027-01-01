'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { assessmentLabel, studioNavigation } from '@/data/studio';
import { siteConfig } from '@/config/site';

export function StudioChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  function closeMenu() { if (menu.current) menu.current.open = false; setOpen(false); }
  useEffect(() => { closeMenu(); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    const background = Array.from(document.querySelectorAll<HTMLElement>('.gh-studio > #site-content, .gh-studio > .st-footer, .st-header .st-logo, .st-header .st-desktop-nav, .st-header .st-header-cta, .gh-studio > .st-skip'));
    background.forEach(el=>el.setAttribute('inert',''));
    document.body.style.overflow = 'hidden';
    const first = panel.current?.querySelector<HTMLElement>('a,button');
    first?.focus();
    function keydown(event: KeyboardEvent) {
      if (event.key === 'Escape') { event.preventDefault(); closeMenu(); summary.current?.focus(); }
      if (event.key === 'Tab') {
        const items = [summary.current, ...Array.from(panel.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled])') || [])].filter((el): el is HTMLElement => Boolean(el));
        const firstItem = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === firstItem) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); firstItem?.focus(); }
      }
    }
    document.addEventListener('keydown', keydown);
    return () => { document.body.style.overflow = previous; background.forEach(el=>el.removeAttribute('inert')); document.removeEventListener('keydown', keydown); };
  }, [open]);
  function active(href: string) { return pathname === href || (href !== '/' && pathname?.startsWith(href + '/')) ? 'page' as const : undefined; }
  return <div className="gh-studio">
    <a className="st-skip" href="#site-content">Siirry sisältöön</a>
    <div className="st-preview-bar">Esikatselu · ei tuotantokäytössä · yhteydenottoja ei lähetetä</div>
    <header className="st-header">
      <div className="st-shell st-header-inner">
        <Link href="/" className="st-logo" aria-label="GhoulHouse Studio, etusivu">
          <Image src="/studio-brand-horizontal.svg" alt="" width={175} height={46} className="st-desktop-logo"/>
          <Image src="/studio-brand-mark.svg" alt="" width={48} height={48} className="st-mobile-logo"/>
          <span>STUDIO</span>
        </Link>
        <nav className="st-desktop-nav" aria-label="Päänavigaatio">
          {studioNavigation.map(item => <Link key={item.href} href={item.href} aria-current={active(item.href)}>{item.label}</Link>)}
        </nav>
        <Link className="st-btn st-header-cta" href="/yhteys">Maksuton kartoitus <span aria-hidden="true">↗</span></Link>
        <details ref={menu} className="st-menu" onToggle={() => {
          const next = Boolean(menu.current?.open);
          setOpen(next);
        }}>
          <summary ref={el => { summary.current = el; }} aria-label={open ? 'Sulje valikko' : 'Avaa valikko'} aria-expanded={open} aria-controls="studio-menu-panel"><span className="st-menu-icon" aria-hidden="true"><i/><i/></span><span className="st-menu-open">Valikko</span><span className="st-menu-close">Sulje</span></summary>
          <div className="st-nav-overlay" id="studio-menu-panel" ref={panel} role="dialog" aria-modal="true" aria-label="Sivuston valikko">
            <div className="st-shell st-menu-grid">
              <nav aria-label="Kaikki sivut">
                <Link href="/" onClick={closeMenu}>Etusivu <span aria-hidden="true">↗</span></Link>
                {studioNavigation.map(item => <Link href={item.href} key={item.href} onClick={closeMenu} aria-current={active(item.href)}>{item.label}<span aria-hidden="true">↗</span></Link>)}
              </nav>
              <aside>
                <p className="st-label">Aloitetaan keskustelu</p>
                <h2>Mitä voisimme rakentaa yhdessä?</h2>
                <Link className="st-btn" href="/yhteys" onClick={closeMenu}>{assessmentLabel} <span aria-hidden="true">↗</span></Link>
                <p><a href={'mailto:' + siteConfig.company.contactEmail}>{siteConfig.company.contactEmail}</a></p>
              </aside>
            </div>
          </div>
        </details>
      </div>
    </header>
    <div id="site-content" tabIndex={-1}>{children}</div>
    <footer className="st-footer">
      <div className="st-shell">
        <div className="st-footer-top"><div><p className="st-label">GhoulHouse Studio</p><h2>Tehdään hyvä työ näkyväksi.</h2></div><Link className="st-btn" href="/yhteys">{assessmentLabel} <span aria-hidden="true">↗</span></Link></div>
        <div className="st-footer-grid">
          <div><Image className="st-footer-logo" src="/studio-brand-horizontal-inverse.svg" alt="GhoulHouse" width={200} height={53}/><p>GhoulHouse Oy · Helsinki, Suomi</p><p>Y-tunnus {siteConfig.company.businessId}</p></div>
          <nav aria-label="Alatunniste">{studioNavigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
          <div className="st-footer-contact"><a href={'mailto:' + siteConfig.company.contactEmail}>{siteConfig.company.contactEmail}</a><a href="https://www.instagram.com/ghoulhouse.fi/" rel="noopener noreferrer">Instagram</a><Link href="/tietosuoja">Tietosuoja</Link><Link href="/evasteet">Evästeet ja analytiikka</Link><Link href="/sopimusehdot">Sopimusehdot</Link></div>
        </div>
        <div id="gh-consent-inflow"/>
        <div className="st-footer-bottom"><span>© GhoulHouse Oy 2027</span><span>Studio · Growth by GhoulHouse</span></div>
      </div>
    </footer>
  </div>;
}
