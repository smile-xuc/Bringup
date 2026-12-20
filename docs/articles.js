(() => {
  'use strict';

  const els = {
    stats: document.getElementById('hero-stats'),
    featuredWrap: document.getElementById('featured-wrap'),
    featuredSlot: document.getElementById('featured-slot'),
    catStrip: document.getElementById('cat-strip'),
    catBanner: document.getElementById('cat-banner'),
    search: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear'),
    levelPills: document.getElementById('level-pills'),
    sortPills: document.getElementById('sort-pills'),
    resultMeta: document.getElementById('result-meta'),
    root: document.getElementById('articles-root'),
    menuToggle: document.querySelector('[data-menu-toggle]'),
    mobileNav: document.getElementById('site-nav'),
  };

  const state = {
    data: null,
    category: 'all',
    level: 'all',
    sort: 'newest',
    query: '',
  };

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function isExternal(href) {
    return /^https?:\/\//i.test(href);
  }

  function categoryMap() {
    const map = new Map();
    for (const c of state.data?.categories || []) map.set(c.id, c);
    return map;
  }

  function activeCategories() {
    const counts = new Map();
    for (const a of state.data?.articles || []) {
      counts.set(a.category, (counts.get(a.category) || 0) + 1);
    }
    return (state.data?.categories || [])
      .filter((c) => (counts.get(c.id) || 0) > 0)
      .map((c) => ({ ...c, count: counts.get(c.id) || 0 }));
  }

  function readHashCategory() {
    const raw = (location.hash || '').replace(/^#/, '').trim();
    if (!raw) return 'all';
    const cats = activeCategories();
    return cats.some((c) => c.id === raw) ? raw : 'all';
  }

  function renderStats() {
    const all = state.data.articles;
    const localCount = all.filter((a) => !isExternal(a.href)).length;
    const primerCount = all.length - localCount;
    const latest = all.reduce((acc, a) => (a.date > acc ? a.date : acc), '');
    els.stats.innerHTML = [
      `<span class="stat-chip"><strong>${all.length}</strong><span>篇专栏文章</span></span>`,
      `<span class="stat-chip"><strong>${localCount}</strong><span>篇站内交互长文</span></span>`,
      `<span class="stat-chip"><strong>${primerCount}</strong><span>篇团队深度通识</span></span>`,
      `<span class="stat-chip"><span>最近更新</span><strong>${esc(latest)}</strong></span>`,
      `<a class="stat-chip is-link" href="feed.xml">RSS 订阅 ↗</a>`,
    ].join('');
  }

  function renderCategoryTabs() {
    const allCount = state.data.articles.length;
    const cats = activeCategories();
    const tabs = [
      { id: 'all', name: '全部文章', count: allCount },
      ...cats.map((c) => ({ id: c.id, name: c.name, count: c.count })),
    ];
    els.catStrip.innerHTML = tabs.map((t) => {
      const selected = state.category === t.id;
      return `<button type="button" class="cat-tab" role="tab" data-cat="${esc(t.id)}" aria-selected="${selected}">${esc(t.name)}<span class="tab-count">${t.count}</span></button>`;
    }).join('');
  }

  function renderFeatured(catMap) {
    const show = state.category === 'all' && state.level === 'all' && !state.query.trim();
    const featured = state.data.articles.find((a) => a.featured);
    if (!show || !featured) {
      els.featuredWrap.hidden = true;
      els.featuredSlot.innerHTML = '';
      return;
    }
    const cat = catMap.get(featured.category);
    const levelLabel = featured.level === 'beginner' ? '入门' : '进阶';
    const levelCls = featured.level === 'beginner' ? 'badge-beginner' : 'badge-advanced';
    const ext = isExternal(featured.href);
    els.featuredSlot.innerHTML = `
      <a class="featured-banner" href="${esc(featured.href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''} data-featured-card="${esc(featured.id)}">
        <div>
          <div class="featured-meta">
            <span class="badge badge-pin">置顶推荐</span>
            <span class="badge badge-cat">${esc(cat?.name || featured.category)}</span>
            <span class="badge ${levelCls}">${levelLabel}</span>
            ${featured.format === 'interactive' ? '<span class="badge badge-format">含交互图解</span>' : ''}
          </div>
          <h2>${esc(featured.title)}</h2>
          <p>${esc(featured.summary)}</p>
        </div>
        <div class="featured-side">
          <span class="featured-date">更新于 ${esc(featured.date)} · 约 ${featured.readMinutes} 分钟</span>
          <span class="featured-btn">阅读全文 <svg class="icon" aria-hidden="true"><use href="#icon-arrow"/></svg></span>
        </div>
      </a>`;
    els.featuredWrap.hidden = false;
  }

  function filterAndSort() {
    const q = state.query.trim().toLowerCase();
    const catMap = categoryMap();
    const filtered = state.data.articles.filter((a) => {
      if (state.category !== 'all' && a.category !== state.category) return false;
      if (state.level === 'beginner' && a.level !== 'beginner') return false;
      if (state.level === 'advanced' && a.level !== 'advanced') return false;
      if (state.level === 'site' && isExternal(a.href)) return false;
      if (q) {
        const catName = catMap.get(a.category)?.name || '';
        const haystack = [a.title, a.kicker, a.summary, catName, ...(a.tags || [])].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === 'path') {
      filtered.sort((a, b) => a.order - b.order);
    } else {
      filtered.sort((a, b) => {
        if (b.date !== a.date) return b.date.localeCompare(a.date);
        if (Boolean(b.featured) !== Boolean(a.featured)) return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        return a.order - b.order;
      });
    }
    return filtered;
  }

  function renderBanner(catMap) {
    if (state.category === 'all') {
      els.catBanner.hidden = true;
      els.catBanner.innerHTML = '';
      return;
    }
    const cat = catMap.get(state.category);
    if (!cat) {
      els.catBanner.hidden = true;
      return;
    }
    els.catBanner.innerHTML = `<p><strong>${esc(cat.name)}</strong>${esc(cat.description || '')}</p>`;
    els.catBanner.hidden = false;
  }

  function renderCards(items, catMap) {
    els.resultMeta.textContent = `显示 ${items.length} / ${state.data.articles.length} 篇`;

    if (!items.length) {
      els.root.innerHTML = `
        <div class="empty-state">
          <h3>没有找到匹配的文章</h3>
          <p>试试更换关键词，或清空当前专题与难度筛选条件。</p>
          <button type="button" class="empty-reset" id="empty-reset">查看全部文章</button>
        </div>`;
      const btn = document.getElementById('empty-reset');
      btn?.addEventListener('click', resetFilters);
      return;
    }

    els.root.innerHTML = items.map((a) => {
      const cat = catMap.get(a.category);
      const ext = isExternal(a.href);
      const levelLabel = a.level === 'beginner' ? '入门' : '进阶';
      const levelCls = a.level === 'beginner' ? 'badge-beginner' : 'badge-advanced';
      const formatBadge = a.format === 'interactive'
        ? '<span class="badge badge-format">含交互图解</span>'
        : (a.format === 'primer' ? '<span class="badge badge-format">GitHub 通识</span>' : '');
      const orderBadge = state.sort === 'path'
        ? `<span class="badge badge-order">第 ${String(a.order).padStart(2, '0')} 篇</span>`
        : '';
      const tagsHtml = (a.tags || []).slice(0, 4).map((t) =>
        `<button type="button" class="tag-btn" data-tag="${esc(t)}">#${esc(t)}</button>`
      ).join('');

      return `
        <article class="article-card" data-article-id="${esc(a.id)}" data-category="${esc(a.category)}" data-level="${esc(a.level)}">
          <div class="card-badges">
            ${orderBadge}
            <span class="badge badge-cat">${esc(cat?.name || a.category)}</span>
            <span class="badge ${levelCls}">${levelLabel}</span>
            ${formatBadge}
          </div>
          <h3 class="card-title">
            <a href="${esc(a.href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(a.title)}</a>
          </h3>
          <p class="card-summary">${esc(a.summary)}</p>
          ${tagsHtml ? `<div class="card-tags">${tagsHtml}</div>` : ''}
          <div class="card-foot">
            <div class="card-meta">
              <time datetime="${esc(a.date)}">${esc(a.date)}</time>
              <span>· 约 ${a.readMinutes} 分钟</span>
            </div>
            <a class="card-read" href="${esc(a.href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>
              ${ext ? 'GitHub 深读 ↗' : '阅读全文 <svg class="icon" aria-hidden="true"><use href="#icon-arrow"/></svg>'}
            </a>
          </div>
        </article>`;
    }).join('');
  }

  function render() {
    if (!state.data) return;
    const catMap = categoryMap();
    renderCategoryTabs();
    renderFeatured(catMap);
    renderBanner(catMap);
    els.searchClear.hidden = !state.query;
    for (const btn of els.levelPills.querySelectorAll('[data-level]')) {
      btn.setAttribute('aria-pressed', String(btn.dataset.level === state.level));
    }
    for (const btn of els.sortPills.querySelectorAll('[data-sort]')) {
      btn.setAttribute('aria-pressed', String(btn.dataset.sort === state.sort));
    }
    renderCards(filterAndSort(), catMap);
  }

  function resetFilters() {
    state.category = 'all';
    state.level = 'all';
    state.query = '';
    els.search.value = '';
    if (location.hash) history.replaceState(null, '', location.pathname);
    render();
  }

  // Events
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

  els.levelPills.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-level]');
    if (!btn) return;
    state.level = btn.dataset.level;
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

  // Mobile menu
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

  // Boot
  fetch('data/articles.json')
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
      els.resultMeta.textContent = '专栏索引加载失败';
      els.root.innerHTML = '<div class="empty-state"><h3>暂时无法加载专栏数据</h3><p>请刷新页面，或直接前往 <a href="index.html">Bringup 首页</a> 浏览文章。</p></div>';
    });
})();
