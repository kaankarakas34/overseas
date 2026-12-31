// OPS-01 yayın kapısı: docs/seo/icerik-stratejisi.md kurallarından makineyle bakılabilenler.
// Çalıştırma: npm run build && node scripts/verifyContentPackage.mjs [/yol ...]   (yol verilmezse bütün sayfalar)
// Yalnız dist/ ve rehber verisini okur; ağa çıkmaz. HATA varsa çıkış kodu 1. UYARI insan gözü ister, yayını durdurmaz.
import fs from 'node:fs';
import { HEALTH_TOURISM_GUIDES } from '../src/data/healthTourismGuides.mjs';
import { UK_PAGES } from '../src/data/ukPages.mjs';
import { FIRST_PUBLISHED } from '../src/data/firstPublished.mjs';

const only = process.argv.slice(2);
const pages = [...fs.readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)/g)].map(match => new URL(match[1]).pathname);
const live = new Set(pages);
const missing = only.filter(page => !live.has(page));
if (missing.length) { console.error(`Site haritasında yok: ${missing.join(', ')}`); process.exit(1); }
const problems = [];
const add = (level, page, text) => { if (!only.length || only.includes(page)) problems.push([level, page, text]); };
const decode = text => text.replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
// Kesin vaat kalıpları. Olumsuz cümle ("garanti edilmez") bu kalıplara girmez.
const PROMISE = /garanti (ediyoruz|ederiz|veriyoruz|sunuyoruz)|(?<![“"])garantili (sonuç|hasta|sıralama|tedavi)|(birinci|ilk) sıra(ya)? garanti|kesin sonuç (alır|alırsınız|verir|veriyor|sağlar|garanti)|%\s?100 (başarı|memnuniyet|sonuç)|we guarantee|guaranteed (results|patients|rankings?)|100% (success|satisfaction)/gi;
const NEGATIVE = /(değil|verilmez|vermez|vermeyin|edilmez|etmez|veriyorsa|yazmayın|yazılmaz|kullanmayın|kaçının|yasak|olmaz|yoktur|yok\b|inanmayın|şüphe|uyarı|risk|hayır|\bnot\b|\bno\b|never|avoid|don't|cannot|\bbans?\b|prohibit|warning|beware)/i;

const titles = new Map();
const descriptions = new Map();
const inbound = new Map();
for (const page of pages) {
  const html = fs.readFileSync(page === '/' ? 'dist/index.html' : `dist${page}/index.html`, 'utf8');
  const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] ?? '');
  const description = decode(html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/)?.[1] ?? '');
  const h1 = [...html.matchAll(/<h1[\s>]/g)].length;
  if (h1 !== 1) add('HATA', page, `${h1} adet H1`);
  if (!title) add('HATA', page, 'başlık yok');
  if (!description) add('HATA', page, 'açıklama yok');
  titles.set(title, [...(titles.get(title) ?? []), page]);
  descriptions.set(description, [...(descriptions.get(description) ?? []), page]);
  if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html)) add('HATA', page, 'site haritasında ama noindex');
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? html;
  for (const target of new Set([...main.matchAll(/<a[^>]+href="(\/[^"#?]*)/g)].map(match => match[1].replace(/(.)\/$/, '$1')))) if (target !== page) inbound.set(target, (inbound.get(target) ?? 0) + 1);
  const text = decode(main.replace(/<script[\s\S]*?<\/script>/g, ' '));
  for (const match of text.matchAll(PROMISE)) {
    const around = text.slice(Math.max(0, match.index - 90), match.index + match[0].length + 90);
    if (!NEGATIVE.test(around)) add('UYARI', page, `vaat gibi okunabilir: “…${around}…”`);
  }
}
for (const [kind, map] of [['başlık', titles], ['açıklama', descriptions]]) for (const [value, list] of map) if (value && list.length > 1) for (const page of list) add('HATA', page, `aynı ${kind}: ${list.filter(item => item !== page).join(', ')}`);

const LINK = /\]\((\/[^)#?\s]*)/g;
// Ana sayfa da sayılır: ajans hizmetinin asıl sayfası odur.
const SERVICE = /^\/($|saglik-turizmi-araci-kurulus-pazarlama$|hizmetler\/|saglik-turizmi-(google-ads|meta-reklamlari|seo|dijital-pazarlama|reklam-ajansi)|[a-z-]*(ajansi|yonetimi|tasarimi)$|doktorlar-icin-|[a-z]+-saglik-turizmi-reklamlari$)/;
const unlinked = new Set();
for (const guide of HEALTH_TOURISM_GUIDES) {
  const { path: page, tr, en } = guide;
  if (!live.has(page)) { problems.push(['HATA', page, 'rehber verisinde var, site haritasında yok']); continue; }
  if (!inbound.get(page)) add('HATA', page, 'hiçbir sayfanın ana bölümünden bağlantı almıyor');
  const languages = en?.lang === 'tr' ? [['tr', tr]] : [['tr', tr], ['en', en]]; // İngilizcesi olmayan rehber yalnız Türkçe denetlenir
  for (const [lang, content] of languages) {
    if (!content) { add('HATA', page, `${lang} metni yok`); continue; }
    const text = JSON.stringify(content);
    if (!content.answer) add('HATA', page, `${lang}: kısa cevap yok`);
    if (!content.sources?.length) add('UYARI', page, `${lang}: kaynak listesi yok`);
    for (const [label, url] of content.sources ?? []) if (!label || !/^(https:\/\/|\/)/.test(url)) add('HATA', page, `${lang}: bozuk kaynak “${label}” ${url}`);
    if (!/^\d{4}-\d\d-\d\d$/.test(content.updated ?? '')) add('HATA', page, `${lang}: güncelleme tarihi yok`);
    else if (FIRST_PUBLISHED[page] && content.updated < FIRST_PUBLISHED[page]) add('HATA', page, `${lang}: güncelleme tarihi ilk yayından eski`);
    const ids = (content.sections ?? []).map(section => section.id);
    if (ids.length < 2) add('HATA', page, `${lang}: en az iki bölüm yok`);
    if (new Set(ids).size !== ids.length) add('HATA', page, `${lang}: aynı bölüm kimliği iki kez`);
    const links = [...text.matchAll(LINK)].map(match => match[1]);
    if (!links.some(link => SERVICE.test(link))) unlinked.add(page);
    for (const link of links) if (!live.has(link)) add('HATA', page, `${lang}: açık olmayan adrese bağlantı ${link}`);
    if (lang === 'en' && /[ğşıİĞŞ]/.test(`${content.title ?? ''} ${content.answer ?? ''}`)) add('UYARI', page, 'en: başlık veya cevapta Türkçe harf');
  }
  if (unlinked.has(page)) add('UYARI', page, 'metninde hizmet sayfasına bağlantı yok (Türkçe, İngilizce veya ikisi)');
  const shape = content => (content?.sections ?? []).map(section => section.id).join();
  if (tr && en && shape(tr) !== shape(en)) add('HATA', page, 'Türkçe ve İngilizce bölümler farklı');
  if (tr && en && tr.updated !== en.updated) add('UYARI', page, `tarihler farklı: tr ${tr.updated}, en ${en.updated}`);
}

// İngiltere sayfaları bağımsızdır: ham HTML'i İngilizce olmalı, Türkçe sayfaya dil eşi olarak bağlanmamalı.
for (const { path: page, sources, sections } of UK_PAGES) {
  if (!live.has(page)) { add('HATA', page, 'İngiltere sayfası site haritasında yok'); continue; }
  const html = fs.readFileSync(`dist${page}/index.html`, 'utf8');
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '';
  if (!html.includes('<html lang="en-GB"')) add('HATA', page, 'sayfa dili en-GB değil');
  if (/<link[^>]+hreflang=/i.test(html)) add('HATA', page, 'bağımsız sayfada dil eşi bağlantısı var');
  if (/[ğĞıİşŞ]/.test(decode(main).replaceAll('Kaan Karakaş', ''))) add('HATA', page, 'gövdede Türkçe metin var');
  if (!sources.length || sections.length < 2) add('HATA', page, 'kaynak veya bölüm eksik');
  if (!inbound.get(page)) add('HATA', page, 'hiçbir sayfanın ana bölümünden bağlantı almıyor');
  for (const [, target] of main.matchAll(/<a[^>]+href="(\/[^"#?]*)/g)) if (!live.has(target)) add('HATA', page, `açık olmayan adrese bağlantı ${target}`);
}

const errors = problems.filter(([level]) => level === 'HATA');
for (const [level, page, text] of problems.sort()) console.log(`${level} ${page} · ${text}`);
console.log(`${only.length || pages.length} sayfa, ${HEALTH_TOURISM_GUIDES.length} rehber: ${errors.length} hata, ${problems.length - errors.length} uyarı`);
process.exitCode = errors.length ? 1 : 0;
