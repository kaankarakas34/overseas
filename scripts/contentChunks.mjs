// Vite eklentisi: rehber ve makale metinlerini sayfa başına ayrı dosyaya böler.
// Önceden bütün metinler tek JavaScript dosyasındaydı ve her ziyaretçi hepsini indiriyordu.
// virtual:content-routes  → adres → { kind, load } listesi (yalnız adresler)
// virtual:content/<adres> → o adresin metni
// virtual:place-slugs     → branş, pazar ve şehir adresleri (metinler ana dosyaya girmesin diye)
// virtual:article-cards   → blog listelerinin kullandığı kısa alanlar
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import ts from 'typescript';

const ROUTES = 'virtual:content-routes';
const ENTRY = 'virtual:content/';
const CARDS = 'virtual:article-cards';
const SLUGS = 'virtual:place-slugs';
const CARD_FIELDS = ['id', 'url', 'category', 'title', 'h1', 'metaDesc', 'primaryKeyword', 'funnel', 'readTime', 'quickAnswer'];
// App.tsx içinde kendi rotası olan adresler
const OWN_ROUTES = ['/saglik-turizmi-ajansi', '/blog/uluslararasi-hasta-departmani-nasil-kurulur'];

export async function loadContent(root = process.cwd()) {
  const load = file => import(pathToFileURL(path.resolve(root, 'src/data', file)).href);
  const json = file => JSON.parse(fs.readFileSync(path.resolve(root, 'src/data', file), 'utf8'));
  const { DOCTOR_PAGES } = await load('doctorServicePages.mjs');
  const { HEALTH_TOURISM_GUIDES } = await load('healthTourismGuides.mjs');
  const articles = json('seoArticlesData.json');
  const pages = new Map();
  const add = (url, kind, data) => { if (!OWN_ROUTES.includes(url) && !pages.has(url)) pages.set(url, { kind, data }); };
  DOCTOR_PAGES.forEach(([tr, en]) => add(tr.path, 'guide', { tr, en }));
  HEALTH_TOURISM_GUIDES.forEach(({ path: url, tr, en }) => add(url, 'guide', { tr, en }));
  articles.forEach(article => add(article.url, 'article', article));
  json('doctorArticlesData.json').forEach(article => add(article.url, 'article', article));
  // Makalenin yerine rehber yayınlanıyorsa kart da rehberin güncel başlığını ve özetini gösterir.
  const texts = guide => ({ title: guide.title.replace(/ \| Overseas.*$/, ''), h1: guide.h1, metaDesc: guide.description, quickAnswer: guide.answer.text });
  const card = article => {
    const guide = pages.get(article.url)?.kind === 'guide' ? pages.get(article.url).data.tr : null;
    const fresh = guide && texts(guide);
    const en = guide && pages.get(article.url).data.en;
    return { ...Object.fromEntries(CARD_FIELDS.map(key => [key, fresh?.[key] ?? article[key]])), ...(en && { en: { ...texts(en), primaryKeyword: en.serviceName } }) };
  };
  // Kalıcı yönlendirilen adresin kartı listede durmaz; okur doğrudan kalan sayfaya gider.
  const { redirects } = JSON.parse(fs.readFileSync(path.resolve(root, 'vercel.json'), 'utf8'));
  const moved = new Set(redirects.map(item => item.source));
  const listed = new Set(articles.map(article => article.url));
  // Eski makalesi olmayan yeni rehberler de listede görünür.
  const added = HEALTH_TOURISM_GUIDES.filter(guide => !listed.has(guide.path))
    .map(({ path: url, tr }) => ({ id: url, url, category: url.startsWith('/doktor-') || ['/dis-hekimi-reklam-yasagi', '/sac-ekimi-yonetmeligi'].includes(url) ? 'Doktor Reklam Mevzuatı' : url === '/saglik-turizmi-reklami-nasil-verilir' ? 'Performans Pazarlama' : 'Hastane & Klinik Yönetimi', primaryKeyword: tr.serviceName, funnel: 'MOFU', readTime: '6 dk okuma' }));
  return { pages, cards: [...articles, ...added].filter(article => !moved.has(article.url)).map(card) };
}

export async function loadPlaceSlugs(root = process.cwd()) {
  const source = fs.readFileSync(path.resolve(root, 'src/data/masterPlanData.ts'), 'utf8');
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } });
  const data = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
  const slugs = list => list.map(item => item.slug);
  return { branches: slugs(data.MASTER_BRANCHES), markets: slugs(data.MASTER_MARKETS), cities: slugs(data.MASTER_CITIES) };
}

const asModule = data => `export default JSON.parse(${JSON.stringify(JSON.stringify(data))});`;

export function contentChunks() {
  let content;
  let places;
  let root;
  let dev;
  return {
    name: 'overseas-content-chunks',
    configResolved(config) { root = config.root; dev = config.command === 'serve'; },
    async buildStart() { [content, places] = await Promise.all([loadContent(root), loadPlaceSlugs(root)]); },
    resolveId(id) { if (id === ROUTES || id === CARDS || id === SLUGS || id.startsWith(ENTRY)) return `\0${id}`; },
    load(id) {
      if (id === `\0${CARDS}`) return asModule(content.cards);
      if (id === `\0${SLUGS}`) return asModule(places);
      if (id === `\0${ROUTES}`) {
        const rows = [...content.pages].map(([url, { kind }]) =>
          `${JSON.stringify(url)}: { kind: ${JSON.stringify(kind)}, load: () => import(${JSON.stringify(ENTRY + url.slice(1))}) }`);
        return `export default {\n${rows.join(',\n')}\n};`;
      }
      if (id.startsWith(`\0${ENTRY}`)) {
        const url = `/${id.slice(ENTRY.length + 1)}`;
        const { kind, data } = content.pages.get(url);
        if (!dev) return asModule(data);
        // Geliştirmede kaynağa bağlan; metin değişince sayfa kendiliğinden yenilensin.
        const at = JSON.stringify(url);
        return kind === 'guide'
          ? `import { HEALTH_TOURISM_GUIDES as g } from '/src/data/healthTourismGuides.mjs';
import { DOCTOR_PAGES as d } from '/src/data/doctorServicePages.mjs';
const p = d.find(([tr]) => tr.path === ${at});
export default p ? { tr: p[0], en: p[1] } : g.find(x => x.path === ${at});`
          : `import a from '/src/data/seoArticlesData.json';
import d from '/src/data/doctorArticlesData.json';
export default [...a, ...d].find(x => x.url === ${at});`;
      }
    },
  };
}
