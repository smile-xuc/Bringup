// Root project homepage regression. Local files only; no model or external requests.
// PLAYWRIGHT_CORE=/path/to/playwright-core/index.mjs CHROME=/usr/bin/chromium node docs/tools/home-smoke.mjs
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir,stat,readFile,readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

const here=path.dirname(fileURLToPath(import.meta.url));
const docs=path.resolve(here,'..');
const playwright=process.env.PLAYWRIGHT_CORE;
const {chromium}=await import(playwright?pathToFileURL(playwright).href:'playwright-core');
const server=spawn(process.env.PYTHON||'python3',['-u','-m','http.server','0','--bind','127.0.0.1','--directory',docs],{stdio:['ignore','pipe','pipe']});
const categories=['01-ipc','02-ai-glasses','03-toys-companion','04-agent-hardware','05-desktop-pet','06-ai-earphone','07-recorder','08-smart-watch','09-embodied'];
const sections=['primer','cognition','tech','business','engineering','principles'];
const anchors=['top','primer-reads','categories','edge','network','takeaway','features','deep','deep-title','howto','awesome',...sections];
const tabs=['vision','minutes','hardware'];
const errors=[],external=[];
let browser;

try {
  const port=await new Promise((resolve,reject)=>{
    let output='',stderr='';
    const timer=setTimeout(()=>reject(Error('Homepage static server timeout: '+stderr)),10000);
    server.stderr.on('data',chunk=>{stderr+=chunk;});
    server.stdout.on('data',chunk=>{
      output+=chunk;
      const found=/port (\d+)/.exec(output);
      if(found){clearTimeout(timer);resolve(found[1]);}
    });
    server.on('error',error=>{clearTimeout(timer);reject(error);});
    server.on('exit',code=>{clearTimeout(timer);reject(Error('Homepage static server exited '+code+': '+stderr));});
  });
  const base='http://127.0.0.1:'+port+'/';
  browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});

  async function context(options={}){
    const ctx=await browser.newContext({viewport:{width:1440,height:1000},locale:'zh-CN',serviceWorkers:'block',...options});
    await ctx.route('**/*',(route,request)=>{
      const url=request.url();
      if(url.startsWith(base)||url.startsWith('data:')||url.startsWith('blob:'))return route.continue();
      external.push(url);return route.abort();
    });
    ctx.on('page',page=>{
      page.setDefaultTimeout(6000);
      page.on('pageerror',error=>errors.push(error.message));
    });
    return ctx;
  }
  async function fits(page,label){
    const size=await page.evaluate(()=>({actual:document.documentElement.scrollWidth,width:innerWidth}));
    assert.ok(size.actual<=size.width+1,label+' horizontal overflow: '+JSON.stringify(size));
  }
  async function illustrationFits(page,label){
    // The hero clips overflow, so document width alone cannot catch a cut-off device.
    await page.locator('.hero-art').evaluate(async node=>{
      await Promise.all(node.getAnimations().filter(animation=>animation.effect.getComputedTiming().iterations!==Infinity).map(animation=>animation.finished.catch(()=>{})));
    });
    const bounds=await page.locator('.hero-art .device, .hero-art .art-tag').evaluateAll(nodes=>{
      const hero=document.querySelector('.hero').getBoundingClientRect();
      return nodes.map(node=>{
        const rect=node.getBoundingClientRect();
        return {item:node.className,left:rect.left,right:rect.right,top:rect.top,bottom:rect.bottom,viewport:innerWidth,heroTop:hero.top,heroBottom:hero.bottom};
      });
    });
    assert.equal(bounds.length,6,'Three illustrated devices and three labels are visible');
    for(const box of bounds){
      assert.ok(box.left>=-1&&box.right<=box.viewport+1,label+' clipped illustration horizontally: '+JSON.stringify(box));
      assert.ok(box.top>=box.heroTop-1&&box.bottom<=box.heroBottom+1,label+' clipped illustration vertically: '+JSON.stringify(box));
    }
  }
  async function categoryLinks(page){
    const links=await page.locator('a[data-category]').evaluateAll(nodes=>nodes.map(node=>({href:node.href,text:node.textContent.trim()})));
    assert.equal(links.length,9,'Homepage must retain all nine commercial categories');
    assert.equal(new Set(links.map(link=>link.href)).size,9,'Category destinations must be unique');
    for(const category of categories){
      const matches=links.filter(link=>link.href===base+'products.html#'+category);
      assert.equal(matches.length,1,'Missing or duplicated destination for '+category);
      assert.ok(matches[0].text.length,'Category links need readable names');
    }
  }

  const main=await context();
  const page=await main.newPage();
  for(const [width,height] of [[320,740],[390,844],[768,1024],[1024,768],[1280,720],[1440,1000]]){
    await page.setViewportSize({width,height});
    await page.goto(base);
    await page.locator('h1').waitFor();
    await fits(page,width+' initial');
    await illustrationFits(page,width+' initial');
    await categoryLinks(page);
    const columns=await page.locator('.overview-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
    assert.equal(columns,width<=520?1:width<=900?2:5,'Overview columns at '+width);
    const bottom=await page.locator('.hero-meta').evaluate(el=>el.getBoundingClientRect().bottom);
    assert.ok(bottom<=height,'Hero and stats should fit at '+width+' × '+height+', got '+bottom);
    for(const id of anchors)assert.equal(await page.locator('[id="'+id+'"]').count(),1,'Legacy anchor #'+id);
    for(const name of tabs){
      await page.locator('[data-preview-tab="'+name+'"]').click();
      await assertTab(page,name);
      await fits(page,width+' '+name+' preview');
    }
    if(process.env.REVIEW_SCREENSHOTS){
      await page.locator('[data-preview-tab="vision"]').click();
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      await mkdir(process.env.REVIEW_SCREENSHOTS,{recursive:true});
      await page.screenshot({path:path.join(process.env.REVIEW_SCREENSHOTS,'homepage-'+width+'.png'),fullPage:true,animations:'disabled'});
      if(width===390||width===1280||width===1440)await page.screenshot({path:path.join(process.env.REVIEW_SCREENSHOTS,'homepage-'+width+'-viewport.png'),animations:'disabled'});
    }
  }

  async function assertTab(targetPage,name){
    const selected=targetPage.locator('[data-preview-tab="'+name+'"]');
    assert.equal(await selected.getAttribute('role'),'tab');
    assert.equal(await selected.getAttribute('aria-selected'),'true');
    assert.equal(await selected.getAttribute('tabindex'),'0');
    assert.equal(await targetPage.locator('[data-preview-tab][aria-selected="true"]').count(),1);
    assert.equal(await targetPage.locator('[data-preview-panel]:visible').count(),1);
    for(const other of tabs){
      const panel=targetPage.locator('#preview-'+other);
      assert.equal(await panel.evaluate(node=>node.hidden),other!==name,'Panel hidden state for '+other);
      if(other!==name){
        const inactive=targetPage.locator('[data-preview-tab="'+other+'"]');
        assert.equal(await inactive.getAttribute('aria-selected'),'false');
        assert.equal(await inactive.getAttribute('tabindex'),'-1');
      }
    }
  }
  // Tabs must be usable without a pointer, including wrap-around and Home/End.
  await page.locator('[data-preview-tab="vision"]').focus();
  for(const [key,name] of [['ArrowRight','minutes'],['ArrowRight','hardware'],['ArrowRight','vision'],['ArrowLeft','hardware'],['Home','vision'],['End','hardware']]){
    await page.keyboard.press(key);
    await assertTab(page,name);
    assert.equal(await page.evaluate(()=>document.activeElement.dataset.previewTab),name,'Keyboard focus after '+key);
  }

  for(const width of [320,390]){
    await page.setViewportSize({width,height:844});
    await page.goto(base);
    const toggle=page.locator('button[data-menu-toggle]');
    await toggle.waitFor();
    assert.equal(await toggle.getAttribute('aria-controls'),'site-nav');
    assert.equal(await toggle.getAttribute('aria-expanded'),'false');
    await toggle.click();
    assert.equal(await toggle.getAttribute('aria-expanded'),'true');
    assert.equal(await page.locator('#site-nav').isVisible(),true);
    await fits(page,width+' expanded menu');
    await page.locator('#site-nav a[href="#cognition"]').click();
    assert.equal(new URL(page.url()).hash,'#cognition');
    assert.equal(await toggle.getAttribute('aria-expanded'),'false','Selecting a mobile destination closes the menu');
    await toggle.click();
    await page.locator('#site-nav a').first().focus();
    await page.keyboard.press('Escape');
    assert.equal(await toggle.getAttribute('aria-expanded'),'false','Escape closes the menu');
    assert.equal(await toggle.evaluate(node=>node===document.activeElement),true,'Escape returns focus to menu trigger');
  }

  const layers=['行业入门','行业品类','技术深潜','商业账本','工程实践'];
  const readme=await readFile(path.join(docs,'../README.md'),'utf8');
  for(const id of [...sections,'monetization','edge-inference','ai-硬件方案分层']){
    assert.equal(readme.split('<a id="'+id+'"></a>').length,2,'Unique README anchor #'+id);
  }
  const readmeHeader=readme.split(/^# /m,1)[0];
  assert.match(readmeHeader,/<img\b[^>]*\bsrc="\.\/docs\/app\/icons\/icon-192\.png"/,'Keep the Bringup logo above the README title');
  assert.ok((await stat(path.join(docs,'app/icons/icon-192.png'))).isFile());
  assert.ok(readme.includes('./.github/assets/plaza-home-hero.png'));
  const title='Bringup · AI 硬件行业知识库 — 把想法点亮，做成真实产品';
  const description='看懂 AI 硬件，做出 AI 硬件。一个持续生长、开放共建的 AI 硬件行业知识库，从真实产品与用户需求出发，串联技术原理、商业逻辑与工程实践。';
  assert.equal(await page.title(),title);
  assert.ok(readme.includes('**AI 硬件行业知识库 — 把想法点亮，做成真实产品**'));
  assert.ok(readme.includes('看懂 AI 硬件，做出 AI 硬件。'));
  assert.match(await page.locator('.hero-copy p').textContent(),/一个持续生长、开放共建的 AI 硬件行业知识库。.*帮助关注 AI 硬件的朋友建立完整认知。/);
  assert.deepEqual(await page.locator('.meta-item').evaluateAll(links=>links.map(a=>a.getAttribute('href'))),
    ['products.html','#cognition','#tech','open-source.html']);
  assert.deepEqual(await page.locator('h1 span').allTextContents(),['把想法点亮，','做成真实产品']);
  assert.equal(await page.locator('.hero-copy p strong').textContent(),'看懂 AI 硬件，做出 AI 硬件。');
  assert.equal(await page.locator('meta[property="og:title"]').getAttribute('content'),title);
  for(const selector of ['meta[name="description"]','meta[property="og:description"]']){
    assert.equal(await page.locator(selector).getAttribute('content'),description);
  }
  assert.doesNotMatch(await page.locator('.hero').innerText(),/年度观察|白皮书|2027|百炼|Qwen/);
  assert.equal(await page.locator('.hero .button-primary').getAttribute('href'),'#primer');
  assert.deepEqual(await page.locator('.meta-item strong').allTextContents(),['160+','09','08','50+']);
  for(const selector of ['.hdr-nav','#site-nav']){
    const links=page.locator(selector+' a[href^="#"]');
    assert.deepEqual(await links.allTextContents(),[...layers,'原则与共建']);
    assert.deepEqual(await links.evaluateAll(nodes=>nodes.map(a=>a.hash)),sections.map(id=>'#'+id));
  }
  assert.equal(await page.locator('.hero a[href="app/"]').count(),0,'Experience center entry moved down from hero to engineering section');
  assert.equal(await page.locator('#engineering a[href="app/"]').count(),1,'Engineering section exposes Experience Center console entry');
  assert.equal(await page.locator('#cognition .category-grid a[data-category]').count(),9);
  assert.equal(await page.locator('#business a[href$="Bringup#monetization"]').count(),1);
  assert.equal(await page.locator('#business a[href$="Bringup#business"]').count(),1);
  assert.equal(await page.locator('#business .biz-table tbody tr').count(),6,'Business ledger table lists 6 representative verified tracks');
  assert.match(await page.locator('#business .section-head > p').innerText(),/公开口径测算/);
  assert.equal(await page.locator('#business .cost-note .panel-kicker').innerText(),'COST REFERENCE · 成本说明');
  assert.equal(await page.locator('#cost-note-title').innerText(),'所有成本测算都是参考，不是实际成交价');
  assert.match(await page.locator('#business .cost-note p').innerText(),/按公开市场价格算出来的参考/);
  assert.equal(await page.locator('#business .business-case .panel-kicker').innerText(),'BUSINESS CASE · 商业案例');
  assert.equal(await page.locator('#friend-case-title').innerText(),'Friend：常开挂坠从买断改到每月 999 美元');
  assert.match(await page.locator('#business .business-case p').innerText(),/每月 999 美元/);
  assert.ok(readme.includes('> **关于成本测算的说明**：这里所有的硬件 BOM、授权费和云端用量测算，都是按公开市场价格估算的参考，不是实际成交价。'));
  const costNoteOrder=await page.evaluate(()=>{
    const board=document.querySelector('#business .biz-board');
    const note=document.querySelector('#business .cost-note');
    const grid=document.querySelector('#business .margin-grid');
    return Boolean(board&&note&&grid&&board.compareDocumentPosition(note)&Node.DOCUMENT_POSITION_FOLLOWING&&note.compareDocumentPosition(grid)&Node.DOCUMENT_POSITION_FOLLOWING);
  });
  assert.equal(costNoteOrder,true,'Cost reference note sits between the monetization board and the cost cards');
  assert.equal(await page.locator('#network .net-diptych .net-pane').count(),2,'Network showcase renders both standalone and linked states');
  await page.locator('#edge .frontier-stage img').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>{const img=document.querySelector('#edge .frontier-stage img');return img&&img.complete&&img.naturalWidth>0;});
  assert.equal(await page.locator('#engineering .resource-group a').count(),4);
  assert.equal(await page.locator('#principles h2').textContent(),'每一次更新，都应该让一个已有的行业问题得到更好的回答。');
  assert.match(await page.locator('#principles').innerText(),/了解 AI 硬件行业，看看 Bringup。/);
  const primerArticles=await page.locator('#primer-reads .reading-card').evaluateAll(cards=>cards.map(card=>card.getAttribute('href')));
  assert.deepEqual(primerArticles,['voice-evolution.html','llm-basics.html','edge-inference-basics.html','voice-agent-runtime.html','kv-cache-quantization.html']);
  const deepArticles=await page.locator('#tech #deep .reading-card').evaluateAll(cards=>cards.map(card=>card.getAttribute('href')));
  assert.deepEqual(deepArticles,['skydive-architecture.html','hardware-cascade.html','hfe.html','personal-agent.html','lifeval.html','omni-runtime-host.html']);
  const articles=[...primerArticles,...deepArticles];
  assert.equal(await page.locator('.closing a[href$="/issues"]').count(),1);

  // The overview and worked example both lead to the public inference matrix.
  for(const width of [320,390,768,1024,1440]){
    await page.setViewportSize({width,height:900});
    await page.goto(base);
    assert.deepEqual(await page.locator('.overview-grid a').evaluateAll(links=>links.map(a=>a.hash)),
      sections.slice(0,5).map(id=>'#'+id));
    await page.locator('#tech a[href="edge-inference.html"]').click();
    await page.waitForSelector('.m-cell');
    await fits(page,width+' edge overview');
    const summary=await page.evaluate(async ()=>{
      const db=await (await fetch('data/edge-inference.json')).json();
      const gb10=db.benchmarks.filter(b=>b.h==='GB10'&&b.m==='qwen4_35b_a3b');
      return {
        shape:[db.meta.mode,db.hw.length,db.models.length,db.meta.nextCount],
        separated:gb10.filter(b=>b.referenceOnly).map(b=>[b.stack,b.pp,b.tg,b.ctx]),
        eligibleMixed:gb10.some(b=>!b.referenceOnly&&(b.pp===3750||b.tg===61.9||b.tg===54.31)),
        maixEstimate:db.hw.find(h=>h.id==='AX8860P')?.priceEst
      };
    });
    assert.deepEqual(summary.shape,['public',34,8,7]);
    assert.deepEqual(summary.separated,[['nvfp4',null,61.9,null],['autoround',3750,54.31,null]]);
    assert.equal(summary.eligibleMixed,false,'Incompatible source-only records must stay out of calculations');
    assert.equal(summary.maixEstimate,true);
    assert.equal(await page.locator('.m-cell').count(),34*8);
    assert.equal(await page.locator('#segMetric .on').getAttribute('data-val'),'speed');
    assert.ok(await page.locator('#scatterBox').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    if(width===1440){
      const drawer=page.locator('#dlgBody');
      const gb10=page.locator('.m-cell[data-h="GB10"][data-m="qwen4_35b_a3b"]');
      for(const contextTokens of [4096,16384]){
        await page.locator('#segCtx [data-val="'+contextTokens+'"]').click();
        assert.notEqual(await gb10.locator('.c-val').innerText(),'61.9');
        assert.doesNotMatch(await gb10.locator('.c-sub').innerText(),/3,750|3,328/);
        await gb10.click();
        await page.locator('#inspectorDrawer.open').waitFor();
        const result=await drawer.innerText();
        assert.ok(result.includes('读入速度 Prefill (物理推算)'));
        assert.ok(result.includes('不是同组实测账单'));
        assert.match(result,/SGLang NVFP4 · 社区报告[^]*?生成 61\.9\s*·\s*读入 未报道/);
        assert.match(result,/AutoRound INT4 · 社区报告[^]*?生成 54\.31\s*·\s*读入 3,750/);
        await page.keyboard.press('Escape');
      }
      const maix=page.locator('.hw-cell-btn[data-h="AX8860P"]');
      await maix.click();
      await page.locator('#inspectorDrawer.open').waitFor();
      assert.match(await drawer.innerText(),/厂商预估价[^]*?待正式报价/);
      assert.doesNotMatch(await drawer.innerText(),/核定买断价/);
      await page.locator('#inpCustomUsd').fill('4100');
      await page.locator('#customPriceForm button[type="submit"]').click();
      assert.equal(await maix.locator('.hw-price').innerText(),'$4,100*');
      await page.locator('#btnResetUsd').click();
      assert.equal(await maix.locator('.hw-price').innerText(),'~$3,999');
      await page.keyboard.press('Escape');
    }
    await page.locator('#btnFocus2027').click();
    assert.equal(await page.locator('tr[data-row-h]').count(),7);
    await page.locator('.bringup-back').click();
    await page.waitForURL(base+'index.html#edge');
    const sample=await page.locator('.speed-figure tbody tr').evaluateAll(rows=>
      rows.map(row=>Array.from(row.cells,c=>c.innerText.trim())));
    await page.locator('#edge a[href$="#matrix"]').click();
    await page.waitForSelector('.selected-col');
    await fits(page,width+' edge example');
    assert.equal(await page.locator('.selected-col').getAttribute('data-focus'),'qwen35_9b');
    assert.ok(await page.evaluate(()=>{
      const th=document.querySelector('.selected-col').getBoundingClientRect();
      const sticky=document.querySelector('.model-row .sticky-col').getBoundingClientRect();
      return th.left>=sticky.right-1&&th.right<=innerWidth;
    }),'Example column is unobstructed at '+width);
    for(const [index,[chip,read,generate]] of sample.entries()){
      const row=page.locator('tr[data-row-h]').nth(index);
      assert.equal(await row.getAttribute('data-row-h'),chip);
      const cell=row.locator('.m-cell[data-m="qwen35_9b"]');
      assert.equal(await cell.locator('.c-val').innerText(),generate);
      assert.equal(await cell.locator('.c-sub').innerText(),'读 '+read);
      assert.equal(await cell.locator('.src-meas').count(),1);
    }
    await page.locator('tr[data-row-h]').first().locator('.focus-col-td button').click();
    await page.locator('#inspectorDrawer.open').waitFor();
    assert.match(await page.locator('#dlgBody').innerText(),/实测参考/);
    await page.keyboard.press('Escape');
    await page.locator('#segCtx [data-val="65536"]').click();
    await page.locator('tr[data-row-h]').first().locator('.focus-col-td button').click();
    assert.match(await page.locator('#dlgBody').innerText(),/据实测推算/);
    await page.keyboard.press('Escape');
  }

  // Clipboard stubs record the exact requested command and control both outcomes.
  for(const outcome of ['success','denied']){
    const copyContext=await context({reducedMotion:'reduce'});
    await copyContext.addInitScript(({outcome})=>{
      window.__copiedCommands=[];
      Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{
        window.__copiedCommands.push(text);
        if(outcome==='denied')throw new DOMException('Clipboard denied for regression','NotAllowedError');
      }}});
      document.execCommand=()=>false;
    },{outcome});
    const copyPage=await copyContext.newPage();
    await copyPage.goto(base);
    assert.ok(await copyPage.locator('#copy-status').getAttribute('aria-live'),'Copy status must be announced');
    const command=(await copyPage.locator('#clone-command').innerText()).trim();
    assert.match(command,/git clone https:\/\/github\.com\/smile-xuc\/Bringup\.git/);
    await copyPage.locator('button[data-copy-command]').click();
    await copyPage.waitForFunction(()=>document.querySelector('#copy-status').textContent.trim().length>0);
    const status=await copyPage.locator('#copy-status').innerText();
    assert.deepEqual(await copyPage.evaluate(()=>window.__copiedCommands),[command]);
    if(outcome==='success')assert.match(status,/已复制|复制成功/);
    else {
      assert.doesNotMatch(status,/已复制|复制成功/,'Rejected clipboard access must never report success');
      assert.match(status,/手动复制|未能复制|复制失败/);
    }
    const commands=[command,'https://smile-xuc.github.io/Bringup/app/',
      'cd solutions/by-category/02-ai-glasses/demo/bailian && python3 run.py'];
    for(const btn of await copyPage.locator('[data-copy]:not([data-copy-command])').all()){
      await btn.click();
      assert.equal(await btn.locator('.cmd-c').textContent(),outcome==='success'?'copied':'手动复制');
      if(outcome==='denied')assert.equal(await copyPage.locator('#copy-status').textContent(),'请手动复制 '+await btn.getAttribute('data-copy'));
    }
    assert.deepEqual(await copyPage.evaluate(()=>window.__copiedCommands),commands);
    await copyContext.close();
  }

  // Commercial product catalog journey: clicking IPC from #cognition opens products.html#01-ipc.
  for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:900});
    await page.goto(base);
    await page.locator('#cognition a[data-category][href="products.html#01-ipc"]').click();
    await page.waitForURL(base+'products.html#01-ipc');
    await page.locator('.p-card').first().waitFor();
    assert.equal(await page.locator('.p-card').count(),14,'IPC category should display all 14 commercial products');
    const ipcDates=await page.locator('.p-card .p-release').allTextContents();
    assert.equal(ipcDates.length,14,'Every IPC card should display its release date');
    assert.ok(ipcDates[0]>=ipcDates[ipcDates.length-1],'Products must be sorted reverse-chronologically (newest first)');
    assert.equal(await page.locator('#cat-banner .try-btn').getAttribute('href'),'app/#/c/01-ipc');
    await fits(page,width+' products 01-ipc');
    if(width===1440){
      const imgCount=await page.locator('.p-card img').count();
      for(let i=0;i<imgCount;i++){
        await page.locator('.p-card img').nth(i).scrollIntoViewIfNeeded();
      }
      await page.waitForFunction(()=>{
        const imgs=[...document.querySelectorAll('.p-card img')];
        return imgs.length>=6&&imgs.every(i=>i.complete&&i.naturalWidth>0);
      });
      await page.evaluate(()=>window.scrollTo(0,0));
      const loadedImgs=await page.locator('.p-card img').evaluateAll(imgs=>imgs.filter(i=>i.complete&&i.naturalWidth>0).length);
      assert.ok(loadedImgs>=6,'IPC cards should render local official product thumbnails, got '+loadedImgs);
      await page.locator('.p-card .p-detail-btn').first().click();
      await page.locator('#drawer-backdrop.is-open').waitFor();
      assert.match(await page.locator('#drawer-body').innerText(),/定价与订阅明细/);
      await page.keyboard.press('Escape');
      await page.waitForFunction(()=>document.getElementById('drawer-backdrop').hidden);
      await page.locator('#cat-strip [data-cat="06-ai-earphone"]').click();
      await page.locator('.compact-wrap').waitFor();
      await page.locator('#cat-strip [data-cat="archive"]').click();
      assert.equal(await page.locator('.p-card').count(),10,'Archive tab should list all 10 archived products');
      await page.locator('#cat-strip [data-cat="all"]').click();
      await page.locator('#search-input').fill('Ring');
      assert.ok(await page.locator('.p-card').count()>=1,'Search should match Ring');
      await page.locator('#search-clear').click();
    }
  }

  // Bringup Articles Column journey: top nav link, filters, learning path, search, and RSS feed.
  for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:900});
    await page.goto(base+'articles.html');
    await page.locator('.article-card').first().waitFor();
    assert.equal(await page.locator('.article-card').count(),18,'Articles column should render all 18 articles');
    assert.equal(await page.locator('[data-featured-card="hardware-cascade"]').isVisible(),true,'Featured spotlight visible on all view');
    await fits(page,width+' articles');
    if(width===1440){
      await page.locator('#cat-strip [data-cat="beginner"]').click();
      assert.equal(await page.locator('.article-card').count(),5,'Beginner tab should list 5 articles');
      assert.equal(await page.locator('#featured-wrap').evaluate(el=>el.hidden),true,'Featured banner hides under filtered view');
      await page.locator('#cat-strip [data-cat="all"]').click();
      await page.locator('#level-pills [data-level="site"]').click();
      assert.equal(await page.locator('.article-card').count(),11,'Site-only filter should list 11 local HTML articles');
      await page.locator('#level-pills [data-level="all"]').click();
      await page.locator('#sort-pills [data-sort="path"]').click();
      assert.equal(await page.locator('.article-card').first().getAttribute('data-article-id'),'voice-evolution','Learning path starts with voice-evolution');
      await page.locator('#sort-pills [data-sort="newest"]').click();
      await page.locator('#search-input').fill('Skydive');
      assert.equal(await page.locator('.article-card').count(),1,'Search should isolate Skydive article');
      await page.locator('#search-clear').click();
      assert.equal(await page.locator('.article-card').count(),18,'Clear restores full article list');
      await page.goto(base+'articles.html#beginner');
      await page.locator('.article-card').first().waitFor();
      assert.equal(await page.locator('#cat-strip [data-cat="beginner"]').getAttribute('aria-selected'),'true','Hash #beginner selects beginner tab');
      assert.equal(await page.locator('.article-card').count(),5);
      const feedXml=await readFile(path.join(docs,'feed.xml'),'utf8');
      assert.ok(feedXml.includes('<rss version="2.0"'),'feed.xml must be valid RSS 2.0');
      assert.equal((feedXml.match(/<item>/g)||[]).length,18,'feed.xml should contain all 18 items');
    }
  }

  // Count against the catalogue so adding a project does not require changing the test.
  const radar=JSON.parse(await readFile(path.join(docs,'data/open-source.json'),'utf8'));
  const cards=page.locator('.project-card');
  const total=radar.projects.length;
  const featured=radar.projects.filter(p=>p.featured);
  assert.ok(featured.length>0 && featured.length<total);
  for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:900});
    await page.goto(base+'open-source.html');
    await cards.first().waitFor();
    assert.equal(await cards.count(),total);
    assert.equal(await cards.locator('.answers dt').count(),3*total);
    assert.equal(await cards.locator('.source-link').count(),total);
    await fits(page,width+' open-source');
    if(width<=390){
      await page.locator('#category-select').selectOption('wearable');
      await page.locator('#layer-strip [data-layer="prototype"]').click();
      assert.equal(await cards.count(),radar.projects.filter(p=>p.layer==='prototype'&&p.category==='wearable').length);
      assert.ok(await page.locator('[data-project-id="waveshare-watch"]').isVisible());
      await fits(page,width+' open-source filtered');
    }
    if(width===1440){
      assert.equal(await page.locator('#cat-strip .cat-tab').count(),radar.categories.length+1);
      for(const layer of radar.layers){
        await page.locator('#layer-strip [data-layer="'+layer.id+'"]').click();
        const expected=radar.projects.filter(p=>p.layer===layer.id);
        assert.equal(await cards.count(),expected.length);
        assert.equal(await page.locator('.project-card[data-layer="'+layer.id+'"]').count(),expected.length);
      }
      await page.locator('#cat-strip [data-cat="vision-ipc"]').click();
      assert.ok(page.url().endsWith('#component/vision-ipc'));
      await page.reload();
      await cards.first().waitFor();
      await page.locator('#search-input').fill('每次触发');
      assert.equal(await cards.count(),1);
      assert.equal(await cards.first().getAttribute('data-project-id'),'esp-vision');
      assert.match(await cards.locator('.source-link').getAttribute('href'),/openai_compatible_vision\.py$/);
      await page.locator('#search-input').fill('NoSuchHardware999');
      await page.locator('#empty-reset').click();
      assert.equal(await cards.count(),total);
      await page.locator('#featured-only').check();
      assert.equal(await cards.count(),featured.length);
      assert.equal(await cards.locator('.featured').count(),featured.length);
      await page.locator('#featured-only').uncheck();
      for(const query of ['HachimoDock','Pipecat','语音闹钟']){
        await page.locator('#search-input').fill(query);
        assert.equal(await cards.count(),1,'Search should match '+query);
      }
      await page.locator('#search-clear').click();
      assert.equal(await cards.count(),total);
      await page.locator('#sort-order').selectOption('stars');
      assert.equal(await cards.first().getAttribute('data-project-id'),[...radar.projects].sort((a,b)=>b.stars-a.stars)[0].id);
      await page.locator('#sort-order').selectOption('recent');
      assert.match(await cards.first().locator('.card-foot').innerText(),new RegExp(radar.projects.map(p=>p.lastCommit).sort().at(-1)));
      await page.goto(base+'open-source.html#desktop-companion');
      await page.locator('#cat-strip [data-cat="desktop-companion"][aria-pressed="true"]').waitFor();
      assert.equal(await cards.count(),radar.projects.filter(p=>p.category==='desktop-companion').length);
    }
  }

  // Static content and all local destinations remain useful with scripts disabled.
  const noJs=await context({javaScriptEnabled:false,viewport:{width:390,height:844}});
  const staticPage=await noJs.newPage();
  await staticPage.goto(base);
  assert.ok((await staticPage.locator('h1').innerText()).trim());
  await categoryLinks(staticPage);
  assert.equal(await staticPage.locator('a[data-category]:visible').count(),9);
  assert.equal(await staticPage.locator('#site-nav a:visible').count(),await staticPage.locator('#site-nav a').count(),'No-JS mobile navigation remains reachable');
  assert.match(await staticPage.locator('#clone-command').innerText(),/git clone/);
  await fits(staticPage,'No-JS mobile');
  const hrefs=await staticPage.locator('a[href]').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href')));
  for(const href of new Set(hrefs)){
    const target=new URL(href,base);
    if(target.origin!==new URL(base).origin)continue;
    if(target.pathname==='/'){
      if(target.hash)assert.equal(await staticPage.locator('[id="'+decodeURIComponent(target.hash.slice(1))+'"]').count(),1,'Local anchor '+href);
    } else {
      const local=path.resolve(docs,'.'+decodeURIComponent(target.pathname));
      assert.ok(local.startsWith(docs+path.sep),'Local link escapes docs: '+href);
      const info=await stat(local);
      if(info.isDirectory())assert.ok((await stat(path.join(local,'index.html'))).isFile(),'Missing directory entry: '+href);
      else assert.ok(info.isFile(),'Missing local page: '+href);
    }
  }
  // Dates must be readable on the static page and agree with the article, even without JS.
  const primer=path.resolve(docs,'../primer');
  const primerIndex=await readFile(path.join(primer,'README.md'),'utf8');
  const primerLongArticles=primerIndex.split('## 新增原理长文')[1]||'';
  const articlePage=await noJs.newPage();
  for(const file of new Set([...articles,'hardware-cascade.html'])){
    await articlePage.goto(base+file);
    const stamp=articlePage.locator('.hero time.updated');
    assert.equal(await stamp.count(),1,file+' needs one update date by the title');
    const date=await stamp.getAttribute('datetime');
    assert.match(date,/^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(date).toISOString().slice(0,10),date,file);
    assert.ok(await stamp.isVisible(),file);
    assert.equal(await stamp.innerText(),'更新于 '+date,file);
    if(articles.includes(file)){
      const onCard=staticPage.locator('.reading-card[href="'+file+'"] time');
      assert.equal(await onCard.count(),1,file);
      assert.ok(await onCard.isVisible(),file);
      assert.equal(await onCard.getAttribute('datetime'),date,file);
      assert.equal(await onCard.innerText(),await stamp.innerText(),file);
    }
    assert.ok(readme.includes('/'+file+') · 更新于 '+date),file+' README date');
    if(primerLongArticles.includes('/'+file+')')){
      assert.ok(primerLongArticles.includes('/'+file+')（更新于 '+date+'）'),file+' primer index date');
    }
  }
  for(const file of (await readdir(primer)).filter(name=>/^\d+-.+\.md$/.test(name))){
    const body=await readFile(path.join(primer,file),'utf8');
    const date=body.split('<!-- HERO:END -->')[0].match(/更新于 (\d{4}-\d{2}-\d{2})/)?.[1];
    assert.ok(date,file+' needs a date by the title');
    const row=primerIndex.split('\n').find(line=>line.includes('](./'+file+')'));
    assert.ok(row?.includes(date),file+' primer index date');
  }
  await noJs.close();

  const reduced=await context({reducedMotion:'reduce'});
  const reducedPage=await reduced.newPage();
  await reducedPage.goto(base);
  async function noMotion(label){
    // Observe multiple frames, so a short WAAPI tab/entry animation is not missed.
    const active=await reducedPage.evaluate(async()=>{
      const found=new Set();
      for(let frame=0;frame<12;frame++){
        for(const animation of document.getAnimations()){
          if(animation.playState==='running'||animation.pending)found.add(animation.animationName||animation.transitionProperty||'WAAPI animation');
        }
        await new Promise(resolve=>requestAnimationFrame(resolve));
      }
      return [...found];
    });
    assert.deepEqual(active,[],'Reduced motion must disable CSS and WAAPI animations: '+label);
  }
  assert.equal(await reducedPage.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto','Reduced-motion navigation must not smooth-scroll');
  await noMotion('initial page');
  // Test both navigation and scrolling without changing the URL fragment.
  for(const id of sections){
    await reducedPage.locator('.hdr-nav a[href="#'+id+'"]').click();
    await reducedPage.waitForFunction(id=>location.hash==='#'+id&&document.querySelector('.hdr-nav [aria-current]')?.hash==='#'+id,id);
  }
  for(const id of [...sections].reverse()){
    await reducedPage.locator('#'+id).evaluate(el=>el.scrollIntoView());
    await reducedPage.waitForFunction(id=>['.hdr-nav','#site-nav'].every(nav=>document.querySelector(nav+' [aria-current]')?.hash==='#'+id),id);
  }
  for(const id of anchors){
    await reducedPage.locator('#'+id).scrollIntoViewIfNeeded();
    await noMotion('scroll to #'+id);
    const visible=await reducedPage.locator('#'+id).evaluate(node=>{const style=getComputedStyle(node);return style.visibility!=='hidden'&&Number(style.opacity)>0;});
    assert.equal(visible,true,'Reduced-motion section remains visible: '+id);
  }
  for(const name of tabs){
    await reducedPage.locator('[data-preview-tab="'+name+'"]').click();
    await noMotion('select '+name+' tab');
    await assertTab(reducedPage,name);
  }
  await reduced.close();

  // CES 2027 special: homepage entry, listing nav, round trips, filters, catalog return, overflow, no-JS and retry.
  const cesData=JSON.parse(await readFile(path.join(docs,'data/ces-2027.json'),'utf8'));
  const catalog=JSON.parse(await readFile(path.join(docs,'data/products.json'),'utf8'));
  const catalogNames=new Map();
  for(const item of catalog.products||[])catalogNames.set(item.id,item.name);
  for(const group of Object.values(catalog.compact||{})){
    for(const item of group||[])catalogNames.set(item.id,item.name);
  }
  const listingNav=['首页','专栏文章','真机图鉴','开源雷达','体验中心'];
  const listingTargets=[
    ['专栏文章','articles.html'],
    ['真机图鉴','products.html'],
    ['开源雷达','open-source.html'],
    ['体验中心','app/']
  ];
  function expectedThemeIds(themeId){
    if(themeId==='all')return cesData.products.map(item=>item.id);
    const theme=cesData.themes.find(item=>item.id===themeId);
    return cesData.products.filter(item=>item.theme===theme.name).map(item=>item.id);
  }
  function expectedVenueIds(venueId){
    const booth=value=>/^\d{5}$/.test(value)?Number(value):Number.POSITIVE_INFINITY;
    const venues=venueId==='all'?cesData.venues:cesData.venues.filter(item=>item.id===venueId);
    const ids=[];
    for(const venue of venues){
      const ranked=cesData.products.map((item,index)=>({item,index})).filter(entry=>entry.item.venue===venue.name);
      ranked.sort((a,b)=>booth(a.item.booth)-booth(b.item.booth)||a.index-b.index);
      ids.push(...ranked.map(entry=>entry.item.id));
    }
    return ids;
  }
  async function cesCardIds(target){
    return target.locator('.ces-card').evaluateAll(nodes=>nodes.map(node=>node.id.replace(/^product-/,'')));
  }
  async function visibleCesLink(target){
    const links=target.locator('a[href="ces-2027.html"], a[href="../ces-2027.html"], a[href$="ces-2027.html"]');
    const count=await links.count();
    for(let i=0;i<count;i++){
      if(await links.nth(i).isVisible())return links.nth(i);
    }
    return null;
  }
  async function assertCesNav(target){
    assert.deepEqual(await target.locator('.hdr-nav a').allTextContents(),listingNav);
    assert.deepEqual(await target.locator('#site-nav a').evaluateAll(nodes=>nodes.map(node=>node.textContent.trim()).filter(label=>label&&!/^GitHub|^RSS/.test(label))),listingNav);
    assert.equal(await target.locator('.hdr-nav a[aria-current="page"], #site-nav a[aria-current="page"]').count(),0);
  }

  for(const width of [1440,390]){
    await page.setViewportSize({width,height:width===1440?1000:844});
    await page.goto(base);
    const entry=page.locator('#ces-2027 a[href="ces-2027.html"]');
    assert.equal(await entry.count(),1,'Homepage CES entry is unique');
    assert.equal(await entry.isVisible(),true);
    const placed=await page.evaluate(()=>{
      const meta=document.querySelector('.hero-meta');
      const ces=document.querySelector('#ces-2027');
      const overview=document.querySelector('#overview');
      return Boolean(meta&&ces&&overview&&meta.compareDocumentPosition(ces)&Node.DOCUMENT_POSITION_FOLLOWING&&ces.compareDocumentPosition(overview)&Node.DOCUMENT_POSITION_FOLLOWING);
    });
    assert.equal(placed,true,'CES entry sits between .hero-meta and #overview');
    await entry.click();
    await page.waitForURL(base+'ces-2027.html');
    await page.locator('.ces-card').first().waitFor();
    assert.equal(await page.locator('.ces-card').count(),cesData.products.length);
    await assertCesNav(page);
    await page.locator('a.back-link').click();
    await page.waitForURL(base+'index.html#ces-2027');
    const card=page.locator('#ces-2027 a[href="ces-2027.html"]');
    assert.equal(await card.isVisible(),true);
    const covered=await card.evaluate(node=>{
      const rect=node.getBoundingClientRect();
      const header=document.querySelector('.site-header').getBoundingClientRect();
      return rect.top<header.bottom-1;
    });
    assert.equal(covered,false,'Homepage CES card is not covered by the sticky header');
    await fits(page,width+' homepage CES return');
  }

  await page.setViewportSize({width:1440,height:1000});
  await page.goto(base);
  for(const selector of ['.hdr-nav','#site-nav']){
    assert.equal(await page.locator(selector+' a[href="ces-2027.html"]').count(),0,'Homepage title bar stays free of CES');
  }
  for(const file of ['articles.html','products.html','open-source.html','china-ai-chip-funding.html']){
    await page.goto(base+file);
    if(file==='products.html')await page.locator('.p-card').first().waitFor();
    if(file==='articles.html')await page.locator('.article-card').first().waitFor();
    if(file==='open-source.html')await page.locator('.project-card').first().waitFor();
    for(const selector of ['.hdr-nav','#site-nav']){
      assert.equal(await page.locator(selector+' a[href="ces-2027.html"]').count(),0,file+' title bar stays free of CES');
    }
  }

  await page.goto(base+'ces-2027.html');
  await page.locator('.ces-card').first().waitFor();
  await assertCesNav(page);
  for(const [label,href] of listingTargets){
    await page.goto(base+'ces-2027.html');
    await page.locator('.ces-card').first().waitFor();
    await page.locator('.hdr-nav a[href="'+href+'"]').click();
    if(href==='app/'){
      await page.waitForURL(url=>url.pathname.endsWith('/app/')||url.pathname.endsWith('/app/index.html'));
      await page.locator('.tools-strip').waitFor();
    }else{
      await page.waitForURL(base+href);
    }
    const back=await visibleCesLink(page);
    assert.ok(back,label+' exposes a visible CES 2027 专题 link');
    await back.click();
    await page.waitForURL(url=>url.pathname.endsWith('/ces-2027.html'));
    await page.locator('.ces-card').first().waitFor();
  }

  for(const dest of ['edge-inference.html','china-ai-chip-funding.html']){
    await page.goto(base+'ces-2027.html');
    await page.locator('.ces-card').first().waitFor();
    await page.locator('footer a[href="'+dest+'"]').click();
    await page.waitForURL(base+dest);
    await page.locator('footer a[href="ces-2027.html"]').click();
    await page.waitForURL(base+'ces-2027.html');
    await page.locator('.ces-card').first().waitFor();
  }

  const localArticles=JSON.parse(await readFile(path.join(docs,'data/articles.json'),'utf8')).articles
    .map(item=>item.href)
    .filter(href=>href.endsWith('.html')&&!href.startsWith('http'));
  for(const file of localArticles){
    await page.goto(base+file);
    const link=page.locator('footer a[href="ces-2027.html"]');
    assert.equal(await link.count(),1,file+' footer CES link');
    assert.equal(await link.isVisible(),true,file+' footer CES link visible');
  }
  for(const file of ['voice-agent-runtime.html','omni-runtime-host.html','kv-cache-quantization.html']){
    await page.goto(base+file);
    await page.locator('footer a[href="ces-2027.html"]').click();
    await page.waitForURL(base+'ces-2027.html');
    await page.locator('.ces-card').first().waitFor();
    await page.goBack();
    await page.waitForURL(base+file);
  }

  await page.goto(base+'app/#/hardware');
  await page.locator('.app-site-footer a[href="../ces-2027.html"]').waitFor();
  await page.locator('.app-site-footer a[href="../ces-2027.html"]').click();
  await page.waitForURL(url=>url.pathname.endsWith('/ces-2027.html'));
  await page.locator('.ces-card').first().waitFor();

  await page.goto(base+'ces-2027.html');
  await page.locator('.ces-card').first().waitFor();
  assert.equal(await page.locator('.mode-switch [data-mode="theme"]').getAttribute('aria-pressed'),'true');
  assert.deepEqual(await cesCardIds(page),expectedThemeIds('all'));
  assert.deepEqual(await page.locator('.ces-group h2').allTextContents(),cesData.themes.map(item=>item.name));
  for(const theme of cesData.themes){
    await page.locator('#filter-row [data-filter="'+theme.id+'"]').click();
    await page.waitForURL(url=>url.searchParams.get('view')==='theme'&&url.searchParams.get('theme')===theme.id);
    assert.deepEqual(await cesCardIds(page),expectedThemeIds(theme.id));
  }
  await page.locator('.mode-switch [data-mode="venue"]').click();
  await page.waitForURL(url=>url.searchParams.get('view')==='venue'&&!url.searchParams.get('venue'));
  assert.equal(await page.locator('#filter-row [data-filter="all"]').getAttribute('aria-pressed'),'true');
  assert.deepEqual(await cesCardIds(page),expectedVenueIds('all'));
  assert.deepEqual(await page.locator('.ces-group h2').allTextContents(),cesData.venues.filter(venue=>cesData.products.some(item=>item.venue===venue.name)).map(item=>item.name));
  for(const venue of cesData.venues){
    await page.locator('#filter-row [data-filter="'+venue.id+'"]').click();
    await page.waitForURL(url=>url.searchParams.get('view')==='venue'&&url.searchParams.get('venue')===venue.id);
    assert.deepEqual(await cesCardIds(page),expectedVenueIds(venue.id));
  }
  await page.reload();
  await page.locator('.ces-card').first().waitFor();
  assert.equal(await page.locator('.mode-switch [data-mode="venue"]').getAttribute('aria-pressed'),'true');
  assert.deepEqual(await cesCardIds(page),expectedVenueIds(cesData.venues.at(-1).id));
  await page.goto(base+'ces-2027.html?view=theme&theme=ai-glasses');
  await page.locator('.ces-card').first().waitFor();
  assert.deepEqual(await cesCardIds(page),expectedThemeIds('ai-glasses'));
  await page.goto(base+'ces-2027.html?view=venue&venue=lvcc-central');
  await page.locator('.ces-card').first().waitFor();
  assert.deepEqual(await cesCardIds(page),expectedVenueIds('lvcc-central'));
  await page.goto(base+'ces-2027.html?view=nope&theme=missing');
  await page.locator('.ces-card').first().waitFor();
  assert.deepEqual(await cesCardIds(page),expectedThemeIds('all'));
  assert.equal(await page.locator('.mode-switch [data-mode="theme"]').getAttribute('aria-pressed'),'true');

  await page.goto(base+'ces-2027.html?view=venue&venue=lvcc-central');
  await page.locator('.ces-card').first().waitFor();
  const listed=cesData.products.find(item=>item.venue==='LVCC 中央馆'&&item.catalog_status==='listed');
  assert.ok(listed,'Need a listed product in LVCC 中央馆 for catalog return checks');
  const catalogName=catalogNames.get(listed.product_id)||listed.name;
  await page.locator('#product-'+listed.id+' a[href^="products.html"]').click();
  await page.waitForURL(url=>url.pathname.endsWith('/products.html'));
  await page.locator('.p-card, .compact-wrap').first().waitFor();
  assert.match(await page.locator('#main').innerText(),new RegExp(catalogName.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
  await page.locator('#ces-return').click();
  await page.waitForURL(url=>url.pathname.endsWith('/ces-2027.html')&&url.searchParams.get('view')==='venue'&&url.searchParams.get('venue')==='lvcc-central');
  await page.locator('.ces-card').first().waitFor();
  assert.deepEqual(await cesCardIds(page),expectedVenueIds('lvcc-central'));
  await page.locator('#product-'+listed.id+' a[href^="products.html"]').click();
  await page.waitForURL(url=>url.pathname.endsWith('/products.html'));
  await page.locator('#ces-return').waitFor();
  await page.goBack();
  await page.waitForURL(url=>url.pathname.endsWith('/ces-2027.html')&&url.searchParams.get('venue')==='lvcc-central');
  await page.locator('.ces-card').first().waitFor();
  assert.deepEqual(await cesCardIds(page),expectedVenueIds('lvcc-central'));

  for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:844});
    await page.goto(base+'ces-2027.html');
    await page.locator('.ces-card').first().waitFor();
    await fits(page,width+' CES');
    await page.goto(base);
    await fits(page,width+' homepage CES');
    const homeCard=page.locator('#ces-2027 a[href="ces-2027.html"]');
    assert.equal(await homeCard.isVisible(),true);
  }

  for(const width of [320,390]){
    await page.setViewportSize({width,height:844});
    await page.goto(base+'ces-2027.html');
    await page.locator('.ces-card').first().waitFor();
    const toggle=page.locator('button[data-menu-toggle]');
    await toggle.click();
    assert.equal(await toggle.getAttribute('aria-expanded'),'true');
    assert.equal(await page.locator('#site-nav').isVisible(),true);
    await fits(page,width+' CES expanded menu');
    await page.locator('#site-nav a[href="articles.html"]').click();
    await page.waitForURL(base+'articles.html');
    await page.goto(base+'ces-2027.html');
    await toggle.click();
    await page.keyboard.press('Escape');
    assert.equal(await toggle.getAttribute('aria-expanded'),'false','Escape closes the CES menu');
    assert.equal(await toggle.evaluate(node=>node===document.activeElement),true,'Escape returns focus to CES menu trigger');
    await toggle.click();
    await page.mouse.click(20,800);
    assert.equal(await toggle.getAttribute('aria-expanded'),'false','Clicking outside closes the CES menu');
  }

  const cesNoJs=await context({javaScriptEnabled:false,viewport:{width:390,height:844}});
  const cesStatic=await cesNoJs.newPage();
  await cesStatic.goto(base);
  const staticEntry=cesStatic.locator('#ces-2027 a[href="ces-2027.html"]');
  assert.equal(await staticEntry.isVisible(),true);
  await staticEntry.click();
  await cesStatic.waitForURL(base+'ces-2027.html');
  assert.equal(await cesStatic.locator('noscript').count()>0,true);
  assert.match(await cesStatic.locator('noscript').innerText(),/真机图鉴/);
  assert.equal(await cesStatic.locator('a.back-link[href="index.html#ces-2027"]').isVisible(),true);
  assert.equal(await cesStatic.locator('footer a[href="ces-2027.html"]').isVisible(),true);
  await cesNoJs.close();

  const failContext=await context({viewport:{width:1440,height:1000}});
  let failCes=true;
  await failContext.route('**/data/ces-2027.json',route=>{
    if(failCes)return route.abort();
    return route.continue();
  });
  const failPage=await failContext.newPage();
  await failPage.goto(base+'ces-2027.html');
  await failPage.locator('.ces-status').waitFor();
  assert.match(await failPage.locator('.ces-status').innerText(),/暂时无法加载 CES 推荐/);
  assert.equal(await failPage.locator('.retry-btn').isVisible(),true);
  failCes=false;
  await failPage.locator('.retry-btn').click();
  await failPage.locator('.ces-card').first().waitFor();
  assert.equal(await failPage.locator('.ces-card').count(),cesData.products.length);
  await failContext.close();

  await page.setViewportSize({width:1440,height:1000});
  await main.close();
  assert.deepEqual(errors,[],'Homepage JavaScript errors');
  assert.deepEqual(external,[],'Homepage must not load external assets or call APIs');
  console.log('Homepage smoke OK: 6 viewports, 6 navigation targets, 5 knowledge sections, 11 reading cards and update dates, public inference matrix, frontier curve, network diptych, business ledger, benchmark examples, complete device illustrations, 9 category destinations, legacy anchors, mobile menu, keyboard tabs, clipboard success/rejection, no-JS links and no CSS/WAAPI animation under reduced motion. No external requests.');
} finally {
  await browser?.close();
  server.kill();
}
