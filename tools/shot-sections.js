// One screenshot per page section of the local files, after the intro animation, so each can be read at full size.
// Usage: node tools/shot-sections.js <siteRoot> <outDir> <label> [lang=en] [viewport=desktop] [scale=1] [selectors=comma list]
//   node tools/shot-sections.js . /tmp/shots draft zh mobile 2
// lang: en, fr, zh. viewport: desktop, laptop, tablet, mobile, small. selectors: for instance .hero,#research
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const [root, outDir, label, lang = 'en', vp = 'desktop', scale = '1', only = ''] = process.argv.slice(2);
if (!root || !outDir || !label) { console.error('Usage: node tools/shot-sections.js <siteRoot> <outDir> <label> [lang] [viewport] [scale] [selectors]'); process.exit(2); }
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.txt': 'text/plain' };
const VIEWPORTS = { desktop: { width: 1440, height: 900 }, laptop: { width: 1180, height: 760 }, tablet: { width: 820, height: 1100 }, mobile: { width: 390, height: 844 }, small: { width: 320, height: 640 } };
const SECTIONS = only ? only.split(',') : ['.hero', '#about', '#news', '#research', '#publications', '#education', '#contact', '.site-footer'];

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  fs.readFile(path.join(root, path.normalize(p)), (err, buf) => {
    if (err) { res.writeHead(404).end('404'); return; }
    res.writeHead(200, { 'content-type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream' }).end(buf);
  });
});

(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const mobile = vp === 'mobile' || vp === 'small';
  const ctx = await browser.newContext({ viewport: VIEWPORTS[vp], deviceScaleFactor: Number(scale), isMobile: mobile, hasTouch: mobile });
  await ctx.addInitScript((l) => { try { localStorage.setItem('academic-site-language', l); } catch (e) {} }, lang);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('pageerror:', e.message));
  page.on('console', (m) => { if (m.type() === 'error') console.log('console error:', m.text()); });
  await page.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(3600);
  for (const selector of SECTIONS) {
    const name = selector.replace(/[^a-z0-9]+/gi, '') || 'section';
    const file = path.join(outDir, `${label}-${vp}-${lang}-${name}.png`);
    await page.locator(selector).first().screenshot({ path: file });
    console.log(file);
  }
  await browser.close();
  server.close();
})().catch((e) => { console.error(e); server.close(); process.exit(1); });
