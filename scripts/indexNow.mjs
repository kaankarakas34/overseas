// Yeni veya güncellenen sayfaları IndexNow ile Bing ve diğer katılımcı arama motorlarına bildirir (TECH-12).
// Kullanım: node scripts/indexNow.mjs --hepsi            site haritasındaki bütün adresler
//           node scripts/indexNow.mjs /yol-1 /yol-2     yalnız verilen sayfalar
import fs from 'node:fs';

const HOST = 'www.overseas.marketing';
// IndexNow anahtarı gizli değildir; aynı adla public/ altında yayımlanır.
const KEY = '8f7abab849f4705a542264846eac5429';

const args = process.argv.slice(2);
const sitemap = [...fs.readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const urlList = args.includes('--hepsi') ? sitemap : args.map(path => `https://${HOST}${path}`);
const unknown = urlList.filter(url => !sitemap.includes(url));
if (!urlList.length || unknown.length) {
  console.error(unknown.length ? `Site haritasında olmayan adres: ${unknown.join(', ')}` : 'Adres verin veya --hepsi yazın.');
  process.exit(1);
}

const keyLocation = `https://${HOST}/${KEY}.txt`;
const live = await fetch(keyLocation);
if (!live.ok || (await live.text()).trim() !== KEY) {
  console.error('Anahtar dosyası canlıda bulunamadı; önce siteyi yayınlayın.');
  process.exit(1);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList }),
});
console.log(`${urlList.length} adres gönderildi, yanıt ${response.status} ${await response.text()}`);
process.exit(response.ok ? 0 : 1);
