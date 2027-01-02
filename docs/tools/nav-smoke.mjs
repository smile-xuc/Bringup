// Site navigation and round-trip checks. Local files only; no model or external requests.
// PLAYWRIGHT_CORE=/path/to/playwright-core/index.mjs CHROME=/usr/bin/chromium node docs/tools/nav-smoke.mjs
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {readdir,readFile,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

const here=path.dirname(fileURLToPath(import.meta.url));
const docs=path.resolve(here,'..');
const playwright=process.env.PLAYWRIGHT_CORE;
const {chromium}=await import(playwright?pathToFileURL(playwright).href:'playwright-core');
const server=spawn(process.env.PYTHON||'python3',['-u','-m','http.server','0','--bind','127.0.0.1','--directory',docs],{stdio:['ignore','pipe','pipe']});
const listingPages=['articles.html','products.html','open-source.html','china-ai-chip-funding.html','ces-2027.html'];
const listingNav=['首页','专栏文章','真机图鉴','开源雷达','体验中心'];
const footerHrefs=['index.html','articles.html','products.html','open-source.html','edge-inference.html','china-ai-chip-funding.html','ces-2027.html','app/'];
const viewports=[[320,740],[390,844],[768,1024],[1440,1000]];
const overflowPages=['index.html','articles.html','products.html','open-source.html','china-ai-chip-funding.html','ces-2027.html','edge-inference.html','voice-evolution.html','omni-runtime-host.html','kv-cache-quantization.html','app/'];
const footerPages=['index.html','articles.html','products.html','open-source.html','china-ai-chip-funding.html','ces-2027.html','edge-inference.html','hardware-cascade.html','voice-evolution.html','llm-basics.html','edge-inference-basics.html','skydive-architecture.html','voice-agent-runtime.html','hfe.html','personal-agent.html','lifeval.html','omni-runtime-host.html','kv-cache-quantization.html'];
const errors=[],external=[];
let browser;

function isRedirect(html){
  return /<meta[^>]+http-equiv=["']?refresh/i.test(html)||/http-equiv=["']refresh["']/i.test(html);
}

function collectHrefs(html){
  return [...html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)]
    .map(match=>match[1])
    .filter(href=>href&&!href.includes('${')&&!href.includes('{{'));
}

async function walkHtml(dir,found=[]){
  for(const entry of await readdir(dir,{withFileTypes:true})){
    const full=path.join(dir,entry.name);
    if(entry.isDirectory()){
      if(entry.name==='tools'||entry.name==='data'||entry.name==='live-data')continue;
      await walkHtml(full,found);
    }else if(entry.name.endsWith('.html'))found.push(full);
  }
  return found;
}

async function resolveLocal(fromFile,href){
  if(!href||href.startsWith('#')||/^(https?:|mailto:|tel:|javascript:|data:|blob:)/i.test(href))return null;
  const clean=href.split('#')[0].split('?')[0];
  if(!clean)return null;
  const target=path.resolve(path.dirname(fromFile),decodeURIComponent(clean));
  assert.ok(target===docs||target.startsWith(docs+path.sep),'Local link escapes docs: '+href+' from '+path.relative(docs,fromFile));
  const info=await stat(target).catch(()=>null);
  assert.ok(info,'Missing local target '+href+' from '+path.relative(docs,fromFile));
  if(info.isDirectory()){
    const index=path.join(target,'index.html');
    assert.ok((await stat(index).catch(()=>null))?.isFile(),'Missing directory entry '+href+' from '+path.relative(docs,fromFile));
    return index;
  }
  assert.ok(info.isFile(),'Missing local page '+href+' from '+path.relative(docs,fromFile));
  return target;
}

function navLabels(html,selectorHint){
  const block=selectorHint==='mobile'
    ? html.match(/<nav class="mobile-nav"[\s\S]*?<\/nav>/)
    : html.match(/<nav class="hdr-nav"[\s\S]*?<\/nav>/);
  assert.ok(block,'Missing '+selectorHint+' nav');
  return [...block[0].matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)].map(match=>match[1].replace(/<[^>]+>/g,'').trim()).filter(label=>label&&!/^GitHub|^RSS/.test(label));
}

