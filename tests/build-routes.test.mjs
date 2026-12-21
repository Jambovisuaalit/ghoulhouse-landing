import test from 'node:test';
import assert from 'node:assert/strict';
import { checkBuildRoutes } from '../scripts/check-build-routes.mjs';

const complete = Object.fromEntries([
  '/page', '/tietosuoja/page', '/kiitos/page', '/joulukampanja/page', '/markkinointikumppanuus/page', '/rakennusalan-markkinointi/page',
  '/robots.txt/route', '/sitemap.xml/route', '/api/qa-version/route',
  '/api/leads/route', '/api/health/lead-storage/route',
].map(route => [route, `${route}.js`]));

test('build gate accepts the shared website and lead API build', () => {
  assert.doesNotThrow(() => checkBuildRoutes(complete));
});

test('build gate rejects the campaign-only regression and any missing critical route', () => {
  assert.throws(() => checkBuildRoutes({ '/joulukampanja/route': 'campaign.js' }), /missing required route/);
  for (const route of Object.keys(complete)) {
    const incomplete = { ...complete };
    delete incomplete[route];
    assert.throws(() => checkBuildRoutes(incomplete), /missing required route/);
  }
});
