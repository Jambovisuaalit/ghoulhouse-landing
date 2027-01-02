import type { ReactNode } from 'react';
import { processSteps, services } from '@/data/studio/content';
import styles from '@/app/studio/studio.module.css';

export function Arrow() { return <span aria-hidden="true" className={styles.arrow}>↗</span>; }

export function DirectionalCTA({ href = '/studio/contact', children = 'Maksuton markkinointikartoitus', secondary = false }: { href?: string; children?: ReactNode; secondary?: boolean }) {
  return <a className={secondary ? styles.secondary : styles.cta} href={href}>{children}<Arrow /></a>;
}

export function PageIntro({ label, title, text }: { label: string; title: string; text: string }) {
  return <section className={styles.pageIntro}>
    <div className={styles.shell}>
      <p className={styles.label}>{label}</p>
      <h1 className={styles.display}>{title}</h1>
      <p className={styles.lead}>{text}</p>
    </div>
  </section>;
}

export function ServiceList() {
  return <section className={styles.section} aria-labelledby="studio-services">
    <div className={styles.shell}>
      <div className={styles.sectionHead}><h2 id="studio-services">Mitä teemme.</h2><p>Kolme tapaa tehdä yrityksesi viestistä selkeämpi.</p></div>
      <div className={styles.serviceGrid}>
        {services.map(service => <article key={service.id} className={styles.serviceCard}>
          <h3>{service.title}</h3><p>{service.brief}</p>
          <a className={styles.textLink} href={'/studio/services#' + service.id}>Tutustu palveluun <Arrow/></a>
        </article>)}
      </div>
    </div>
  </section>;
}

export function Process() {
  return <section className={styles.section + ' ' + styles.bone} aria-labelledby="studio-process">
    <div className={styles.shell + ' ' + styles.processGrid}>
      <div><h2 id="studio-process">Ideasta valmiiksi.</h2><p className={styles.lead}>Sovimme tavoitteesta ensin. Sitten keskitymme toteutukseen.</p></div>
      <ol className={styles.steps}>
        {processSteps.map((step, index) => <li key={step.title}><span className={styles.stepNumber}>{String(index + 1).padStart(2, '0')}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}
      </ol>
    </div>
  </section>;
}

export function ContactCTA() {
  return <section className={styles.contactBand} aria-labelledby="studio-next-step">
    <div className={styles.shell + ' ' + styles.contactGrid}>
      <h2 id="studio-next-step">Hyvä työ pitää näkyä.</h2>
      <div><p>Aloitetaan siitä, mitä yrityksesi tarvitsee.</p><DirectionalCTA /></div>
    </div>
  </section>;
}
