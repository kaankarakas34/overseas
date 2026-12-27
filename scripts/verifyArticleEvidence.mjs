import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium } from '@playwright/test';
import { HEALTH_TOURISM_GUIDE_PATHS } from '../src/data/healthTourismGuides.mjs';
import { FIRST_PUBLISHED } from '../src/data/firstPublished.mjs';
import { buildArticleSchema } from '../src/data/articleSchema.mjs';

const base = new URL(process.argv[2]);
assert.equal(base.hostname, '127.0.0.1');
const articles = ['seoArticlesData', 'doctorArticlesData'].flatMap(name =>
  JSON.parse(fs.readFileSync('src/data/' + name + '.json', 'utf8')));
let checked = 0;
for (const article of articles) {
  // These paths have a dedicated static page before the guide collection is loaded.
  if (['/doktorlar-icin-seo-ve-geo', '/doktorlar-icin-linkedin-pazarlamasi', '/doktor-pr-medya-tanitimi', '/doktorlar-icin-youtube-instagram-icerik-pazarlamasi', '/doktor-reklam-yonetmeligi', '/doktor-reklam-cezasi', '/saglik-turizmi-ajansi', '/blog/uluslararasi-hasta-departmani-nasil-kurulur', ...HEALTH_TOURISM_GUIDE_PATHS].includes(article.url)) continue;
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
  const identity = JSON.parse(fs.readFileSync('src/data/organizationIdentity.json', 'utf8'));
  for (const javaScriptEnabled of [false, true]) {
    const home = await browser.newPage({ javaScriptEnabled });
    await home.route('**/*', route => new URL(route.request().url()).origin === base.origin
      ? route.continue() : route.abort());
    assert.equal((await home.goto(base.origin)).status(), 200);
    if (javaScriptEnabled) await home.waitForFunction(() => !document.querySelector('script[data-prerender-schema]'));
    await home.waitForFunction(id => [...document.querySelectorAll('script[type="application/ld+json"]')]
      .some(tag => JSON.parse(tag.textContent)['@id'] === id), identity['@id']);
    const identities = await home.locator('script[type="application/ld+json"]').evaluateAll(
      (tags, id) => tags.map(tag => JSON.parse(tag.textContent)).filter(node => node['@id'] === id), identity['@id']);
    assert.equal(identities.length, 1);
    for (const [key, value] of Object.entries(identity)) assert.equal(identities[0][key], value, key);
    assert.equal((await home.request.get(base.origin + new URL(identity.logo).pathname)).status(), 200);
    await home.close();
  }
  // Eski yazı şablonunda tarihli sayfa kalmadı; açılmış sayfada tek Article ve doğru ilk yayın tarihi rehberlerden örneklenir.
  for (const url of ['/antalya-saglik-turizmi/acentalari', '/blog/turkiyede-saglik-turizmi', '/doktor-reklam-yasagi']) {
    assert.equal((await page.goto(base.origin + url + '/')).status(), 200);
    await page.locator('#kisa-cevap').waitFor();
    await page.waitForFunction(() => !document.querySelector('script[data-prerender-schema]'));
    const schemas = await page.locator('script[type="application/ld+json"]').evaluateAll(tags =>
      tags.map(tag => JSON.parse(tag.textContent)).filter(schema => schema['@type'] === 'Article'));
    assert.equal(schemas.length, 1, url);
    assert.ok(FIRST_PUBLISHED[url], url);
    assert.ok(schemas[0].datePublished.startsWith(FIRST_PUBLISHED[url]), url);
  }
} finally {
  await browser.close();
}
console.log('PASS', checked, 'static pages, 3 hydrated pages, invalid date omitted');
