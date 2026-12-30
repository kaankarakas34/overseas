// Haftalık arama kontrolü (SORGU-06). Yalnız okur: Search Console performansı, URL denetimi, Analytics başvuruları.
// Çalıştırma: node scripts/weeklySearchCheck.mjs [YYYY-AA-GG]
// Canlı siteye istek göndermez; açık adres kontrolü site haritası ve vercel.json üzerinden yapılır.
// Anahtar repoda durmaz: OVERSEAS_GSC_KEY ya da ~/.config/overseas-seo/google-service-account.json
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const SITE = 'sc-domain:overseas.marketing';
const BASE = 'https://www.overseas.marketing';
const OUT = 'docs/seo/haftalik';
const today = process.argv[2] ?? new Date().toISOString().slice(0, 10);
const MAIN = ['sağlık turizmi reklam ajansı', 'sağlık turizmi ajansı', 'sağlık turizmi dijital pazarlama ajansı', 'sağlık turizmi pazarlama ajansı',
  'istanbul sağlık turizmi reklam ajansı', 'sağlık turizmi seo ajansı', 'sağlık turizmi reklam yönetimi', 'doktor reklam ajansı'];

const call = (url, options = {}) => fetch(url, { ...options, signal: AbortSignal.timeout(25000) });
const key = JSON.parse(fs.readFileSync(process.env.OVERSEAS_GSC_KEY ?? path.join(os.homedir(), '.config/overseas-seo/google-service-account.json'), 'utf8'));
const part = value => Buffer.from(JSON.stringify(value)).toString('base64url');
const now = Math.floor(Date.now() / 1000);
const unsigned = `${part({ alg: 'RS256', typ: 'JWT' })}.${part({ iss: key.client_email, scope: 'https://www.googleapis.com/auth/webmasters.readonly https://www.googleapis.com/auth/analytics.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3000 })}`;
const assertion = `${unsigned}.${crypto.sign('RSA-SHA256', Buffer.from(unsigned), key.private_key).toString('base64url')}`;
const token = await (await call('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }) })).json();
if (!token.access_token) throw new Error(`Google girişi başarısız: ${token.error}`);
const headers = { Authorization: `Bearer ${token.access_token}`, 'Content-Type': 'application/json' };

const query = async (startDate, endDate, dimensions, extra = {}) => {
  const response = await call(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`, { method: 'POST', headers, body: JSON.stringify({ startDate, endDate, dimensions, rowLimit: 25000, ...extra }) });
  const data = await response.json();
  if (data.error) throw new Error(data.error.message);
  return data.rows ?? [];
};
const shift = (date, days) => new Date(Date.parse(date) + days * 864e5).toISOString().slice(0, 10);

// Yalnız kesinleşmiş günler okunur (API varsayılanı). Dönem en çok 7 gün; önceki dönem aynı uzunlukta.
const days = (await query(shift(today, -60), today, ['date'])).map(row => ({ date: row.keys[0], impressions: row.impressions, clicks: row.clicks, position: row.position }));
if (!days.length) throw new Error('Search Console bu dönem için veri vermedi');
const last = days.at(-1).date;
const start = shift(last, -6) < days[0].date ? days[0].date : shift(last, -6);
const length = (Date.parse(last) - Date.parse(start)) / 864e5 + 1;
const prevEnd = shift(start, -1);
const prevStart = shift(prevEnd, 1 - length);
const comparable = prevStart >= days[0].date;

const [totals, queries, pages, pairs, prevTotals, prevQueries, prevPages] = await Promise.all([
  query(start, last, []), query(start, last, ['query']), query(start, last, ['page']), query(start, last, ['query', 'page']),
  ...(comparable ? [query(prevStart, prevEnd, []), query(prevStart, prevEnd, ['query']), query(prevStart, prevEnd, ['page'])] : [[], [], []]),
]);

const byDevice = await query(start, last, ['date', 'device']);

// Google'ın yapay zekâ yanıtları (GEO-11): bu veride arama metni ve sıra yoktur. Okunamazsa rapor yine yazılır.
let googleAi;
let googleAiError = '';
try {
  const scope = { scope: 'generativeAi' };
  const [total, byPage] = await Promise.all([query(start, last, [], scope), query(start, last, ['page'], scope)]);
  googleAi = { impressions: total[0]?.impressions ?? 0, clicks: total[0]?.clicks ?? 0, pages: byPage.map(row => [row.keys[0].replace(BASE, ''), row.impressions, row.clicks]) };
} catch (error) { googleAiError = error.message.slice(0, 160); }

// Analytics (TECH-11): bugünden önceki 7 tam gün. Yalnız canlı alan adı sayılır; okunamazsa rapor yine yazılır.
const GA = '440460658';
const gaStart = shift(today, -7);
const gaEnd = shift(today, -1);
const exact = (fieldName, value) => ({ filter: { fieldName, stringFilter: { value } } });
const report = async (dimensions, metrics, extra = []) => {
  const data = await (await call(`https://analyticsdata.googleapis.com/v1beta/properties/${GA}:runReport`, { method: 'POST', headers, body: JSON.stringify({ dateRanges: [{ startDate: gaStart, endDate: gaEnd }], dimensions: dimensions.map(name => ({ name })), metrics: metrics.map(name => ({ name })), dimensionFilter: { andGroup: { expressions: [exact('hostName', 'www.overseas.marketing'), ...extra] } }, limit: 1000 }) })).json();
  if (data.error) throw new Error(data.error.message);
  return (data.rows ?? []).map(row => [...(row.dimensionValues ?? []).map(item => item.value), ...row.metricValues.map(item => +item.value)]);
};
const AI_SOURCES = '.*(chatgpt|openai|perplexity|gemini|copilot|claude|deepseek|grok|mistral|meta\\.ai).*';
let analytics;
let analyticsError = '';
try {
  const [leads, visits, google, missing, assistants] = await Promise.all([
    report(['date', 'eventName', 'landingPagePlusQueryString', 'pagePath', 'sessionSource'], ['eventCount'], [{ filter: { fieldName: 'eventName', inListFilter: { values: ['generate_lead', 'whatsapp_click'] } } }]),
    report(['country'], ['sessions', 'engagedSessions']),
    report(['landingPage'], ['sessions', 'engagedSessions'], [exact('sessionSource', 'google'), exact('sessionMedium', 'organic')]),
    report(['pagePath'], ['screenPageViews'], [{ filter: { fieldName: 'pageTitle', stringFilter: { matchType: 'BEGINS_WITH', value: '404' } } }]),
    report(['sessionSource', 'landingPage'], ['sessions', 'engagedSessions', 'eventCount'], [{ filter: { fieldName: 'sessionSource', stringFilter: { matchType: 'FULL_REGEXP', value: AI_SOURCES } } }]),
  ]);
  analytics = { period: [gaStart, gaEnd], leads: leads.sort(), visits, google, missing, assistants };
} catch (error) { analyticsError = error.message.slice(0, 160); }

const sitemap = [...fs.readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)/g)].map(match => match[1]);
const live = new Set(sitemap.map(url => new URL(url).pathname));
const redirects = new Set(JSON.parse(fs.readFileSync('vercel.json', 'utf8')).redirects.map(rule => rule.source));
const strip = url => new URL(url).pathname.replace(/(.)\/$/, '$1');
const unknown = [...new Set(pages.map(row => strip(row.keys[0])))].filter(p => !live.has(p) && !redirects.has(p) && !redirects.has(`${p}/`));

// URL denetimi: günlük sınır 2000, bir çalışma site haritası kadar istek kullanır.
const index = {};
const errors = [];
let next = 0;
await Promise.all(Array.from({ length: 24 }, async () => {
  while (next < sitemap.length) {
    const url = sitemap[next++];
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const data = await (await call('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', { method: 'POST', headers, body: JSON.stringify({ inspectionUrl: url, siteUrl: SITE, languageCode: 'tr' }) })).json();
        if (data.error) throw new Error(data.error.message);
        const status = data.inspectionResult.indexStatusResult;
        index[strip(url)] = [status.coverageState, status.pageFetchState, status.robotsTxtState, status.lastCrawlTime?.slice(0, 10) ?? ''];
        break;
      } catch (error) { if (attempt) errors.push(`${strip(url)}: ${error.message.slice(0, 100)}`); }
    }
  }
}));

