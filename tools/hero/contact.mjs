// Render eight beats with the local GPU and measure frame intervals at 4x CPU slowdown.
import { mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright';
const out=process.argv[3] || 'audit/phase4';
const base=process.argv[2] || 'http://127.0.0.1:8770/sxm-jobs/';
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=gl','--enable-gpu']});
const reports=[];
try {
  for(const [width,height] of [[1440,900],[390,844]]) {
    const page=await browser.newPage({viewport:{width,height}});
    const errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,180));});
    await page.goto(base+'?look=a#debug');
    await page.waitForSelector('.cine.live',{timeout:20000});
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(900);
    const gpu=await page.evaluate(()=>{
      document.querySelector('.tp-dfwv')?.remove();
      const gl=document.querySelector('.cine canvas').getContext('webgl2');
      return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL);
    });
    const cdp=await page.context().newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
    const frames=[];
    for (const [i,p] of [0,.18,.33,.49,.71,.81,.94,1].entries()){
      await page.evaluate(p=>{
        const el=document.querySelector('.cine');
        scrollTo(0,p ? el.offsetTop+p*(el.offsetHeight-innerHeight) : 0);
        self.heroState.dawn=.5;
      },p);
      await page.waitForTimeout(520);
      frames.push(await page.evaluate(()=>({p:heroState.p,ms:heroState.ms,tier:heroState.tier})));
      await page.screenshot({path:out+'/story-'+width+'-'+i+'.png'});
    }
    execFileSync('magick',['montage',...frames.map((_,i)=>out+'/story-'+width+'-'+i+'.png'),'-geometry',width===390?'234x507+2+2':'420x263+2+2','-tile','4x2',out+'/contact-'+width+'.png']);
    const report={width,gpu,frames,errors};
    reports.push(report);
    console.log(JSON.stringify(report));
    await page.close();
  }
  writeFileSync(out+'/frames.json',JSON.stringify(reports,null,2)+'\n');
  if(reports.some(r=>r.errors.length || r.frames.at(-1).p<.98))process.exitCode=1;
} finally { await browser.close(); }
