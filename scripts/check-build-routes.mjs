import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// Inspect the emitted build, not only source files: a root app/ can silently
// shadow src/app/ while Next still reports a successful production build.
export function checkBuildRoutes(paths) {
  const required = [
    '/page', '/tietosuoja/page', '/kiitos/page', '/joulukampanja/page', '/markkinointikumppanuus/page', '/rakennusalan-markkinointi/page',
    '/robots.txt/route', '/sitemap.xml/route', '/api/qa-version/route',
    '/api/leads/route', '/api/health/lead-storage/route',
  ];
  for (const route of required) {
    assert.equal(typeof paths[route], 'string', `Build is missing required route: ${route}`);
  }
}

if (process.argv[1] === import.meta.filename) {
  const paths = JSON.parse(await readFile(new URL('../.next/server/app-paths-manifest.json', import.meta.url), 'utf8'));
  checkBuildRoutes(paths);
  console.log('Build route gate PASS: website, campaign, SEO and lead endpoints are emitted.');
}