fs.mkdirSync(OUT, { recursive: true });
const before = fs.readdirSync(OUT).filter(name => /^\d{4}-\d\d-\d\d\.json$/.test(name) && name < `${today}.json`).sort().at(-1);
const previous = before && JSON.parse(fs.readFileSync(`${OUT}/${before}`, 'utf8'));
const snapshot = { date: today, period: [start, last], days, totals: totals[0], queries: queries.map(row => [row.keys[0], row.impressions, row.clicks, +row.position.toFixed(1)]), pages: pages.map(row => [strip(row.keys[0]), row.impressions, row.clicks, +row.position.toFixed(1)]), index, analytics, googleAi };
fs.writeFileSync(`${OUT}/${today}.json`, `${JSON.stringify(snapshot)}\n`);

const num = value => value.toFixed(1).replace('.', ',');
const line = row => row ? `${row.impressions} gösterim, ${row.clicks} tıklama, ortalama sıra ${num(row.position)}` : 'veri yok';
const list = (items, empty = 'Yok.') => items.length ? items.map(item => `- ${item}`).join('\n') : empty;
const count = {};
for (const [state] of Object.values(index)) count[state] = (count[state] ?? 0) + 1;
// Google "bilinmiyor" ve "keşfedildi" yanıtını dakikalar içinde değiştirebiliyor; ikisi de "henüz okunmadı" sayılır.
const group = state => /bilinmiyor|Keşfedildi/.test(state) ? 'Henüz okunmadı' : state;
const failed = Object.entries(index).filter(([, [, fetchState, robots]]) => !['SUCCESSFUL', 'PAGE_FETCH_STATE_UNSPECIFIED', undefined].includes(fetchState) || robots === 'DISALLOWED');
const changed = previous ? Object.entries(index).filter(([p, [state]]) => previous.index[p] && group(previous.index[p][0]) !== group(state)).map(([p, [state]]) => `\`${p}\`: ${previous.index[p][0]} → ${state}`) : [];
const sum = (rows, column) => rows.reduce((total, row) => total + row[column], 0);
const cell = value => value.replaceAll('|', '\\|');
const analyticsText = analytics ? `Dönem: ${gaStart} – ${gaEnd}. Yalnız \`www.overseas.marketing\`. Bot ziyaretleri toplamın içinde olabilir. Önceki haftalarla karşılaştırma için önceki rapora bakılır.

- Form başvurusu: ${sum(analytics.leads.filter(row => row[1] === 'generate_lead'), 5)}
- WhatsApp tıklaması: ${sum(analytics.leads.filter(row => row[1] === 'whatsapp_click'), 5)}
- Oturum: ${sum(analytics.visits, 1)} (etkileşimli ${sum(analytics.visits, 2)}); Türkiye ${sum(analytics.visits.filter(row => row[0] === 'Türkiye' || row[0] === 'Turkey'), 1)}
- Google aramasından: ${sum(analytics.google, 1)} (etkileşimli ${sum(analytics.google, 2)})
${analytics.leads.length ? `
| Gün | Tür | Giriş sayfası | Gönderilen sayfa | Kaynak | Adet |
|---|---|---|---|---|--:|
${analytics.leads.map(([date, name, landing, page, source, total]) => `| ${date.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3')} | ${name === 'generate_lead' ? 'Form' : 'WhatsApp'} | ${cell(landing)} | ${cell(page)} | ${cell(source)} | ${total} |`).join('\n')}
` : ''}
Google'dan etkileşimli girişler:

${list(analytics.google.filter(row => row[2]).sort((a, b) => b[2] - a[2]).slice(0, 10).map(row => `\`${row[0]}\`: ${row[2]}`))}

