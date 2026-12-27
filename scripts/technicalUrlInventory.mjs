import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const base = 'https://www.overseas.marketing';
const route = url => new URL(url, base).pathname.replace(/\/$/, '') || '/';
const main = JSON.parse(read('src/data/seoArticlesData.json'));
const doctor = JSON.parse(read('src/data/doctorArticlesData.json'));

// NAV-01 supplies the editorial roles. Static output and sitemap are read afresh.
const existing = JSON.parse(read('docs/seo/nav-01-inventory.json')).inventory;
// Search Console URL Inspection results, one row per sitemap URL.
const indexed = new Map(read('docs/seo/tech-01-google-dizin.csv').split(/\r?\n/).slice(1).filter(Boolean)
  .map(line => [line.split(',')[0], line.match(/"([^"]*)"/)[1]]));
const rows = new Map();
function add(url, source, fields = {}) {
  const key = route(url);
  const row = rows.get(key) ?? { route: key, sources: new Set() };
  row.sources.add(source);
  Object.assign(row, fields);
  rows.set(key, row);
}

for (const row of existing) {
  // Sitemap membership is explicitly recalculated, rather than copied from NAV-01.
  for (const source of row.sources.filter(source => source !== 'public/sitemap.xml')) {
    add(row.path, source, { role: row.role, title: row.title });
  }
}
for (const [data, source] of [[main, 'SEO guide JSON'], [doctor, 'Doctor guide JSON']]) {
  for (const row of data) add(row.url, source, { role: 'Guide article', title: row.title, date: row.publishedDate });
}

const sitemap = [...read('public/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
for (const url of sitemap) add(url, 'Sitemap', { inSitemap: true });

function attribute(tag, name) {
  return tag?.match(new RegExp(`\\s${name}=(["'])(.*?)\\1`, 'i'))?.[2] ?? '';
}
const getTag = (html, tag, name, value) => [...html.matchAll(new RegExp('<' + tag + '\\b[^>]*>', 'gi'))]
  .map(match => match[0]).find(markup => attribute(markup, name).toLowerCase() === value);
function addStatic(dir, relative = '') {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, item.name);
    const sub = relative + '/' + item.name;
    if (item.isDirectory() && item.name !== 'assets') addStatic(file, sub);
    if (!item.isFile() || item.name !== 'index.html') continue;
    const html = fs.readFileSync(file, 'utf8');
    add(relative || '/', 'Prerendered HTML', {
      lang: attribute(html.match(/<html\b[^>]*>/i)?.[0], 'lang'),
      renderedTitle: html.match(/<title\b[^>]*>([^<]*)<\/title>/i)?.[1] ?? '',
      titleH1: html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1].replace(/<[^>]*>/g, '') ?? '',
      description: attribute(getTag(html, 'meta', 'name', 'description'), 'content'),
      robots: attribute(getTag(html, 'meta', 'name', 'robots'), 'content'),
      canonical: attribute(getTag(html, 'link', 'rel', 'canonical'), 'href'),
      staticHtml: true,
    });
  }
}

addStatic(path.join(root, 'dist'));
const ordered = [...rows.values()].sort((a, b) => a.route.localeCompare(b.route, 'tr'));
if (ordered.some(row => row.inSitemap && !row.sources.has('Sitemap'))) throw new Error('Sitemap data not reconciled');
const columns = ['url', 'page_type', 'sources', 'language', 'in_sitemap', 'prerendered', 'robots_meta', 'declared_canonical', 'google_index_status', 'title', 'h1', 'meta_description', 'content_published_date'];
const csv = value => '"' + String(value ?? '').replace(/\s+/g, ' ').replaceAll('"','""').trim() + '"';
console.log(columns.join(','));
for (const row of ordered) {
  const role = row.role || (row.route.startsWith('/blog/') ? 'Older blog article / review needed' : 'Review needed');
  console.log([base + row.route, role, [...row.sources].join('; '), row.lang, Boolean(row.inSitemap), Boolean(row.staticHtml),
    row.robots, row.canonical, indexed.get(row.route) ?? 'UNVERIFIED_GSC', row.renderedTitle || row.title, row.titleH1, row.description, row.date].map(csv).join(','));
}
const uniqueGuidePaths = new Set([...main, ...doctor].map(row => route(row.url)));
const sourceLinks = new Set([...main, ...doctor].flatMap(row => (row.officialSources ?? []).map(source => source.url || source.href).filter(Boolean)));
const oldBlog = ordered.filter(row => row.route.startsWith('/blog/') && !uniqueGuidePaths.has(row.route));
console.error(JSON.stringify({
  inventoryUrls: ordered.length, sitemapEntries: sitemap.length, distinctSitemapUrls: new Set(sitemap).size,
  prerenderedUrls: ordered.filter(row => row.staticHtml).length,
  noindexPrerendered: ordered.filter(row => /\bnoindex\b/i.test(row.robots ?? '')).map(row => row.route),
  seoGuideRecords: main.length, doctorGuideRecords: doctor.length, distinctGuideUrls: uniqueGuidePaths.size,
  distinctSourceUrls: sourceLinks.size, olderBlogCandidates: oldBlog.map(row => row.route),
  sitemapWithoutPrerender: ordered.filter(row => row.inSitemap && !row.staticHtml).map(row => row.route),
}, null, 2));
