/** Read-only checks: no lead submission, no production access. */
export async function checkPartnership({ client, evaluate, assert, sleep, writeFile, screenshotDir, base, construction = false }) {
  const results = [];
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await client.send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
    await client.send('Page.navigate', { url: base + (construction ? '/rakennusalan-markkinointi' : '/markkinointikumppanuus') });
    let ready = false;
    for (let attempt = 0; attempt < 100; attempt++) {
      ready = await evaluate(client, 'document.readyState === "complete" && !!document.querySelector(".ghMenuTrigger:not([hidden])")');
      if (ready) break;
      await sleep(100);
    }
    assert(ready, `${construction ? 'Construction' : 'Partnership'} ${width}: page did not hydrate`);
    await evaluate(client, 'document.fonts.ready');
    const state = await evaluate(client, `(() => {
      const main = document.querySelector('main');
      const form = main?.querySelector('form');
      return {
        h1: main?.querySelectorAll('h1').length,
        canonical: document.querySelector('link[rel="canonical"]')?.href,
        // CSS text-transform changes innerText; verify source copy independently.
        text: main?.textContent?.replace(/\\s+/g, ' ').trim(),
        width: document.documentElement.scrollWidth,
        form: form?.getAttribute('action'),
        context: form?.querySelector('[name="inquiryContext"]')?.value,
        explicitService: !!form?.querySelector('select[name="service"][required]'),
        submit: form?.querySelector('button[type="submit"]')?.textContent,
        anchors: [...(main?.querySelectorAll('a[href^="#"]') || [])].every(a => document.getElementById(a.hash.slice(1))),
      };
    })()`);
    assert(state.h1 === 1 && state.width <= width + 1 && state.anchors, `${construction ? 'Construction' : 'Partnership'} ${width}: structure/overflow/anchor failure`);
    assert(state.canonical === 'https://ghoulhouse.fi' + (construction ? '/rakennusalan-markkinointi' : '/markkinointikumppanuus'), `${construction ? 'Construction' : 'Partnership'} ${width}: canonical missing`);
    for (const phrase of construction ? ['kolme konkreettista kehityskohdetta', 'Google-näkyvyys ja paikallinen SEO', 'LVI-yritykset', 'Sähköyritykset'] : ['750 €', '2 250 € + alv', '8 alkuperäistä sisältökokonaisuutta', 'Sopimus ei jatku automaattisesti.', 'Tiettyä hakusijoitusta tai liidimäärää ei taata.']) {
      assert(state.text.includes(phrase), `${construction ? 'Construction' : 'Partnership'} ${width}: missing retained offer ${phrase}`);
    }
    assert(state.form === '/api/leads' && state.context === (construction ? 'construction-marketing' : 'marketing-partnership') && state.explicitService && state.submit.includes('Lähetä kartoituspyyntö'), `${construction ? 'Construction' : 'Partnership'} ${width}: form context changed`);
    const shot = await client.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    await writeFile(`${screenshotDir}/${construction ? 'construction' : 'partnership'}-${width}.png`, Buffer.from(shot.data, 'base64'));
    results.push({ width, status: 'PASS' });
  }
  console.log(`${construction ? 'Construction' : 'Partnership'} QA PASS: content, canonical, explicit inquiry context and six viewports; no lead submitted.`);
  return results;
}