404 görülen adresler:

${list(analytics.missing.sort((a, b) => b[1] - a[1]).slice(0, 20).map(row => `\`${row[0]}\`: ${row[1]} görüntüleme`))}` : `Okunamadı: ${analyticsError}`;
const aiText = `${googleAi ? `Google yapay zekâ yanıtlarında (${start} – ${last}): ${googleAi.impressions} gösterim, ${googleAi.clicks} tıklama. Google bu veride arama metnini ve sırayı vermez; tıklamalar yukarıdaki Google toplamının içindedir.

${list(googleAi.pages.sort((a, b) => b[2] - a[2] || b[1] - a[1]).slice(0, 15).map(row => `\`${row[0]}\`: ${row[1]} gösterim, ${row[2]} tıklama`))}` : `Google yapay zekâ verisi okunamadı: ${googleAiError}`}

ChatGPT, Gemini, Perplexity, Copilot ve benzeri araçlardan gelen ziyaretler (Analytics, kaynağını bildirenler):

${analytics ? list(analytics.assistants.map(row => `${row[0]} → \`${row[1]}\`: ${row[2]} oturum, ${row[3]} etkileşimli`)) : `Okunamadı: ${analyticsError}`}`;
const known = new Set(prevQueries.map(row => row.keys[0]));
const seen = new Set(pages.map(row => strip(row.keys[0])));
// Google az aranan sorguların metnini gizler; bu yüzden marka + marka dışı, toplamdan küçük çıkar.
const isBrand = text => /over\s?seas|kaan karaka[sş]/i.test(text);
const split = (rows, brand) => rows.filter(row => isBrand(row.keys[0]) === brand).reduce(([impressions, clicks], row) => [impressions + row.impressions, clicks + row.clicks], [0, 0]);
const splitText = rows => [['marka', true], ['marka dışı', false]].map(([label, brand]) => { const [impressions, clicks] = split(rows, brand); return `${label} ${impressions} gösterim, ${clicks} tıklama`; }).join('; ');
const top = limit => queries.filter(row => !isBrand(row.keys[0]) && row.position <= limit).length;
const ranked = queries.filter(row => row.position >= 4 && row.position <= 15).sort((a, b) => b.impressions - a.impressions);

fs.writeFileSync(`${OUT}/${today}.md`, `# Haftalık arama kontrolü · ${today}

