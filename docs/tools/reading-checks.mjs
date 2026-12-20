import assert from 'node:assert/strict';

// Exercise the shared reader on the static site, including the examples at the top.
export async function checkReadingPages(page,base){
  const pages=['voice-evolution','llm-basics','edge-inference-basics','skydive-architecture','hfe','lifeval','personal-agent','voice-agent-runtime','hardware-cascade'];
  for(const width of [320,390,851,1280]){
    await page.setViewportSize({width,height:844});
    for(const slug of pages){
      const name=slug+' @ '+width;
      await page.goto(base+slug+'.html');
      const logo=page.locator('.top .brand img');
      assert.equal(await logo.count(),1,name+' logo');
      assert.ok(await logo.evaluate(img=>img.naturalWidth>0));
      assert.equal(await page.locator('.hero .updated:visible').count(),1);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' overflow');
      const toc=page.locator('.toc details');
      assert.equal(await toc.evaluate(el=>el.open),width>850,name);
      const links=await page.locator('.roadmap a').evaluateAll(as=>as.map(a=>a.hash));
      const ids=await page.locator('.article > section').evaluateAll(nodes=>nodes.map(el=>'#'+el.id));
      assert.deepEqual(links,ids,name+' jump links');
      const target=ids[1];
      await page.locator('.roadmap a[href="'+target+'"]').click();
      await page.waitForFunction(hash=>document.querySelector('.toc a[aria-current]')?.hash===hash,target);
      if(width<=850) await page.locator('.toc summary').click();
      const search=page.locator('.toc input[type="search"]');
      await search.fill('xyz-missing-keyword');
      assert.equal(await page.locator('.toc nav a:visible').count(),0);
      await search.fill(await page.locator(ids[2]+' > h2').innerText());
      await page.locator('.toc a[href="'+ids[2]+'"]').click();
      await page.waitForFunction(hash=>document.querySelector('.toc a[aria-current]')?.hash===hash,ids[2]);
      assert.equal(await toc.evaluate(el=>el.open),width>850);
      assert.equal(await search.inputValue(),'');
      const top=await page.locator(ids[2]).evaluate(el=>el.getBoundingClientRect().top);
      const obstruction=await page.evaluate(()=>innerWidth<=850
        ? document.querySelector('.toc').getBoundingClientRect().bottom
        : document.querySelector('.filters-bar')?.offsetHeight||0);
      assert.ok(top>=obstruction-1&&top<300,name+' target top '+top);
      const fragments=await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')]
        .map(link=>link.hash.slice(1)).filter(id=>!document.getElementById(id)));
      assert.deepEqual(fragments,[],name+' fragment links');
      if(width!==390)continue;
      if(slug==='hfe'){
        const miss=page.locator('.answers button[aria-pressed="false"]');
        assert.equal(await miss.count(),1);
        await miss.click();
        assert.match(await page.locator('.experiment output').innerText(),/16\s*\/ 16\s*整组通过/);
        await page.locator('.answers button').first().press('Space');
        assert.equal(await miss.count(),1);
      }else{
        const choices=page.locator('.experiment button');
        assert.ok(await choices.count()>=2,slug);
        const texts=new Set();
        for(const button of await choices.all()){
          await button.click();
          assert.equal(await button.getAttribute('aria-pressed'),'true');
          texts.add(await page.locator('.experiment output').innerText());
        }
        assert.equal(texts.size,await choices.count(),slug+' example states');
      }
      if(slug==='hfe'||slug==='lifeval'){
        const trigger=page.locator('.zoom-image').first();
        await trigger.click();
        const picture=page.locator('dialog[open] img');
        await picture.evaluate(img=>img.decode());
        const fitted=await picture.evaluate(img=>img.clientWidth);
        await page.locator('dialog .scale').click();
        assert.ok(await picture.evaluate(img=>img.clientWidth)>fitted,name+' original pixels');
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('dialog[open]').count(),0);
        assert.ok(await trigger.evaluate(el=>document.activeElement===el),name+' returns focus');
      }
      if(slug==='personal-agent'){
        await page.locator('[data-filter="openmaus"]').click();
        const lastHead=page.locator('#matrix th.hit');
        assert.equal(await lastHead.innerText(),'OpenMausBot');
        await page.locator('[data-filter="all"]').click();
        assert.equal(await page.locator('#matrix .hit').count(),0);
      }
    }
  }
}
