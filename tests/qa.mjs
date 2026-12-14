// Phase 5 QA gates (MASTER_PLAN section 8) on the built site, in Chromium.
// Serve first: tools/audit/serve.sh 8770   then: node tests/qa.mjs [base_url]
// Checks: widths 320-1920 without sideways scroll, 0 console errors and 0 CSP violations on every
// template (EN and FR), no-JS content, reduced motion, Save-Data, keyboard-only use, axe on EN and FR.
import { createRequire } from 'node:module';
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const BASE = process.argv[2] || 'http://127.0.0.1:8770/sxm-jobs/';
const job = readdirSync('site/en/job')[0];
const busy = readdirSync('site/en/business').find(b => readFileSync(`site/en/business/${b}/index.html`, 'utf8').includes('class="entry job"'));
const templates = ['', 'en/sint-maarten/', 'en/sint-maarten/airport/', 'en/sint-maarten/jobs/', 'en/sint-maarten/jobs/places/',
  `en/job/${job}/`, `en/business/${busy}/`, 'en/guide/', 'en/saved/', 'en/about/', 'en/privacy/', 'en/terms/', '404.html'];
const pages = [...templates, ...templates.filter(p => p.startsWith('en/')).map(p => 'fr/' + p.slice(3).replace('sint-maarten', 'saint-martin'))];
const widths = [320, 360, 390, 768, 1024, 1440, 1920];
const problems = [];
const fail = (what) => { problems.push(what); console.log('FAIL', what); };

const browser = await chromium.launch();
async function open(ctxOpts, path, init) {
  const ctx = await browser.newContext(ctxOpts);
  if (init) await ctx.addInitScript(init);
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 160)); });
  page.on('pageerror', e => errors.push('pageerror: ' + String(e).slice(0, 160)));
  await page.addInitScript(() => addEventListener('securitypolicyviolation', e => console.error('CSP violation: ' + e.violatedDirective + ' ' + e.blockedURI)));
  const resp = await page.goto(BASE + path, { waitUntil: 'networkidle' });
  return { ctx, page, errors, status: resp && resp.status() };
}

// 1. widths, console errors and CSP on every template, EN and FR
for (const path of pages) for (const width of widths) {
  const { ctx, page, errors, status } = await open({ viewport: { width, height: 900 } }, path);
  if (status !== 200) fail(`${path} status ${status}`);
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) fail(`${path} scrolls sideways at ${width}px`);
  if (errors.length) fail(`${path} @${width}: ${errors.join(' | ')}`);
  await ctx.close();
}
console.log(`widths: ${pages.length} pages x ${widths.length} widths checked`);

// 2. no-JS: listings, navigation and the apply gate are plain HTML
for (const path of ['en/sint-maarten/jobs/', 'fr/saint-martin/jobs/', 'en/sint-maarten/jobs/places/', `en/job/${job}/`, 'en/sint-maarten/']) {
  const { ctx, page } = await open({ javaScriptEnabled: false }, path);
  const n = await page.locator('#results .entry, .gate, .board a').count();
  if (!n) fail(`no-JS: nothing listed on ${path}`);
  if (!(await page.locator('header a[href]').count())) fail(`no-JS: no header links on ${path}`);
  await ctx.close();
}
console.log('no-JS checked');

// 3. reduced motion: nothing animates after load and scroll
for (const path of ['', 'en/sint-maarten/', 'en/sint-maarten/jobs/', `en/job/${job}/`]) {
  const { ctx, page } = await open({ reducedMotion: 'reduce' }, path);
  await page.mouse.wheel(0, 1500); await page.waitForTimeout(400);
  const running = await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').map(a => a.animationName || a.constructor.name));
  if (running.length) fail(`reduced motion: ${path} runs ${running.join(', ')}`);
  await ctx.close();
}
console.log('reduced motion checked');

// 4. Save-Data and a slow connection: no WebGL canvas on the home pages
const saveData = () => Object.defineProperty(navigator, 'connection', { value: { saveData: true, effectiveType: '3g', addEventListener() {} } });
for (const path of ['', 'en/sint-maarten/']) {
  const { ctx, page } = await open({}, path, saveData);
  await page.waitForTimeout(800);
  const gl = await page.evaluate(() => [...document.querySelectorAll('canvas')].some(c => { try { return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return true; } }));
  if (gl) fail(`Save-Data: WebGL canvas on ${path || 'root'}`);
  await ctx.close();
}
console.log('Save-Data checked');

// 5. keyboard only: skip link first, search reachable and usable, Save toggles with Enter
{
  const { ctx, page } = await open({ viewport: { width: 1280, height: 900 } }, 'en/sint-maarten/jobs/');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.className), 'skip', 'first Tab reaches the skip link');
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'main', 'skip link moves focus to main');
  for (let i = 0; i < 30 && !(await page.evaluate(() => document.activeElement.matches('input[type=search]'))); i++) await page.keyboard.press('Tab');
  assert(await page.evaluate(() => document.activeElement.matches('input[type=search]')), 'search box reachable by Tab');
  await page.keyboard.type('driver'); await page.keyboard.press('Enter');
  await page.waitForFunction(() => /driver/i.test(document.querySelector('#results').textContent));
  for (let i = 0; i < 40 && !(await page.evaluate(() => document.activeElement.matches('[data-save]'))); i++) await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-pressed')), 'true', 'Save toggles with Enter');
  await page.keyboard.press('Enter');
  await ctx.close();
}
console.log('keyboard checked');

// 6. axe on every template, EN and FR
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
for (const path of pages) for (const scheme of ['light', 'dark']) {
  const { ctx, page } = await open({ viewport: { width: 1280, height: 900 }, colorScheme: scheme, bypassCSP: true }, path);
  await page.addScriptTag({ content: AXE });
  const v = await page.evaluate(async t => (await axe.run(document, { runOnly: { type: 'tag', values: t } })).violations
    .map(x => `${x.id} (${x.impact}, ${x.nodes.length}): ${x.nodes[0].html.slice(0, 90)}`), tags);
  for (const x of v) fail(`axe ${path} ${scheme}: ${x}`);
  await ctx.close();
}
console.log('axe checked (light and dark)');

await browser.close();
console.log(problems.length ? `${problems.length} problems` : 'All QA gates passed.');
process.exit(problems.length ? 1 : 0);
