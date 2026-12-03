import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

const base = new URL(process.argv[2]);
assert.equal(base.hostname, '127.0.0.1');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE });
try {
  for (const outcome of ['success', '500', 'network', 'negative', 'malformed']) {
    const page = await browser.newPage();
    let posts = 0;
    let release;
    const pending = new Promise(resolve => { release = resolve; });
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin !== base.origin) return route.abort();
      if (url.pathname !== '/api/contact') return route.continue();
      posts++;
      await pending;
      if (posts === 1 && outcome === 'network') return route.abort();
      const simulated = posts === 1 ? outcome : 'success';
      return route.fulfill({
        status: simulated === '500' ? 500 : 200,
        contentType: 'application/json',
        body: simulated === 'malformed' ? 'invalid' : JSON.stringify({ success: simulated === 'success' }),
      });
    });
    await page.goto(new URL('/teklif-al/', base).href);
    const name = page.getByPlaceholder('Dr. Ayşe Kaya');
    await name.fill('Test');
    await page.getByPlaceholder('İstanbul Dental Kliniği').fill('Test Clinic');
    await page.getByPlaceholder('+90 532 000 00 00').fill('00000000000');
    await page.getByPlaceholder('info@klinik.com').fill('audit@example.invalid');
    const form = page.locator('form').filter({ has: name });
    const events = [];
    await page.exposeFunction('auditQuoteEvent', (...args) => events.push(args));
    await page.evaluate(() => { window.gtag = window.auditQuoteEvent; });
    const submit = form.locator('button[type=submit]');
    await form.evaluate(el => { el.requestSubmit(); el.requestSubmit(); });
    assert.equal(await submit.isDisabled(), true);
    release();
    if (outcome !== 'success') {
      await form.getByRole('alert').waitFor();
      assert.equal(await name.inputValue(), 'Test');
      assert.equal(await page.getByPlaceholder('info@klinik.com').inputValue(), 'audit@example.invalid');
      assert.equal(await submit.isEnabled(), true);
      assert.equal(events.filter(e => e[1] === 'generate_lead').length, 0);
      assert.equal(posts, 1);
      await submit.click();
    }
    await page.getByText('Teklif Talebiniz Başarıyla Alındı!').waitFor();
    assert.equal(posts, outcome === 'success' ? 1 : 2);
    assert.equal(events.filter(e => e[1] === 'generate_lead').length, 1);
    console.log('PASS', outcome);
    await page.close();
  }
} finally {
  await browser.close();
}
