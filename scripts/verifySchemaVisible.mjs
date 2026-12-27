// TECH-08: JSON-LD'deki sorular, cevaplar, başlık, yazar ve sayfa yolu statik HTML'de görünen metinle aynı mı?
import fs from 'node:fs';

const decode = text => text.replace(/<[^>]+>/g, ' ').replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const norm = text => decode(String(text ?? '')).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
const paths = [...fs.readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map(m => m[1] || '/');
const errors = [];
let entities = 0;

for (const path of paths) {
  const html = fs.readFileSync(`dist${path === '/' ? '' : path}/index.html`, 'utf8');
  const visible = norm(html.slice(html.indexOf('<body')).replace(/<(script|style|noscript)[^>]*>[\s\S]*?<\/\1>/g, ' '));
  const list = [...html.matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/g)].flatMap(m => {
    const data = JSON.parse(m[1]);
    return (Array.isArray(data) ? data : [data]).flatMap(item => item['@graph'] ?? [item]);
  });
  const types = list.map(item => String(item['@type']));
  const need = (ok, message) => { if (!ok) errors.push(`${path}: ${message}`); };
  entities += list.length;
  need(new Set(types).size === types.length, `aynı tür iki kez: ${types}`);
  need(path === '/' || types.includes('BreadcrumbList'), 'sayfa yolu verisi yok');
  for (const item of list) {
    if (item['@type'] === 'FAQPage') for (const q of item.mainEntity) {
      need(visible.includes(norm(q.name)), `soru görünmüyor: ${q.name}`);
      need(visible.includes(norm(q.acceptedAnswer.text)), `cevap görünmüyor: ${q.name}`);
    }
    if (/Article|BlogPosting/.test(item['@type'])) {
      const author = [item.author].flat()[0];
      need(visible.includes(norm(item.headline)), `başlık görünmüyor: ${item.headline}`);
      need(author?.name && visible.includes(norm(author.name)), 'yazar görünmüyor');
    }
    if (item['@type'] === 'BreadcrumbList') item.itemListElement.forEach((step, index) => {
      need(step.position === index + 1, 'sayfa yolu sırası bozuk');
      const target = String(step.item?.['@id'] ?? step.item).replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '') || '/';
      need(paths.includes(target), `sayfa yolu hedefi haritada yok: ${target}`);
      // İlk basamak logonun bağlantısıdır, son basamak sayfanın kısa adı olabilir; aradakiler ekranda yazmalıdır.
      if (index > 0 && index < item.itemListElement.length - 1) need(visible.includes(norm(step.name)), `sayfa yolu adı görünmüyor: ${step.name}`);
    });
  }
}
errors.forEach(error => console.error(error));
console.log(`${errors.length ? 'FAIL' : 'PASS'}: ${paths.length} sayfa, ${entities} yapısal veri, ${errors.length} hata`);
process.exit(errors.length ? 1 : 0);
