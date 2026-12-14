// Run with PW_CORE and PW_FIREFOX pointing to Playwright Core and its Firefox binary.
const { firefox } = require(process.env.PW_CORE || 'playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const read = file => fs.readFileSync(__dirname + '/' + file, 'utf8');
const rows = read('../../data/strings.tsv').trim().split('\n').slice(1).map(line => line.split('\t'));
assert(rows.every(r => r.length === 3 && r.every(Boolean)));
assert.equal(new Set(rows.map(r => r[0])).size, rows.length);
const districts = [['philipsburg','Philipsburg','nl',18.02,-63.05],['cole-bay','Cole Bay','nl',18.04,-63.08],['marigot','Marigot','fr',18.06,-63.1]];
const routes = [['a','Line A',['philipsburg','cole-bay'],1.5,'USD',false],['b','Line B',['cole-bay','marigot'],2,'EUR',true]];
const base = 'https://sxm.test/sxm-jobs/';
const data = side => ({
  v:1, side, cur:side === 'nl' ? 'USD' : 'EUR', districts, cats:[['it','IT','Informatique']],
  biz:{cols:'id name cat district lat lon trust jobs contact ask employs'.split(' '),rows:[
    ['example','École <b>','it','cole-bay',18.04,-63.08,'checked',0,1,'Repair',0],
    ['a','Alpha','it','',null,null,'listed',0,0,'',0],
    ['b','Beta','it','marigot',18.06,-63.1,'listed',0,1,'',1]]},
  jobs:{cols:'id biz title cat district lo hi hours needs status posted'.split(' '),rows:side === 'nl' ? [
    ['abcd1234','example','Tester','it','cole-bay',2000,2000,'full',['no_experience'],'open','2026-12-01'],
    ['01234567','b','Coder','it','marigot',3000,4000,'part',[],'old','2026-11-01'],
    ...Array.from({length:50},(_,i)=>[String(i).padStart(8,'0'),'a','Job '+i,'it','',null,null,'',[],'open',''])] :
    [['1234abcd','b','Accueil','it','marigot',null,null,'',[],'open','']]}
});
(async () => {
  const browser = await firefox.launch({executablePath:process.env.PW_FIREFOX});
  try {
    if (process.argv.includes('--site')) return await testSite(browser);
    const ctx = await browser.newContext({viewport:{width:390,height:844},timezoneId:"America/St_Kitts"});
    const errors = [], loads = [];
    await ctx.route('**/*', route => {
      const url = route.request().url();
      assert(url.startsWith(base));
      const file = url.slice(base.length);
      const js = body => route.fulfill({contentType:'application/javascript',body});
      if (file.startsWith('data/')) {
        loads.push(file);
        const code = file.includes('sint-maarten') ? 'nl' : 'fr';
        return js('self.SXMJ_DATA ||= {}; self.SXMJ_DATA.'+code+'='+JSON.stringify(data(code)));
      }
      if (file === 'app.js' || file === 'travel.js') return js(read('../'+file));
      if (file === 'fixture.js') return js('self.SXMJ_ROUTES='+JSON.stringify({districts,routes})+
        ';self.SXMJ_STRINGS='+JSON.stringify(Object.fromEntries(rows.map(([key,en,fr])=>[key,fileLang === 'fr' ? fr : en]))));
      if (file.startsWith('fonts/') || file === 'style.css') return route.fulfill({path:__dirname+'/../'+file});
      const view = file.includes('saved') ? 'saved' : file.includes('places') ? 'places' : 'list';
      const html = read(view+'.html')
        .replace('lang="en"', 'lang="'+fileLang+'"').replace('<body>', '<body data-view="'+view+'">')
        .replace('../style.css',base+'style.css').replace('</head>', ['fixture','travel','app'].map(s =>
          '<script defer src="'+base+s+'.js"></script>').join('')+'</head>');
      return route.fulfill({contentType:'text/html',body:html});
    });
    let fileLang = 'en';
    const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(e.message));
    const wait = async selector => p.locator(selector).first().waitFor({timeout:4000});
    const list = base+'en/sint-maarten/it/';
    await p.goto(list);
    assert.equal(loads.length,0);
    await p.fill('.search input','ecole');
    await p.click('.search button');
    await wait('#status:text("1 open now")');
    assert.deepEqual(loads,['data/sint-maarten.js']);
    assert.equal(await p.locator('.tabs span').count(),0);
    assert.equal(await p.locator('#results b').count(),0);
    assert.equal(await p.textContent('.pay'), 'US$2,000 per month');
    await p.click('[data-save]');
    assert.deepEqual(await p.evaluate(() => JSON.parse(localStorage.getItem('sxmjobs.saved'))), ['abcd1234']);
    await p.click('summary');
    await p.selectOption('#origin','philipsburg');
    await p.selectOption('#buses','1');
    await p.selectOption('#distance','5');
    await p.fill('#pay','2000');
    await p.check('#entry');
    await p.click('.fields .primary');
    await wait('#results :text("Estimate")');
    assert.match(await p.textContent('#results'), /USD\s*3 round trip/);
    assert(!p.url().includes('philipsburg'));
    await p.click('summary');
    await p.click('.fields button:not(.primary)');
    await wait('#status:text("51 open now · 1 older")');
    assert.doesNotMatch(await p.textContent('#results'), /Coder/, 'Old posting should follow active jobs');
    await p.click('#results nav a:text("Next")');
    await wait('#results nav :text("Page 2")');
    assert.equal(await p.locator('.entry').count(),2);
    await p.selectOption('#sort','pay');
    await wait('#results > article:first-child h3 :text("Coder")');
    assert.equal(await p.locator('#results h3').first().textContent(),'Coder');
    const mixed = await p.locator('.entry').first().textContent();
    assert.match(mixed, /2 buses each way/);
    assert.match(mixed, /US\$3,000–4,000 per month/);
    assert(!mixed.includes('round trip'));
    await p.goBack();
    await wait('#results nav :text("Page 2")');
    await p.goForward();
    await wait('#results nav :text("Page 1")');
    await p.goto(list+'places/');
    await wait('#results :text("Ask about")');
    assert.equal(loads.at(-1),'data/sint-maarten-places.js');
    assert.deepEqual(await p.locator('#results h3').allTextContents(),['École <b>','Beta','Alpha']);
    assert.deepEqual(await p.locator('#results h3 a').allTextContents(),['École <b>','Beta']);
    assert.equal(await p.locator('#results h3 a').nth(1).getAttribute('href'),base+'en/business/b/');
    await p.click('summary');
    await p.check('#has-contact');
    await p.click('.fields .primary');
    await wait('#applied button');
    assert.deepEqual(await p.locator('#results h3').allTextContents(),['École <b>','Beta']);
    assert(p.url().includes('has-contact=1'));
    await p.click('#applied button');
    await wait('#status:text("3 places")');
    await p.goBack();
    await wait('#status:text("2 places")');
    assert(await p.locator('#has-contact').isChecked());
    await p.evaluate(()=>localStorage.setItem('sxmjobs.saved',JSON.stringify(['j-abcd1234','1234abcd'])));
    fileLang='fr';
    await p.goto(list+'#q=temps+partiel');
    await wait('#status:text("0 offres ouvertes · 1 plus ancienne")');
    assert.equal(await p.textContent('.entry h3'), 'Coder');
    await p.goto(base+'fr/saved/');
    await wait('#status:text("2 offres ouvertes")');
    assert.equal(await p.locator('.entry').count(),2);
    await p.locator('[data-save]').first().click();
    await wait('#status:text("1 offre ouverte")');
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
    fileLang = 'en';
    // UTC has already crossed New Year. The visitor still has an hour to apply.
    await p.clock.setFixedTime(new Date('2027-01-01T03:00:00Z'));
    const sample = data('nl');
    sample.jobs.cols.push('closes','pay_raw','fresh','unverified');
    sample.jobs.rows = ['2026-12-30','2026-12-31','2027-01-01','2027-01-07','2027-01-08'].map(
      (day,i) => ['test'+i,'example','Deadline '+i,'it','',null,null,'',[],'open','',day,i===1 ? ['€12.51 per hour','12,51 € de l’heure'] : '',i<4,i===1]);
    await p.route('**/data/sint-maarten.js', route => route.fulfill({
      contentType:'application/javascript',body:'self.SXMJ_DATA='+JSON.stringify({nl:sample})}));
    await p.goto(list+'#category=it');
    await wait('#status:text("4 open now")');
    assert.deepEqual((await p.locator('.entry .state').allTextContents()).sort(), [
      'Final call · Closes today. Apply now.', 'Final call · Closes tomorrow. Apply today.', 'Final call · Closes in 7 days',
      'Open posting, closes Jan 8, 2027'].sort());
    await p.goto(list+'#category=it&published=1');
    await wait('#status:text("1 open now")');
    assert.equal(await p.textContent('.pay'), '€12.51 per hour');
    assert.match(await p.textContent('.facts'), /Unverified/);
    fileLang = 'fr';
    await p.reload();
    await wait('#status:text("1 offre ouverte")');
    assert.equal(await p.textContent('.pay'), '12,51 € de l’heure');
    fileLang = 'en';
    await p.reload();
    await p.goto(list+'#category=it&pay=100');
    await wait('#status:text("0 open now")');
    await p.goto(list+'#category=it');
    await p.clock.setFixedTime(new Date('2027-01-09T04:00:00Z'));
    await p.reload();
    await wait('#results a');
    assert.equal(await p.textContent('#results a'),rows.find(r=>r[0]==='places')[1]);
    assert.equal(await p.locator('#results a').getAttribute('href'),list+'places/');
    await p.fill('.search input','no matches');
    await p.click('.search button');
    await p.locator('#results a').waitFor({state:'detached'});
    assert.equal(await p.locator('#results p').textContent(),rows.find(r=>r[0]==='empty')[1]);
    assert.deepEqual(errors,[]);
    console.log('Search, travel, pagination, history, places and bilingual saves passed.');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});

// Serve site/ at 127.0.0.1:8766 and run node web/proto/test.cjs --site.
async function testSite(browser) {
  const site = 'http://127.0.0.1:' + (process.env.SITE_PORT || 8766) + '/';
  const errors = [];
  for (const js of [true, false]) {
    const ctx = await browser.newContext({ javaScriptEnabled:js, reducedMotion:'reduce',
      viewport:{width:390, height:844}, colorScheme:js ? 'light' : 'dark' });
    const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(e.message));
    p.on('console', m => {
      if (m.type() === 'error' || /Content-Security-Policy|CSP/i.test(m.text())) errors.push(m.text());
    });
    const wait = selector => p.locator(selector).first().waitFor({timeout:5000});
    async function layout() {
      assert(await p.evaluate(()=>document.documentElement.scrollWidth <= innerWidth), 'Overflow on '+p.url());
      assert(await p.isVisible('main h1'), 'No heading on '+p.url());
    }
    async function visit(path) {
      const res = await p.goto(site+path);
      assert.equal(res.status(),200,path);
      await layout();
    }
    await visit('en/sint-maarten/');
    assert(await p.locator('.categories a').count() >= 15); // empty categories are left out
    const category = await p.locator('.board a').first().getAttribute('href'); // the busiest category on the arrivals board
    await p.goto(new URL(category,p.url()).href);
    await layout();
    await p.locator('.tabs a').nth(1).click();
    await wait('#results .entry');
    await layout();
    await p.locator('#results h3 a').first().click();
    await wait('main h1');
    assert.match(p.url(), /\/en\/business\//);
    await layout();
    await visit('en/sint-maarten/jobs/');
    assert.equal(await p.locator('#has-contact').count(),0);
    const first = p.locator('#results h3 a').first();
    const title = (await first.textContent()).trim();
    const job = new URL(await first.getAttribute('href'),p.url());
    assert.match(job.pathname,/^\/en\/job\/[a-f0-9]{8}\/$/);
    if (js) {
      await p.fill('.search input',title);
      await p.click('.search button');
      await wait('#status:focus');
      assert((await p.locator('#results h3 a').allTextContents()).some(t=>t.trim() === title));
      await p.click('.filters summary');
      await p.selectOption('#origin','philipsburg');
      await p.selectOption('#buses','2');
      await p.click('.fields .primary');
      await wait('#status:focus');
      assert.equal(await p.evaluate(()=>localStorage.getItem('sxmjobs.origin')),'philipsburg');
      assert(!new URLSearchParams(new URL(p.url()).hash.slice(1)).has('origin'));
      await p.goBack();
      await wait('#results h3 a');
      assert.equal(await p.evaluate(()=>document.querySelector('.search input').value),title);
    }
    await visit(job.pathname.slice(1));
    if (js) {
      assert.equal(await p.inputValue('#origin'),'philipsburg');
      await p.selectOption('#origin','marigot');
      assert.match(await p.textContent('[data-journey]'),/Marigot/);
      await p.selectOption('#origin','');
      assert.equal(await p.textContent('[data-journey]'),'');
      await p.click('[data-save]');
      await wait('[data-save][aria-pressed="true"]');
      await visit('fr/saved/');
      await wait('#results .entry');
      assert.equal((await p.textContent('#results h3')).trim(),title);
      await p.click('[data-save]');
      await wait('#results > p');
      assert.equal(await p.locator('#results .entry').count(),0);
    } else {
      await visit('en/saved/');
      assert(await p.isVisible('main a'));
    }
    await visit('fr/saint-martin/');
    await p.locator('.lang a[lang="en"], .lang a[hreflang="en"]').first().click();
    assert.match(p.url(),/\/en\/saint-martin\//);
    await p.locator('.sides a').first().click();
    assert.match(p.url(),/\/en\/sint-maarten\//);
    for (const path of ['en/guide/','fr/guide/']) await visit(path);
    await visit('fr/saint-martin/food/places/');
    assert.equal(await p.locator('.tabs span').count(),0);
    assert.match(await p.textContent('#status'), /établissement/);
    if (js) {
      await p.click('.filters summary');
      await p.setViewportSize({width:320,height:844});
      await layout();
      await p.check('#has-contact');
      await p.click('.fields .primary');
      await wait('#applied button');
      assert.match(await p.textContent('#applied'), /Coordonnées disponibles/);
      const visible = await p.locator('#results .entry').count();
      assert(visible > 0);
      assert.equal(await p.locator('#results .entry h3 a').count(), visible);
      assert(!/Coordonnées non indiquées/.test(await p.textContent('#results')));
      await p.setViewportSize({width:390,height:844});
    }
    // The local server mounts site/ at the root. GitHub Pages mounts it at /sxm-jobs/.
    await ctx.route(site+'sxm-jobs/**', route => route.continue({
      url:route.request().url().replace(site+'sxm-jobs/', site)
    }));
    await visit('404.html');
    assert(await p.evaluate(()=>getComputedStyle(document.body).fontFamily.includes('Atkinson')), 'Missing 404 CSS');
    if (process.env.OUT) await p.screenshot({path:process.env.OUT+'/404-'+(js?'light':'dark')+'.png'});
    await p.setViewportSize({width:320,height:844});
    await layout();
    await ctx.close();
  }
  assert.deepEqual(errors,[]);
  console.log('Generated site passed with JavaScript on and off.');
}
