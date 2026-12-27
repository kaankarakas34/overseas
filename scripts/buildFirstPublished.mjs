// Rehberlerin ilk yayın tarihini Git geçmişinden çıkarır: adresin public/sitemap.xml dosyasında ilk göründüğü gün.
// Yeni rehber yayınlandıktan sonra elle çalıştırılır: node scripts/buildFirstPublished.mjs
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { HEALTH_TOURISM_GUIDES } from '../src/data/healthTourismGuides.mjs';
import { DOCTOR_PAGES } from '../src/data/doctorServicePages.mjs';
import { AGENCY_GUIDE_PAGE } from '../src/data/agencySelectionGuide.mjs';
import { AD_HOWTO_PAGE } from '../src/data/adHowToGuide.mjs';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 26 });
const first = new Map();
for (const line of git('log', '--reverse', '--first-parent', '--format=%H %as', 'origin/main', '--', 'public/sitemap.xml').trim().split('\n')) {
  const [commit, day] = line.split(' ');
  for (const [, url] of git('show', `${commit}:public/sitemap.xml`).matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)) {
    if (!first.has(url)) first.set(url, day);
  }
}
const paths = [...new Set([AGENCY_GUIDE_PAGE.path, AD_HOWTO_PAGE.path, '/blog/uluslararasi-hasta-departmani-nasil-kurulur', ...DOCTOR_PAGES.map(([tr]) => tr.path), ...HEALTH_TOURISM_GUIDES.map(guide => guide.path)])]
  .filter(path => first.has(path)).sort();
fs.writeFileSync('src/data/firstPublished.mjs',
  `// scripts/buildFirstPublished.mjs üretir; elle değiştirmeyin.\nexport const FIRST_PUBLISHED = {\n${paths.map(path => `  '${path}': '${first.get(path)}',`).join('\n')}\n};\n`);
console.log(`${paths.length} rehberin ilk yayın tarihi yazıldı.`);
