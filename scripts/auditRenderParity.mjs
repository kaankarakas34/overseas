// Sitemap'teki her adresi iki kez okur: JavaScript'siz ham HTML ve Chromium'da işlenmiş sayfa.
// Başlık, H1, canonical, açıklama, robots, ana metin, bağlantılar ve JSON-LD karşılaştırılır (TECH-05, GEO-08).
// Kullanım: node scripts/auditRenderParity.mjs <taban adres> [çıktı.json] [en]
import fs from 'fs';
import { chromium } from '@playwright/test';

const base = (process.argv[2] || 'http://127.0.0.1:4179').replace(/\/$/, '');
const out = process.argv[3];
const lang = process.argv[4] === 'en' ? 'en' : 'tr';
const paths = [...fs.readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/www\.overseas\.marketing([^<]*)<\/loc>/g)].map(m => m[1] || '/');
const UA = 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';

const read = () => {
  const words = root => {
    if (!root) return [];
    const copy = root.cloneNode(true);
    copy.querySelectorAll('script,style,noscript,svg,form').forEach(n => n.remove());
    const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
    let text = '';
    while (walker.nextNode()) text += ` ${walker.currentNode.data}`;
    return text.toLocaleLowerCase('tr').match(/[\p{L}\p{N}]{3,}/gu) || [];
  };
  const main = document.querySelector('main') || document.querySelector('#root') || document.body;
  const attr = (s, a) => [...document.querySelectorAll(s)].map(n => n.getAttribute(a));
  return {
    title: document.title,
    h1: [...document.querySelectorAll('h1')].map(n => n.textContent.replace(/\s+/g, ' ').trim()),
    h2: [...main.querySelectorAll('h2')].map(n => n.textContent.replace(/\s+/g, ' ').trim()),
    canonical: attr('link[rel=canonical]', 'href'),
    description: attr('meta[name=description]', 'content'),
    robots: attr('meta[name=robots]', 'content'),
    lang: document.documentElement.lang,
    words: words(main),
    links: [...new Set([...main.querySelectorAll('a[href]')].map(a => new URL(a.getAttribute('href'), location.origin).pathname))],
    jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(n => n.textContent),
  };
};

const browser = await chromium.launch();
const contexts = await Promise.all([true, false].map(async js => {
  const c = await browser.newContext({ javaScriptEnabled: js, userAgent: UA, viewport: { width: 412, height: 915 }, isMobile: true });
  await c.route(/.*/, r => (r.request().url().startsWith(base) && !['image', 'media', 'font', 'stylesheet'].includes(r.request().resourceType()) ? r.continue() : r.abort()));
  return c;
}));
const [withJs, noJs] = contexts;
const queue = [...paths];
const rows = [];
const suffix = lang === 'en' ? '?lang=en' : '';

await Promise.all(Array.from({ length: 8 }, async () => {
  const live = await withJs.newPage();
  const raw = await noJs.newPage();
  const errors = [];
  live.on('pageerror', e => errors.push(String(e).slice(0, 200)));
  while (queue.length) {
    const path = queue.shift();
    errors.length = 0;
    const res = await raw.goto(base + path, { waitUntil: 'domcontentloaded' });
    const a = await raw.evaluate(read);
    await live.goto(base + path + suffix, { waitUntil: 'load' });
    await live.waitForFunction(() => !document.querySelector('#root > main[style*="max-width: 1200px"]') && document.querySelector('h1'), null, { timeout: 15000 }).catch(() => {});
    await live.waitForTimeout(400);
    const b = await live.evaluate(read);
    const setA = new Set(a.words); const setB = new Set(b.words);
    const share = (x, y) => (x.size ? [...x].filter(w => y.has(w)).length / x.size : 0);
    rows.push({
      path, status: res.status(), errors: [...errors], raw: { ...a, words: a.words.length }, rendered: { ...b, words: b.words.length },
      rawInRendered: +share(setA, setB).toFixed(3), renderedInRaw: +share(setB, setA).toFixed(3),
      onlyRendered: [...setB].filter(w => !setA.has(w)).slice(0, 25), onlyRaw: [...setA].filter(w => !setB.has(w)).slice(0, 25),
      linksOnlyRendered: b.links.filter(l => !a.links.includes(l)), linksOnlyRaw: a.links.filter(l => !b.links.includes(l)),
    });
  }
}));
await browser.close();
rows.sort((x, y) => paths.indexOf(x.path) - paths.indexOf(y.path));
if (out) fs.writeFileSync(out, JSON.stringify(rows));

const same = (r, k) => JSON.stringify(r.raw[k]) === JSON.stringify(r.rendered[k]);
const list = (name, bad) => console.log(`${name}: ${bad.length}${bad.length ? ` → ${bad.slice(0, 12).map(r => r.path).join(' ')}` : ''}`);
console.log(`sayfa: ${rows.length}`);
list('200 olmayan', rows.filter(r => r.status !== 200));
list('sayfa hatası', rows.filter(r => r.errors.length));
if (lang === 'tr') for (const k of ['title', 'h1', 'canonical', 'description', 'robots']) list(`${k} farklı`, rows.filter(r => !same(r, k)));
list('tek H1 değil (ham)', rows.filter(r => r.raw.h1.length !== 1));
list('tek H1 değil (işlenmiş)', rows.filter(r => r.rendered.h1.length !== 1));
list('tek canonical değil', rows.filter(r => r.rendered.canonical.length !== 1 || r.raw.canonical.length !== 1));
if (lang === 'tr') list('işlenmiş metnin %80’inden azı ham HTML’de', rows.filter(r => r.renderedInRaw < 0.8));
