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
  .listen(4173);

const out = '/tmp/shots';
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const report = {};

async function run(name, viewport, mobile) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, isMobile: !!mobile, hasTouch: !!mobile });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => errors.push(`reqfail: ${r.url()} ${r.failure()?.errorText}`));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`http ${r.status()}: ${r.url()}`); });

  await page.goto('http://localhost:4173/', { waitUntil: 'load' });
  await page.waitForTimeout(2600);

  const shot = async (n) => { await page.waitForTimeout(650); await page.screenshot({ path: `${out}/${name}-${n}.jpg`, type: 'jpeg', quality: 72 }); };
  const scrollTo = async (y) => { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(800); };
  const topOf = (sel) => page.evaluate((sel) => { const el = document.querySelector(sel); return el ? el.getBoundingClientRect().top + window.scrollY : -1; }, sel);
  const pinRange = (sel) => page.evaluate((sel) => { const el = document.querySelector(sel); const sp = el.parentElement.classList.contains('pin-spacer') ? el.parentElement : null; if (!sp) return null; const r = sp.getBoundingClientRect(); return { top: r.top + window.scrollY, height: r.height, vh: window.innerHeight }; }, sel);

  await shot('00-hero');
  await scrollTo(260); await shot('01-hero-depart');
  const sections = ['#intro', '#why', '#expertise', '#advisory', '#digital', '#marketing', '#approach', '#work', '.kinetic', '#contact'];
  const metrics = {};
  for (const sel of sections) {
    const top = await topOf(sel);
    const range = await pinRange(sel);
    metrics[sel] = { top: Math.round(top), pinned: !!range };
    if (range) {
      const travel = range.height - range.vh;
      const stops = mobile ? [0.05] : [0.02, 0.3, 0.6, 0.97];
      let i = 0;
      for (const s of stops) { await scrollTo(range.top + travel * s); await shot(`${sel.slice(1)}-p${i++}`); }
    } else {
      await scrollTo(top + 2); await shot(`${sel.slice(1)}-a`);
      if (!mobile) { await scrollTo(top + viewport.height * 0.75); await shot(`${sel.slice(1)}-b`); }
    }
  }
  const end = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  await scrollTo(end - 1); await shot('zz-footer');
  await scrollTo(end - viewport.height * 0.35); await shot('zz-footer-reveal');

  const info = await page.evaluate(() => ({
    scrollHeight: document.documentElement.scrollHeight,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    fonts: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.style} ${f.weight}`),
  }));
  report[name] = { info, metrics, errors: [...new Set(errors)] };
  await ctx.close();
}

await run('d', { width: 1440, height: 900 }, false);
await run('m', { width: 390, height: 844 }, true);
await browser.close();
server.close();
fs.writeFileSync('/tmp/shots/report.json', JSON.stringify(report, null, 1));
console.log(JSON.stringify(report, null, 1));
