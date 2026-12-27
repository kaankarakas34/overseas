const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const { chromium } = require('@playwright/test');
const site = path.resolve('dist');
const mime = {'.js':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.xml':'application/xml'};
const server = http.createServer((req,res)=>{
  const name = new URL(req.url,'http://localhost').pathname;
  const file = path.resolve(site,'.'+name);
  if(file!==site && !file.startsWith(site+path.sep)){res.writeHead(400);res.end();return;}
  const served = path.extname(file) && file!==site ? file : path.join(file,'index.html');
  if(!fs.existsSync(served)||!fs.statSync(served).isFile()){
    res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(fs.readFileSync(path.join(site,'404.html')));return;
  }
  res.writeHead(200,{'Content-Type':(mime[path.extname(served)]||'application/octet-stream')+'; charset=utf-8'});res.end(fs.readFileSync(served));
});

const ids=['saglik-turizmi-dijital-pazarlama','uluslararasi-hasta-kazanimi','saglik-turizmi-google-ads','saglik-turizmi-meta-reklamlari','saglik-turizmi-landing-page'];
const paths=[...ids.map(id=>'/'+id),'/hizmetler/performans-pazarlama'];
const host='https://www.overseas.marketing';
(async()=>{
  let browser;
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    const base='http://127.0.0.1:'+server.address().port;
    browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,headless:true});
    for(const active of [false,true]){
      const ctx=await browser.newContext({javaScriptEnabled:active});
      await ctx.route(/.*/,route=>route.request().url().startsWith(base)?route.continue():route.abort());
      const p=await ctx.newPage();
      for(const urlPath of paths){
        for(const lang of active ? ['tr','en'] : ['tr']){
          const suffix=lang==='en'?'?lang=en':'';
          const canonical=host+urlPath+suffix;
          const response=await p.goto(base+urlPath+suffix);
          assert.equal(response.status(),200,urlPath);
          if(active) await p.waitForFunction(({lang,rootUrl})=>document.documentElement.lang===lang&&
            [...document.querySelectorAll('script[type="application/ld+json"]')].some(el=>{
              try{const json=JSON.parse(el.textContent);return json['@type']==='Service'&&json.url===rootUrl;}catch{return false;}
            }),{lang,rootUrl:host+urlPath},{timeout:12000});
          assert.deepEqual(await p.locator('link[rel="canonical"]').evaluateAll(xs=>xs.map(el=>el.href)),[canonical],urlPath);
          assert.equal(await p.locator('meta[property="og:url"]').getAttribute('content'),canonical);
          assert.match(await p.locator('h1').first().innerText(),/\S{5,}/);
          if(active){
            assert.equal(await p.locator('meta[property="og:locale"]').getAttribute('content'), lang === 'en' ? 'en_US' : 'tr_TR');
            const schemas=await p.locator('script[type="application/ld+json"]').evaluateAll(els=>els.map(el=>JSON.parse(el.textContent)));
            assert.ok(schemas.some(s=>s['@type']==='BreadcrumbList'&&s.itemListElement.at(-1).item===host+urlPath),'Schema final breadcrumb');
            assert.equal(await p.locator('link[hreflang="tr"]').getAttribute('href'),host+urlPath);
            assert.equal(await p.locator('link[hreflang="en"]').getAttribute('href'),host+urlPath+'?lang=en');
          }
        }
      }
      for (const [suffix, savedEn] of [['', false], ['?lang=en', false], ['', true]]) {
        if (active && savedEn) await p.evaluate(() => localStorage.setItem('overseas_language', 'en'));
        const response = await p.goto(base + '/sozluk' + suffix);
        assert.equal(response.status(), 200);
        const en = active && (Boolean(suffix) || savedEn);
        if (active) await p.locator(`[lang="${en ? 'en' : 'tr'}"] h1`).filter({hasText: en ? 'glossary' : 'sözlüğü'}).first().waitFor();
        assert.deepEqual(await p.locator('link[rel="canonical"]').evaluateAll(nodes => nodes.map(node => node.href)), [host + '/sozluk' + (en ? '?lang=en' : '')]);
        if (active) assert.equal(await p.locator('link[hreflang="en"]').getAttribute('href'), host + '/sozluk?lang=en');
        if (active) {
          assert.equal(await p.locator('html').getAttribute('lang'), en ? 'en' : 'tr', 'glossary document');
          assert.equal(await p.locator('meta[property="og:locale"]').getAttribute('content'), en ? 'en_US' : 'tr_TR');
        }
        if (active) assert.equal(await p.locator('h1').first().evaluate(node => node.closest('[lang]').lang), en ? 'en' : 'tr');
      }
      if(!active){
        for(const id of ids)assert.equal((await p.goto(base+'/hizmetler/'+id)).status(),404);
      }
      await ctx.close();
    }
    console.log('PASS: 7 static canonical + 6 old-target 404 + 14 hydrated TR/EN canonical/OG/Service/Breadcrumb/hreflang tests');
  }finally{if(browser)await browser.close();server.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
