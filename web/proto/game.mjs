// Run against site/ after build.py. Drive the game's frame clock independently of the host refresh rate.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';

const browser=await chromium.launch();
try {
  const page=await browser.newPage({hasTouch:true,viewport:{width:390,height:844}});
  await page.addInitScript(()=>{
    const raf=window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame=fn=>{
      if(fn.name!=='step') return raf(fn);
      window.advance=fn;
      return 1;
    };
  });
  await page.goto((process.argv[2] || 'http://127.0.0.1:8770/sxm-jobs/')+'404.html');
  const start=page.locator('[data-start]'), status=page.locator('.game [role=status]');
  for(const mode of ['keyboard','touch','miss']){
    await start.click();
    for(let i=0;i<2;i++){
      if(mode==='keyboard')await page.keyboard.press('ArrowDown');
      if(mode==='touch')await page.locator('[data-hold=down]').tap();
    }
    await page.evaluate(()=>{
      for(let i=1;i<=450 && document.querySelector('[data-start]').hidden;i++)window.advance(i*16.7);
    });
    assert.match(await status.innerText(),mode==='miss'?/Past the runway/:/Landed/);
  }
  await start.click();
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForSelector('.game',{state:'hidden'});
  console.log('404: keyboard and touch landed, missed approach and motion change passed');
} finally { await browser.close(); }
