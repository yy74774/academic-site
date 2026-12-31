// Loads a running copy of the site in a real browser, reports what each visitor profile gets
// (English, Chinese and French desktop browsers, an English phone), and saves 2x screenshots of the first screen.
// Usage: node tools/shot-live.js <url> <outDir>
//   node tools/shot-live.js https://rjfgo.com/ /tmp/live
const { chromium } = require('playwright');
const path = require('node:path');
const fs = require('node:fs');

const [url, outDir] = process.argv.slice(2);
if (!url || !outDir) { console.error('Usage: node tools/shot-live.js <url> <outDir>'); process.exit(2); }
const SHOTS = [
  ['desktop-en', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, locale: 'en-US' }],
  ['desktop-zh', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, locale: 'zh-CN' }],
  ['desktop-fr', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, locale: 'fr-FR' }],
  ['mobile-en', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'en-US' }],
];

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {});
  const problems = [];
  for (const [name, opts] of SHOTS) {
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error') problems.push(`[${name}] console: ${m.text()}`); });
    page.on('pageerror', (e) => problems.push(`[${name}] pageerror: ${e.message}`));
    page.on('requestfailed', (r) => problems.push(`[${name}] requestfailed: ${r.url()} ${r.failure()?.errorText}`));
    page.on('response', (r) => { if (r.status() >= 400) problems.push(`[${name}] HTTP ${r.status()}: ${r.url()}`); });
    const resp = await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(3400);
    const info = await page.evaluate(() => ({
      title: document.title,
      lang: document.documentElement.lang,
      name: document.querySelector('.hero__name')?.innerText.replace(/\s+/g, ' '),
      emailHref: document.querySelector('.contact__email a')?.getAttribute('href'),
      emailText: document.querySelector('.contact__email')?.innerText,
      heroEmailHref: document.querySelector('.hero__links a.button')?.getAttribute('href'),
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      fonts: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, '') + ' ' + f.weight + ' ' + f.style).sort().join('; '),
      css: [...document.styleSheets].map((s) => s.href).join(' '),
    }));
    console.log(`${name}: HTTP ${resp.status()}  ${JSON.stringify(info)}`);
    await page.screenshot({ path: path.join(outDir, `live-${name}.png`) });
    await ctx.close();
  }
  await browser.close();
  console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'no console/network problems');
})().catch((e) => { console.error(e); process.exit(1); });
