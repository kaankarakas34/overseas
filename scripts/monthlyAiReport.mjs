// Aylık yapay zekâ görünürlük raporu (GEO-10). Yalnız okur: elle yapılan soru kaydı, Search Console, Analytics, başvuru kaydı.
// Çalıştırma: node scripts/monthlyAiReport.mjs [YYYY-AA]
// Sorular araçlara elle sorulur ve docs/seo/yapay-zeka/yanit-kaydi.csv dosyasına yazılır; bu betik soru sormaz.
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const OUT = 'docs/seo/yapay-zeka';
const SITE = 'sc-domain:overseas.marketing';
const GA = '440460658';
const today = new Date().toISOString().slice(0, 10);
const month = process.argv[2] ?? today.slice(0, 7);
if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error('Ay YYYY-AA biçiminde yazılmalı');
const start = `${month}-01`;
const monthEnd = new Date(Date.UTC(+month.slice(0, 4), +month.slice(5), 0)).toISOString().slice(0, 10);
const end = monthEnd < today ? monthEnd : today;
if (start > end) throw new Error('Bu ay henüz başlamadı');

const parseCsv = text => {
  const rows = [[]];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (char === '"') quoted = false; else cell += char;
    } else if (char === '"') quoted = true;
    else if (char === ',') { rows.at(-1).push(cell); cell = ''; }
    else if (char === '\n') { rows.at(-1).push(cell); cell = ''; rows.push([]); }
    else if (char !== '\r') cell += char;
  }
  if (cell || rows.at(-1).length) rows.at(-1).push(cell);
  const [head, ...body] = rows.filter(row => row.length > 1);
  return body.map(row => Object.fromEntries(head.map((name, i) => [name, row[i] ?? ''])));
};

// Bir soru aynı gün birden çok kez sorulduysa tek soru sayılır; her denemede "evet" ise "evet" yazılır.
const answers = parseCsv(fs.readFileSync(`${OUT}/yanit-kaydi.csv`, 'utf8').replace(/^\uFEFF/, '')).filter(row => row.tarih.startsWith(month));
const merge = values => values.every(value => value === 'evet') ? 'evet' : values.includes('belirsiz') ? 'belirsiz' : 'hayır';
const rounds = {};
for (const row of answers) {
  const round = rounds[`${row.tarih}|${row.arac}`] ??= { date: row.tarih, tool: row.arac, session: row.oturum, questions: {} };
  const question = round.questions[row.soru_id] ??= { brand: row.marka_adi_soruda === 'evet', mentioned: [], cited: [] };
  question.mentioned.push(row.anildi);
  question.cited.push(row.site_kaynak);
}
const measured = Object.values(rounds).map(({ questions, ...round }) => {
  const list = Object.values(questions).map(q => ({ brand: q.brand, mentioned: merge(q.mentioned), cited: merge(q.cited) }));
  const count = brand => {
    const items = list.filter(q => q.brand === brand);
    return { asked: items.length, mentioned: items.filter(q => q.mentioned === 'evet').length, cited: items.filter(q => q.cited === 'evet').length, citedUnknown: items.filter(q => q.cited === 'belirsiz').length };
  };
  return { ...round, generic: count(false), brand: count(true) };
}).sort((a, b) => a.date.localeCompare(b.date) || a.tool.localeCompare(b.tool));

