import { createElement } from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { loadTs } from './helpers/load-ts.mjs';
import { getInquiryCta } from '../src/data/site-navigation.ts';

test('construction landing renders four services, one H1, assessment promises and working anchors', () => {
  const { default: Page, metadata } = loadTs('src/app/rakennusalan-markkinointi/page.tsx', {
    './page.module.css': new Proxy({}, { get: (_t, key) => key }),
    '@/components/LeadForm': () => null,
    'next/link': ({ href, children, ...props }) => createElement('a', { href, ...props }, children),
  });
  const html = renderToStaticMarkup(Page());
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  assert.equal(metadata.alternates.canonical, '/rakennusalan-markkinointi');
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${id}"`), id);
  for (const href of ['/markkinointikumppanuus', '/some-sisallontuotanto', '/verkkosivut-yritykselle', '/?service=seo#yhteys']) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
  assert.equal((html.match(/kolme konkreettista kehityskohdetta/g) || []).length, 2);
  assert.match(html, /EI ASIAKASREFERENSSI/);
  assert.doesNotMatch(html, /8.–31.12|750 €|asiakastyytyväisyys|konversiofunneli|omnichannel/i);
  assert.equal(getInquiryCta('/rakennusalan-markkinointi').href, '#yhteys');
});
