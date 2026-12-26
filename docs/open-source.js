(() => {
  'use strict';

  const els = {
    stats: document.getElementById('hero-stats'),
    catStrip: document.getElementById('cat-strip'),
    catBanner: document.getElementById('cat-banner'),
    search: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear'),
    scopePills: document.getElementById('scope-pills'),
    sortPills: document.getElementById('sort-pills'),
    resultMeta: document.getElementById('result-meta'),
    root: document.getElementById('oss-root'),
    menuToggle: document.querySelector('[data-menu-toggle]'),
    mobileNav: document.getElementById('site-nav'),
  };

  const state = {
    data: null,
    category: 'all',
    scope: 'all',
    sort: 'stars',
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

  function catMap() {
    const m = new Map();
    for (const c of state.data?.categories || []) m.set(c.id, c);
    return m;
  }

  function readHashCategory() {
    const raw = (location.hash || '').replace(/^#/, '').trim();
    if (!raw) return 'all';
    return (state.data?.categories || []).some((c) => c.id === raw) ? raw : 'all';
  }

  function renderStats() {
    const items = state.data.projects;
    const featuredCount = items.filter((p) => p.featured).length;
    const maxStars = Math.max(...items.map((p) => p.stars));
    els.stats.innerHTML = [
      `<span class="stat-chip"><strong>${items.length}</strong><span>精选开源项目</span></span>`,
      `<span class="stat-chip"><strong>${state.data.categories.length}</strong><span>工程方向</span></span>`,
      `<span class="stat-chip"><strong>${featuredCount}</strong><span>必看标杆</span></span>`,
      `<span class="stat-chip"><strong>${fmtStars(maxStars)}</strong><span>最高 Stars</span></span>`,
      `<span class="stat-chip"><span>核验于</span><strong>${esc(state.data.meta.updated)}</strong></span>`,
    ].join('');
  }

  function renderCategoryTabs() {
    const items = state.data.projects;
    const counts = new Map();
    for (const p of items) counts.set(p.category, (counts.get(p.category) || 0) + 1);
    const tabs = [
      { id: 'all', name: '全部精选', count: items.length },
      ...state.data.categories.map((c) => ({ id: c.id, name: c.short || c.name, count: counts.get(c.id) || 0 })),
    ];
    els.catStrip.innerHTML = tabs.map((t) => {
      const selected = state.category === t.id;
      return `<button type="button" class="cat-tab" role="tab" data-cat="${esc(t.id)}" aria-selected="${selected}">${esc(t.name)}<span class="tab-count">${t.count}</span></button>`;
    }).join('');
  }

  function renderBanner(map) {
    if (state.category === 'all') {
      els.catBanner.hidden = true;
      els.catBanner.innerHTML = '';
      return;
    }
    const c = map.get(state.category);
    if (!c) {
      els.catBanner.hidden = true;
      return;
    }
    els.catBanner.innerHTML = `<p><strong>${esc(c.name)}</strong>${esc(c.description || '')}</p>`;
    els.catBanner.hidden = false;
  }

  function filterAndSort(map) {
    const q = state.query.trim().toLowerCase();
    const list = state.data.projects.filter((p) => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (state.scope === 'featured' && !p.featured) return false;
      if (q) {
        const catName = map.get(p.category)?.name || '';
        const hay = [p.name, p.repo, p.platform, p.license, p.desc, p.why, catName, ...(p.tags || [])].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === 'recent') {
      list.sort((a, b) => (b.lastPushed !== a.lastPushed ? b.lastPushed.localeCompare(a.lastPushed) : b.stars - a.stars));
    } else {
      list.sort((a, b) => b.stars - a.stars);
    }
    return list;
  }

  function renderCards(items, map) {
    els.resultMeta.textContent = `显示 ${items.length} / ${state.data.projects.length} 项`;
    if (!items.length) {
      els.root.innerHTML = `
        <div class="empty-state">
          <h3>没有找到匹配的开源项目</h3>
          <p>试试更换芯片关键词或清空筛选条件。</p>
          <button type="button" class="empty-reset" id="empty-reset">查看全部精选项目</button>
        </div>`;
      document.getElementById('empty-reset')?.addEventListener('click', resetFilters);
      return;
    }

    els.root.innerHTML = items.map((p) => {
      const cat = map.get(p.category);
      const tagsHtml = (p.tags || []).map((t) =>
        `<button type="button" class="tag-btn" data-tag="${esc(t)}">#${esc(t)}</button>`
      ).join('');
      const bringupHtml = p.bringupLink
        ? `<a class="bringup-link" href="${esc(p.bringupLink.href)}">${esc(p.bringupLink.label)} <svg class="icon" aria-hidden="true"><use href="#icon-arrow"/></svg></a>`
        : '';

      return `
        <article class="project-card${p.featured ? ' is-featured' : ''}" data-project-id="${esc(p.id)}" data-category="${esc(p.category)}">
          <div class="card-top">
            <div class="card-badges">
              <span class="badge badge-cat">${esc(cat?.short || p.category)}</span>
              ${p.featured ? '<span class="badge badge-featured">必看标杆</span>' : ''}
            </div>
            <span class="star-pill" title="GitHub Stars 快照">★ ${fmtStars(p.stars)}</span>
          </div>
          <h3 class="project-name">
            <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.name)} <small>↗</small></a>
          </h3>
          <div class="meta-pills">
            <span class="platform-pill">${esc(p.platform)}</span>
            <span class="license-pill">${esc(p.license)}</span>
          </div>
          <p class="project-desc">${esc(p.desc)}</p>
          <div class="why-box"><strong>为什么值得看：</strong>${esc(p.why)}</div>
          <div class="card-tags">${tagsHtml}</div>
          <div class="card-foot">
            <span class="push-date">最近提交 ${esc(p.lastPushed)}</span>
            <div class="foot-actions">
              ${bringupHtml}
              <a class="repo-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  function render() {
    if (!state.data) return;
    const map = catMap();
    renderCategoryTabs();
    renderBanner(map);
    els.searchClear.hidden = !state.query;
    for (const btn of els.scopePills.querySelectorAll('[data-scope]')) {
      btn.setAttribute('aria-pressed', String(btn.dataset.scope === state.scope));
    }
    for (const btn of els.sortPills.querySelectorAll('[data-sort]')) {
      btn.setAttribute('aria-pressed', String(btn.dataset.sort === state.sort));
    }
    renderCards(filterAndSort(map), map);
  }

  function resetFilters() {
    state.category = 'all';
    state.scope = 'all';
    state.query = '';
    els.search.value = '';
    if (location.hash) history.replaceState(null, '', location.pathname);
    render();
  }

  els.catStrip.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-cat]');
    if (!tab) return;
    state.category = tab.dataset.cat;
    if (state.category === 'all') {
      if (location.hash) history.replaceState(null, '', location.pathname);
    } else {
      history.replaceState(null, '', `#${state.category}`);
    }
    render();
  });

  els.scopePills.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-scope]');
    if (!btn) return;
    state.scope = btn.dataset.scope;
    render();
  });

  els.sortPills.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sort]');
    if (!btn) return;
    state.sort = btn.dataset.sort;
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
    state.category = readHashCategory();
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
      state.category = readHashCategory();
      renderStats();
      render();
    })
    .catch(() => {
      els.resultMeta.textContent = '开源雷达数据加载失败';
      els.root.innerHTML = '<div class="empty-state"><h3>暂时无法加载开源雷达数据</h3><p>请刷新页面，或前往 <a href="https://github.com/smile-xuc/Bringup/tree/master/awesome/open-source">GitHub 目录 ↗</a> 查看。</p></div>';
    });
})();
