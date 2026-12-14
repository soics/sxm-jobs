// Contact sheet of the hero's scroll story (agent eyes): 8 scroll positions at 1440x900 and 390x844,
// plus the average frame time at 4x CPU throttle. Serve the site first (tools/audit/serve.sh 8770).
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[3] || 'audit/phase4'; mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const errors = []; page.on('pageerror', e => errors.push(String(e)));
  await page.goto((process.argv[2] || 'http://127.0.0.1:8770/sxm-jobs/') + '?look=a#debug');
  await page.waitForSelector('.cine.live', { timeout: 60000 });
  await page.evaluate(() => document.querySelector('.tp-dfwv')?.remove());
  const total = await page.evaluate(() => document.querySelector('.cine').offsetHeight - innerHeight);
  for (let i = 0; i < 8; i++) {
    await page.evaluate(y => scrollTo(0, y), Math.round(total * i / 7));
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${out}/story-${w}-${i}.png` });
  }
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(4000);
  const { ms, tier } = await page.evaluate(() => self.heroState);
  console.log(w, `scene frame ms at 4x CPU: ${ms.toFixed(1)} (tier ${tier}; software GL here, a real GPU is faster)`, errors.length ? errors : 'no errors');
  await page.close();
}
await browser.close();
