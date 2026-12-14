// Renders the 1200 x 630 share images (web/og/*.png) from web/proto/og.html, Codex's template.
// One image per language, side and page scene that has art in web/scenes/. build.py picks the
// most specific image that exists, so categories without art use the side's home image.
// Run: PW_CORE=... PW_FIREFOX=... node tools/og_images.cjs   (same variables as web/proto/test.cjs)
const fs = require('fs');
const path = require('path');
const { firefox } = require(process.env.PW_CORE || 'playwright-core');

const root = path.join(__dirname, '..');
const tsv = file => {
  const [head, ...rows] = fs.readFileSync(path.join(root, 'data', file), 'utf8').trimEnd().split('\n').map(l => l.split('\t'));
  return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};
const strings = Object.fromEntries(tsv('strings.tsv').map(r => [r.key, r]));
const cats = Object.fromEntries(tsv('categories.tsv').map(r => [r.id, r]));
const SIDES = { 'sint-maarten': 'Sint Maarten', 'saint-martin': 'Saint-Martin' };
const scenes = fs.readdirSync(path.join(root, 'web/scenes')).filter(f => f.endsWith('.svg')).map(f => f.slice(0, -4));

(async () => {
  const browser = await firefox.launch({ executablePath: process.env.PW_FIREFOX });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  fs.mkdirSync(path.join(root, 'web/og'), { recursive: true });
  let n = 0;
  for (const lang of ['en', 'fr']) {
    for (const [slug, side] of Object.entries(SIDES)) {
      for (const key of scenes) {
        if (key !== 'home' && !cats[key]) continue;
        const title = key === 'home' ? strings.home[lang].replace('{side}', side) : cats[key][lang];
        await page.goto('file://' + path.join(root, 'web/proto/og.html'));
        await page.evaluate(({ lang, title, side, key }) => {
          document.documentElement.lang = lang;
          document.querySelector('h1').textContent = title;
          document.querySelector('main p').textContent = side;
          document.querySelector('main img').src = `../scenes/${key}.svg`;
        }, { lang, title, side, key });
        await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth) && document.fonts.status === 'loaded');
        await page.screenshot({ path: path.join(root, 'web/og', `${lang}-${slug}-${key}.png`) });
        n++;
      }
    }
  }
  await browser.close();
  console.log(`${n} share images written to web/og/`);
})().catch(err => { console.error(err); process.exit(1); });
