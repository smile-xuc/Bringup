(() => {
  'use strict';

  const els = {
    stats: document.getElementById('hero-stats'),
    layerStrip: document.getElementById('layer-strip'),
    catStrip: document.getElementById('cat-strip'),
    catBanner: document.getElementById('cat-banner'),
    search: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear'),
    featured: document.getElementById('featured-only'),
    categorySelect: document.getElementById('category-select'),
    sortOrder: document.getElementById('sort-order'),
    resultMeta: document.getElementById('result-meta'),
    root: document.getElementById('oss-root'),
    menuToggle: document.querySelector('[data-menu-toggle]'),
    mobileNav: document.getElementById('site-nav'),
  };

  const state = {
    data: null,
    layer: 'all',
    category: 'all',
    sort: 'recommended',
    query: '',
  };

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function fmtStars(n) {
    if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
    return String(n);
  }

  function readFilters() {
    const parts = location.hash.slice(1).split('/');
    state.layer = state.data.layers.find(l => parts.includes(l.id))?.id || 'all';
    state.category = state.data.categories.find(c => parts.includes(c.id))?.id || 'all';
  }

  function saveFilters() {
    const hash = [state.layer, state.category].filter(id => id !== 'all').join('/');
    const url = new URL(location.href);
    url.hash = hash;
    history.replaceState(null, '', url);
  }

  function renderFilters() {
    const {projects, layers, categories, meta} = state.data;
    const featured = projects.filter(p => p.featured).length;
    els.stats.textContent = `${projects.length} 个项目  ·  ${featured} 个精选  ·  ${meta.updated} 核验`;
    els.layerStrip.innerHTML = [
      {id: 'all', name: '项目总览', question: '浏览完整项目库'},
      ...layers,
    ].map(l => `
      <button type="button" class="layer-option" data-layer="${esc(l.id)}">
        <strong>${esc(l.name)} <span>${projects.filter(p => l.id === 'all' || p.layer === l.id).length}</span></strong>
        <small>${esc(l.question)}</small>
      </button>`).join('');
    const groups = [{id: 'all', name: '全部方向'}, ...categories];
    els.categorySelect.innerHTML = groups.map(c =>
      `<option value="${esc(c.id)}">${esc(c.short || c.name)}</option>`
    ).join('');
    els.catStrip.innerHTML = groups.map(c =>
      `<button type="button" class="cat-tab" data-cat="${esc(c.id)}">${esc(c.short || c.name)}<span class="tab-count"></span></button>`
    ).join('');
  }

  function matchesSearch(p) {
    const query = state.query.trim().toLowerCase();
    if (!query) return true;
    const category = state.data.categories.find(c => c.id === p.category);
    const layer = state.data.layers.find(l => l.id === p.layer);
    return [p.name, p.repo, p.platform, p.license, p.problem, p.source.label, p.tradeoff,
      category.name, layer.name, ...p.tags, ...(p.related || []).map(link => link.label)]
      .join(' ').toLowerCase().includes(query);
  }

  function sortProjects(items) {
    if (state.sort === 'recent') return items.sort((a, b) => b.lastCommit.localeCompare(a.lastCommit));
    if (state.sort === 'stars') return items.sort((a, b) => b.stars - a.stars);
    const order = state.data.layers.map(l => l.id);
    return items.sort((a, b) => Number(b.featured) - Number(a.featured)
      || order.indexOf(a.layer) - order.indexOf(b.layer));
  }

  function external(link, cls = '') {
    return `<a class="${cls}" href="${esc(link.href)}" target="_blank" rel="noopener noreferrer">${esc(link.label)} ↗</a>`;
  }

  function renderCards(items) {
    els.resultMeta.textContent = `显示 ${items.length} / ${state.data.projects.length} 项`;
    if (!items.length) {
      els.root.innerHTML = `
        <div class="empty-state">
          <h3>当前筛选条件下没有项目</h3>
          <p>试试其他层次、方向或关键词。</p>
          <button type="button" class="empty-reset" id="empty-reset">清空筛选</button>
        </div>`;
      document.getElementById('empty-reset').addEventListener('click', resetFilters);
      return;
    }
    els.root.innerHTML = items.map(p => {
      const layer = state.data.layers.find(l => l.id === p.layer);
      const cat = state.data.categories.find(c => c.id === p.category);
      const tags = p.tags.map(t =>
        `<button type="button" class="tag-btn" data-tag="${esc(t)}">#${esc(t)}</button>`
      ).join('');
      const links = (p.related || []).map(link => external(link));
      if (p.bringupLink) links.push(`<a href="${esc(p.bringupLink.href)}">${esc(p.bringupLink.label)} →</a>`);
      return `
        <article class="project-card" data-project-id="${esc(p.id)}" data-category="${esc(p.category)}" data-layer="${esc(p.layer)}">
          <div class="card-top">
            <span>${esc(layer.name)} · ${esc(cat.short)}${p.featured ? '<span class="featured">精选</span>' : ''}</span>
            <span title="GitHub Stars 快照">★ ${fmtStars(p.stars)}</span>
          </div>
          <h2 class="project-name">${external({label:p.name,href:p.url})}</h2>
          <p class="platform">${esc(p.platform)}</p>
          <dl class="answers">
            <div><dt>硬件问题</dt><dd>${esc(p.problem)}</dd></div>
            <div><dt>实现入口</dt><dd>${external(p.source, 'source-link')}</dd></div>
            <div><dt>工程取舍</dt><dd>${esc(p.tradeoff)}</dd></div>
          </dl>
          ${links.length ? `<div class="related-links">${links.join('')}</div>` : ''}
          <div class="card-tags">${tags}</div>
          <div class="card-foot">
            <span>${esc(p.license)}</span>
            <span title="核验时默认分支的最近提交">最近提交 ${esc(p.lastCommit)}</span>
          </div>
        </article>`;
    }).join('');
  }

  function render() {
    if (!state.data) return;
    const pool = state.data.projects.filter(p => (state.layer === 'all' || p.layer === state.layer)
      && (!els.featured.checked || p.featured) && matchesSearch(p));
    for (const btn of els.layerStrip.querySelectorAll('[data-layer]')) {
      btn.setAttribute('aria-pressed', String(btn.dataset.layer === state.layer));
    }
    for (const btn of els.catStrip.querySelectorAll('[data-cat]')) {
      const id = btn.dataset.cat;
      btn.setAttribute('aria-pressed', String(id === state.category));
      btn.querySelector('.tab-count').textContent = pool.filter(p => id === 'all' || p.category === id).length;
    }
    els.categorySelect.value = state.category;
    const cat = state.data.categories.find(c => c.id === state.category);
    els.catBanner.hidden = !cat;
    els.catBanner.textContent = cat?.description || '';
    els.searchClear.hidden = !state.query;
    renderCards(sortProjects(pool.filter(p => !cat || p.category === state.category)));
  }

  function resetFilters() {
    state.layer = state.category = 'all';
    els.featured.checked = false;
    state.query = els.search.value = '';
    state.sort = els.sortOrder.value = 'recommended';
    saveFilters();
    render();
  }

  els.layerStrip.addEventListener('click', e => {
    const btn = e.target.closest('[data-layer]');
    if (!btn) return;
    state.layer = btn.dataset.layer;
    saveFilters();
    render();
  });

  els.catStrip.addEventListener('click', e => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    state.category = btn.dataset.cat;
    saveFilters();
    render();
  });

  els.categorySelect.addEventListener('change', () => {
    state.category = els.categorySelect.value;
    saveFilters();
    render();
  });

  els.featured.addEventListener('change', render);

  els.sortOrder.addEventListener('change', () => {
    state.sort = els.sortOrder.value;
    render();
  });

  els.search.addEventListener('input', () => {
    state.query = els.search.value;
    render();
  });

  els.searchClear.addEventListener('click', () => {
    state.query = '';
    els.search.value = '';
    els.search.focus();
    render();
  });

  els.root.addEventListener('click', (e) => {
    const tagBtn = e.target.closest('[data-tag]');
    if (!tagBtn) return;
    state.query = tagBtn.dataset.tag;
    els.search.value = state.query;
    render();
    els.search.focus();
  });

  window.addEventListener('hashchange', () => {
    if (!state.data) return;
    readFilters();
    render();
  });

  if (els.menuToggle && els.mobileNav) {
    const closeMenu = () => {
      els.menuToggle.setAttribute('aria-expanded', 'false');
      els.mobileNav.classList.remove('is-open');
    };
    els.menuToggle.addEventListener('click', () => {
      const open = els.menuToggle.getAttribute('aria-expanded') === 'true';
      els.menuToggle.setAttribute('aria-expanded', String(!open));
      els.mobileNav.classList.toggle('is-open', !open);
    });
    els.mobileNav.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && els.menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        els.menuToggle.focus();
      }
    });
  }

  fetch('data/open-source.json')
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((json) => {
      state.data = json;
      readFilters();
      renderFilters();
      render();
    })
    .catch(() => {
      els.resultMeta.textContent = '开源雷达数据加载失败';
      els.root.innerHTML = '<div class="empty-state"><h3>暂时无法加载开源雷达数据</h3><p>请刷新页面，或前往 <a href="https://github.com/smile-xuc/Bringup/tree/master/awesome/open-source">GitHub 目录 ↗</a> 查看。</p></div>';
    });
})();
