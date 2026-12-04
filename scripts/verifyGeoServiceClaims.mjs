import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

const base = new URL(process.argv[2]);
assert.equal(base.hostname, '127.0.0.1');
const paths = ['/hizmetler/geo-generative-engine-optimization', '/saglik-turizmi-geo'];
const unsupported = /kliniğinizi kaynak göstertin|kaynak veri tabanına entegre|tavsiye edilmesini sağlayan|recommended as a primary source|index, cite, and recommend|feed LLM training|ensures your clinic is indexed/i;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE });
try {
  for (const path of paths) {
    for (const [js, lang] of [[false, 'tr'], [true, 'tr'], [true, 'en']]) {
      const page = await browser.newPage({ javaScriptEnabled: js });
      await page.route('**/*', route => new URL(route.request().url()).origin === base.origin
        ? route.continue() : route.abort());
      const suffix = lang === 'en' ? '?lang=en' : '';
      assert.equal((await page.goto(base.origin + path + '/' + suffix)).status(), 200);
      if (js) await page.getByRole('heading', { name: lang === 'en'
        ? 'Source and publication date audit of Overseas guides'
        : 'Overseas rehberlerinde kaynak ve yayın tarihi denetimi' }).waitFor();
      const body = await page.locator('body').innerText();
      const description = await page.locator('meta[name="description"]').first().getAttribute('content');
      assert.doesNotMatch(body + description, unsupported);
      assert.match(js ? body : body + description, js
        ? (lang === 'en' ? /record the date, market and any source links/ : /hangi kaynakların kullanıldığını yanıt bazında kaydederiz/)
        : /Klinik bilgileri hangi kaynaklardan doğrulanabiliyor/);
      console.log('PASS', path, js ? 'React' : 'HTML', lang);
      await page.close();
    }
  }
} finally {
  await browser.close();
}