try{
  const htmlFiles=await walkHtml(docs);
  assert.ok(htmlFiles.length>=18,'Expected the published HTML pages under docs/');
  const pages=[];
  for(const file of htmlFiles){
    const html=await readFile(file,'utf8');
    if(isRedirect(html))continue;
    pages.push({file,html,rel:path.relative(docs,file)});
  }

  for(const page of listingPages){
    const html=pages.find(item=>item.rel===page)?.html;
    assert.ok(html,page+' is published');
    assert.deepEqual(navLabels(html,'desktop'),listingNav,page+' desktop nav');
    assert.deepEqual(navLabels(html,'mobile'),listingNav,page+' mobile nav');
    assert.doesNotMatch(html.match(/<nav class="hdr-nav"[\s\S]*?<\/nav>/)[0],/芯片融资/,page+' top nav stays free of 芯片融资');
    assert.doesNotMatch(html.match(/<nav class="hdr-nav"[\s\S]*?<\/nav>/)[0],/ces-2027\.html/,page+' top nav stays free of CES');
    assert.doesNotMatch(html.match(/<nav class="mobile-nav"[\s\S]*?<\/nav>/)[0],/ces-2027\.html/,page+' mobile nav stays free of CES');
  }

  const home=pages.find(item=>item.rel==='index.html')?.html;
  assert.ok(home);
  assert.match(home,/<nav class="hdr-nav"[\s\S]*行业入门[\s\S]*原则与共建/,'Homepage keeps its section title bar');
  assert.doesNotMatch(home.match(/<nav class="hdr-nav"[\s\S]*?<\/nav>/)[0],/芯片融资/);
  assert.doesNotMatch(home.match(/<nav class="hdr-nav"[\s\S]*?<\/nav>/)[0],/ces-2027\.html/,'Homepage title bar stays free of CES');
  assert.doesNotMatch(home.match(/<nav class="mobile-nav"[\s\S]*?<\/nav>/)?.[0]||'',/ces-2027\.html/,'Homepage mobile title bar stays free of CES');

  for(const page of pages){
    const funding=collectHrefs(page.html).filter(href=>/(^|\/)china-ai-chip-funding\.html(?:[?#]|$)/.test(href));
    assert.ok(funding.length,page.rel+' needs a same-site link to china-ai-chip-funding.html');
    const ces=collectHrefs(page.html).filter(href=>/(^|\/)ces-2027\.html(?:[?#]|$)/.test(href));
    assert.ok(ces.length,page.rel+' needs a same-site link to ces-2027.html');
    for(const href of collectHrefs(page.html))await resolveLocal(page.file,href);
    if(page.rel!=='app/index.html'&&page.rel!=='index.html'){
      const footer=page.html.match(/<footer[\s\S]*?<\/footer>/);
      if(footer){
        for(const href of footerHrefs){
          const prefix=page.rel.startsWith('app/')?'../':'';
          assert.ok(footer[0].includes('href="'+prefix+href+'"')||footer[0].includes("href='"+prefix+href+"'"),page.rel+' footer missing '+href);
        }
      }
    }
  }
  for(const rel of footerPages){
    const html=pages.find(item=>item.rel===rel)?.html;
    assert.ok(html,rel+' is published');
    assert.match(html,/<footer[\s\S]*?<\/footer>/,rel+' needs a footer');
    const footer=html.match(/<footer[\s\S]*?<\/footer>/)[0];
    assert.ok(footer.includes('href="ces-2027.html"')||footer.includes("href='ces-2027.html'"),rel+' footer missing CES 2027 专题');
  }
  const homeFooter=home.match(/<footer class="site-footer">[\s\S]*?<\/footer>/)[0];
  for(const label of ['首页','专栏文章','真机图鉴','开源雷达','芯片效率图','芯片融资','CES 2027 专题','体验中心']){
    assert.ok(homeFooter.includes('>'+label+'<'),'Homepage footer missing '+label);
  }
  assert.doesNotMatch(homeFooter,/产品图鉴/);

  const port=await new Promise((resolve,reject)=>{
    let output='',stderr='';
    const timer=setTimeout(()=>reject(Error('Nav static server timeout: '+stderr)),10000);
    server.stderr.on('data',chunk=>{stderr+=chunk;});
    server.stdout.on('data',chunk=>{
      output+=chunk;
      const found=/port (\d+)/.exec(output);
      if(found){clearTimeout(timer);resolve(found[1]);}
    });
    server.on('error',error=>{clearTimeout(timer);reject(error);});
    server.on('exit',code=>{clearTimeout(timer);reject(Error('Nav static server exited '+code+': '+stderr));});
  });
  const base='http://127.0.0.1:'+port+'/';
  browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
  const context=await browser.newContext({viewport:{width:1440,height:1000},locale:'zh-CN',serviceWorkers:'block',reducedMotion:'reduce'});
  await context.route('**/*',(route,request)=>{
    const url=request.url();
    if(url.startsWith(base)||url.startsWith('data:')||url.startsWith('blob:'))return route.continue();
    external.push(url);return route.abort();
  });
  context.on('page',page=>{
    page.setDefaultTimeout(8000);
    page.on('pageerror',error=>errors.push(error.message));
  });
  const page=await context.newPage();
  async function fits(label){
    const size=await page.evaluate(()=>({actual:document.documentElement.scrollWidth,width:innerWidth}));
    assert.ok(size.actual<=size.width+1,label+' horizontal overflow: '+JSON.stringify(size));
  }
  async function fundingLink(){
    const links=page.locator('a[href*="china-ai-chip-funding.html"]');
    assert.ok(await links.count()>=1,'Rendered page needs a funding link: '+page.url());
    return links.first();
  }

  for(const [width,height] of viewports){
    await page.setViewportSize({width,height});
    for(const file of overflowPages){
      await page.goto(base+file);
      await page.locator('h1').first().waitFor();
      if(file==='products.html')await page.locator('.p-card').first().waitFor();
      if(file==='ces-2027.html')await page.locator('.ces-card').first().waitFor();
      if(file==='app/')await page.locator('.tools-strip').waitFor();
      await fits(width+' '+file);
    }
  }

  await page.setViewportSize({width:1440,height:1000});
  await page.goto(base+'app/');
  await page.locator('.tools-strip a[href="../china-ai-chip-funding.html"]').waitFor();
  await page.locator('.tools-strip a[href="../ces-2027.html"]').waitFor();
  await page.locator('.app-site-footer a[href="../ces-2027.html"]').waitFor();
  await fundingLink();

  await page.goto(base+'china-ai-chip-funding.html');
  await page.locator('a.back-link[href="index.html#funding"]').click();
  await page.waitForURL(base+'index.html#funding');
  assert.equal(await page.locator('#funding').count(),1);

  for(const dest of ['articles.html','products.html','edge-inference.html']){
    await page.goto(base+'china-ai-chip-funding.html');
    await page.locator('footer a[href="'+dest+'"]').click();
    await page.waitForURL(base+dest);
    await fundingLink();
    await page.locator('footer a[href="china-ai-chip-funding.html"]').click();
    await page.waitForURL(base+'china-ai-chip-funding.html');
  }

  await page.setViewportSize({width:390,height:844});
  await page.goto(base+'products.html');
  const toggle=page.locator('button[data-menu-toggle]');
  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-expanded'),'true');
  await page.keyboard.press('Escape');
  assert.equal(await toggle.getAttribute('aria-expanded'),'false','Escape closes the products menu');
  await toggle.click();
  await page.mouse.click(20, 800);
  assert.equal(await toggle.getAttribute('aria-expanded'),'false','Clicking outside closes the products menu');

  await page.setViewportSize({width:1440,height:1000});
  await page.goto(base+'products.html?q=Ring');
  await page.locator('.p-card').first().waitFor();
  await page.locator('#cat-strip [data-cat="01-ipc"]').click();
  const switched=new URL(page.url());
  assert.equal(switched.search,'?q=Ring');
  assert.equal(switched.hash,'#01-ipc');
  await page.reload();
  await page.locator('#cat-strip [data-cat="01-ipc"][aria-selected="true"]').waitFor();
  assert.equal(new URL(page.url()).search,'?q=Ring');
  assert.equal(new URL(page.url()).hash,'#01-ipc');

  await context.close();
  assert.deepEqual(errors,[],'Navigation JavaScript errors');
  assert.deepEqual(external,[],'Navigation checks must not load external assets');
  console.log('Navigation smoke OK: listing nav, funding links, CES links, dead links, back link, round trips, products menu and query hash.');
}finally{
  await browser?.close();
  server.kill();
}
