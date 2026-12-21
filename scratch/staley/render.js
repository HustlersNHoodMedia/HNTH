const { chromium } = require('playwright');
(async () => {
  const [,, html, out, w, h] = process.argv;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w || 1080, height: +h || 1260 }, deviceScaleFactor: 2 });
  await p.goto('file://' + require('path').resolve(html));
  await p.waitForTimeout(2500);
  console.log('title', await p.title());
  const m = await p.evaluate(() => { const t = document.querySelector('.titulo'); if (!t) return null;
    return { fs: t.style.fontSize, h: t.getBoundingClientRect().height, bottom: t.getBoundingClientRect().bottom }; });
  console.log('metrics', JSON.stringify(m));
  await p.screenshot({ path: out });
  await b.close();
})();
