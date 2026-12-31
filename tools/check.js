// Checks a running copy of the site in a real browser (Chromium, driven by Playwright).
// Usage: node tools/check.js <baseUrl> [file for a screenshot of the 404 page]
//   node tools/check.js http://localhost:8099/    the Docker container on this machine
//   node tools/check.js https://rjfgo.com/        the deployed site
// The address has to be served by nginx (the container or the deployed site): the 404 check relies on nginx.conf.
// Sections 1 to 8 test behaviour and stay valid when the text changes. Section 9 pins the current content
// (role, news months, publications, footer date, link addresses): update its constants together with the page.
const { chromium } = require('playwright');
if (!process.argv[2]) { console.error('Usage: node tools/check.js <baseUrl> [404-screenshot.png]'); process.exit(2); }
const base = process.argv[2].replace(/\/*$/, '/');
const results = [];
const ok = (name, pass, detail = '') => { results.push({ name, pass, detail }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); };

(async () => {
  // Where an HTTPS proxy is configured (a cloud sandbox, for instance), the deployed site is reached through it; local copies never are.
  const browser = await chromium.launch(/^https:/.test(base) && process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {});
  const open = async (opts = {}, url = base) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'en-US', ...opts });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    // Cloudflare adds its analytics beacon at the edge; where the network blocks that one host, its failure says nothing about the site.
    page.on('console', (m) => { if (m.type() === 'error' && !/static\.cloudflareinsights\.com/.test(m.location().url || '')) errors.push(m.text() + ' @ ' + (m.location().url || '?')); });
    page.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('does-not-exist')) errors.push(`HTTP ${r.status()} ${r.url()}`); });
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    return { ctx, page, errors };
  };
  const state = (page) => page.evaluate(() => ({
    lang: document.documentElement.lang,
    pending: document.documentElement.classList.contains('i18n-pending'),
    title: document.title,
    name: document.querySelector('.hero__name span').textContent.trim(),
    nav: document.querySelector('.site-nav a').textContent.trim(),
    updated: document.querySelector('[data-updated]').textContent.trim(),
    description: document.querySelector('meta[name=description]').content,
  }));

  // 1. Language selection
  let s = await open();
  let st = await state(s.page);
  ok('en-US browser gets English', st.lang === 'en' && st.name === 'Junfeng Ren' && !st.pending, JSON.stringify(st));
  ok('no console or network errors (en)', s.errors.length === 0, s.errors.join(' | '));
  const englishSnapshot = await s.page.evaluate(() => [...document.querySelectorAll('[data-i18n],[data-i18n-html]')].map((e) => e.innerHTML).join('\u0001'));

  // every key used in the page exists in both dictionaries; no unused keys
  const keys = await s.page.evaluate(() => {
    const used = new Set();
    document.querySelectorAll('[data-i18n]').forEach((e) => { if (e.textContent.trim() !== '') used.add(e.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach((e) => used.add(e.dataset.i18nHtml));
    document.querySelectorAll('[data-i18n-attr]').forEach((e) => e.dataset.i18nAttr.split(',').forEach((p) => used.add(p.split(':')[1].trim())));
    const out = {};
    for (const lang of ['fr', 'zh']) {
      const dict = translations[lang];
      out[lang] = {
        missing: [...used].filter((k) => !(k in dict)),
        unused: Object.keys(dict).filter((k) => !used.has(k) && !(k in translations.en) && !document.querySelector(`[data-i18n="${k}"]`)),
      };
    }
    out.count = used.size;
    return out;
  });
  ok(`all ${keys.count} keys translated in fr and zh`, keys.fr.missing.length === 0 && keys.zh.missing.length === 0, JSON.stringify({ fr: keys.fr.missing, zh: keys.zh.missing }));
  ok('no unused dictionary keys', keys.fr.unused.length === 0 && keys.zh.unused.length === 0, JSON.stringify({ fr: keys.fr.unused, zh: keys.zh.unused }));

  ok('English page shows no Chinese name', !(await s.page.evaluate(() => document.querySelector('main').innerText + document.querySelector('header').innerText.replace('中文', ''))).match(/[\u4e00-\u9fff]/));

  // click through languages and back
  await s.page.click('[data-lang=zh]');
  st = await state(s.page);
  ok('click 中文 switches to Chinese', st.lang === 'zh-CN' && st.name === '任隽丰' && st.nav === '简介', JSON.stringify(st));
  ok('choice is stored', (await s.page.evaluate(() => localStorage.getItem('academic-site-language'))) === 'zh');
  await s.page.reload({ waitUntil: 'networkidle' });
  st = await state(s.page);
  ok('choice survives a reload', st.lang === 'zh-CN' && !st.pending, st.lang);
  await s.page.click('[data-lang=fr]');
  st = await state(s.page);
  ok('click FR switches to French', st.lang === 'fr' && st.nav === 'Profil' && /décembre 2026/.test(st.updated), JSON.stringify(st));
  ok('French page shows no Chinese name', !(await s.page.evaluate(() => document.querySelector('main').innerText + document.querySelector('header').innerText.replace('中文', ''))).match(/[\u4e00-\u9fff]/));
  await s.page.click('[data-lang=en]');
  const back = await s.page.evaluate(() => [...document.querySelectorAll('[data-i18n],[data-i18n-html]')].map((e) => e.innerHTML).join('\u0001'));
  st = await state(s.page);
  ok('back to English restores the original text exactly', back === englishSnapshot && st.lang === 'en' && /December 2026/.test(st.updated), st.updated);
  await s.ctx.close();

  for (const [locale, expect] of [['zh-CN', 'zh-CN'], ['zh-TW', 'zh-CN'], ['fr-FR', 'fr'], ['fr-CA', 'fr'], ['de-DE', 'en']]) {
    s = await open({ locale });
    st = await state(s.page);
    ok(`browser language ${locale} → ${expect}`, st.lang === expect && !st.pending, st.lang + ' / ' + st.title);
    await s.ctx.close();
  }
  s = await open({}, base + '?lang=fr');
  st = await state(s.page);
  ok('?lang=fr forces French without storing it', st.lang === 'fr' && (await s.page.evaluate(() => localStorage.getItem('academic-site-language'))) === null, st.lang);
  await s.ctx.close();
  s = await open({}, base + '?lang=xx');
  st = await state(s.page);
  ok('unknown ?lang falls back to the browser language', st.lang === 'en', st.lang);
  await s.ctx.close();

  // 2. Fonts actually used
  s = await open({ locale: 'zh-CN' });
  const fonts = await s.page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family.replace(/"/g, '')} ${f.weight} ${f.style}`).sort());
  ok('web fonts load (zh page)', fonts.some((f) => f.startsWith('Spectral 500')) && fonts.some((f) => f.startsWith('IBM Plex Sans')) && fonts.some((f) => f.startsWith('Noto Serif SC Name')), fonts.join('; '));
  await s.ctx.close();

  // 3. Structure
  s = await open();
  const structure = await s.page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    const brokenAnchors = [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')).filter((h) => !document.querySelector(h));
    const brokenControls = [...document.querySelectorAll('[aria-controls]')].map((e) => e.getAttribute('aria-controls')).filter((id) => !document.getElementById(id));
    const headings = [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => Number(h.tagName[1]));
    const jumps = headings.filter((level, i) => i > 0 && level - headings[i - 1] > 1).length;
    const external = [...new Set([...document.querySelectorAll('a[href^="http"]')].map((a) => a.href))];
    let ld = null; try { ld = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent); } catch (e) { ld = 'INVALID: ' + e.message; }
    return { dupes, brokenAnchors, brokenControls, h1: document.querySelectorAll('h1').length, jumps, external, ldType: ld && ld['@type'] };
  });
  ok('ids unique, anchors and aria-controls resolve', structure.dupes.length + structure.brokenAnchors.length + structure.brokenControls.length === 0, JSON.stringify(structure.dupes.concat(structure.brokenAnchors, structure.brokenControls)));
  ok('one h1, no skipped heading levels', structure.h1 === 1 && structure.jumps === 0, `h1=${structure.h1} jumps=${structure.jumps}`);
  ok('JSON-LD parses', structure.ldType === 'Person', String(structure.ldType));
  console.log('      external links:\n        ' + structure.external.join('\n        '));

  // 4. Header behaviour
  const brandTop = await s.page.evaluate(() => getComputedStyle(document.querySelector('.brand')).visibility);
  await s.page.evaluate(() => document.querySelector('#publications').scrollIntoView({ behavior: 'instant' }));
  await s.page.waitForTimeout(500);
  const scrolled = await s.page.evaluate(() => ({
    brand: getComputedStyle(document.querySelector('.brand')).visibility,
    current: [...document.querySelectorAll('.site-nav a[aria-current]')].map((a) => a.getAttribute('href')),
    rule: document.querySelector('.site-header').classList.contains('is-scrolled'),
  }));
  ok('brand hidden over the hero, shown after scrolling', brandTop === 'hidden' && scrolled.brand === 'visible', `${brandTop} → ${scrolled.brand}`);
  ok('navigation marks the section in view', scrolled.current.length === 1 && scrolled.current[0] === '#publications' && scrolled.rule, JSON.stringify(scrolled.current));
  await s.page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await s.page.waitForTimeout(400);
  ok('last section is marked at the bottom of the page', (await s.page.evaluate(() => document.querySelector('.site-nav a[aria-current]')?.getAttribute('href'))) === '#contact');
  await s.ctx.close();

  // 5. Citation panel and copy
  s = await open({ permissions: ['clipboard-read', 'clipboard-write'] });
  const toggle = s.page.locator('.cite-toggle').first();
  await toggle.click();
  const firstPanel = await toggle.getAttribute('aria-controls');
  const opened = await s.page.evaluate((id) => ({ expanded: document.querySelector('.cite-toggle').getAttribute('aria-expanded'), hidden: document.getElementById(id).hidden }), firstPanel);
  ok('Cite opens the BibTeX panel', opened.expanded === 'true' && opened.hidden === false);
  await s.page.locator('.bib__copy').first().click();
  await s.page.waitForTimeout(200);
  const copied = await s.page.evaluate(async () => ({ label: document.querySelector('.bib__copy').textContent, clip: await navigator.clipboard.readText(), status: document.querySelector('[role=status]').textContent }));
  ok('Copy BibTeX copies the entry and confirms', copied.label === 'Copied' && copied.status === 'Copied' && copied.clip.startsWith('@inproceedings{ren2026plastic,') && copied.clip.trim().endsWith('}'), copied.label);
  await s.page.waitForTimeout(2400);
  ok('copy button label resets', (await s.page.evaluate(() => document.querySelector('.bib__copy').textContent)) === 'Copy BibTeX');
  await toggle.click();
  ok('Cite closes the panel again', await s.page.evaluate((id) => document.getElementById(id).hidden, firstPanel));
  // keyboard: the toggle is reachable and operable
  await toggle.focus(); await s.page.keyboard.press('Enter');
  ok('Cite works from the keyboard', !(await s.page.evaluate((id) => document.getElementById(id).hidden, firstPanel)));
  await s.ctx.close();

  // 6. Mobile menu
  s = await open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const menu = s.page.locator('.menu-toggle');
  const navVisible = () => s.page.evaluate(() => getComputedStyle(document.querySelector('.site-nav')).display !== 'none');
  ok('mobile: navigation collapsed by default', !(await navVisible()));
  await menu.click();
  ok('mobile: Menu opens the navigation', (await navVisible()) && (await menu.getAttribute('aria-expanded')) === 'true');
  await s.page.keyboard.press('Escape');
  ok('mobile: Escape closes it', !(await navVisible()) && (await menu.getAttribute('aria-expanded')) === 'false');
  await menu.click();
  await s.page.click('.site-nav a[href="#research"]');
  for (let last = -1, y = await s.page.evaluate(() => window.scrollY), i = 0; i < 40 && (y !== last || y === 0); i += 1) {
    await s.page.waitForTimeout(150);
    last = y;
    y = await s.page.evaluate(() => window.scrollY);
  }
  const afterNav = await s.page.evaluate(() => ({ top: Math.round(document.querySelector('#research').getBoundingClientRect().top), header: document.querySelector('.site-header').offsetHeight }));
  ok('mobile: choosing a section closes the menu and lands below the header', !(await navVisible()) && afterNav.top >= afterNav.header - 1 && afterNav.top < 140, JSON.stringify(afterNav));
  await s.ctx.close();

  // 7. Overflow at the narrowest phones, all languages
  for (const lang of ['en', 'fr', 'zh']) {
    s = await open({ viewport: { width: 320, height: 640 }, isMobile: true }, base + '?lang=' + lang);
    const dims = await s.page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    ok(`no sideways scrolling at 320px (${lang})`, dims.sw <= dims.cw, `${dims.sw} vs ${dims.cw}`);
    await s.ctx.close();
  }

  // 8. Reduced motion, no JavaScript, 404
  s = await open({ reducedMotion: 'reduce' });
  ok('reduced motion: no animation on the column', (await s.page.evaluate(() => getComputedStyle(document.querySelector('.column__shaft')).animationName)) === 'none');
  await s.ctx.close();
  s = await open({ javaScriptEnabled: false, locale: 'zh-CN' });
  const noJs = await s.page.locator('.hero__name').innerText();
  const noJsDates = await s.page.locator('#news time').allInnerTexts();
  ok('without JavaScript the English page is fully readable', /Junfeng Ren/.test(noJs) && (await s.page.locator('#contact').isVisible()) && noJsDates[0] === 'Oct 2026' && noJsDates.length === 7, noJs.replace(/\s+/g, ' ') + ' / ' + noJsDates.join(', '));
  await s.ctx.close();
  s = await open();
  const resp = await s.page.goto(base + 'does-not-exist', { waitUntil: 'networkidle' });
  ok('unknown address answers 404 with the custom page', resp.status() === 404 && (await s.page.locator('.not-found__title').isVisible()) && (await s.page.locator('.not-found a.button').getAttribute('href')) === '/', String(resp.status()));
  if (process.argv[3]) await s.page.screenshot({ path: process.argv[3] });
  await s.ctx.close();

  // 9. Identity, the two research directions, dates and publications, in every language
  const STALE = /PhD candidate|candidate\b|looking for|postdoctoral opportunit|\bI study\b|doctorant|postdoctorales|j’étudie|博士生|博士在读|博士候选|博士后机会|寻找/i;
  const BOTH = { en: [/CO2/, /claystone/], fr: [/CO2/, /argilite/], zh: [/CO2/, /黏土岩/] };
  const ROLE = { en: /^Postdoctoral researcher in geotechnical engineering$/, fr: /^Chercheur postdoctoral en géotechnique$/, zh: /^岩土工程博士后$/ };
  const MONTHS = {
    en: ['Oct 2026', 'Oct 2026', 'Sep 2026', 'May 2026', 'Apr 2026', 'Oct 2025', 'Jun 2025'],
    fr: ['oct. 2026', 'oct. 2026', 'sept. 2026', 'mai 2026', 'avr. 2026', 'oct. 2025', 'juin 2025'],
    zh: ['2026 年 10 月', '2026 年 10 月', '2026 年 9 月', '2026 年 5 月', '2026 年 4 月', '2025 年 10 月', '2025 年 6 月'],
  };
  const FIRST_JOB = { en: 'Postdoctoral researcher', fr: 'Chercheur postdoctoral', zh: '博士后' };
  const UPDATED = { en: /December 2026/, fr: /décembre 2026/, zh: /^最后更新：2026 年 12 月$/ };
  const GIVEN_LINKS = [
    'https://anr.fr/Project-ANR-24-CE05-4129', 'https://theses.fr/s366059', 'https://navier-lab.fr/en/alert-junfeng-ren/',
    'https://doi.org/10.68732/ea5b4bf967eda626', 'https://mag.net.mk/eurock2026/download.php?file=180', 'https://hal.science/hal-05757433v1',
  ];
  const hrefsByLang = {};
  for (const lang of ['en', 'fr', 'zh']) {
    s = await open({}, base + '?lang=' + lang);
    const c = await s.page.evaluate(() => {
      const text = (sel) => (document.querySelector(sel)?.textContent || '').replace(/\s+/g, ' ').trim();
      const bibOf = (pub) => document.getElementById(pub.querySelector('.cite-toggle')?.getAttribute('aria-controls'))?.querySelector('code')?.textContent || '';
      return {
        visible: document.body.innerText,
        hidden: [document.title, document.querySelector('meta[name=description]').content, document.querySelector('meta[property="og:description"]').content,
          document.querySelector('script[type="application/ld+json"]').textContent, ...[...document.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label'))].join('\n'),
        role: text('.hero__role'), lede: text('.hero__lede'), about: text('#about'), research: text('#research'),
        months: [...document.querySelectorAll('#news time')].map((t) => t.textContent),
        order: [...document.querySelectorAll('#news time')].map((t) => t.getAttribute('datetime')),
        eduTitles: [...document.querySelectorAll('#education .entry__title')].map((e) => e.textContent.trim()),
        updated: text('[data-updated]'),
        subs: [...document.querySelectorAll('sub')].map((e) => ({ t: e.textContent, before: (e.previousSibling?.textContent || '').slice(-2), inherits: getComputedStyle(e).fontFamily === getComputedStyle(e.parentElement).fontFamily })),
        co2: (document.querySelector('main').textContent.match(/CO2/g) || []).length,
        hrefs: Object.fromEntries([...document.querySelectorAll('[data-i18n-html]')].map((e) => [e.dataset.i18nHtml, [...e.querySelectorAll('a')].map((a) => a.getAttribute('href')).join(' ')])),
        allHrefs: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
        pubs: [...document.querySelectorAll('.pub')].map((p) => ({ panel: p.querySelector('.cite-toggle')?.getAttribute('aria-controls'), key: (bibOf(p).match(/^@\w+\{([^,]+),/) || [])[1], closed: bibOf(p).trim().endsWith('}') })),
        ogImage: document.querySelector('meta[property="og:image"]').content,
        jobTitle: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent).jobTitle,
      };
    });
    hrefsByLang[lang] = c.hrefs;
    ok(`no trace of the PhD-candidate wording, visible or hidden (${lang})`, !STALE.test(c.visible) && !STALE.test(c.hidden), (c.visible + c.hidden).match(STALE)?.[0] || '');
    ok(`role line is the postdoctoral one (${lang})`, ROLE[lang].test(c.role), c.role);
    ok(`hero, About and Research each show both directions (${lang})`, BOTH[lang].every((re) => re.test(c.lede) && re.test(c.about) && re.test(c.research)));
    ok(`CO2 is always CO + <sub>2</sub>, never the subscript character (${lang})`, !/[\u2080-\u2089]/.test(c.visible) && c.subs.length === c.co2 && c.subs.length >= 5 && c.subs.every((x) => x.t === '2' && x.before === 'CO' && x.inherits), `${c.subs.length} <sub>, ${c.co2} CO2 in text`);
    ok(`news dates are written to the month, newest first (${lang})`, JSON.stringify(c.months) === JSON.stringify(MONTHS[lang]) && c.order.every((d, i) => i === 0 || d <= c.order[i - 1]), c.months.join(' | '));
    ok(`Education opens with the postdoc and lists the poster award (${lang})`, c.eduTitles[0] === FIRST_JOB[lang] && c.eduTitles.filter((t) => /ALERT Geomaterials 2025/.test(t)).length === 1, c.eduTitles.slice(0, 3).join(' | '));
    ok(`footer date (${lang})`, UPDATED[lang].test(c.updated), c.updated);
    if (lang === 'en') {
      ok('four publications, newest first, each with its own complete BibTeX entry', JSON.stringify(c.pubs.map((p) => p.key)) === JSON.stringify(['ren2026plastic', 'ren2026poro', 'ren2026investigation', 'ren2025laboratory']) && new Set(c.pubs.map((p) => p.panel)).size === 4 && c.pubs.every((p) => p.closed), JSON.stringify(c.pubs));
      ok('every address supplied for this update is on the page, character for character', GIVEN_LINKS.every((u) => c.allHrefs.includes(u)), GIVEN_LINKS.filter((u) => !c.allHrefs.includes(u)).join(' '));
      ok('share image address carries the new version; structured data has the new job title', /og-image\.png\?v=20261231-2$/.test(c.ogImage) && c.jobTitle === 'Postdoctoral researcher in geotechnical engineering', c.ogImage + ' / ' + c.jobTitle);
    }

    // Which font the browser really used for every piece of text (Chromium reports it per element).
    const marked = await s.page.evaluate(() => {
      let n = 0;
      document.querySelectorAll('body *').forEach((e) => {
        if (e.closest('.lang-switch') || e.closest('.bib')) return;
        const own = [...e.childNodes].filter((c) => c.nodeType === 3 && c.textContent.trim() !== '').map((c) => c.textContent.trim()).join(' ');
        if (own) { e.setAttribute('data-font-probe', own.slice(0, 60)); n += 1; }
      });
      return n;
    });
    const cdp = await s.ctx.newCDPSession(s.page);
    await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
    const { root: docRoot } = await cdp.send('DOM.getDocument', { depth: 0 });
    const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: docRoot.nodeId, selector: '[data-font-probe]' });
    const families = new Set(); const system = []; const subFonts = new Set();
    for (const nodeId of nodeIds) {
      const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
      const { attributes } = await cdp.send('DOM.getAttributes', { nodeId });
      const probe = attributes[attributes.indexOf('data-font-probe') + 1];
      const { node } = await cdp.send('DOM.describeNode', { nodeId });
      fonts.forEach((f) => {
        families.add(`${f.familyName}${f.isCustomFont ? '' : ' (system)'}`);
        if (node.nodeName === 'SUB') subFonts.add(`${f.familyName}${f.isCustomFont ? '' : ' (system)'}`);
        if (!f.isCustomFont) system.push(`${f.familyName}: “${probe}”`);
      });
    }
    console.log(`      fonts used (${lang}, ${marked} text elements): ${[...families].sort().join('; ')}`);
    ok(`the 2 of CO2 is drawn by the site’s own typefaces (${lang})`, subFonts.size > 0 && [...subFonts].every((f) => /^(Spectral|IBM Plex Sans)/.test(f) && !/system/.test(f)), [...subFonts].join('; '));
    if (lang !== 'zh') ok(`no character falls back to a system font (${lang})`, system.length === 0, system.slice(0, 6).join(' | '));
    else {
      const runs = await s.page.evaluate(() => {
        document.querySelectorAll('[data-font-probe]').forEach((e) => e.removeAttribute('data-font-probe'));
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        let n = 0;
        for (const node of nodes) {
          const parent = node.parentElement;
          if (!parent || parent.closest('.lang-switch, .bib, script, style') || !node.textContent.trim()) continue;
          const frag = document.createDocumentFragment();
          for (const part of node.textContent.split(/([\u3000-\u303f\u3400-\u9fff\uff00-\uffef]+)/)) {
            if (!part) continue;
            if (/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/.test(part) || !part.trim()) { frag.append(document.createTextNode(part)); continue; }
            const span = document.createElement('span');
            span.setAttribute('data-font-probe', part.trim().slice(0, 60));
            span.textContent = part;
            frag.append(span);
            n += 1;
          }
          node.replaceWith(frag);
        }
        return n;
      });
      const { root: again } = await cdp.send('DOM.getDocument', { depth: 0 });
      const { nodeIds: runIds } = await cdp.send('DOM.querySelectorAll', { nodeId: again.nodeId, selector: '[data-font-probe]' });
      const strays = []; const runFamilies = new Set();
      for (const nodeId of runIds) {
        const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
        const { attributes } = await cdp.send('DOM.getAttributes', { nodeId });
        fonts.forEach((f) => { runFamilies.add(f.familyName); if (!f.isCustomFont) strays.push(`${f.familyName}: “${attributes[attributes.indexOf('data-font-probe') + 1]}”`); });
      }
      ok(`zh: every run of Latin letters, figures and signs (${runs} of them) is drawn by the site’s own typefaces`, runIds.length === runs && runs > 100 && strays.length === 0, strays.slice(0, 6).join(' | ') || [...runFamilies].sort().join('; '));
    }
    await s.ctx.close();
  }
  const linkKeys = Object.keys(hrefsByLang.en);
  const linkDiffs = linkKeys.filter((k) => hrefsByLang.fr[k] !== hrefsByLang.en[k] || hrefsByLang.zh[k] !== hrefsByLang.en[k]);
  ok(`links inside translated sentences point to the same addresses as the English ones (${linkKeys.length} passages)`, linkDiffs.length === 0, linkDiffs.join(', '));

  await browser.close();
  const failed = results.filter((r) => !r.pass);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
