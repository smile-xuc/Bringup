(() => {
  'use strict';

  const DATA_URL = 'data/ces-2027.json';
  const CATALOG_URL = 'data/products.json';
  const RETURN_KEY = 'bringup-ces-return';
  const SCROLL_KEY = 'bringup-ces-scroll';

  const els = {
    modeSwitch: document.querySelector('.mode-switch'),
    filterRow: document.getElementById('filter-row'),
    groups: document.getElementById('ces-groups'),
    status: document.getElementById('ces-status'),
    note: document.getElementById('ces-note'),
    live: document.getElementById('result-live'),
    menuToggle: document.querySelector('[data-menu-toggle]'),
    mobileNav: document.getElementById('site-nav'),
  };

  const state = {
    data: null,
    catalog: new Map(),
    view: 'theme',
    filter: 'all',
    scrollTo: '',
  };

  function catalogName(product) {
    if (product.product_id && state.catalog.has(product.product_id)) {
      return state.catalog.get(product.product_id);
    }
    return product.name;
  }

  function catalogHref(product) {
    const params = new URLSearchParams();
    params.set('q', catalogName(product));
    params.set('from', 'ces2027');
    return `products.html?${params.toString()}#${product.category}`;
  }

  function statusLabel(status) {
    return status === 'listed' ? '真机图鉴已收录' : 'CES 新收录';
  }

  function boothText(product) {
    const venue = product.venue || '';
    const booth = product.booth || '';
    if (venue === '展位未公开' && booth === '展位未公开') return '展位未公开';
    if (venue && booth) return `${venue} · ${booth}`;
    return venue || booth;
  }

  function currentUrl() {
    return `ces-2027.html${location.search}${location.hash}`;
  }

  function saveReturn() {
    try {
      sessionStorage.setItem(RETURN_KEY, currentUrl());
    } catch (err) {
      /* ignore quota / private mode */
    }
  }

  function scrollStorageKey() {
    return `${SCROLL_KEY}:${location.pathname}${location.search}${location.hash}`;
  }

  function saveScroll() {
    try {
      sessionStorage.setItem(scrollStorageKey(), String(window.scrollY || 0));
    } catch (err) {
      /* ignore */
    }
  }

  function restoreScroll() {
    try {
      const raw = sessionStorage.getItem(scrollStorageKey());
      if (raw == null) return;
      const top = Number(raw);
      if (Number.isFinite(top)) window.scrollTo(0, top);
    } catch (err) {
      /* ignore */
    }
  }

  function readStateFromUrl() {
    const params = new URLSearchParams(location.search);
    const hash = decodeURIComponent((location.hash || '').replace(/^#/, ''));
    const productHash = hash.startsWith('product-') ? hash : '';
    if (productHash) {
      state.view = 'theme';
      state.filter = 'all';
      state.scrollTo = productHash;
      return;
    }

    const view = params.get('view');
    const themeId = params.get('theme');
    const venueId = params.get('venue');
    const themeIds = new Set((state.data.themes || []).map((item) => item.id));
    const venueIds = new Set((state.data.venues || []).map((item) => item.id));

    if (view === 'venue') {
      state.view = 'venue';
      state.filter = venueId && venueIds.has(venueId) ? venueId : 'all';
      state.scrollTo = '';
      return;
    }
    if (view === 'theme' || themeId) {
      if (!themeId || themeIds.has(themeId)) {
        state.view = 'theme';
        state.filter = themeId && themeIds.has(themeId) ? themeId : 'all';
        state.scrollTo = '';
        return;
      }
    }
    if (view && view !== 'theme') {
      state.view = 'theme';
      state.filter = 'all';
      state.scrollTo = '';
      return;
    }
    if (themeId && !themeIds.has(themeId)) {
      state.view = 'theme';
      state.filter = 'all';
      state.scrollTo = '';
      return;
    }
    if (venueId) {
      state.view = 'theme';
      state.filter = 'all';
      state.scrollTo = '';
      return;
    }
    state.view = 'theme';
    state.filter = 'all';
    state.scrollTo = '';
  }

  function urlFor(view, filter) {
    if (view === 'theme' && filter === 'all') return 'ces-2027.html';
    const params = new URLSearchParams();
    params.set('view', view);
    if (filter !== 'all') params.set(view, filter);
    return `ces-2027.html?${params.toString()}`;
  }

  function applyUrl(view, filter, replace) {
    const next = urlFor(view, filter);
    const current = `${location.pathname.split('/').pop() || 'ces-2027.html'}${location.search}`;
    if (current === next) return;
    const method = replace ? 'replaceState' : 'pushState';
    history[method]({ view, filter }, '', next);
  }

  function boothRank(booth) {
    if (/^\d{5}$/.test(booth)) return Number(booth);
    return Number.POSITIVE_INFINITY;
  }

  function productsForView() {
    const products = [...(state.data.products || [])];
    if (state.view === 'theme') {
      if (state.filter === 'all') return products;
      const theme = (state.data.themes || []).find((item) => item.id === state.filter);
      return products.filter((item) => theme && item.theme === theme.name);
    }
    const ranked = products.map((item, index) => ({ item, index }));
    ranked.sort((a, b) => {
      const boothDiff = boothRank(a.item.booth) - boothRank(b.item.booth);
      if (boothDiff) return boothDiff;
      return a.index - b.index;
    });
    const sorted = ranked.map((entry) => entry.item);
    if (state.filter === 'all') return sorted;
    const venue = (state.data.venues || []).find((item) => item.id === state.filter);
    return sorted.filter((item) => venue && item.venue === venue.name);
  }

  function groupedProducts(products) {
    const groups = [];
    if (state.view === 'theme') {
      const order = state.filter === 'all'
        ? state.data.themes
        : state.data.themes.filter((item) => item.id === state.filter);
      for (const theme of order) {
        const items = products.filter((item) => item.theme === theme.name);
        if (items.length) groups.push({ id: theme.id, name: theme.name, items });
      }
      return groups;
    }
    const order = state.filter === 'all'
      ? state.data.venues
      : state.data.venues.filter((item) => item.id === state.filter);
    for (const venue of order) {
      const items = products.filter((item) => item.venue === venue.name);
      if (items.length) groups.push({ id: venue.id, name: venue.name, items });
    }
    return groups;
  }

  function sourceLink(label, url) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = `${label} ↗`;
    return a;
  }

  function renderCard(product) {
    const card = document.createElement('article');
    card.className = 'ces-card';
    card.id = `product-${product.id}`;

    const title = document.createElement('h3');
    title.textContent = product.name;
    card.appendChild(title);

    const meta = document.createElement('p');
    meta.className = 'meta';
    meta.textContent = `${product.company} · ${statusLabel(product.catalog_status)}`;
    card.appendChild(meta);

    const why = document.createElement('p');
    why.className = 'why';
    why.textContent = product.why_watch;
    card.appendChild(why);

    const booth = document.createElement('p');
    booth.className = 'booth';
    const boothMain = boothText(product);
    booth.textContent = product.booth_note ? `${boothMain} · ${product.booth_note}` : boothMain;
    card.appendChild(booth);

    const price = document.createElement('p');
    price.className = 'price';
    price.textContent = product.price_note;
    card.appendChild(price);

    const ask = document.createElement('p');
    ask.className = 'ask';
    ask.textContent = `现场可问：${product.ask_on_site}`;
    card.appendChild(ask);

    const foot = document.createElement('div');
    foot.className = 'card-foot';
    const catalog = document.createElement('a');
    catalog.href = catalogHref(product);
    catalog.textContent = '真机图鉴 →';
    catalog.addEventListener('click', saveReturn);
    foot.appendChild(catalog);
    foot.appendChild(sourceLink(product.source_label, product.source_url));
    for (const extra of product.additional_sources || []) {
      if (extra && extra.url && extra.label) foot.appendChild(sourceLink(extra.label, extra.url));
    }
    card.appendChild(foot);
    return card;
  }

  function renderFilters() {
    for (const button of els.modeSwitch.querySelectorAll('[data-mode]')) {
      button.setAttribute('aria-pressed', String(button.dataset.mode === state.view));
    }
    const products = state.data.products || [];
    const buttons = [{ id: 'all', name: `全部 ${products.length}` }];
    if (state.view === 'theme') {
      for (const theme of state.data.themes || []) {
        const count = products.filter((item) => item.theme === theme.name).length;
        buttons.push({ id: theme.id, name: `${theme.name} ${count}` });
      }
    } else {
      for (const venue of state.data.venues || []) {
        const count = products.filter((item) => item.venue === venue.name).length;
        buttons.push({ id: venue.id, name: `${venue.name} ${count}` });
      }
    }
    els.filterRow.replaceChildren();
    for (const item of buttons) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.filter = item.id;
      button.setAttribute('aria-pressed', String(state.filter === item.id));
      button.textContent = item.name;
      els.filterRow.appendChild(button);
    }
  }

  function render() {
    if (!state.data) return;
    els.status.hidden = true;
    els.status.replaceChildren();
    renderFilters();
    const products = productsForView();
    const groups = groupedProducts(products);
    els.groups.replaceChildren();
    for (const group of groups) {
      const section = document.createElement('section');
      section.className = 'ces-group';
      section.dataset.group = group.id;
      const heading = document.createElement('h2');
      heading.textContent = group.name;
      section.appendChild(heading);
      const grid = document.createElement('div');
      grid.className = 'ces-grid';
      for (const product of group.items) grid.appendChild(renderCard(product));
      section.appendChild(grid);
      els.groups.appendChild(section);
    }
    els.note.textContent = state.data.meta?.note || '';
    els.live.textContent = `当前显示 ${products.length} 款产品`;
    if (state.scrollTo) {
      const target = document.getElementById(state.scrollTo);
      if (target) target.scrollIntoView({ block: 'start' });
      state.scrollTo = '';
    } else {
      restoreScroll();
    }
  }

  function showError() {
    els.groups.replaceChildren();
    els.filterRow.replaceChildren();
    els.status.hidden = false;
    els.status.replaceChildren();
    const message = document.createElement('p');
    message.textContent = '暂时无法加载 CES 推荐';
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'retry-btn';
    retry.textContent = '重试';
    retry.addEventListener('click', () => load());
    els.status.append(message, retry);
    els.live.textContent = '暂时无法加载 CES 推荐';
  }

  function indexCatalog(payload) {
    const map = new Map();
    for (const item of payload.products || []) {
      if (item && item.id && item.name) map.set(item.id, item.name);
    }
    const compact = payload.compact || {};
    for (const list of Object.values(compact)) {
      for (const item of list || []) {
        if (item && item.id && item.name) map.set(item.id, item.name);
      }
    }
    state.catalog = map;
  }

  async function load() {
    els.status.hidden = true;
    try {
      const [cesResp, catalogResp] = await Promise.all([
        fetch(DATA_URL, { cache: 'no-cache' }),
        fetch(CATALOG_URL, { cache: 'no-cache' }).catch(() => null),
      ]);
      if (!cesResp.ok) throw new Error(`HTTP ${cesResp.status}`);
      state.data = await cesResp.json();
      if (catalogResp && catalogResp.ok) {
        try {
          indexCatalog(await catalogResp.json());
        } catch (err) {
          state.catalog = new Map();
        }
      }
      readStateFromUrl();
      render();
    } catch (err) {
      showError();
    }
  }

  function closeMenu() {
    if (!els.menuToggle || !els.mobileNav) return;
    els.menuToggle.setAttribute('aria-expanded', 'false');
    els.mobileNav.classList.remove('is-open');
  }

  if (els.menuToggle && els.mobileNav) {
    els.menuToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const open = els.menuToggle.getAttribute('aria-expanded') === 'true';
      els.menuToggle.setAttribute('aria-expanded', String(!open));
      els.mobileNav.classList.toggle('is-open', !open);
    });
    els.mobileNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('click', (event) => {
      if (!event.target.closest('.site-header') && !event.target.closest('#site-nav')) closeMenu();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && els.menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        els.menuToggle.focus();
      }
    });
  }

  els.modeSwitch.addEventListener('click', (event) => {
    const button = event.target.closest('[data-mode]');
    if (!button || !state.data) return;
    const nextView = button.dataset.mode;
    if (nextView === state.view && state.filter === 'all') return;
    saveScroll();
    state.view = nextView;
    state.filter = 'all';
    applyUrl(state.view, state.filter, false);
    render();
  });

  els.filterRow.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button || !state.data) return;
    const nextFilter = button.dataset.filter;
    if (nextFilter === state.filter) return;
    saveScroll();
    state.filter = nextFilter;
    applyUrl(state.view, state.filter, false);
    render();
  });

  window.addEventListener('popstate', () => {
    if (!state.data) return;
    readStateFromUrl();
    render();
  });

  window.addEventListener('pageshow', () => {
    if (!state.data) return;
    readStateFromUrl();
    render();
  });

  window.addEventListener('pagehide', saveScroll);

  load();
})();
