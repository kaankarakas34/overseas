import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SERVICE_ALIASES } from '../src/data/serviceAliases.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const site = 'https://www.overseas.marketing';
const dist = path.join(root, 'dist');
const get = name => fs.readFileSync(path.join(root, name), 'utf8');
const sitemap = get('dist/sitemap.xml');
assert.equal(sitemap, get('public/sitemap.xml'), 'public and dist sitemap match');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
const permanent = (JSON.parse(get('vercel.json')).redirects ?? [])
  .filter(rule => rule.permanent === true || rule.statusCode === 301 || rule.statusCode === 308);
const sources = new Set(permanent.map(rule => rule.source));
const destinations = new Set(permanent.map(rule => new URL(rule.destination, site)).filter(url => url.origin === site).map(url => url.pathname));
const paths = new Set(urls.map(url => url.pathname));
assert.equal(paths.size, urls.length, 'no duplicate paths');
assert.ok(urls.every(url => url.origin === site && !url.search && !url.hash), 'sitemap contains only clean production URLs');

const expected = new Set();
function walk(directory, prefix = '') {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory() && entry.name !== 'assets') walk(file, prefix + '/' + entry.name);
    if (!entry.isFile() || entry.name !== 'index.html') continue;
    const route = prefix || '/';
    const html = fs.readFileSync(file, 'utf8');
    const robots = html.match(/<meta\b[^>]*name=["']robots["'][^>]*content=["']([^"']+)/i)?.[1] ?? '';
    if (sources.has(route) || /\bnoindex\b/i.test(robots)) continue;
    const canonicals = [...html.matchAll(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)/gi)];
    assert.equal(canonicals.length, 1, route + ' must have one canonical');
    assert.equal(new URL(canonicals[0][1]).href, site + (SERVICE_ALIASES[route] ?? route), route + ' must keep the correct canonical');
    if (SERVICE_ALIASES[route]) continue; // open to visitors, listed under its main address
    expected.add(route);
  }
}
walk(dist);
assert.deepEqual([...paths].sort(), [...expected].sort(), 'sitemap equals built indexable routes minus permanent redirect sources');
assert.ok([...sources].every(src => !paths.has(src)), 'permanent redirect sources are omitted');
// Resim yönlendirmeleri sayfa değildir: site haritasında aranmaz, dosyanın derlemede bulunması denetlenir.
const isImage = dst => /\.(webp|jpe?g|png|svg)$/i.test(dst);
assert.ok([...destinations].every(dst => isImage(dst) ? fs.existsSync(path.join(dist, dst)) : paths.has(dst)), 'each local redirect destination remains listed');
console.log('PASS: %d listed direct URLs, %d permanent sources omitted, %d destinations kept', paths.size, sources.size, destinations.size);
