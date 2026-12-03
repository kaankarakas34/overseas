import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const base = new URL(process.argv[2]);
assert.equal(base.hostname, '127.0.0.1', 'Use the local production build server');
const inventory = JSON.parse(readFileSync(new URL('../docs/seo/nav-01-inventory.json', import.meta.url))).inventory;
const services = [
  ['performans-pazarlama', 'performans-pazarlama'],
  ['icerik-produksiyon', 'icerik-pazarlamasi'],
  ['sosyal-medya-yonetimi', 'sosyal-medya-yonetimi'],
  ['saglik-turizmi-crm-yazilimi', 'crm'],
];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE });
const results = [];
try {
  for (const hydrated of [false, true]) {
    const context = await browser.newContext({ javaScriptEnabled: hydrated });
    await context.route('**/*', route => new URL(route.request().url()).origin === base.origin
      ? route.continue() : route.abort());
    const page = await context.newPage();
    for (const [service, alias] of services) {
      const paths = ['/hizmetler/' + service, '/saglik-turizmi-' + alias];
      const [primary, secondary] = paths.map(path => inventory.find(row => row.path === path));
      assert.equal(primary.intent, secondary.intent);
      assert.deepEqual(primary.keywords, secondary.keywords);
      const pair = [];
      for (const path of paths) {
        const response = await page.goto(new URL(path + '/', base).href);
        assert.equal(response.status(), 200, path);
        if (hydrated) await page.locator('#root h1').first().waitFor({ state: 'attached' });
        const h1 = page.locator('h1');
        assert.equal(await h1.count(), 1, path);
        const row = {
          path, hydrated, title: await page.title(), h1: (await h1.innerText()).trim(),
          description: await page.locator('meta[name="description"]').first().getAttribute('content'),
          canonical: await page.locator('link[rel="canonical"]').first().getAttribute('href'),
        };
        assert.ok(row.title && row.h1 && row.description && row.canonical, path);
        pair.push(row);
      }
      assert.equal(pair[0].description, pair[1].description, service);
      if (hydrated) assert.equal(pair[0].h1, pair[1].h1, service);
      results.push(...pair);
    }
    await context.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify(results, null, 2));
