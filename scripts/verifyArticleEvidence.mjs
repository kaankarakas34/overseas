import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium } from '@playwright/test';
import { buildArticleSchema } from '../src/data/articleSchema.mjs';

const base = new URL(process.argv[2]);
assert.equal(base.hostname, '127.0.0.1');
const articles = ['seoArticlesData', 'doctorArticlesData'].flatMap(name =>
  JSON.parse(fs.readFileSync('src/data/' + name + '.json', 'utf8')));
let checked = 0;
for (const article of articles) {
  // This path has a dedicated static landing page before the guide collection is loaded.
  if (article.url === '/saglik-turizmi-reklami-nasil-verilir') continue;
  const html = fs.readFileSync('dist' + article.url + '/index.html', 'utf8');
  const schemas = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .map(match => JSON.parse(match[1])).filter(schema => schema['@type'] === 'Article');
  assert.equal(schemas.length, 1, article.url);
  assert.equal(schemas[0].headline, article.h1);
  assert.equal(schemas[0].author.name, article.author);
  assert.equal(schemas[0].mainEntityOfPage['@id'], 'https://www.overseas.marketing' + article.url);
  assert.ok(!('dateModified' in schemas[0]));
  if (article.publishedDate === '2026') assert.ok(!('datePublished' in schemas[0]));
  else assert.match(schemas[0].datePublished, /^2026-\d\d-\d\d$/);
  assert.ok(html.includes('Yayın: ' + article.publishedDate));
  checked++;
}
assert.equal(buildArticleSchema({...articles[0], publishedDate:'31 Şubat 2026'}).datePublished, undefined);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE });
try {
  const page = await browser.newPage();
  await page.route('**/*', route => new URL(route.request().url()).origin === base.origin
    ? route.continue() : route.abort());
  for (const [url, date] of [
    ['/blog/saglik-turizmi-reklam-mevzuati-2026', '2026-10-19'],
    ['/blog/doktor-google-ads-verebilir-mi', '2026-09-29'],
    ['/saglik-turizmi/nedir', undefined],
  ]) {
    assert.equal((await page.goto(base.origin + url + '/')).status(), 200);
    await page.getByText('Geri Dön', {exact:true}).waitFor();
    const schemas = await page.locator('script[type="application/ld+json"]').evaluateAll(tags =>
      tags.map(tag => JSON.parse(tag.textContent)).filter(schema => schema['@type'] === 'Article'));
    assert.equal(schemas.length, 1, url);
    assert.equal(schemas[0].datePublished, date, url);
    assert.ok(!('dateModified' in schemas[0]));
  }
} finally {
  await browser.close();
}
console.log('PASS', checked, 'static pages, 3 hydrated pages, invalid date omitted');
