import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { assessmentLabel, plans, processSteps, type StudioService, type StudioProject, type StudioArticle } from '@/data/studio';
import { previewPrice } from '@/lib/studio-pricing';
import { Reveal } from './StudioInteractions';

export function Btn({ href = '/yhteys', children = assessmentLabel, secondary = false }: { href?: string; children?: ReactNode; secondary?: boolean }) {
  return <Link href={href} className={'st-btn' + (secondary ? ' st-btn-secondary' : '')} data-cta={href.startsWith('/yhteys') ? 'assessment' : undefined}>{children}<span aria-hidden="true">↗</span></Link>;
}
export function PageIntro({ label, title, description, children }: { label?: string; title: string; description: string; children?: ReactNode }) {
  return <section className="st-page-intro st-section"><div className="st-shell st-page-intro-grid"><div>{label && <p className="st-label">{label}</p>}<h1>{title}</h1></div><div><p className="st-lead">{description}</p>{children}</div></div></section>;
}
export function SectionHead({ label, title, children }: { label?: string; title: string; children?: ReactNode }) {
  return <div className="st-section-head"><div>{label && <p className="st-label">{label}</p>}<h2>{title}</h2></div>{children && <div className="st-head-aside">{children}</div>}</div>;
}
export function ContactCTA() {
  return <section className="st-section st-bone" id="yhteys"><div className="st-shell st-cta-grid"><div><p className="st-label">Seuraava askel</p><h2>Hyvä yhteistyö alkaa keskustelusta.</h2></div><div><p className="st-lead">Käydään läpi yrityksesi lähtötilanne ja tavoitteet. Kartoitus ei sido ostamaan.</p><Btn/></div></div></section>;
}
export function Process() {
  return <section className="st-section" id="toiminta"><div className="st-shell"><Reveal><SectionHead label="Työtapa" title="Selkeä prosessi. Sovitut askeleet."><p>Työn laajuus, vastuut ja tavoitteet tehdään näkyviksi ennen aloittamista.</p></SectionHead></Reveal><ol className="st-process">{processSteps.map((step, i) => <li key={step.title}><span className="st-step-no" aria-hidden="true">0{i + 1}</span><h3>{step.title}</h3><p>{step.body}</p></li>)}</ol></div></section>;
}
export function PlanGrid() {
  return <div className="st-plan-grid">{plans.map(plan => <article className={'st-plan ' + (plan.interest === 'combined' ? 'st-plan-featured' : '')} key={plan.id}><h2>{plan.name}</h2><p>{plan.description}</p><div className="st-plan-price">{previewPrice(plan.interest) ?? 'Pyydä arvio'} {previewPrice(plan.interest) && <small>€/kk</small>}</div><p className="st-price-tax">Ilman arvonlisäveroa</p><ul>{plan.features.map(feature => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul><Btn href={'/yhteys?palvelu=' + plan.interest} secondary={plan.interest !== 'combined'}>Keskustele paketista</Btn></article>)}</div>;
}
export function ServiceDetail({ service }: { service: StudioService }) {
  return <main className="st-main"><PageIntro label="Palvelut" title={service.title} description={service.description}><Btn/></PageIntro><section className="st-section st-bone"><div className="st-shell st-split"><figure className={'st-media st-detail-media ' + (service.slug === 'brandi' ? 'st-mark-media' : '')}><Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 760px) 100vw, 50vw"/><figcaption>{service.imageLabel}</figcaption></figure><div><h2>Mitä tavoittelemme?</h2><p className="st-lead">{service.outcome}</p><h3>Sovittava toimitussisältö</h3><ul className="st-list">{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul><p>Laajuus ja projektikohtainen hinnoittelu sovitaan kartoituksen jälkeen.</p>{service.legacyHref && <Link className="st-link" href={service.legacyHref}>Lisätietoa nykyisestä palvelusta ↗</Link>}</div></div></section><Process/><ContactCTA/></main>;
}
export function ProjectDetail({ project }: { project: StudioProject }) {
  return <main className="st-main"><PageIntro label={project.kind + ' / ' + project.category} title={project.title} description={project.summary}><Link className="st-link" href="/tyot">← Kaikki työt</Link></PageIntro><section className="st-shell"><figure className="st-media st-case-media"><Image src={project.image} alt={project.alt} fill sizes="100vw" priority/><figcaption>{project.caption}</figcaption></figure></section><section className="st-section"><div className="st-shell st-reading">{project.sections.map(section => <article key={section.title}><h2>{section.title}</h2><p>{section.body}</p></article>)}</div></section><section className="st-section st-bone"><div className="st-shell"><h2>Lisää töitä ja konsepteja.</h2><Link className="st-link" href="/tyot">Tutustu portfolioon ↗</Link></div></section><ContactCTA/></main>;
}
export function ArticleDetail({ article }: { article: StudioArticle }) {
  return <main className="st-main"><PageIntro label={'Journal / ' + article.category} title={article.title} description={article.summary}><Link className="st-link" href="/journal">← Kaikki artikkelit</Link></PageIntro><section className="st-shell"><figure className="st-media st-case-media"><Image src={article.image} alt={article.alt} fill sizes="100vw"/><figcaption>{article.category === 'Verkkosivut' ? 'Oman verkkosivun aiempi versio' : 'Konseptikuva — ei asiakastyö'}</figcaption></figure></section><section className="st-section"><div className="st-shell st-reading">{article.sections.map(section => <article key={section.title}><h2>{section.title}</h2><p>{section.body}</p></article>)}<p><Link href={article.source} className="st-link">Lue alkuperäinen, laajempi GhoulHouse-opas ↗</Link></p></div></section><ContactCTA/></main>;
}
