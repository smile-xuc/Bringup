// The text, chapter links and diagrams are usable directly in the static HTML.
(() => {
  'use strict';
  function setupExperiment(demo) {
    const output = demo.querySelector('output');
    // A single HFE question family passes only when all 16 attempts are correct.
    const answers = [...demo.querySelectorAll('.answers button')];
    for (const button of answers) {
      button.addEventListener('click',() => {
        button.setAttribute('aria-pressed',button.getAttribute('aria-pressed')!=='true');
        const correct = answers.filter(answer=>answer.getAttribute('aria-pressed')==='true').length;
        const passed = correct === answers.length;
        output.classList.toggle('passed',passed);
        output.style.setProperty('--score',correct/answers.length*100+'%');
        output.querySelector('strong').textContent = correct;
        output.querySelector('b').textContent = passed ? '整组通过' : '整组未通过';
      });
    }
    const choices = [...demo.querySelectorAll('.choices button')];
    choices.forEach((button,index) => {
      button.addEventListener('click',() => {
        demo.dataset.view = index;
        choices.forEach(item=>item.setAttribute('aria-pressed',item===button));
        output.textContent = button.dataset.note;
      });
    });
  }
  document.querySelectorAll('.experiment').forEach(setupExperiment);

  // Omni has its own protocol search and navigation.
  const toc = document.querySelector('.toc');
  if (!toc) return;
  const menu = toc.querySelector('details');
  const summary = toc.querySelector('summary');
  const now = toc.querySelector('.toc-now');
  const progress = document.getElementById('progress');
  const mobile = matchMedia('(max-width:850px)');
  const reduceMotion = matchMedia('(prefers-reduced-motion:reduce)');
  const chapters = Array.from(toc.querySelectorAll('nav a'), link => ({
    link, section: document.getElementById(link.hash.slice(1))
  }));
  const filterBar = document.querySelector('.filters-bar');
  let current;
  let scrollOffset;

  // Search narrows the index only. Reading or following an anchor never hides the article.
  const find = document.createElement('div');
  find.className = 'toc-search';
  find.innerHTML = '<input type="search" aria-label="搜索文章章节和正文" placeholder="搜索文章内容" autocomplete="off"><span role="status"></span>';
  summary.after(find);
  const input = find.querySelector('input');
  const status = find.querySelector('[role=status]');
  function filterIndex() {
    const term = input.value.toLowerCase().replace(/\s+/g,'');
    let count = 0;
    for (const {link,section} of chapters) {
      const matches = !term || (link.textContent + section.textContent).toLowerCase().replace(/\s+/g,'').includes(term);
      link.hidden = !matches;
      if (matches) count++;
    }
    status.textContent = term ? (count ? '找到 '+count+' 个目录项' : '没有匹配的章节') : '';
  }
  input.addEventListener('input',filterIndex);
  input.addEventListener('keydown',event => {
    if (event.isComposing) return;
    if (event.key === 'Enter') toc.querySelector('nav a:not([hidden])')?.click();
    if (event.key === 'Escape') {
      input.value = '';
      filterIndex();
      summary.focus();
    }
  });
  function closeIndex() {
    input.value = '';
    filterIndex();
    if (mobile.matches) menu.open = false;
  }
  for (const {link} of chapters) link.addEventListener('click',closeIndex);
  function revealCurrent() {
    if (!current || !menu.open || input.value) return;
    const item = current.link.getBoundingClientRect();
    const bottom = toc.getBoundingClientRect().bottom;
    const top = summary.getBoundingClientRect().bottom;
    if (item.bottom > bottom) toc.scrollTop += item.bottom - bottom + 8;
    else if (item.top < top) toc.scrollTop += item.top - top - 8;
  }
  function track() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    progress.style.width = (max>0 ? 100*doc.scrollTop/max : 0)+'%';
    const line = scrollOffset + (mobile.matches ? 8 : 60);
    let active;
    for (const chapter of chapters) {
      if (chapter.section.getBoundingClientRect().top <= line) active = chapter;
    }
    if (max>0 && doc.scrollTop>=max-3) active = chapters.at(-1);
    if (active === current) return;
    current?.link.removeAttribute('aria-current');
    current = active;
    current?.link.setAttribute('aria-current','location');
    now.textContent = current ? current.link.textContent : '本文目录';
    if (!mobile.matches) revealCurrent();
  }
  function measure() {
    if (filterBar) document.body.style.setProperty('--filters-height',filterBar.offsetHeight+'px');
    scrollOffset = parseFloat(getComputedStyle(chapters[0].section).scrollMarginTop);
    track();
  }
  function setMode() {
    menu.open = !mobile.matches;
    measure();
  }
  document.body.classList.add('ready');
  setMode();
  mobile.addEventListener('change',setMode);
  menu.addEventListener('toggle',() => {
    if (!menu.open) closeIndex();
    else revealCurrent();
  });
  window.addEventListener('scroll',track,{passive:true});
  window.addEventListener('resize',measure);
  new ResizeObserver(measure).observe(document.querySelector('.article'));

  for (const table of document.querySelectorAll('.table-scroll,.table-wrap')) {
    table.addEventListener('keydown',event => {
      if (event.target !== table || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      table.scrollBy({left:event.key==='ArrowRight'?120:-120,behavior:reduceMotion.matches?'instant':'smooth'});
    });
  }

  // Leave linked maps alone. For dense figures offer a fitted view and the original pixels.
  const figures = document.querySelectorAll('.article figure > img');
  if (!figures.length || !window.HTMLDialogElement) return;
  const viewer = document.createElement('dialog');
  viewer.className = 'figure-view';
  viewer.setAttribute('aria-label','查看大图');
  viewer.innerHTML = '<header><button type="button" class="scale">原图尺寸</button><button type="button" class="dismiss">关闭</button></header><div><img alt=""></div>';
  document.body.append(viewer);
  const scale = viewer.querySelector('.scale');
  const frame = viewer.querySelector('div');
  const image = viewer.querySelector('img');
  function zoom() {
    const enlarged = frame.classList.toggle('enlarged');
    scale.textContent = enlarged ? '适应屏幕' : '原图尺寸';
  }
  scale.addEventListener('click',zoom);
  image.addEventListener('click',zoom);
  const dismiss = viewer.querySelector('.dismiss');
  dismiss.addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',event=>{if(event.target===viewer) viewer.close()});
  for (const original of figures) {
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'zoom-image';
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.setAttribute('aria-label','放大图片，'+original.alt);
    original.before(trigger);
    trigger.append(original);
    trigger.addEventListener('click',() => {
      if (frame.classList.contains('enlarged')) zoom();
      image.src = original.currentSrc || original.src;
      image.alt = original.alt;
      viewer.showModal();
      dismiss.focus();
      frame.scrollTo(0,0);
    });
  }
})();
