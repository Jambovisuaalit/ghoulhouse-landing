import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const { findPagesDir } = require('next/dist/lib/find-pages-dir');
const root = fileURLToPath(new URL('../', import.meta.url));

test('Next resolves the shared app containing both the site and December campaign', () => {
  const { appDir } = findPagesDir(root);
  assert.equal(appDir, join(root, 'src/app'));
  for (const route of ['page.tsx', 'layout.tsx', 'joulukampanja/page.tsx', 'api/leads/route.ts', 'robots.ts', 'sitemap.ts']) {
    assert.ok(existsSync(join(appDir, route)), `Active app must contain ${route}`);
  }
});
