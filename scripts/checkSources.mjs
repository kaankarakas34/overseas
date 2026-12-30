// DENETIM-05: rehberlerde verilen dış kaynak bağlantıları hâlâ açılıyor mu? Yalnız okur; overseas.marketing adreslerine istek göndermez.
// Çalıştırma: node scripts/checkSources.mjs   Çıkış kodu 1: 404 veya 410 veren kaynak var.
// 403, 429, zaman aşımı ve sertifika hatası "elle bak" sayılır: kurum siteleri otomatik istekleri engelleyebiliyor.
import { HEALTH_TOURISM_GUIDES } from '../src/data/healthTourismGuides.mjs';

const used = new Map();
for (const { path, tr, en } of HEALTH_TOURISM_GUIDES) for (const [, url] of JSON.stringify([tr, en]).matchAll(/(https?:\/\/[^\s"\\)<>\]]+)/g)) {
  const clean = url.replace(/[,;]+$/, '').replace(/#.*$/, ''); // sondaki nokta silinmez: medicare.gov/…/travel-outside-the-u.s.
  if (!/overseas\.marketing/.test(clean) && /^https?:\/\/[\w-]+\./.test(clean)) used.set(clean, (used.get(clean) ?? new Set()).add(path));
}
const hosts = Map.groupBy([...used.keys()], url => new URL(url).host);
const results = [];
const read = async url => {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(12000), headers: { 'User-Agent': 'Mozilla/5.0 (compatible; link-check)', Accept: '*/*' } });
      const text = /html/.test(response.headers.get('content-type') ?? '') ? (await response.text()).slice(0, 200000) : (await response.body?.cancel(), '');
      const title = text.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim().slice(0, 80) ?? '';
      const moved = new URL(response.url).pathname === '/' && new URL(url).pathname.length > 1;
      return [response.status, moved ? `ana sayfaya gidiyor: ${response.url}` : title];
    } catch (error) { if (attempt) return [0, String(error.cause?.code ?? error.name)]; }
  }
};
// Her siteye aynı anda tek istek gider.
await Promise.all([...hosts.values()].map(async urls => { for (const url of urls) results.push([url, ...await read(url)]); }));
const dead = ([, status, note]) => status === 404 || status === 410 || /ana sayfaya gidiyor|404|bulunamad|not found/i.test(note);
const show = row => console.log(`  ${row[1]} ${row[0]} · ${row[2]} · ${[...used.get(row[0])].join(', ')}`);
const broken = results.filter(dead);
const manual = results.filter(row => !dead(row) && row[1] !== 200);
console.log(`KIRIK ${broken.length}`); broken.forEach(show);
console.log(`ELLE BAK ${manual.length}`); manual.forEach(show);
console.log(`${results.length} kaynak, ${hosts.size} site, ${results.length - broken.length - manual.length} açık`);
process.exitCode = broken.length ? 1 : 0;
