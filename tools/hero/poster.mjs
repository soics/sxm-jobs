// Renders the hero's golden-hour still (the poster, and the LCP) from the real scene and 
// src/hero/poster.png. Then tools/hero/poster.py writes the WebP sizes into web/poster/.
// Serve the site first (tools/audit/serve.sh 8770), then: node tools/hero/poster.mjs
import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
page.on('console', m => m.type() === 'error' && !/poster-\d+\.webp/.test(m.text()) && errors.push(m.text()));
await page.goto((process.argv[2] || 'http://127.0.0.1:8770/sxm-jobs/') + '?still');
await page.waitForFunction(() => document.title === 'still-ready', null, { timeout: 60000 });
const data = await page.evaluate(() => document.querySelector('.cine canvas').toDataURL('image/png'));

writeFileSync('src/hero/poster.png', Buffer.from(data.split(',')[1], 'base64'));
console.log('poster.png written', errors.length ? errors : 'no errors');
await browser.close();
