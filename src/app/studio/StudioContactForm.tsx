'use client';

import { useState, useRef, type FormEvent } from 'react';
import { isStudioReceipt } from '@/lib/studio-preview';
import styles from './studio.module.css';

type Result = 'preview' | 'received' | 'error' | null;
export default function StudioContactForm({ preview }: { preview: boolean }) {
  const [result, setResult] = useState<Result>(null);
  const [pending, setPending] = useState(false);
  const running = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (running.current) return;
    const form = event.currentTarget;
    running.current = true;
    setPending(true);
    setResult(null);
    try {
      const response = await fetch('/api/studio/leads', { method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        cache: 'no-store', signal: AbortSignal.timeout(12_000) });
      const value: { ok?: boolean; status?: string; sent?: boolean; stored?: boolean; receipt?: unknown } = await response.json();
      if (preview && response.status === 202 && value.ok === true && value.status === 'preview' &&
          value.sent === false && value.stored === false) {
        setResult('preview');
      } else if (!preview && response.status === 201 && value.ok === true && value.status === 'received' &&
          isStudioReceipt(value.receipt)) {
        setResult('received');
        form.reset();
      } else setResult('error');
    } catch {
      setResult('error');
    } finally {
      running.current = false;
      setPending(false);
    }
  }

  return (
    <form action="/api/studio/leads" method="post" className={styles.form} onSubmit={submit} aria-busy={pending}>
      <label htmlFor="studio-service">Mistä olet kiinnostunut? *</label>
      <select id="studio-service" name="service" required defaultValue="">
        <option value="" disabled>Valitse palvelu</option>
        <option value="social">Studio Core / sisällöt ja brändi</option>
        <option value="websites">Verkkosivustot</option>
        <option value="seo">Verkkosivujen näkyvyys / SEO</option>
      </select>
      <label htmlFor="studio-company">Yritys *</label>
      <input id="studio-company" name="company" required maxLength={120} autoComplete="organization"/>
      <label htmlFor="studio-name">Nimi *</label>
      <input id="studio-name" name="name" required maxLength={120} autoComplete="name"/>
      <label htmlFor="studio-email">Sähköposti *</label>
      <input id="studio-email" name="email" type="email" required maxLength={254} autoComplete="email"/>
      <label htmlFor="studio-profile">Verkkosivu (valinnainen; SEO-arviossa pakollinen)</label>
      <input id="studio-profile" name="profile" maxLength={300} autoComplete="url"/>
      <label htmlFor="studio-message">Kerro projektistasi (valinnainen)</label>
      <textarea id="studio-message" name="message" rows={5} maxLength={1200}/>
      <div className={styles.trap} aria-hidden="true"><label htmlFor="studio-fax">Jätä tyhjäksi</label><input id="studio-fax" name="fax" tabIndex={-1} autoComplete="off"/></div>
      {preview
        ? <p>Tähdellä merkityt kentät ovat pakollisia. Käytä vain synteettisiä testitietoja. Lomake ei lähetä tai tallenna viestiä.</p>
        : <p>Tähdellä merkityt kentät ovat pakollisia. Käsittelemme tiedot yhteydenottopyyntösi hoitamiseksi. <a href="/tietosuoja">Tietosuoja</a>.</p>}
      <button type="submit" className={styles.cta} disabled={pending}>{pending ? 'Tarkistetaan…' : preview ? 'Testaa yhteydenottolomake' : 'Lähetä yhteydenottopyyntö'}</button>
      {result === 'preview' && <p role="status" className={styles.status}>Testi valmis. Tietoja ei lähetetty eikä tallennettu.</p>}
      {result === 'received' && <p role="status" className={styles.status}>Kiitos! Yhteydenottopyyntösi vastaanotto on vahvistettu.</p>}
      {result === 'error' && <p role="alert" className={styles.status}>Vastaanottoa ei vahvistettu. Tarkista tiedot tai yritä myöhemmin.</p>}
    </form>
  );
}
