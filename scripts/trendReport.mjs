// Eğilim ve deney raporu (TECH-16, OLCUM-01). Yalnız okur: Search Console.
// Çalıştırma: node scripts/trendReport.mjs [YYYY-AA-GG]
// Canlı siteye istek göndermez. Anahtar repoda durmaz: OVERSEAS_GSC_KEY ya da ~/.config/overseas-seo/google-service-account.json
// Deney kararını vermez; karar kuralı docs/seo/growth-02-deney-defteri.md dosyasındadır.
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { FIRST_PUBLISHED } from '../src/data/firstPublished.mjs';

const SITE = 'sc-domain:overseas.marketing';
const OUT = 'docs/seo/haftalik';
const today = process.argv[2] ?? new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Istanbul' });
if (!/^\d{4}-\d\d-\d\d$/.test(today)) throw new Error('Tarih YYYY-AA-GG biçiminde yazılmalı');
// Deney defterindeki başlangıç haftası.
const BASE = ['2026-12-22', '2026-12-28'];

// Aramadaki kelimelerin hepsi geçiyorsa "yakın arama" sayılır; bir arama birden çok satıra girebilir.
const MAIN = [
  ['sağlık turizmi reklam ajansı', /sa[gğ]l[iı]k turizm.*reklam.*ajans/],
  ['sağlık turizmi ajansı', /sa[gğ]l[iı]k turizm.*ajans/],
  ['sağlık turizmi dijital pazarlama ajansı', /sa[gğ]l[iı]k turizm.*dijital.*(pazarlama|ajans)/],
  ['sağlık turizmi pazarlama ajansı', /sa[gğ]l[iı]k turizm.*pazarlama/],
  ['istanbul sağlık turizmi reklam ajansı', /istanbul.*(sa[gğ]l[iı]k|medikal).*(ajans|reklam)/],
  ['sağlık turizmi seo ajansı', /(sa[gğ]l[iı]k|medikal) turizm.*\bseo\b|\bseo\b.*sa[gğ]l[iı]k turizm/],
  ['sağlık turizmi reklam yönetimi', /sa[gğ]l[iı]k turizm.*reklam/],
  ['doktor reklam ajansı', /(doktor|hekim).*(reklam|pazarlama).*ajans/],
];
const EXPERIMENTS = [
  ['D1', 'Ülke sayfaları', ['/almanya-saglik-turizmi-reklamlari', '/ingiltere-saglik-turizmi-reklamlari', '/hollanda-saglik-turizmi-reklamlari', '/fransa-saglik-turizmi-reklamlari']],
  ['D2', 'Kısa hekim yazıları', ['/blog/doktor-hasta-yorumu-paylasabilir-mi', '/blog/doktor-oncesi-sonrasi-fotograf', '/blog/doktor-instagram-reklami-verebilir-mi', '/blog/doktor-google-ads-verebilir-mi']],
  ['D3', 'Birleşen branş sayfaları', ['/sac-ekimi-reklam-ajansi', '/dis-klinigi-reklam-ajansi', '/plastik-cerrahi-reklam-ajansi']],
  ['D4', 'Başvuru formları yazısı', ['/blog/saglik-turizmi-yetki-belgesi-basvuru-formlari']],
  ['D7', 'İstanbul ve klinik ajans sayfaları', ['/istanbul-saglik-turizmi-reklam-ajansi', '/klinik-reklam-ajansi']],
  ['D15', 'GEO hizmet sayfası', ['/hizmetler/geo-generative-engine-optimization']],
  ['D17', 'Google Ads, hasta bulma ve reklam rehberleri', ['/saglik-turizmi-google-ads', '/blog/saglik-turizmi-icin-google-ads-nasil-yapilir', '/blog/saglik-turizminde-hasta-nasil-bulunur', '/saglik-turizmi-reklami-nasil-verilir']],
  ['D18', 'Sağlık turizmi SEO sayfası', ['/saglik-turizmi-seo']],
  ['D19', 'Web sitesi sayfaları', ['/hizmetler/web-sitesi-landing-page', '/doktor-web-sitesi-tasarimi', '/saglik-turizmi-araci-kurulus-pazarlama']],
  ['D20', 'Dijital pazarlama ve uluslararası SEO', ['/saglik-turizmi-dijital-pazarlama', '/hizmetler/uluslararasi-seo-hizmeti']],
  ['D21', 'ChatGPT SEO ve yapay zekâ görünürlüğü rehberleri', ['/blog/chatgpt-seo-nedir', '/blog/yapay-zeka-gorunurluk-analizi-nasil-yapilir', '/blog/geo-ile-seo-arasindaki-fark']],
  ['D22', 'CRM hizmet sayfası', ['/hizmetler/saglik-turizmi-crm-yazilimi']],
  ['D9', 'Meta reklam sayfası', ['/saglik-turizmi-meta-reklamlari']],
  ['D10', 'Ana sayfa', ['/']],
  ['D11', 'Markalaşma rehberi', ['/blog/saglik-turizminde-markalasma']],
  ['D12', 'CRM ve içerik merkezleri', ['/hizmetler/crm-otomasyon', '/hizmetler/icerik-marka-yonetimi']],
];
const live = new Set([...fs.readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)/g)].map(match => new URL(match[1]).pathname));
const absent = EXPERIMENTS.flatMap(([, , pages]) => pages).filter(page => !live.has(page));
if (absent.length) throw new Error(`Deney sayfası site haritasında yok: ${absent.join(', ')}`);