const call = (url, options = {}) => fetch(url, { ...options, signal: AbortSignal.timeout(25000) });
const key = JSON.parse(fs.readFileSync(process.env.OVERSEAS_GSC_KEY ?? path.join(os.homedir(), '.config/overseas-seo/google-service-account.json'), 'utf8'));
const part = value => Buffer.from(JSON.stringify(value)).toString('base64url');
const now = Math.floor(Date.now() / 1000);
const unsigned = `${part({ alg: 'RS256', typ: 'JWT' })}.${part({ iss: key.client_email, scope: 'https://www.googleapis.com/auth/webmasters.readonly https://www.googleapis.com/auth/analytics.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 })}`;
const assertion = `${unsigned}.${crypto.sign('RSA-SHA256', Buffer.from(unsigned), key.private_key).toString('base64url')}`;
const token = await (await call('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }) })).json();
if (!token.access_token) throw new Error(`Google girişi başarısız: ${token.error}`);
const post = async (url, body) => {
  const data = await (await call(url, { method: 'POST', headers: { Authorization: `Bearer ${token.access_token}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })).json();
  if (data.error) throw new Error(data.error.message);
  return data.rows ?? [];
};
const search = (dimensions, extra = {}) => post(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`, { startDate: start, endDate: end, dimensions, rowLimit: 25000, ...extra });
const total = rows => [rows[0]?.impressions ?? 0, rows[0]?.clicks ?? 0];
const AI = { scope: 'generativeAi' };
const [days, all, ai, aiPages, visits] = await Promise.all([
  search(['date']), search([]), search([], AI), search(['page'], AI),
  post(`https://analyticsdata.googleapis.com/v1beta/properties/${GA}:runReport`, {
    dateRanges: [{ startDate: start, endDate: end }], dimensions: [{ name: 'sessionSource' }], metrics: [{ name: 'sessions' }],
    dimensionFilter: { andGroup: { expressions: [
      { filter: { fieldName: 'hostName', stringFilter: { value: 'www.overseas.marketing' } } },
      { filter: { fieldName: 'sessionSource', stringFilter: { matchType: 'FULL_REGEXP', value: '.*(chatgpt|openai|perplexity|gemini|copilot|claude|deepseek|grok|mistral|meta\\.ai).*' } } },
    ] } },
  }),
]);

const leads = fs.readFileSync('docs/seo/basvuru-kaydi.md', 'utf8').split(/\r?\n/).map(row => row.split('|').map(cell => cell.trim())).filter(row => /^\d\d\.\d\d\.\d{4}$/.test(row[1] ?? '') && `${row[1].slice(6)}-${row[1].slice(3, 5)}` === month);
const aiLeads = leads.filter(row => /yapay zekâ/i.test(row[2]));
const snapshot = {
  month, createdOn: today, complete: monthEnd < today, searchPeriod: days.length ? [days[0].keys[0], days.at(-1).keys[0]] : null, measured,
  google: { all: total(all), ai: total(ai), pages: aiPages.map(row => [row.keys[0].replace('https://www.overseas.marketing', ''), row.impressions, row.clicks]).sort((a, b) => b[2] - a[2] || b[1] - a[1]) },
  assistantVisits: visits.map(row => [row.dimensionValues[0].value, +row.metricValues[0].value]),
  leads: { total: leads.length, ai: aiLeads.length, aiQualified: aiLeads.filter(row => row[5] === 'Evet').length },
};
fs.writeFileSync(`${OUT}/${month}.json`, `${JSON.stringify(snapshot, null, 1)}\n`);

const months = fs.readdirSync(OUT).filter(name => /^\d{4}-\d\d\.json$/.test(name)).sort().map(name => JSON.parse(fs.readFileSync(`${OUT}/${name}`, 'utf8')));
const dot = date => date.split('-').reverse().join('.');
const cited = group => `${group.cited}/${group.asked}${group.citedUnknown ? ` (${group.citedUnknown} belirsiz)` : ''}`;
const sum = rows => rows.reduce((value, row) => value + row[1], 0);
fs.writeFileSync(`${OUT}/README.md`, `# Yapay zekâ görünürlüğü · aylık izleme (GEO-10)

Bu sayfayı \`node scripts/monthlyAiReport.mjs [YYYY-AA]\` yazar; elle değiştirilmez.

## Yanıtlarda Overseas

| Tarih | Araç | Oturum | Adımız sorulmadan anılma | Adımız sorulmadan kaynak | Adımız sorulunca tanınma | Adımız sorulunca kaynak |
|---|---|---|--:|--:|--:|--:|
${months.flatMap(item => item.measured).map(row => `| ${dot(row.date)} | ${row.tool} | ${row.session} | ${row.generic.mentioned}/${row.generic.asked} | ${cited(row.generic)} | ${row.brand.asked ? `${row.brand.mentioned}/${row.brand.asked}` : 'ölçülmedi'} | ${row.brand.asked ? cited(row.brand) : 'ölçülmedi'} |`).join('\n')}

## Ziyaret ve başvuru

| Ay | Google verisi | Google yapay zekâ gösterimi | Google yapay zekâ tıklaması | Tüm Google tıklaması | Yapay zekâ araçlarından oturum | Yapay zekâ kaynaklı başvuru |
|---|---|--:|--:|--:|--:|--:|
${months.map(item => `| ${item.month}${item.complete ? '' : ' (ay bitmedi)'} | ${item.searchPeriod ? item.searchPeriod.map(dot).join(' – ') : 'yok'} | ${item.google.ai[0]} | ${item.google.ai[1]} | ${item.google.all[1]} | ${sum(item.assistantVisits)} | ${item.leads.ai} (nitelikli ${item.leads.aiQualified}) |`).join('\n')}

## Son ay: Google yapay zekâ yanıtlarında görünen sayfalar

${months.at(-1).google.pages.slice(0, 10).map(row => `- \`${row[0]}\`: ${row[1]} gösterim, ${row[2]} tıklama`).join('\n') || 'Yok.'}

## Nasıl okunur?

- Satırlar yalnız aynı sorular, aynı araç ve aynı oturum durumuyla karşılaştırılır. Soru sayısı farklıysa oranlar yan yana konmaz.
- "Tanınma", yanıtın şirketi bulduğunu gösterir; bütün bilginin doğru olduğunu göstermez. Hatalar \`yanit-kaydi.csv\` dosyasının \`not\` sütunundadır.
- "Belirsiz", kaynak adresinin ekrandan okunamadığını anlatır; sıfır sayılmaz.
- Google yapay zekâ tıklamaları "Tüm Google tıklaması" sayısının içindedir. Google bu veride arama metnini vermez.
- Yapay zekâ araçlarının bir bölümü kaynağını bildirmez; oturum sayısı alt sınırdır.
- Başvuru kaynağı \`docs/seo/basvuru-kaydi.md\` dosyasından gelir ve kesin değil, olasılıktır.

## Her ay yapılacaklar

1. \`yanit-kaydi.csv\` içindeki 20 soruyu aynı metinle, yeni sohbette ve oturum kapalı sor; yeni tarihle satır ekle.
2. Betiği biten ay için çalıştır; Google verisi 2–3 gün geriden gelir.
3. Değişen ve değişmeyen sonucu ilgili göreve yaz: yanlış bilgi GEO-04, anılmama GROWTH-02, dış kaynak eksikliği PR-10 (kullanıcı söylemeden başlanmaz), başvuru GEO-11.
`);
console.log(`${OUT}/README.md`, JSON.stringify({ ...snapshot, google: { all: snapshot.google.all, ai: snapshot.google.ai }, measured: measured.length }));
