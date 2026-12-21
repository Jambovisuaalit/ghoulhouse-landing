import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { loadTs } from './helpers/load-ts.mjs';
import { getInquiryCta } from '../src/data/site-navigation.ts';

const text = html => html.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]*>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

test('partnership preserves current production offer and contact copy, separately from December campaign', () => {
  const { default: Page, metadata } = loadTs('src/app/markkinointikumppanuus/page.tsx', {
    './page.module.css': { page: 'partnership' },
    '@/components/LeadForm': () => null,
  });
  const html = renderToStaticMarkup(Page());
  const original = readFileSync(new URL('./fixtures/marketing-partnership.html', import.meta.url), 'utf8');
  const retained = html.replace(/<section[^>]*data-content-expansion="true"[\s\S]*?<\/section>/g, '');
  assert.ok(text(retained).includes(text(original)), 'All original pre-form offer/contact text must be retained in order');
  for (const target of ['tyonjako', 'ensimmaiset-90-paivaa']) assert.ok(html.includes(`id="${target}"`));
  assert.match(text(html), /Havainnollistava esimerkki, ei asiakasreferenssi/);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  assert.equal(metadata.alternates.canonical, '/markkinointikumppanuus');
  for (const target of ['yhteys', 'paketti']) assert.ok(html.includes(`id="${target}"`));
  assert.match(html, /mailto:hello@ghoulhouse.fi/);
  assert.match(html, /tel:\+358458767881/);
  assert.doesNotMatch(html, /action="\/api\/lead"|contact.js|analytics.js/);
  assert.equal(getInquiryCta('/markkinointikumppanuus').href, '#yhteys');
  assert.equal(getInquiryCta('/markkinointikumppanuus').priceHref, '#paketti');
});

test('partnership form keeps explicit service choice without SOME 12 purchase wording', () => {
  const { default: Form } = loadTs('src/components/LeadForm.tsx', {
    react: { useState: value => [value, () => {}], useRef: value => ({ current: value }) },
  });
  const html = renderToStaticMarkup(Form({ mode: 'proposal', inquiryContext: 'marketing-partnership' }));
  assert.match(html, /action="\/api\/leads"/);
  assert.match(html, /name="inquiryContext" value="marketing-partnership"/);
  assert.match(html, /name="service"[^>]*required/);
  assert.match(html, /Lähetä kartoituspyyntö/);
  assert.doesNotMatch(html, /SOME 12|sisältöesimerk/);
});