const call = (url, options = {}) => fetch(url, { ...options, signal: AbortSignal.timeout(25000) });
const key = JSON.parse(fs.readFileSync(process.env.OVERSEAS_GSC_KEY ?? path.join(os.homedir(), '.config/overseas-seo/google-service-account.json'), 'utf8'));
const part = value => Buffer.from(JSON.stringify(value)).toString('base64url');
const now = Math.floor(Date.now() / 1000);
const unsigned = `${part({ alg: 'RS256', typ: 'JWT' })}.${part({ iss: key.client_email, scope: 'https://www.googleapis.com/auth/webmasters.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3000 })}`;
const assertion = `${unsigned}.${crypto.sign('RSA-SHA256', Buffer.from(unsigned), key.private_key).toString('base64url')}`;
const token = await (await call('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }) })).json();
if (!token.access_token) throw new Error(`Google girişi başarısız: ${token.error}`);
const query = async (startDate, endDate, dimensions, extra = {}) => {
  const data = await (await call(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`, { method: 'POST', headers: { Authorization: `Bearer ${token.access_token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ startDate, endDate, dimensions, rowLimit: 25000, ...extra }) })).json();
  if (data.error) throw new Error(data.error.message);
  return data.rows ?? [];
};
const shift = (date, days) => new Date(Date.parse(date) + days * 864e5).toISOString().slice(0, 10);
const span = ([start, end]) => (Date.parse(end) - Date.parse(start)) / 864e5 + 1;
const strip = url => new URL(url).pathname.replace(/(.)\/$/, '$1');
const isBrand = text => /over\s?seas|kaan karaka[sş]/i.test(text);
const num = (value, digits = 1) => value.toFixed(digits).replace('.', ',');

// Yalnız kesinleşmiş günler okunur (API varsayılanı).
const days = (await query(shift(today, -200), today, ['date'])).map(row => ({ date: row.keys[0], ...row }));
if (!days.length) throw new Error('Search Console veri vermedi');
const first = days[0].date;
const last = days.at(-1).date;
const window = (length, offset = 0) => [shift(last, 1 - length - offset), shift(last, -offset)];
const clip = ([start, end]) => [start < first ? first : start, end];
const total = rows => {
  const impressions = rows.reduce((sum, row) => sum + row.impressions, 0);
  return { impressions, clicks: rows.reduce((sum, row) => sum + row.clicks, 0), position: impressions ? rows.reduce((sum, row) => sum + row.position * row.impressions, 0) / impressions : 0 };
};
const load = async period => {
  const [all, queries, pages, devices, countries] = await Promise.all([query(...period, []), query(...period, ['query']), query(...period, ['page']), query(...period, ['device']), query(...period, ['country'])]);
  return { period, length: span(period), all: total(all), queries, pages, devices, countries };
};
const recent = clip(window(28));
const pairs = [28, 90].map(length => [length, window(length), window(length, length)]);
const [current, base, ...loaded] = await Promise.all([load(recent), load(BASE), ...pairs.flatMap(([, a, b]) => b[0] >= first ? [load(a), load(b)] : [null, null])]);

