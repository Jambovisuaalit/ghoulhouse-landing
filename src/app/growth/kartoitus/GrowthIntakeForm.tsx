'use client';

import { FormEvent, useRef, useState } from 'react';
import styles from '../growth.module.css';

type Errors = Record<string, string>;

export default function GrowthIntakeForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const inFlight = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setSubmitting(true);
    setErrors({});
    setError('');

    try {
      const body = Object.fromEntries(new FormData(event.currentTarget).entries());
      const response = await fetch('/api/growth-intake', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'idempotency-key': crypto.randomUUID() },
        body: JSON.stringify(body),
      });
      if (response.ok) {
        window.location.assign('/growth/kiitos');
        return;
      }
      const payload = await response.json().catch(() => ({}));
      setErrors(payload.errors || {});
      setError(payload.code === 'rate_limited'
        ? 'Liian monta pyyntöä lyhyessä ajassa. Yritä myöhemmin uudelleen.'
        : 'Pyynnön vastaanotto ei onnistunut. Yritä uudelleen.');
    } catch {
      setError('Yhteys katkesi. Yritä uudelleen.');
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <input type="hidden" name="intent" value="growth" />
      <label className={styles.field}>Yritys *
        <input name="company" required maxLength={120} autoComplete="organization" aria-invalid={Boolean(errors.company)} />
      </label>
      <label className={styles.field}>Nimi *
        <input name="name" required maxLength={120} autoComplete="name" aria-invalid={Boolean(errors.name)} />
      </label>
      <label className={styles.field}>Työsähköposti *
        <input name="email" type="email" required maxLength={254} autoComplete="email" aria-invalid={Boolean(errors.email)} />
      </label>
      <label className={styles.field}>Puhelin
        <input name="phone" maxLength={40} autoComplete="tel" />
      </label>
      <label className={styles.field}>Verkkosivu
        <input name="website" maxLength={300} inputMode="url" />
      </label>
      <label className={styles.field}>Kiinnostava palvelu *
        <select name="service" required defaultValue="" aria-invalid={Boolean(errors.service)}>
          <option value="" disabled>Valitse</option>
          <option value="growth-pilot">Growth Pilot</option>
          <option value="studio-growth">Studio + Growth</option>
        </select>
      </label>
      <label className={`${styles.field} ${styles.full}`}>Mitä haluat parantaa?
        <textarea name="message" maxLength={1200} />
      </label>
      <label className={`${styles.field} ${styles.full}`}>Tietosuojan hyväksyntä *
        <span><input name="privacy" type="checkbox" required /> Olen lukenut tietosuojaselosteen ja hyväksyn tietojen käytön yhteydenoton käsittelyyn.</span>
      </label>
      <input className={styles.trap} name="fax" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {Object.entries(errors).map(([field, message]) => <p className={`${styles.error} ${styles.full}`} key={field}>{message}</p>)}
      {error && <p className={`${styles.error} ${styles.full}`} role="alert">{error}</p>}
      <button className={`${styles.button} ${styles.buttonSignal} ${styles.full}`} type="submit" disabled={submitting}>
        {submitting ? 'Lähetetään…' : 'Pyydä maksuton kartoitus'}
      </button>
    </form>
  );
}
