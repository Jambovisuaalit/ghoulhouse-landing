import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('Studio shell is isolated from common navigation and tracking', () => {
  assert.match(read('src/components/SiteChrome.tsx'), /pathname\.startsWith\('\/studio\/'\)/);
  assert.match(read('src/components/NonStudioOnly.tsx'), /startsWith\('\/studio\/'\)/);
  assert.match(read('src/app/layout.tsx'), /<NonStudioOnly><GoogleAnalytics/);
  const shell=read('src/app/studio/layout.tsx');
  assert.match(shell, /id="studio-main"/);
  assert.match(shell, /index: false, follow: false/);
  assert.doesNotMatch(shell, /ghoulhouse-logo|FunnelAnalytics|GoogleAnalytics|WhatsApp/);
});

test('all P1-P3 navigation routes exist and contact is inert', () => {
  for(const path of ['page.tsx','services/page.tsx','about/page.tsx','contact/page.tsx']){
    assert.ok(existsSync(new URL('../src/app/studio/'+path,import.meta.url)));
    const text=read('src/app/studio/'+path);
    assert.doesNotMatch(text, /<form\b|mailto:|https:\/\/wa\.me|\/api\/leads|\.supabase\.co/);
  }
  assert.match(read('src/app/studio/contact/page.tsx'),/Lomake ei ole käytössä/);
});

test('branch Preview is static-only and cannot schedule or permit form actions', () => {
  const config=JSON.parse(read('vercel.json'));
  assert.equal(config.framework,null);
  assert.equal(config.outputDirectory,'studio-preview-dist');
  assert.equal(config.crons,undefined);
  assert.equal(config.functions,undefined);
  assert.match(JSON.stringify(config.headers), /form-action 'none'/);
  assert.match(JSON.stringify(config.headers), /noindex/);
  const builder=read('scripts/build-studio-preview.mjs');
  assert.match(builder,/VERCEL_ENV !== 'preview'/);
  assert.match(builder,/explicit environment allowlist/i);
  assert.match(builder,/Executable or API route in export/);
});

test('master palette and reduced motion are scoped to Studio', () => {
  const css=read('src/app/studio/studio.module.css');
  for(const color of ['#111111','#C9282D','#F7F4EF','#E6DFD5','#FFFFFF'])assert.ok(css.includes(color));
  assert.match(css,/prefers-reduced-motion:reduce/);
  assert.match(read('src/components/studio/StudioHeader.tsx'),/showModal\(\)/);
});