const cells = (data, length) => data.impressions ? `${data.impressions} / ${data.clicks} | ${num(data.impressions / length)} | ${num(data.position)}` : '0 / 0 | 0 | —';
const pick = (data, test) => total(data.queries.filter(row => test(row.keys[0].toLocaleLowerCase('tr'))));
const pageTotal = (data, pages) => total(data.pages.filter(row => pages.includes(strip(row.keys[0]))));
const device = (data, name) => total(data.devices.filter(row => row.keys[0] === name));
const change = (a, b) => b ? `${a >= b ? '+' : '−'}%${num(Math.abs(a - b) / b * 100, 0)}` : '—';
const comparisons = pairs.map(([length, , before], i) => {
  const [a, b] = [loaded[i * 2], loaded[i * 2 + 1]];
  if (!a) return `### ${length} gün\n\nHenüz karşılaştırılamaz. Mülkte veri ${first} tarihinde başlıyor; iki eşit dönem için son kesin gün en az ${shift(first, length * 2 - 1)} olmalı.`;
  const rows = [['Toplam', a.all, b.all], ['Mobil', device(a, 'MOBILE'), device(b, 'MOBILE')], ['Masaüstü', device(a, 'DESKTOP'), device(b, 'DESKTOP')], ['Marka', pick(a, isBrand), pick(b, isBrand)], ['Marka dışı', pick(a, text => !isBrand(text)), pick(b, text => !isBrand(text))]];
  return `### ${length} gün\n\n${a.period.join(' – ')} ile ${before.join(' – ')} karşılaştırıldı.\n\n| Bölüm | Gösterim / tıklama | Önceki | Gösterim değişimi | Sıra | Önceki sıra |\n|---|--:|--:|--:|--:|--:|\n${rows.map(([name, x, y]) => `| ${name} | ${x.impressions} / ${x.clicks} | ${y.impressions} / ${y.clicks} | ${change(x.impressions, y.impressions)} | ${x.impressions ? num(x.position) : '—'} | ${y.impressions ? num(y.position) : '—'} |`).join('\n')}`;
});
const weeks = [];
for (let end = last; end >= first; end = shift(end, -7)) {
  const items = days.filter(day => day.date > shift(end, -7) && day.date <= end);
  if (items.length) weeks.push([items[0].date, end, items.length, total(items)]);
}
const published = {};
for (const [page, date] of Object.entries(FIRST_PUBLISHED)) if (live.has(page)) published[date.slice(0, 7)] = (published[date.slice(0, 7)] ?? 0) + 1;
const experimentRows = EXPERIMENTS.map(([id, name, pages]) => {
  const now28 = pageTotal(current, pages);
  const enough = current.length < 28 ? `süre dolmadı; bu hızla 28 günde yaklaşık ${Math.round(now28.impressions / current.length * 28)} gösterim` : now28.impressions < 100 ? 'belirsiz: 100 gösterimden az' : 'karar verilebilir';
  return `| ${id} | ${name} | ${cells(pageTotal(base, pages), base.length)} | ${cells(now28, current.length)} | ${enough} |`;
});
const pageRows = EXPERIMENTS.filter(([, , pages]) => pages.length > 1).flatMap(([id, , pages]) => pages.map(page => `| ${id} | \`${page}\` | ${cells(pageTotal(base, [page]), base.length)} | ${cells(pageTotal(current, [page]), current.length)} |`));
const heads = '| Gösterim / tıklama | Günlük | Sıra | Gösterim / tıklama | Günlük | Sıra |';
const turkey = total(current.countries.filter(row => row.keys[0] === 'tur'));

const file = `${OUT}/egilim-${today}.md`;
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(file, `# Eğilim ve deney raporu · ${today}

Kaynak: Search Console, \`node scripts/trendReport.mjs\`. Son kesin gün: ${last}. Mülkte veri ${first} tarihinde başlıyor (${span([first, last])} gün).

"Günlük" sütunu günlük ortalama gösterimdir; farklı uzunluktaki dönemler yalnız onunla karşılaştırılır. Rakam değişimi tek başına nedeni göstermez.

## Son dönem: ${current.period.join(' – ')} (${current.length} gün)

| Bölüm | Gösterim / tıklama | Günlük | Sıra |
|---|--:|--:|--:|
| Toplam | ${cells(current.all, current.length)} |
| Mobil | ${cells(device(current, 'MOBILE'), current.length)} |
| Masaüstü | ${cells(device(current, 'DESKTOP'), current.length)} |
| Türkiye | ${cells(turkey, current.length)} |
| Marka aramaları | ${cells(pick(current, isBrand), current.length)} |
| Marka dışı aramalar | ${cells(pick(current, text => !isBrand(text)), current.length)} |

Google az aranan kelimeleri gizler; marka ve marka dışının toplamı bu yüzden genel toplamdan küçüktür.

## Dönem karşılaştırması

${comparisons.join('\n\n')}

## Yedi günlük dilimler

| Dilim | Gün | Gösterim / tıklama | Günlük | Sıra |
|---|--:|--:|--:|--:|
${weeks.map(([start, end, length, data]) => `| ${start} – ${end} | ${length} | ${cells(data, length)} |`).join('\n')}

## Ana aramalar ve yakınları

Aynı arama birden çok satırda sayılabilir. İlk üç sütun aramanın tam hâli, son üçü tam hâl ve yakın aramalar.

| Arama ${heads}
|---|--:|--:|--:|--:|--:|--:|
${MAIN.map(([text, near]) => `| ${text} | ${cells(pick(current, value => value === text), current.length)} | ${cells(pick(current, value => !isBrand(value) && (value === text || near.test(value))), current.length)} |`).join('\n')}

## Deneyler

İlk üç sütun başlangıç haftası (${BASE.join(' – ')}), son üçü son dönem. Karar için 28 gün ve en az 100 gösterim gerekir. D5 (mobil) cihaz tablosundan izlenir.

| No | Konu ${heads} Durum |
|---|---|--:|--:|--:|--:|--:|--:|---|
${experimentRows.join('\n')}

Birden çok sayfası olan deneyler, sayfa sayfa:

| No | Sayfa ${heads}
|---|---|--:|--:|--:|--:|--:|--:|
${pageRows.join('\n')}

## İlk yayın tarihine göre açık sayfalar

${Object.entries(published).sort().map(([month, amount]) => `- ${month}: ${amount}`).join('\n')}

Yalnız yayın tarihi kaydı olan ve bugün açık olan sayfalar sayılır (${Object.values(published).reduce((sum, value) => sum + value, 0)}/${live.size}).
`);
console.log(file, last, JSON.stringify(current.all));
