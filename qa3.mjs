import { chromium } from 'playwright';
import http from 'http';
import fs from 'fs';
import path from 'path';

const dist = path.resolve('dist');
const mime = { '.html': 'text/html', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html'; const f = path.join(dist, p); fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); res.end(d); }); }).listen(4176);
const out = '/tmp/shots3'; fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const log = {};

async function go(name, vp, mobile, shots) {
  const ctx = await browser.newContext({ viewport: vp, isMobile: mobile, hasTouch: mobile });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('http://localhost:4176/', { waitUntil: 'load' });
  await page.waitForTimeout(3600);
  const shot = (n) => page.screenshot({ path: `${out}/${name}-${n}.jpg`, type: 'jpeg', quality: 72 });
  await shot('hero');
  log[name] = { header: await page.evaluate(() => { const h = document.querySelector('.header'); return { theme: h.dataset.theme, wordOpacity: getComputedStyle(document.querySelector('.header__word span')).opacity, burger: getComputedStyle(document.querySelector('.header__burger')).opacity, color: getComputedStyle(h).color }; }) };
  for (const [label, sel, k] of shots) {
    const y = await page.evaluate(([sel, k]) => { const el = document.querySelector(sel); const sp = el.parentElement.classList.contains('pin-spacer') ? el.parentElement : el; const b = sp.getBoundingClientRect(); return b.top + window.scrollY + Math.max(0, b.height - window.innerHeight) * k; }, [sel, k]);
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(900);
    await shot(label);
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(900);
  await shot('end');
  log[name].footer = await page.evaluate(() => { const f = document.querySelector('.footer'); const b = f.getBoundingClientRect(); return { top: Math.round(b.top), height: Math.round(b.height), vh: window.innerHeight, position: getComputedStyle(f).position, headerTheme: document.querySelector('.header').dataset.theme }; });
  log[name].errors = errors;
  await ctx.close();
}

await go('d', { width: 1440, height: 900 }, false, [['digital', '#digital', 0.5], ['approach', '#approach', 0.15], ['work', '#work', 0.1], ['contact', '#contact', 0]]);
await go('m', { width: 390, height: 844 }, true, [['expertise', '#expertise', 0], ['work', '#work', 0], ['contact', '#contact', 0]]);
await go('s', { width: 320, height: 568 }, true, [['contact', '#contact', 0]]);
await go('t', { width: 768, height: 1024 }, true, [['work', '#work', 0]]);
await browser.close(); server.close();
fs.writeFileSync(`${out}/log.json`, JSON.stringify(log, null, 1));
console.log(JSON.stringify(log, null, 1));
