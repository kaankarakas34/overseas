import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium } from '@playwright/test';

const base = new URL(process.argv[2]);
assert.equal(base.hostname, '127.0.0.1');
const paths = fs.readdirSync('dist', { recursive: true })
  .filter(name => name === 'index.html' || name.endsWith('/index.html'))
  .map(name => '/' + name.slice(0, -'index.html'.length).replace(/\/$/, '')).sort();
const pages = new Set(paths);
const redirects = new Map(JSON.parse(fs.readFileSync('vercel.json')).redirects.map(rule => [rule.source, rule.destination]));
const links = new Map();
const errors = [];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE });
try {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  await ctx.route('**/*', route => {
    const request = route.request();
    return new URL(request.url()).origin === base.origin && !['image', 'font', 'media'].includes(request.resourceType())
      ? route.continue() : route.abort();
  });
  const queue = [...paths];
  async function worker() {
    const page = await ctx.newPage();
    while (queue.length) {
      const path = queue.shift();
      try {
        const response = await page.goto(base.origin + path + (path === '/' ? '' : '/'), { waitUntil: 'domcontentloaded' });
        assert.equal(response.status(), 200);
        await page.locator('#root h1').first().waitFor({ state: 'attached', timeout: 4000 });
        const hrefs = await page.locator('#root a[href]').evaluateAll(nodes => nodes.map(a => a.href));
        const destinations = new Set();
        for (const href of hrefs) {
          const url = new URL(href);
          if (![base.origin, 'https://www.overseas.marketing'].includes(url.origin)) continue;
          let target = url.pathname.replace(/\/+$/, '') || '/';
          const visited = new Set();
          while (redirects.has(target) && !visited.has(target)) {
            visited.add(target);
            target = redirects.get(target);
          }
          if (target !== path && pages.has(target)) destinations.add(target);
        }
        links.set(path, destinations);
      } catch (error) {
        errors.push({ path, error: error.message.split('\n')[0] });
      }
    }
    await page.close();
  }
  await Promise.all(Array.from({ length: 4 }, worker));
} finally {
  await browser.close();
}
const depth = new Map([['/', 0]]);
const queue = ['/'];
for (const source of queue) {
  for (const target of links.get(source) ?? []) {
    if (depth.has(target)) continue;
    depth.set(target, depth.get(source) + 1);
    queue.push(target);
  }
}
console.log(JSON.stringify({
  errors: errors.sort((a,b) => a.path.localeCompare(b.path)),
  pages: paths.map(path => ({
    path, rendered: links.has(path), depth: depth.get(path) ?? null,
    incoming: [...links].filter(([, outgoing]) => outgoing.has(path)).map(([source]) => source).sort(),
  })),
}));
