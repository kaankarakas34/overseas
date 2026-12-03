import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

const base = new URL(process.argv[2]);
assert.equal(base.hostname, '127.0.0.1');
const directory = '/hizmetler';
const families = {
  '/hizmetler/icerik-marka-yonetimi': ['/hizmetler/sosyal-medya-yonetimi', '/hizmetler/icerik-produksiyon', '/doktor-marka-yonetimi'],
  '/hizmetler/crm-otomasyon': ['/hizmetler/saglik-turizmi-crm-yazilimi', '/hizmetler/yapay-zeka-otomasyon'],
};
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE });
const results = [];
try {
  for (const javascript of [false, true]) {
    const context = await browser.newContext({ javaScriptEnabled: javascript });
    await context.route('**/*', route => new URL(route.request().url()).origin === base.origin
      ? route.continue() : route.abort());
    const page = await context.newPage();
    for (const [hub, children] of Object.entries(families)) {
      for (const neighbor of [directory, ...children]) {
        for (const [source, target] of [[hub, neighbor], [neighbor, hub]]) {
          const response = await page.goto(new URL(source + '/', base).href);
          assert.equal(response.status(), 200);
          if (javascript) await page.locator('#root h1').first().waitFor();
          const matches = page.locator('a[href="' + target + '"]:visible');
          const labels = await matches.evaluateAll(links => links.filter(link =>
            !link.closest('header, footer, nav')).map(link => link.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean));
          assert.ok(labels.length, source + ' → ' + target);
          results.push({ javascript, source, target, labels: [...new Set(labels)] });
        }
      }
    }
    await context.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify(results, null, 2));
