// Renders the hero's golden-hour still (the poster, and the LCP) from the real scene to
// src/hero/poster.png. Then tools/hero/poster.py writes the AVIF and WebP sizes into web/poster/.
// Serve the site first (tools/audit/serve.sh 8770), then: node tools/hero/poster.mjs
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=gl', '--enable-gpu'] });
try {
for (const [width,height,name] of [[1600,900,'poster'],[780,1688,'poster-tall']]) {
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
page.on('console', m => m.type() === 'error' && !/poster-\d+\.webp/.test(m.text()) && errors.push(m.text()));
await page.route('**/poster/*.avif', route=>route.fulfill({path:'web/poster/poster-800.webp',contentType:'image/webp'}));
await page.goto((process.argv[2] || 'http://127.0.0.1:8770/sxm-jobs/') + '?still');
await page.waitForFunction(() => document.title === 'still-ready', null, { timeout: 60000 });
const data = await page.evaluate(() => document.querySelector('.cine canvas').toDataURL('image/png'));

writeFileSync('src/hero/'+name+'.png', Buffer.from(data.split(',')[1], 'base64'));
if(errors.length) throw Error(errors.join(' '));
console.log(name, width, height);
await page.close();
}
} finally { await browser.close(); }
