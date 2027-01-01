'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { articles, projects, services } from '@/data/studio';

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      if (entries[0]?.isIntersecting) { ref.current?.classList.add('st-entered'); observer.disconnect(); }
    }, { threshold: 0.1 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div className={'st-reveal ' + className} ref={ref}>{children}</div>;
}

export function ServiceExplorer() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  function move(event: KeyboardEvent<HTMLButtonElement>, i: number) {
    const next = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? (i + 1) % services.length : event.key === 'ArrowUp' || event.key === 'ArrowLeft' ? (i - 1 + services.length) % services.length : event.key === 'Home' ? 0 : event.key === 'End' ? services.length - 1 : -1;
    if (next >= 0) { event.preventDefault(); setIndex(next); tabs.current[next]?.focus(); }
  }
  const item = services[index];
  return <div className="st-explorer">
    <div className="st-service-tabs" role="tablist" aria-label="Palvelut" aria-orientation="vertical">
      {services.map((service, i) => <button key={service.slug} ref={node => { tabs.current[i] = node; }} id={'service-tab-' + i} role="tab" type="button" aria-selected={i === index} aria-controls="service-panel" tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)} onKeyDown={event => move(event, i)}><span>{service.title}</span><span aria-hidden="true">↗</span></button>)}
    </div>
    <div className="st-explorer-panel" role="tabpanel" aria-labelledby={'service-tab-' + index} id="service-panel" tabIndex={0}>
      <div key={item.slug} className="st-panel-content">
        <figure className={'st-media st-service-media ' + (item.slug === 'brandi' ? 'st-mark-media' : '')}><Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 760px) 100vw, 48vw"/><figcaption>{item.imageLabel}</figcaption></figure>
        <h3>{item.title}</h3><p>{item.description}</p><Link className="st-link" href={'/palvelut/' + item.slug}>Tutustu palveluun <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
    <noscript><ul>{services.map(service => <li key={service.slug}><Link href={'/palvelut/' + service.slug}>{service.title}</Link></li>)}</ul></noscript>
  </div>;
}

export function ProjectGrid({ filterable = false }: { filterable?: boolean }) {
  const [filter, setFilter] = useState('Kaikki');
  const categories = ['Kaikki', 'Oma työ', 'Konsepti'];
  const list = filter === 'Kaikki' ? projects : projects.filter(p => p.kind === filter);
  return <div>
    {filterable && <div className="st-filters" aria-label="Suodata töitä">{categories.map(category => <button type="button" key={category} aria-pressed={category === filter} onClick={() => setFilter(category)}>{category}</button>)}</div>}
    <div className="st-project-grid" aria-live="polite">
      {list.map((project, i) => <article className={'st-project-card st-project-' + i} key={project.slug}>
        <Link href={'/tyot/' + project.slug}>
          <div className="st-project-media"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 760px) 100vw, (max-width: 1100px) 48vw, 38vw"/></div>
          <div className="st-card-meta"><span>{project.kind} · {project.category}</span><span aria-hidden="true">↗</span></div>
          <h3>{project.title}</h3><p>{project.summary}</p>
        </Link>
      </article>)}
    </div>
  </div>;
}

export function JournalGrid() {
  const [filter, setFilter] = useState('Kaikki');
  const categories = ['Kaikki', 'Verkkosivut', 'Sisällöt'];
  return <div>
    <div className="st-filters" aria-label="Suodata artikkeleita">{categories.map(category => <button key={category} type="button" aria-pressed={category === filter} onClick={() => setFilter(category)}>{category}</button>)}</div>
    <div className="st-journal-grid" aria-live="polite">
      {articles.filter(article => filter === 'Kaikki' || article.category === filter).map(article => <article key={article.slug} className="st-project-card">
        <Link href={'/journal/' + article.slug}><div className="st-project-media"><Image src={article.image} alt={article.alt} fill sizes="(max-width: 760px) 100vw, 33vw"/></div><div className="st-card-meta"><span>{article.category}</span><span aria-hidden="true">↗</span></div><h3>{article.title}</h3><p>{article.summary}</p></Link>
      </article>)}
    </div>
  </div>;
}
