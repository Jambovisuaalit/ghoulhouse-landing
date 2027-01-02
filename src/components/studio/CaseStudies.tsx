import Image from 'next/image';
import type { PublicCase, PublicMedia } from '@/data/studio/cases';
import styles from '@/app/studio/studio.module.css';
import { Arrow, DirectionalCTA, ContactCTA, PageIntro } from './StudioSections';

export function CaseMediaFigure({ media }: { media: PublicMedia }) {
  return <figure className={styles.caseFigure}>
    <Image unoptimized src={media.path} alt={media.alt} width={media.width} height={media.height} sizes="(max-width: 760px) 100vw, 65vw" />
    {media.caption && <figcaption>{media.caption}</figcaption>}
  </figure>;
}

export function CaseCard({ record }: { record: PublicCase }) {
  return <article className={styles.caseCard}>
    {record.media[0] && <CaseMediaFigure media={record.media[0]} />}
    <p className={styles.label}>{record.category}</p>
    <h3><a href={'/studio/work/' + record.slug}>{record.title}</a></h3>
    <p>{record.summary}</p>
    <a className={styles.textLink} href={'/studio/work/' + record.slug} aria-label={'Tutustu projektiin: ' + record.title}>Tutustu projektiin <Arrow/></a>
  </article>;
}

export function PortfolioEmpty() {
  return <div className={styles.portfolioEmpty}>
    <div><h2>Projektit.</h2><p>Julkaisemme asiakastöitä vasta, kun aineistot ja julkaisuluvat on varmennettu.</p></div>
    <div><p>Tutustu siihen, miten suunnittelemme ja toteutamme projekteja.</p>
      <DirectionalCTA href="/studio/services" secondary>Tutustu palveluihin</DirectionalCTA></div>
  </div>;
}

export function CaseStudyLayout({ record, related }: { record: PublicCase; related: PublicCase[] }) {
  return <>
    <div className={styles.shell + ' ' + styles.caseBack}><a href="/studio/work">← Kaikki projektit</a></div>
    <PageIntro label={record.category} title={record.title} text={record.summary}/>
    <section className={styles.section} aria-labelledby="case-context">
      <div className={styles.shell + ' ' + styles.caseDetail}>
        <div><p className={styles.label}>Asiakas</p><p>{record.client}</p></div>
        <div><h2 id="case-context">Tilanne.</h2><p>{record.situation}</p></div>
        <div><h2>Toteutus.</h2><p>{record.action}</p></div>
        {record.result && <div><h2>Tulos.</h2><p>{record.result}</p></div>}
      </div>
    </section>
    {record.media.length > 0 && <section className={styles.section + ' ' + styles.bone} aria-labelledby="case-gallery">
      <div className={styles.shell}><h2 id="case-gallery">Projektikuvat.</h2><div className={styles.caseGallery}>
        {record.media.map((media,i) => <CaseMediaFigure key={media.path + i} media={media}/>)}
      </div></div>
    </section>}
    {related.length > 0 && <section className={styles.section} aria-labelledby="case-related">
      <div className={styles.shell}><h2 id="case-related">Muita projekteja.</h2><div className={styles.caseGrid}>
        {related.map(item => <CaseCard key={item.slug} record={item}/>)}
      </div></div>
    </section>}
    <ContactCTA/>
  </>;
}
