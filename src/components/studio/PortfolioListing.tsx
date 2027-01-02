'use client';
import { useState } from 'react';
import { caseCategories, type CaseCategory } from '@/data/studio/case-categories';
import type { PublicCase } from '@/data/studio/cases';
import { CaseCard, PortfolioEmpty } from './CaseStudies';
import styles from '@/app/studio/studio.module.css';

export default function PortfolioListing({ records }: { records: PublicCase[] }) {
  const [selected, setSelected] = useState<CaseCategory | 'Kaikki'>('Kaikki');
  if (!records.length) return <PortfolioEmpty/>;
  const categories = ['Kaikki' as const, ...caseCategories.filter(category => records.some(record => record.category === category))];
  const visible = selected === 'Kaikki' ? records : records.filter(record => record.category === selected);
  return <>
    <div role="group" aria-label="Suodata projektit palvelun mukaan" className={styles.caseFilters}>
      {categories.map(category => <button key={category} type="button" aria-pressed={selected === category} onClick={() => setSelected(category)}>{category}</button>)}
    </div>
    <p className={styles.caseCount} role="status">{visible.length} {visible.length === 1 ? 'projekti' : 'projektia'}</p>
    <div className={styles.caseGrid}>{visible.map(record => <CaseCard record={record} key={record.slug}/>)}</div>
  </>;
}