Dönem: ${start} – ${last} (${length} gün). Kaynak: Search Console, \`node scripts/weeklySearchCheck.mjs\`.

- Bu dönem: ${line(totals[0])}
- Önceki eşit dönem: ${comparable ? line(prevTotals[0]) : `karşılaştırılamaz; mülkte veri ${days[0].date} tarihinde başlıyor`}
- Arama metni görünenler: ${splitText(queries)}. Kalanını Google gizliyor.
- Önceki eşit dönemde: ${comparable ? splitText(prevQueries) : 'veri yok'}
- Marka dışı arama sayısı: ilk 3'te ${top(3)}, ilk 10'da ${top(10)}, ilk 20'de ${top(20)}

## Başvuru ve ziyaret (Analytics)

${analyticsText}

## Yapay zekâ görünürlüğü

${aiText}

## Gün ve cihaz

| Gün | Mobil gösterim | Masaüstü gösterim |
|---|--:|--:|
${days.filter(day => day.date >= start).map(({ date }) => `| ${date} | ${['MOBILE', 'DESKTOP'].map(device => byDevice.find(row => row.keys[0] === date && row.keys[1] === device)?.impressions ?? 0).join(' | ')} |`).join('\n')}

## Ana ajans aramaları

| Arama | Gösterim | Sıra | Görünen sayfa |
|---|--:|--:|---|
${MAIN.map(text => {
    const row = queries.find(item => item.keys[0] === text);
    return `| ${text} | ${row?.impressions ?? 0} | ${row ? num(row.position) : '—'} | ${pairs.filter(item => item.keys[0] === text).map(item => `\`${strip(item.keys[1])}\``).join(', ') || '—'} |`;
  }).join('\n')}

## 4–15. sıradaki aramalar

${list(ranked.slice(0, 15).map(row => `${row.keys[0]}: ${row.impressions} gösterim, sıra ${num(row.position)}`))}

## Değişim

Yeni aramalar: ${comparable ? queries.filter(row => !known.has(row.keys[0])).length : 'önceki dönem yok'}

Görünmez olan sayfalar:

${comparable ? list([...new Set(prevPages.map(row => strip(row.keys[0])))].filter(p => live.has(p) && !seen.has(p)).map(p => `\`${p}\``)) : 'Önceki dönem yok.'}

## Hata ve dizin

Google'da görünen ama sitede ve yönlendirmelerde olmayan adresler:

${list(unknown.map(p => `\`${p}\``))}

Okuma hatası veya robots engeli:

${list(failed.map(([p, state]) => `\`${p}\`: ${state.slice(0, 3).join(', ')}`))}

| Dizin durumu | Sayfa |
|---|--:|
${Object.entries(count).sort((a, b) => b[1] - a[1]).map(([state, total]) => `| ${state} | ${total} |`).join('\n')}

Önceki kontrole göre değişen: ${previous ? `\n\n${list(changed)}` : 'ilk kayıt.'}
${errors.length ? `\nDenetlenemeyen adresler:\n\n${list(errors)}\n` : ''}`);
console.log(`${OUT}/${today}.md`, line(totals[0]), JSON.stringify(count), 'hata', errors.length, 'başvuru', analytics ? sum(analytics.leads.filter(row => row[1] === 'generate_lead'), 5) : `okunamadı: ${analyticsError}`);
