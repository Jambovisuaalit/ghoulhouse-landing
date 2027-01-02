import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);

async function read(path) {
  return readFile(new URL(path, root), 'utf8');
}

test('Growth release candidate exposes the nine requested route files', async () => {
  const paths = [
    'src/app/growth/page.tsx',
    'src/app/growth/toimintamalli/page.tsx',
    'src/app/growth/palvelut/page.tsx',
    'src/app/growth/hinnoittelu/page.tsx',
    'src/app/growth/roi-laskuri/page.tsx',
    'src/app/growth/raportointi/page.tsx',
    'src/app/growth/kartoitus/page.tsx',
    'src/app/growth/tietosuoja/page.tsx',
    'src/app/growth/kiitos/page.tsx',
  ];
  await Promise.all(paths.map((path) => read(path)));
});

test('Growth commercial prices use the owner-selected net prices', async () => {
  const pricing = await read('src/app/growth/hinnoittelu/page.tsx');
  assert.match(pricing, /1 500 €/);
  assert.match(pricing, /2 490 €/);
  assert.doesNotMatch(pricing, /750 €/);
});

test('Growth host routing is isolated and index-blocked', async () => {
  const middleware = await read('src/middleware.ts');
  assert.match(middleware, /growth\.ghoulhouse\.fi/);
  assert.match(middleware, /noindex, nofollow/);
  assert.match(middleware, /\/growth\/kartoitus/);
});

test('Growth intake remains a mock in Preview and requires explicit production opt-in', async () => {
  const intake = await read('src/app/api/growth-intake/route.ts');
  assert.match(intake, /GROWTH_INTAKE_MODE === 'production'/);
  assert.match(intake, /preview-mock/);
  assert.match(intake, /idempotency-key/);
});
