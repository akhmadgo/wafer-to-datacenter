// Opens every stage in Chrome and checks that it draws, explains its parts and responds to clicks.
const assert = require('assert'), { serve } = require('../tools/serve.cjs'), { launch } = require('../tools/chrome.cjs');
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const s = await serve(0), url = `http://127.0.0.1:${s.address().port}/`, b = await launch();
  try {
    const p = await b.newPage(), errors = []; p.on('pageerror', e => errors.push(e.message)); p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(url) && !r.url().endsWith('favicon.ico')) errors.push(r.status() + ' ' + r.url()) });
    await p.setViewport({ width: 1280, height: 800 }); await p.goto(url, { waitUntil: 'load' });
    const ids = await p.evaluate('STAGES.map(d => d.id)'); assert.equal(ids.length, 10);
    for (const id of ids) {
      await p.evaluate(i => { location.hash = i }, id); await wait(900);
      const d = await p.evaluate(i => { const d = STAGES.find(x => x.id === i); return { want: Object.keys(d.parts), got: [...document.querySelectorAll('#parts button')].map(x => x.textContent), title: document.getElementById('ti').textContent, right: d.title, empty: [...document.querySelectorAll('#parts p')].filter(x => x.textContent.length < 30).length } }, id);
      assert.equal(d.title, d.right); assert.deepEqual(d.got.slice().sort(), d.want.slice().sort(), id + ': parts and words differ'); assert.equal(d.empty, 0);
      console.log('ok', id, d.got.length, 'parts')
    }
    await p.evaluate(() => { location.hash = 'package' }); await wait(1200);
    await p.click('#parts li:nth-child(4) button'); assert.equal(await p.$eval('#parts li:nth-child(4) p', e => e.hidden), false);
    await p.click('#next'); await wait(400); assert.equal(await p.evaluate('location.hash'), '#board');
    await p.evaluate(() => { location.hash = 'run' }); await wait(1200); await p.click('[data-k=hot]'); assert.equal(await p.$eval('[data-k=hot]', e => e.getAttribute('aria-pressed')), 'false');
    await p.setViewport({ width: 390, height: 800 }); await wait(500); assert.ok(await p.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'phone: page scrolls sideways');
    assert.deepEqual(errors, []); console.log('ok clicks, flows and phone size')
  } finally { await b.close(); s.close() }
})().catch(e => { console.error(e); process.exit(1) });
