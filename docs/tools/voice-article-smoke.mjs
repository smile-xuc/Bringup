import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const docs=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const {chromium}=await import(pathToFileURL(process.env.PLAYWRIGHT_CORE).href);
const server=spawn(process.env.PYTHON||'python3',['-u','-m','http.server','0','--bind','127.0.0.1','-d',docs],{stdio:['ignore','pipe','ignore']});let browser;
try{
 const port=await new Promise((resolve,reject)=>{let data='';const timer=setTimeout(()=>reject(Error('Server timeout')),10000);server.stdout.on('data',c=>{data+=c;const m=/port (\d+)/.exec(data);if(m){clearTimeout(timer);resolve(m[1]);}});server.on('error',reject);});
 const base=`http://127.0.0.1:${port}/`;
 browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 const context=await browser.newContext({serviceWorkers:'block',reducedMotion:'reduce'}),page=await context.newPage(),errors=[],external=[];
 page.on('pageerror',e=>errors.push(e.message));await context.route('**/*',route=>{if(route.request().url().startsWith(base))return route.continue();external.push(route.request().url());return route.abort();});
 const article=base+'voice-agent-runtime.html';
 const layers=['l1','l2','l3'];
 const sections=['scene',...layers,'compare','practice'];
 for(const width of [320,390,768,1024,1440]){
   await page.setViewportSize({width,height:900});
   await page.goto(article);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`article overflow ${width}`);
   // Reading straight down must reveal every dialogue and trace without clicking a tab.
   for(const id of layers){
     const layer=page.locator('#'+id);
     assert.equal(await layer.getByRole('heading',{name:'背后跑了什么',exact:true}).count(),1,`${id} trace missing at ${width}`);
     for(const element of ['.dialogue','.chain']){
       const block=layer.locator(element);
       assert.ok(await block.evaluate(el=>!el.closest('[inert],[hidden]')&&el.scrollWidth<=el.clientWidth+1),
                 `${id} ${element} hidden or overflow at ${width}`);
       assert.ok(await block.evaluate(el=>{
         el.scrollIntoView({block:'center'});
         const r=el.getBoundingClientRect();
         return el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
       }),`${id} ${element} clipped while scrolling at ${width}`);
     }
   }
 }
 assert.match(await page.title(),/同样是对硬件说话，背后差在哪/);assert.equal(await page.locator('h1').count(),1);
 assert.match(await page.locator('h1').innerText(),/看懂语音硬件的 L1、L2、L3/);
 assert.match(await page.locator('#scene').innerText(),/客厅灯调暗一点/);
 assert.match(await page.locator('#l1').innerText(),/1～10 元\/台\/年/);
 assert.match(await page.locator('#l1').innerText(),/5 元以内\/设备终身买断/);
 assert.match(await page.locator('#l2 .chain').innerText(),/日历[\s\S]*短信[\s\S]*notes\.save/);
 assert.match(await page.locator('#l3 .chain').innerText(),/插画[\s\S]*排版[\s\S]*队列[\s\S]*出纸/);
 assert.deepEqual(await page.locator('main section').evaluateAll(els=>els.map(el=>el.id)),sections);
 assert.equal(await page.locator('#practice h2').innerText(),'最新的实践方案');
 const practice=await page.locator('#practice').innerText();
 assert.match(practice,/Qwen Audio 3\.1 Live/);
 assert.match(practice,/前台[\s\S]*Gateway[\s\S]*后台 Agent/);
 assert.match(practice,/打断[\s\S]*取消/);
 assert.ok(await page.locator('#practice a[href*="qwen-audio-live"]').count());
 assert.doesNotMatch(await page.locator('main').innerText(),/先问这三个问题|工程深水区|巡检任务/);
 assert.equal(await page.locator('a[href="https://github.com/smile-xuc/Bringup/blob/master/README.md#ai-硬件方案分层"]').count(),2);
 const broken=await page.evaluate(()=>Array.from(document.querySelectorAll('a[href^="#"]')).map(a=>a.hash.slice(1)).filter(id=>!document.getElementById(id)));assert.deepEqual(broken,[]);
 const ids=await page.locator('[id]').evaluateAll(elements=>elements.map(el=>el.id));assert.equal(new Set(ids).size,ids.length,'unique fragment targets');
 async function checkPosition(id){
   await page.waitForFunction(target=>{
     const section=document.getElementById(target);
     const toc=document.querySelector('.toc');
     const top=section.getBoundingClientRect().top;
     return toc.querySelector('a[aria-current="location"]')?.hash==='#'+target
       && top>=(innerWidth<=850?toc.getBoundingClientRect().bottom:0)-1 && top<innerHeight/2;
   },id,{timeout:3000});
 }
 for(const width of [1280,390]){
   await page.setViewportSize({width,height:844});
   await page.goto(article+'#l2');
   await checkPosition('l2');
   for(const id of ['l3','compare']){
     await page.locator('#'+id).evaluate(el=>el.scrollIntoView());
     await checkPosition(id);
   }
   if(width===390) await page.locator('.toc summary').click();
   await page.locator('.toc a[href="#practice"]').focus();
   await page.keyboard.press('Enter');
   await checkPosition('practice');
   assert.equal(new URL(page.url()).hash,'#practice');
   if(width===390) assert.equal(await page.locator('.toc details').evaluate(el=>el.open),false);
   await page.locator('.roadmap a[href="#l1"]').click();
   await checkPosition('l1');
 }
 // Published bookmarks for the previous ending still lead to a related section.
 for(const [hash,target] of [['#read','compare'],['#voice','practice'],['#state','practice']]){
   await page.goto(article+hash);
   await checkPosition(target);
 }
 await page.locator('footer a[href="app/"]').click();
 await page.waitForSelector('.tools-strip');
 await page.locator('[data-site-home]').click();
 await page.waitForSelector('a.reading-card[href="voice-agent-runtime.html"]');
 await page.goto(article);

 await page.setViewportSize({width:1280,height:900});
 await page.goto(base);
 const card=page.locator('a.reading-card[href="voice-agent-runtime.html"]');
 assert.equal(await card.count(),1);
 assert.match(await card.innerText(),/Qwen Audio/);
 await card.click();
 assert.match(await page.locator('h1').innerText(),/看懂语音硬件的 L1、L2、L3/);
 if(process.env.REVIEW_SCREENSHOTS){
   await mkdir(process.env.REVIEW_SCREENSHOTS,{recursive:true});
   await page.screenshot({path:path.join(process.env.REVIEW_SCREENSHOTS,'voice-article-desktop.png'),fullPage:true});
   await page.setViewportSize({width:390,height:844});
   await page.screenshot({path:path.join(process.env.REVIEW_SCREENSHOTS,'voice-article-mobile.png'),fullPage:true});
 }
 const articleText=async tab=>(await tab.locator('main').innerText()).replace(/\s+/g,' ').trim();
 const noJS=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:740}});
 const staticPage=await noJS.newPage();
 await staticPage.goto(article);
 assert.equal(await articleText(staticPage),await articleText(page),'complete article remains readable without JavaScript');
 assert.equal(await staticPage.locator('.chain:visible').count(),3);
 await noJS.close();
 assert.deepEqual(errors,[]);
 assert.deepEqual(external,[]);
 console.log('PASS voice article: five widths, continuous L1–L3 traces, Qwen Audio Live, bookmarks, keyboard and mobile TOC, lab and homepage links, identical no-JS text, zero external requests');
}finally{await browser?.close();server.kill();}
