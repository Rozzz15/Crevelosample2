import { chromium } from 'playwright';
import http from 'http'; import fs from 'fs'; import path from 'path';
const dist = path.resolve('/home/user/sandbox/dist');
const mime = { '.html': 'text/html', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.svg': 'image/svg+xml' };
const server = http.createServer((req,res)=>{ let p=decodeURIComponent(req.url.split('?')[0]); if(p==='/')p='/index.html'; const f=path.join(dist,p); fs.readFile(f,(e,d)=>{ if(e){res.writeHead(404);res.end();return;} res.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'}); res.end(d);});}).listen(4175);
const browser = await chromium.launch();
async function trial(name, css) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:4175/', { waitUntil: 'load' });
  await page.waitForTimeout(3200);
  if (css) await page.addStyleTag({ content: css });
  await page.click('.header__burger');
  await page.waitForTimeout(2400);
  const info = await page.evaluate(() => {
    const inner = document.querySelector('.menu__link-inner');
    return { inline: inner.style.transform, computed: getComputedStyle(inner).transform, cache: inner._gsap ? { x: inner._gsap.x, y: inner._gsap.y, yPercent: inner._gsap.yPercent } : null };
  });
  console.log(name, JSON.stringify(info));
  await page.close();
}
await trial('default', '');
await trial('no-transition', '.menu__link-inner{transition:none !important}');
await browser.close(); server.close();
