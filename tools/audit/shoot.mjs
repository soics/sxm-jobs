// Screenshot every SXM Jobs template at three widths, light and dark, and collect console errors.
// Usage: node tools/audit/shoot.mjs <base_url> <out_dir> [job_id] [business_id]
// Serve the site with tools/audit/serve.sh first (it mounts site/ at /sxm-jobs/ like GitHub Pages).
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');

const BASE = process.argv[2] || 'http://127.0.0.1:8770/sxm-jobs/';
const OUT = (process.argv[3] || 'audit/screens') + '/';
const JOB = process.argv[4] || '005099ec';
const BIZ = process.argv[5] || 'actual-group';
const pages = [['home', ''], ['side', 'en/sint-maarten/'], ['category', 'en/sint-maarten/airport/'],
  ['jobs', 'en/sint-maarten/jobs/'], ['places', 'en/sint-maarten/jobs/places/'], ['job', `en/job/${JOB}/`],
  ['business', `en/business/${BIZ}/`], ['guide', 'en/guide/'], ['saved', 'en/saved/'],
  ['fr-home', 'fr/saint-martin/'], ['404', '404.html']];
const sizes = [['1440', 1440, 900], ['390', 390, 844], ['360', 360, 740]];
mkdirSync(OUT, { recursive: true });
const report = {};
const browser = await chromium.launch();
for (const scheme of ['light', 'dark']) for (const [tag, width, height] of sizes) {
  const mobile = width < 500;
  const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: scheme, isMobile: mobile, hasTouch: mobile });
  for (const [name, path] of pages) {
    const pg = await ctx.newPage();
    const errors = [];
    pg.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
    pg.on('pageerror', e => errors.push('pageerror: ' + String(e).slice(0, 200)));
    const resp = await pg.goto(BASE + path, { waitUntil: 'networkidle' });
    await pg.waitForTimeout(500);
    const key = `${name}-${tag}-${scheme}`;
    await pg.screenshot({ path: OUT + key + '.png' });
    report[key] = { status: resp && resp.status(), errors,
      overflow: await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1) };
    await pg.close();
  }
  await ctx.close();
}
await browser.close();
writeFileSync(OUT + 'report.json', JSON.stringify(report, null, 1));
const bad = Object.entries(report).filter(([, r]) => r.errors.length || r.overflow || (r.status !== 200 && r.status !== 404));
console.log(`${Object.keys(report).length} screenshots in ${OUT}; ${bad.length} with errors, overflow or a bad status`);
for (const [k, r] of bad) console.log(k, JSON.stringify(r));
