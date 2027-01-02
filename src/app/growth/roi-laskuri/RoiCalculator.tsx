'use client';

import { useMemo, useState } from 'react';
import styles from '../growth.module.css';

const number = new Intl.NumberFormat('fi-FI', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

export default function RoiCalculator() {
  const [packageMonthly, setPackageMonthly] = useState(1500);
  const [months, setMonths] = useState(12);
  const [acquisitionCost, setAcquisitionCost] = useState(0);
  const [wonCustomers, setWonCustomers] = useState(0);
  const [customerContribution, setCustomerContribution] = useState(0);

  const result = useMemo(() => {
    const serviceCost = packageMonthly * months;
    const contribution = wonCustomers * customerContribution;
    const totalCost = serviceCost + acquisitionCost;
    const roi = totalCost > 0 ? ((contribution - totalCost) / totalCost) * 100 : 0;
    const breakEven = customerContribution > 0
      ? Math.ceil(totalCost / customerContribution)
      : null;
    return { serviceCost, contribution, totalCost, roi, breakEven };
  }, [packageMonthly, months, acquisitionCost, wonCustomers, customerContribution]);

  return (
    <div className={styles.calculator}>
      <div className={styles.controls}>
        <label className={styles.field}>Palvelun kuukausihinta
          <select value={packageMonthly} onChange={(event) => setPackageMonthly(Number(event.target.value))}>
            <option value={1500}>Growth Pilot — 1 500 €</option>
            <option value={2490}>Studio + Growth — 2 490 €</option>
          </select>
        </label>
        <label className={styles.field}>Jakso kuukausina
          <input type="number" min={1} max={36} value={months} onChange={(event) => setMonths(Math.max(1, Math.min(36, Number(event.target.value) || 1)))} />
        </label>
        <label className={styles.field}>Lisähankintakustannukset
          <input type="number" min={0} value={acquisitionCost} onChange={(event) => setAcquisitionCost(Math.max(0, Number(event.target.value) || 0))} />
        </label>
        <label className={styles.field}>Voitetut asiakkaat
          <input type="number" min={0} value={wonCustomers} onChange={(event) => setWonCustomers(Math.max(0, Number(event.target.value) || 0))} />
        </label>
        <label className={`${styles.field} ${styles.full}`}>Kate per voitetty asiakas
          <input type="number" min={0} value={customerContribution} onChange={(event) => setCustomerContribution(Math.max(0, Number(event.target.value) || 0))} />
        </label>
      </div>
      <aside className={styles.result} aria-live="polite">
        <p className={styles.kicker}>Laskelman tulos</p>
        <dl>
          <div><dt>Palvelukustannus</dt><dd>{number.format(result.serviceCost)}</dd></div>
          <div><dt>Lisäkustannukset</dt><dd>{number.format(acquisitionCost)}</dd></div>
          <div><dt>Kate yhteensä</dt><dd>{number.format(result.contribution)}</dd></div>
          <div><dt>Kokonaiskustannus</dt><dd>{number.format(result.totalCost)}</dd></div>
          <div><dt>ROI</dt><dd>{Number.isFinite(result.roi) ? `${result.roi.toFixed(1)} %` : '—'}</dd></div>
          <div><dt>Täsmälleen katteen kannalta</dt><dd>{result.breakEven ? `${result.breakEven} asiakasta` : 'Syötä kate'}</dd></div>
        </dl>
      </aside>
      <p className={`${styles.note} ${styles.full}`} style={{ gridColumn: '1/-1' }}>
        Havainnollistava laskelma, ei ennuste tai takuu. ROI = (kate − kokonaiskustannus) / kokonaiskustannus × 100. Syöttäkentät ovat laskelman omia oletuksia; kate on asiakaskohtainen myyntikate, ei liikevaihto.
      </p>
    </div>
  );
}
