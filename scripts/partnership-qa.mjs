/** Read-only checks: no lead submission, no production access. */
export async function checkPartnership({ client, evaluate, assert, sleep, writeFile, screenshotDir, base }) {
  const results = [];
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await client.send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
    await client.send('Page.navigate', { url: base + '/markkinointikumppanuus' });
    let ready = false;
    for (let attempt = 0; attempt < 100; attempt++) {
      ready = await evaluate(client, 'document.readyState === "complete" && !!document.querySelector(".ghMenuTrigger:not([hidden])")');
      if (ready) break;
      await sleep(100);
    }
    assert(ready, `Partnership ${width}: page did not hydrate`);
    await evaluate(client, 'document.fonts.ready');
    const state = await evaluate(client, `(() => {
      const main = document.querySelector('main');
      const form = main?.querySelector('form');
      return {
        h1: main?.querySelectorAll('h1').length,
        canonical: document.querySelector('link[rel="canonical"]')?.href,
        text: main?.innerText,
        width: document.documentElement.scrollWidth,
        form: form?.getAttribute('action'),
        context: form?.querySelector('[name="inquiryContext"]')?.value,
        explicitService: !!form?.querySelector('select[name="service"][required]'),
        submit: form?.querySelector('button[type="submit"]')?.textContent,
        anchors: [...(main?.querySelectorAll('a[href^="#"]') || [])].every(a => document.getElementById(a.hash.slice(1))),
      };
    })()`);
    assert(state.h1 === 1 && state.width <= width + 1 && state.anchors, `Partnership ${width}: structure/overflow/anchor failure`);
    assert(state.canonical === 'https://ghoulhouse.fi/markkinointikumppanuus', `Partnership ${width}: canonical missing`);
    for (const phrase of ['750 €', '2 250 € + alv', '8 alkuperäistä sisältökokonaisuutta', 'Sopimus ei jatku automaattisesti.', 'Tiettyä hakusijoitusta tai liidimäärää ei taata.']) {
      assert(state.text.includes(phrase), `Partnership ${width}: missing retained offer ${phrase}`);
    }
    assert(state.form === '/api/leads' && state.context === 'marketing-partnership' && state.explicitService && state.submit.includes('Lähetä kartoituspyyntö'), `Partnership ${width}: form context changed`);
    const shot = await client.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    await writeFile(`${screenshotDir}/partnership-${width}.png`, Buffer.from(shot.data, 'base64'));
    results.push({ width, status: 'PASS' });
  }
  console.log('Partnership QA PASS: retained offer, canonical, explicit inquiry context and six viewports; no lead submitted.');
  return results;
}
