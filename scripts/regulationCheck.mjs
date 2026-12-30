// Haftalık mevzuat kontrolü (MEVZUAT-01). Yalnız okur: Resmî Gazete günlük listeleri ve kurum duyuru sayfaları.
// Çalıştırma: node scripts/regulationCheck.mjs [başlangıç YYYY-AA-GG]
// Bulgu yalnız başlıktır; sayfa değişmeden önce resmî metin okunur. Site dosyalarına dokunmaz.
import fs from 'node:fs';

const OUT = 'docs/seo/haftalik';
const STATE = `${OUT}/mevzuat-durum.json`;
const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Istanbul' });
const state = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, 'utf8')) : { last: '', seen: {} };
const shift = (date, days) => new Date(Date.parse(date) + days * 864e5).toISOString().slice(0, 10);
const start = process.argv[2] ?? (state.last || shift(today, -7));

const WORDS = /sağlı[kğ]|hasta |hastane|hekim|tabip|tabib|diş |estetik|tıbbi|turizm|seyahat acenta|reklam|tanıtım|kişisel veri|hizmet ihracat|hizmet sektör|elektronik ticaret|ileti yönetim|yeniden değerleme/;
const PAGES = [
  ['Sağlık Bakanlığı sağlık turizmi', 'https://shgmturizmdb.saglik.gov.tr/', /TR-\d+/],
  ['USHAŞ', 'https://www.ushas.gov.tr/', /ushas\.gov\.tr\/.{12,}/],
  ['HealthTürkiye', 'https://healthturkiye.gov.tr/tr/homepage', /./],
  ['Ticaret Bakanlığı hizmet destekleri', 'https://ticaret.gov.tr/destekler/hizmet-sektoru-destekleri', /hizmet-sektoru-destekleri\/.+/],
  ['Ticaret Bakanlığı destek duyuruları', 'https://ticaret.gov.tr/destekler/hizmet-sektoru-destekleri/duyurular', /hizmet-sektoru-destekleri\/duyurular\/.+/],
];

const ENTITIES = { amp: '&', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', ndash: '–', mdash: '—', ccedil: 'ç', Ccedil: 'Ç', ouml: 'ö', Ouml: 'Ö', uuml: 'ü', Uuml: 'Ü', acirc: 'â', icirc: 'î', ucirc: 'û' };
const plain = html => html.replace(/<[^>]+>/g, ' ')
  .replace(/&(#x?[\da-f]+|\w+);/gi, (whole, code) => code[0] === '#' ? String.fromCodePoint(/^#x/i.test(code) ? parseInt(code.slice(2), 16) : Number(code.slice(1))) : ENTITIES[code] ?? whole)
  .replace(/\s+/g, ' ').trim();
const read = async url => {
  let problem;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(20000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      const utf8 = bytes.toString('utf8');
      const text = utf8.includes('�') ? new TextDecoder('windows-1254').decode(bytes) : utf8;
      return [...text.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].map(match => {
        try { return { url: new URL(match[1].trim(), url).href, title: plain(match[2]).replace(/^[–—\s-]+/, '') }; } catch { return null; }
      }).filter(link => link?.title.length > 8);
    } catch (error) { problem = error; }
  }
  throw problem;
};
const clean = text => text.replaceAll('|', '/').replace(/[[\]]/g, '').slice(0, 220);

const days = [];
for (let day = start; day <= today; day = shift(day, 1)) days.push(day);
if (!days.length || days.length > 62) throw new Error(`Tarih aralığı geçersiz: ${start} - ${today}`);

const unread = [];
const gazette = [];
let titles = 0;
const readDay = async day => {
  const [year, month, date] = day.split('-');
  const url = `https://www.resmigazete.gov.tr/eskiler/${year}/${month}/${year}${month}${date}.htm`;
  try {
    const items = (await read(url)).filter(link => link.url.includes(`/${year}${month}${date}-`));
    if (!items.length) throw new Error('listede başlık bulunamadı');
    titles += items.length;
    gazette.push(...items.filter(item => WORDS.test(`${item.title.toLocaleLowerCase('tr')} `)).map(item => ({ day, ...item })));
  } catch (error) { unread.push(`Resmî Gazete ${day}: ${error.message}`); }
};
// Kurum sitelerini yormamak için aynı anda en çok dört gün okunur.
for (let i = 0; i < days.length; i += 4) await Promise.all(days.slice(i, i + 4).map(readDay));
gazette.sort((a, b) => a.day.localeCompare(b.day));

const fresh = [];
const first = [];
await Promise.all(PAGES.map(async ([name, url, pattern]) => {
  try {
    const links = [...new Map((await read(url)).filter(link => link.url.startsWith('http') && pattern.test(link.url)).map(link => [link.url, link])).values()];
    if (!links.length) throw new Error('bağlantı bulunamadı');
    const seen = state.seen[url];
    if (seen) fresh.push(...links.filter(link => !seen.includes(link.url)).map(link => ({ name, ...link })));
    else first.push(`${name}: ${links.length} bağlantı`);
    state.seen[url] = [...new Set([...(seen ?? []), ...links.map(link => link.url)])].sort();
  } catch (error) { unread.push(`${name}: ${error.message}`); }
}));

// Okunamayan gazete günü bir sonraki çalıştırmada yeniden denenir.
const missed = unread.map(line => /^Resmî Gazete (\S+):/.exec(line)?.[1]).filter(Boolean).sort()[0];
state.last = missed ?? today;
const report = [`# Mevzuat kontrolü · ${today}`, '', `Dönem: ${start} – ${today}. Okunan gazete: ${days.length - unread.filter(line => line.startsWith('Resmî')).length}/${days.length} gün, ${titles} başlık.`, '',
  '## Resmî Gazete: ilgili olabilecek başlıklar', '', ...(gazette.length ? gazette.map(item => `- ${item.day}: [${clean(item.title)}](${item.url})`) : ['- Yok.']), '',
  '## Kurum sayfaları: yeni bağlantılar', '', ...(fresh.length ? fresh.map(item => `- ${item.name}: [${clean(item.title)}](${item.url})`) : ['- Yok.']),
  ...(first.length ? ['', `İlk kayıt alındı, karşılaştırma sonraki kontrolde başlar. ${first.join('; ')}.`] : []), '',
  '## Okunamayanlar', '', ...(unread.length ? unread.map(line => `- ${line}`) : ['- Yok.']), '',
  '## Değerlendirme', '', '- Yazılmadı: hangi başlık okundu, ne değişti, hangi sayfa düzeltildi.', ''].join('\n');
fs.writeFileSync(`${OUT}/mevzuat-${today}.md`, report);
fs.writeFileSync(STATE, `${JSON.stringify(state, null, 1)}\n`);
console.log(report);
