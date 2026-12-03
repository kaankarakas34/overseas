import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const base = new URL('https://www.overseas.marketing');
const redirects = new Map(JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8')).redirects
  .filter(entry => entry.source.startsWith('/') && entry.destination.startsWith('/'))
  .map(entry => [entry.source, entry.destination]));
const tracked = [["/hizmetler/saglik-turizmi-google-ads","/saglik-turizmi-google-ads"],
  ["/hizmetler/saglik-turizmi-meta-reklamlari","/saglik-turizmi-meta-reklamlari"],
  ["/hizmetler/klinik-web-tasarim","/saglik-turizmi-web-tasarim"],
  ["/hizmetler/saglik-turizmi-landing-page","/saglik-turizmi-landing-page"],
  ["/blog/saglik-turizmi-landing-page-rehberi","/blog/saglik-turizmi-landing-page-nasil-olmali"],
  ["/blog/saglik-turizmi-seo-ve-geo-entegrasyonu","/saglik-turizmi/seo-geo-stratejisi"],
  ["/blog/saglik-turizmi-geo-nedir","/blog/geo-ile-seo-arasindaki-fark"],
  ["/blog/saglik-turizmi-crm-secimi","/blog/saglik-turizminde-lead-kalitesi"],
  ["/blog/saglik-turizmi-sosyal-medya-yonetimi","/blog/saglik-turizmi-icin-instagram-reklamlari-nasil-verilir"],
  ["/blog/saglik-turizmi-video-produksiyon","/doktorlar-icin-youtube-instagram-icerik-pazarlamasi"],
  ["/blog/saglik-turizminde-yapay-zeka-kullanimi","/blog/ai-sistemleri-klinik-bilgilerini-nereden-alir"]];
const normalize = pathname => pathname.replace(/\/+$/, '') || '/';
const first = (html, pattern) => html.match(pattern)?.[1] ?? '';
const pages = new Map();

function walk(directory, prefix = '') {
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, item.name);
    if (item.isDirectory() && item.name !== 'assets') walk(file, prefix + '/' + item.name);
    if (!item.isFile() || item.name !== 'index.html') continue;
    const html = fs.readFileSync(file, 'utf8');
    pages.set(prefix || '/', {
      html,
      canonical: first(html, /<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i),
      h1: first(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i),
      robots: first(html, /<meta\b[^>]*name="robots"[^>]*content="([^"]+)"/i),
    });
  }
}
walk(dist);
const sitemap = new Set([...fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(([, url]) => normalize(new URL(url).pathname)));

const links = new Map();
const unresolved = new Map();
const incoming = new Map();
const navLinks = new Map();
for (const [from, { html }] of pages) {
  const edges = new Set();
  const anchors = [...html.matchAll(/<a\b[^>]*?\bhref\s*=\s*(["'])(.*?)\1/gi)].map(match => match[2]);
  navLinks.set(from, anchors);
  for (const href of anchors) {
    if (!href || href.startsWith('#')) continue;
    let url;
    try { url = new URL(href.replaceAll('&amp;', '&'), new URL(from, base)); } catch { continue; }
    if (url.origin !== base.origin || /\.(?:pdf|jpg|png|webp|svg|zip|xml|txt)$/i.test(url.pathname)) continue;
    const initial = normalize(url.pathname);
    let target = initial;
    const traversed = new Set();
    while (redirects.has(target) && !traversed.has(target)) {
      traversed.add(target);
      target = normalize(new URL(redirects.get(target), base).pathname);
    }
    if (!pages.has(target)) {
      if (!unresolved.has(initial)) unresolved.set(initial, new Set());
      unresolved.get(initial).add(from);
      continue;
    }
    if (from === target) continue;
    edges.add(target);
    if (!incoming.has(target)) incoming.set(target, new Set());
    incoming.get(target).add(from);
  }
  links.set(from, edges);
}

const depths = new Map([['/', 0]]);
const queue = ['/'];
for (let i = 0; i < queue.length; i++) {
  const from = queue[i];
  for (const to of links.get(from) ?? []) {
    if (depths.has(to)) continue;
    depths.set(to, depths.get(from) + 1);
    queue.push(to);
  }
}

const indexableCanonical = [...sitemap].filter(route => {
  const page = pages.get(route);
  return page && !redirects.has(route) && !/\bnoindex\b/i.test(page.robots) && page.canonical
    && new URL(page.canonical, base).origin === base.origin
    && normalize(new URL(page.canonical, base).pathname) === route;
});
const depthCounts = {};
for (const route of indexableCanonical) {
  const depth = depths.get(route) ?? 'unreachable';
  depthCounts[depth] = (depthCounts[depth] ?? 0) + 1;
}

const results = {
  prerenderedPages: pages.size,
  sitemapSelfCanonicalNonRedirectPages: indexableCanonical.length,
  homepageDepthCounts: depthCounts,
  noIncomingLinks: indexableCanonical.filter(route => route !== '/' && !incoming.has(route)),
  unreachableFromHomepage: indexableCanonical.filter(route => !depths.has(route)),
  unresolvedPaths: Object.fromEntries([...unresolved].map(([key, value]) => [key, [...value]])),
};
if (process.argv.includes('--page-map')) {
  const eligible = new Set(indexableCanonical);
  const pageMap = [...pages].map(([route, page]) => ({
    route,
    sitemap: sitemap.has(route),
    noindex: /\bnoindex\b/i.test(page.robots),
    eligible: eligible.has(route),
    homepageDepth: depths.get(route) ?? null,
    incoming: [...(incoming.get(route) ?? [])].sort(),
  }));
  console.log(JSON.stringify(pageMap.sort((a, b) => a.route.localeCompare(b.route)), null, 2));
} else {
  console.log(JSON.stringify(results, null, 2));
}

if (process.argv.includes('--verify')) {
  const relationData = fs.readFileSync(path.join(root, 'src/data/serviceRelationsData.json'), 'utf8');
  const failures = tracked.flatMap(([oldPath, target]) => {
    const page = pages.get(target);
    const issues = [];
    if (unresolved.has(oldPath) || relationData.includes('"' + oldPath + '"')) issues.push('stale link: ' + oldPath);
    if (!page?.h1 || /\bnoindex\b/i.test(page.robots) || !page.canonical
      || new URL(page.canonical, base).origin !== base.origin
      || normalize(new URL(page.canonical, base).pathname) !== target) issues.push('invalid target: ' + target);
    if (![...navLinks.values()].some(anchors => anchors.includes(target))) issues.push('no generated anchor: ' + target);
    return issues;
  });
  if (failures.length) {
    for (const failure of failures) console.error(failure);
    process.exitCode = 1;
  } else console.error('PASS: 11 repaired targets are present, crawlable and self-canonical in built HTML.');
}
