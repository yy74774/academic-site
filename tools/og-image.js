// Renders the 1200x630 link-preview card (assets/og-image.png) from the site's own stylesheet and fonts.
// Usage, from the repository root: node tools/og-image.js . assets/og-image.png
// The sentence on the card is written below (card__lede): change it here when the research focus changes,
// then give og:image in index.html a new ?v= so that Cloudflare and social platforms fetch the new picture.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const [root, out] = process.argv.slice(2);
if (!root || !out) { console.error('Usage: node tools/og-image.js <siteRoot> <output.png>'); process.exit(2); }
const MIME = { '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0]);
  fs.readFile(path.join(root, path.normalize(p)), (err, buf) => {
    if (err) { res.writeHead(404).end('404'); return; }
    res.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }).end(buf);
  });
});
const card = (base) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><base href="${base}">
<link rel="stylesheet" href="styles.css">
<style>
  html, body { width: 1200px; height: 630px; overflow: hidden; background: #fff; }
  .card { display: grid; grid-template-columns: minmax(0, 1fr) 288px; height: 630px; }
  .card__text { padding: 92px 48px 0 88px; }
  .card__name { font-family: var(--font-name); font-size: 108px; font-weight: 500; line-height: 1; letter-spacing: -0.012em; white-space: nowrap; }
  .card__name span { margin-left: 0.14em; color: var(--ink-soft); font-size: 0.4em; font-weight: 400; letter-spacing: 0.04em; }
  .card__text { display: flex; flex-direction: column; height: 630px; }
  .card__lede { max-width: 720px; margin-top: 58px; font-family: var(--font-display); font-size: 40px; line-height: 1.34; text-wrap: balance; }
  .card__site { margin-top: auto; padding-bottom: 64px; color: var(--ink-soft); font-size: 26px; font-weight: 500; }
  .card .column__core { --depth: 620; height: 630px; outline: 0; border-left: 2px solid var(--ink); }
  .card .stratum { background-size: 64px 36px; }
  .card .stratum--cox { background-size: 56px 20px; }
  .card .column__shaft { left: 30%; width: 4px; }
  .card .column__drift { left: 30%; width: 36%; height: 4px; top: calc(490 / var(--depth) * 100% - 4px); }
  .card .column__heat { left: 66%; top: calc(490 / var(--depth) * 100% - 2px); width: 24px; height: 24px; margin: -12px 0 0 -6px; box-shadow: 0 0 0 4px rgba(255,255,255,.9); }
  .card .column__heat::before { inset: -18px; border-width: 2px; }
  .card .column__heat::after { inset: -34px; border-width: 2px; }
</style></head><body>
<div class="card">
  <div class="card__text">
    <p class="card__name">Junfeng Ren</p>
    <p class="card__lede">Cement interfaces in CO<sub>2</sub> injection wells, after a PhD on claystone for radioactive waste disposal</p>
    <p class="card__site">rjfgo.com</p>
  </div>
  <div class="column__core">
    <span class="stratum stratum--tithonian" style="--from: 0; --to: 25"></span>
    <span class="stratum stratum--kimmeridgian" style="--from: 25; --to: 135"></span>
    <span class="stratum stratum--oxfordian" style="--from: 135; --to: 420"></span>
    <span class="stratum stratum--cox" style="--from: 420; --to: 550"></span>
    <span class="stratum stratum--dogger" style="--from: 550; --to: 620"></span>
    <span class="column__shaft"></span><span class="column__drift"></span><span class="column__heat"></span>
  </div>
</div></body></html>`;
(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await page.goto(base + 'styles.css');           // same origin, so the fonts load without CORS trouble
  await page.setContent(card(base), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: out });
  await browser.close(); server.close();
  console.log('wrote', out, fs.statSync(out).size, 'bytes');
})().catch((e) => { console.error(e); server.close(); process.exit(1); });
