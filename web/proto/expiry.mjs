// Run after build.py. Serve the generated HTML and the candidate CSS and JS entirely in memory.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const browser = await chromium.launch();
try {
  for (const [lang, width, height, old] of [['en',390,844], ['fr',1440,900], ['en',390,844,true]]) {
    const page = await browser.newPage({ viewport:{width,height}, reducedMotion:'reduce' });
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', {rate:4});
    const html = readFileSync('site/'+lang+'/sint-maarten/jobs/index.html','utf8')
      .replace(/ data-closes="[^"]+"/g,'').replace('class="state badge"', 'class="state badge" data-closes="2000-01-01"')
      .replace('data-state="hiring"', old ? 'data-state="old"' : 'data-state="hiring"');
    const older = Number(html.match(/id="status"[^>]*data-older="(\d+)"/)[1]);
    const total = Number(html.match(/id="status"[^>]*>(\d+)/)[1]);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => {
      const path = new URL(route.request().url()).pathname;
      if (/\/data\/(sint-maarten|saint-martin|jobs|places)/.test(path)) errors.push(path);
      if (path.endsWith('/')) return route.fulfill({contentType:'text/html', body:html});
      return route.fulfill({path:(['/app.js','/style.css'].includes(path)?'web':'site')+path});
    });
    await page.addInitScript(() => {
      window.cls = 0;
      new PerformanceObserver(list => {
        window.lcp = list.getEntries().at(-1).startTime;
      }).observe({type:'largest-contentful-paint', buffered:true});
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.cls += e.value;
      }).observe({type:'layout-shift', buffered:true});
    });
    await page.goto('https://localhost/'+lang+'/sint-maarten/jobs/', {waitUntil:'networkidle'});
    const cls = await page.evaluate(()=>window.cls);
    console.log(lang, width, 'CLS', cls, 'LCP ms', await page.evaluate(()=>window.lcp), errors);
    assert.deepEqual(errors, []);
    assert.equal(await page.locator('#results .entry[hidden]').count(),1);
    assert.equal(await page.locator('.tabs span').count(),0);
    assert.equal(Number(await page.getAttribute('#status','data-older')), older - (old ? 1 : 0));
    assert.match(await page.textContent('#status'),new RegExp('^'+(old ? total : total-1)+'\\b'));
    assert(cls<.05);
    if (process.env.SHOTS) await page.screenshot({path:process.env.SHOTS+'/'+lang+'.png'});
    await page.close();
  }
} finally { await browser.close(); }
