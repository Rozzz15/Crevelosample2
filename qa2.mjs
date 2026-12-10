import { chromium } from 'playwright';
import http from 'http';
import fs from 'fs';
import path from 'path';

const dist = path.resolve('dist');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json' };
const server = http
  .createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p === '/') p = '/index.html';
    const f = path.join(dist, p);
    fs.readFile(f, (e, d) => {
      if (e) { res.writeHead(404); res.end('nf'); return; }
      res.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' });
      res.end(d);
    });
  })
  .listen(4174);

const out = '/tmp/shots2';
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const log = {};
const shot = (page, n) => page.screenshot({ path: `${out}/${n}.jpg`, type: 'jpeg', quality: 72 });

// 1. Preloader + menu + lightbox on desktop
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('http://localhost:4174/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(450); await shot(page, 'pre-1');
  await page.waitForTimeout(500); await shot(page, 'pre-2');
  await page.waitForTimeout(1500); await shot(page, 'pre-3-hero');

  // keyboard: first tab focuses the skip link
  await page.keyboard.press('Tab');
  log.firstTab = await page.evaluate(() => document.activeElement?.className);

  // menu
  await page.click('.header__burger');
  await page.waitForTimeout(1400); await shot(page, 'menu-open');
  await page.hover('.menu__link:nth-child(1)').catch(() => {});
  await page.locator('.menu__link').nth(3).hover();
  await page.waitForTimeout(1000); await shot(page, 'menu-hover');
  log.menuLinks = await page.evaluate(() => [...document.querySelectorAll('.menu__link-inner')].map((el) => getComputedStyle(el).transform));
  log.menuState = await page.evaluate(() => ({ open: document.querySelector('#site-menu').classList.contains('is-open'), locked: document.documentElement.classList.contains('is-locked'), focus: document.activeElement?.textContent?.slice(0, 30) }));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(1300);
  log.menuClosed = await page.evaluate(() => ({ open: document.querySelector('#site-menu').classList.contains('is-open'), locked: document.documentElement.classList.contains('is-locked'), focus: document.activeElement?.getAttribute('aria-label') }));

  // lightbox
  const workTop = await page.evaluate(() => { const el = document.querySelector('#work'); const sp = el.parentElement.classList.contains('pin-spacer') ? el.parentElement : el; return sp.getBoundingClientRect().top + window.scrollY; });
  const workH = await page.evaluate(() => { const el = document.querySelector('#work'); const sp = el.parentElement.classList.contains('pin-spacer') ? el.parentElement : el; return sp.getBoundingClientRect().height; });
  await page.evaluate((y) => window.scrollTo(0, y), workTop + (workH - 900) * 0.62);
  await page.waitForTimeout(1200);
  await page.locator('.work__media--info').nth(2).click();
  await page.waitForTimeout(700); await shot(page, 'lightbox');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(400);
  log.lightbox = await page.evaluate(() => ({ dialog: !!document.querySelector('[role="dialog"].lightbox'), focus: document.activeElement?.className, counter: document.querySelector('.lightbox__counter')?.textContent }));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  log.lightboxClosed = await page.evaluate(() => ({ dialog: !!document.querySelector('.lightbox'), locked: document.documentElement.classList.contains('is-locked'), focus: document.activeElement?.className }));

  // scroll through everything, then verify media loaded and nothing is stuck hidden
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += 700) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(90); }
  await page.waitForTimeout(1500);
  log.media = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll('img')];
    const broken = imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src);
    const videos = [...document.querySelectorAll('video')].map((v) => ({ src: v.currentSrc.split('/').pop(), ready: v.readyState, paused: v.paused }));
    const hiddenText = [...document.querySelectorAll('.split-line__inner')].filter((el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.top < window.innerHeight && r.bottom > 0 && cs.opacity === '0'; }).length;
    return { images: imgs.length, broken, videos, hiddenText };
  });
  log.errors = errors;
  await ctx.close();
}

// 2. Reduced motion
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('http://localhost:4174/', { waitUntil: 'load' });
  await page.waitForTimeout(1200); await shot(page, 'rm-hero');
  log.reduced = await page.evaluate(() => ({ pins: document.querySelectorAll('.pin-spacer').length, preloader: getComputedStyle(document.querySelector('.preloader')).display, lenis: document.documentElement.classList.contains('lenis') }));
  const t = await page.evaluate(() => document.querySelector('#work').getBoundingClientRect().top + window.scrollY);
  await page.evaluate((y) => window.scrollTo(0, y), t); await page.waitForTimeout(500); await shot(page, 'rm-work');
  const d = await page.evaluate(() => document.querySelector('#digital').getBoundingClientRect().top + window.scrollY);
  await page.evaluate((y) => window.scrollTo(0, y), d); await page.waitForTimeout(500); await shot(page, 'rm-digital');
  log.reducedErrors = errors;
  await ctx.close();
}

// 3. Breakpoints
for (const [name, vp] of [['1024', { width: 1024, height: 768 }], ['1920', { width: 1920, height: 1080 }], ['768', { width: 768, height: 1024 }], ['320', { width: 320, height: 568 }], ['430', { width: 430, height: 932 }]]) {
  const ctx = await browser.newContext({ viewport: vp, isMobile: vp.width < 900, hasTouch: vp.width < 900 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('http://localhost:4174/', { waitUntil: 'load' });
  await page.waitForTimeout(3600);
  await shot(page, `bp-${name}-hero`);
  const info = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, sh: document.documentElement.scrollHeight }));
  if (vp.width >= 1024) {
    for (const [sel, k] of [['#digital', 0.45], ['#approach', 0.4], ['#work', 0.5]]) {
      const r = await page.evaluate((sel) => { const el = document.querySelector(sel); const sp = el.parentElement.classList.contains('pin-spacer') ? el.parentElement : null; if (!sp) return null; const b = sp.getBoundingClientRect(); return { top: b.top + window.scrollY, h: b.height }; }, sel);
      if (r) { await page.evaluate((y) => window.scrollTo(0, y), r.top + (r.h - vp.height) * k); await page.waitForTimeout(900); await shot(page, `bp-${name}-${sel.slice(1)}`); }
    }
  } else {
    for (const sel of ['#expertise', '#work', '#contact']) {
      const t = await page.evaluate((sel) => document.querySelector(sel).getBoundingClientRect().top + window.scrollY, sel);
      await page.evaluate((y) => window.scrollTo(0, y), t); await page.waitForTimeout(700); await shot(page, `bp-${name}-${sel.slice(1)}`);
    }
  }
  log[`bp-${name}`] = { info, errors };
  await ctx.close();
}

await browser.close();
server.close();
fs.writeFileSync(`${out}/log.json`, JSON.stringify(log, null, 1));
console.log(JSON.stringify(log, null, 1));
