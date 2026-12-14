// Node port of the audit kit's axe_check.py: same pages, same rule tags, same 360px overflow check.
// Usage: node axe_check.mjs <base_url> <axe.min.js>
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync } from 'node:fs';

const BASE = process.argv[2] || 'http://127.0.0.1:8765/sxm-jobs/';
const AXE = readFileSync(process.argv[3] || 'node_modules/axe-core/axe.min.js', 'utf8');
const pages = ['en/sint-maarten/', 'en/sint-maarten/jobs/', 'en/sint-maarten/jobs/places/', 'en/sint-maarten/airport/',
  'en/job/005099ec/', 'en/business/actual-group/', 'en/guide/', 'en/saved/', 'fr/saint-martin/', 'fr/job/005099ec/', '404.html'];
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const out = {};
const browser = await chromium.launch();
for (const [w, h] of [[1440, 900], [360, 740]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, bypassCSP: true });
  for (const path of pages) {
    const pg = await ctx.newPage();
    const errors = [];
    pg.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 160)); });
    const resp = await pg.goto(BASE + path, { waitUntil: 'networkidle' });
    if (w === 1440) {
      await pg.addScriptTag({ content: AXE });
      const v = await pg.evaluate(async (tags) => {
        const r = await axe.run(document, { runOnly: { type: 'tag', values: tags } });
        return r.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, ex: v.nodes[0].html.slice(0, 120) }));
      }, tags);
      out[path] = { status: resp.status(), violations: v, consoleErrors: errors };
    } else if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) {
      (out._overflow_360 ||= []).push(path);
    }
    await pg.close();
  }
  await ctx.close();
}
await browser.close();
console.log(JSON.stringify(out, null, 1));
