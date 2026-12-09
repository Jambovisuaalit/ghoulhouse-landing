import assert from 'node:assert/strict';

const base = process.env.QA_BASE_URL || 'http://127.0.0.1:3000';
for (const path of ['/', '/rakennusyrityksille', '/joulukampanja', '/robots.txt', '/sitemap.xml']) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, `${path} must remain reachable`);
  if (!path.endsWith('.txt') && !path.endsWith('.xml')) {
    assert.match(await response.text(), /<h1[ >]/, `${path} must render its page content`);
  }
}
const campaign = await (await fetch(new URL('/joulukampanja', base))).text();
assert.match(campaign, /rel="canonical" href="https:\/\/ghoulhouse.fi\/joulukampanja"/);
assert.equal((campaign.match(/<h1[ >]/g) || []).length, 1);
assert.match(campaign, /href="mailto:hanna@ghoulhouse.fi\?subject=/);
assert.match(campaign, /href="\/some-12"/);
for (const [, anchor] of campaign.matchAll(/href="#([^"\s]+)"/g)) {
  assert.ok(campaign.includes(`id="${anchor}"`), `Campaign anchor #${anchor} must resolve`);
}
console.log('Campaign QA PASS: site and campaign coexist, canonical, inquiry email and anchors resolve. No lead submitted.');
