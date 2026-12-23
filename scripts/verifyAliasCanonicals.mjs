// Reads dist/ after a build. Every sitemap page must name itself as canonical;
// every service alias must be built, name its main page and stay out of the
// sitemap; no built page may link to an alias.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { SERVICE_ALIASES } from '../src/data/serviceAliases.mjs';

const host = 'https://www.overseas.marketing';
const html = p => {
  const file = [`dist${p}.html`, `dist${p}/index.html`].find(f => fs.existsSync(f)) ?? (p === '/' ? 'dist/index.html' : null);
  assert.ok(file, `${p} is not built`);
  return fs.readFileSync(file, 'utf8');
};
const canonical = p => (html(p).match(/<link[^>]*canonical[^>]*href="([^"]*)"/)?.[1] ?? '').replace(host, '') || '/';
const listed = [...fs.readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]*)<\/loc>/g)].map(m => m[1].replace(host, '') || '/');

for (const p of listed) assert.equal(canonical(p), p, `${p} is in the sitemap but names another canonical`);
for (const [alias, main] of Object.entries(SERVICE_ALIASES)) {
  assert.equal(canonical(alias), main);
  assert.ok(!listed.includes(alias), `${alias} is in the sitemap`);
  assert.ok(listed.includes(main), `${main} is missing from the sitemap`);
}
for (const f of fs.readdirSync('dist', { recursive: true }).filter(f => f.endsWith('.html'))) {
  const text = fs.readFileSync(path.join('dist', f), 'utf8');
  for (const alias of Object.keys(SERVICE_ALIASES)) assert.ok(!text.includes(`href="${alias}"`), `${f} links to ${alias}`);
}
console.log(`PASS ${listed.length} sitemap pages, ${Object.keys(SERVICE_ALIASES).length} aliases`);
