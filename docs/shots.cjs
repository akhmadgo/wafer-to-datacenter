// Retakes the pictures in the readme.
const { serve } = require('../tools/serve.cjs'), { launch } = require('../tools/chrome.cjs'), wait = ms => new Promise(r => setTimeout(r, ms));
const shots = [['wafer', .4], ['die', .42], ['package', .3], ['board', 1], ['tray', .4], ['mount', .45], ['rack', 1], ['row', 1], ['run', 1]];
(async () => {
  const s = await serve(0), b = await launch(), p = await b.newPage(); await p.setViewport({ width: 1200, height: 860, deviceScaleFactor: 1.25 });
  await p.goto(`http://127.0.0.1:${s.address().port}/#wafer`, { waitUntil: 'load' });
  await p.addStyleTag({ content: 'body{grid-template:minmax(0,1fr)/minmax(0,1fr)!important}aside,nav,h1{display:none!important}#bar{visibility:hidden}' });
  for (const [id, t] of shots) { await p.evaluate(i => { location.hash = i }, id); await wait(2100); if (id !== 'run') await p.$eval('#t', (e, v) => { e.value = v * 1000; e.dispatchEvent(new Event('input')) }, t); await wait(3200); await p.screenshot({ path: `${__dirname}/${id}.jpg`, type: 'jpeg', quality: 84 }); console.log(id) }
  await b.close(); s.close()
})();
