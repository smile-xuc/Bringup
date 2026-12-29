(() => {
  'use strict';

  const els = {
    introLead: document.getElementById('intro-lead'),
    introBody: document.getElementById('intro-body'),
    updated: document.getElementById('meta-updated'),
    count: document.getElementById('meta-count'),
    verified: document.getElementById('meta-verified'),
    obsGrid: document.getElementById('obs-grid'),
    routeStrip: document.getElementById('route-strip'),
    routeBanner: document.getElementById('route-banner'),
    search: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear'),
    sortPills: document.getElementById('sort-pills'),
    resultMeta: document.getElementById('result-meta'),
    tbody: document.getElementById('fund-tbody'),
    cards: document.getElementById('fund-cards'),
    tableWrap: document.getElementById('table-wrap'),
    amountBasis: document.getElementById('amount-basis'),
    metaNote: document.getElementById('meta-note'),
    coverage: document.getElementById('meta-coverage'),
    candList: document.getElementById('cand-list'),
    menuToggle: document.querySelector('[data-menu-toggle]'),
    mobileNav: document.getElementById('site-nav'),
  };

  const state = {
    data: null,
    route: 'all',
    sort: 'desc',
    query: '',
  };

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function routeMap() {
    const m = new Map();
    for (const r of state.data?.routes || []) m.set(r.id, r);
    return m;
  }

  function investorsText(list) {
    if (!Array.isArray(list) || !list.length) return '未披露';
    return list.join('、');
  }

  function sourceLinks(sources) {
    return (sources || []).map((s) =>
      `<a class="src-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a>`
    ).join('');
  }

  function readHashRoute() {
    const raw = (location.hash || '').replace(/^#/, '').trim();
    if (!raw) return 'all';
    return (state.data?.routes || []).some((r) => r.id === raw) ? raw : 'all';
  }

  function renderHero() {
    const { intro, meta, companies } = state.data;
    els.introLead.textContent = intro.lead;
    els.introBody.textContent = intro.body;
    els.updated.textContent = meta.updated;
    els.count.textContent = String(companies.length);
    els.verified.textContent = meta.verifiedAt;
    els.amountBasis.textContent = meta.amountBasis || '';
    els.metaNote.textContent = meta.note || '';
    const bits = [];
    if (meta.coverage) bits.push(meta.coverage);
    if (meta.updateCadence) bits.push(`更新节奏：${meta.updateCadence}`);
    els.coverage.textContent = bits.join('。') + (bits.length ? '。' : '');
  }

  function renderObservations() {
    els.obsGrid.innerHTML = (state.data.observations || []).map((item) => {
      const note = item.note ? `<p class="obs-note">${esc(item.note)}</p>` : '';
      return `
        <article class="obs-card">
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.text)}</p>
          ${note}
          <div class="obs-sources">${sourceLinks(item.sources)}</div>
        </article>`;
    }).join('');
  }

  function renderRouteTabs() {
    const items = state.data.companies;
    const counts = new Map();
    for (const c of items) counts.set(c.route, (counts.get(c.route) || 0) + 1);
    const tabs = [
      { id: 'all', name: '全部', count: items.length },
      ...state.data.routes.map((r) => ({ id: r.id, name: r.short || r.name, count: counts.get(r.id) || 0 })),
    ];
    els.routeStrip.innerHTML = tabs.map((t) => {
      const selected = state.route === t.id;
      return `<button type="button" class="route-tab" role="tab" data-route="${esc(t.id)}" aria-selected="${selected}">${esc(t.name)}<span class="tab-count">${t.count}</span></button>`;
    }).join('');
  }

  function renderBanner(map) {
    if (state.route === 'all') {
      els.routeBanner.hidden = true;
      els.routeBanner.innerHTML = '';
      return;
    }
    const r = map.get(state.route);
    if (!r) {
      els.routeBanner.hidden = true;
      return;
    }
    els.routeBanner.innerHTML = `<p><strong>${esc(r.name)}</strong>${esc(r.desc || '')}</p>`;
    els.routeBanner.hidden = false;
  }

  function haystack(company, map) {
    const latest = company.latest || {};
    return [
      company.name, company.nameEn, company.positioning, company.hq, company.tech,
      company.products, company.progress, company.meaning, company.notes,
      map.get(company.route)?.name, map.get(company.route)?.short,
      latest.round, latest.amount, latest.status, latest.date,
      ...(latest.investors || []),
    ].join(' ').toLowerCase();
  }

  function filterAndSort(map) {
    const q = state.query.trim().toLowerCase();
    const list = state.data.companies.filter((c) => {
      if (state.route !== 'all' && c.route !== state.route) return false;
      if (q && !haystack(c, map).includes(q)) return false;
      return true;
    });
    list.sort((a, b) => {
      const da = a.latest?.date || '';
      const db = b.latest?.date || '';
      if (da !== db) return state.sort === 'asc' ? da.localeCompare(db) : db.localeCompare(da);
      return a.name.localeCompare(b.name, 'zh-CN');
    });
    return list;
  }

  function productProgress(company) {
    return [company.tech, company.products, company.progress].filter(Boolean).join(' ');
  }

  function renderTable(items, map) {
    els.tbody.innerHTML = items.map((c) => {
      const latest = c.latest || {};
      const note = c.notes ? `<span class="co-note">${esc(c.notes)}</span>` : '';
      const dateNote = latest.dateNote ? `<span class="date-note">${esc(latest.dateNote)}</span>` : '';
      return `
        <tr data-company-id="${esc(c.id)}">
          <td><span class="co-name">${esc(c.name)}</span><span class="co-pos">${esc(c.positioning)}</span></td>
          <td>${esc(map.get(c.route)?.short || c.route)}</td>
          <td>${esc(latest.date)}${dateNote}</td>
          <td>${esc(latest.round)}<span class="date-note">${esc(latest.status)}</span></td>
          <td>${esc(latest.amount)}</td>
          <td>${esc(investorsText(latest.investors))}</td>
          <td>${esc(productProgress(c))}${note}</td>
          <td>${esc(c.meaning)}</td>
          <td><div class="src-list">${sourceLinks(c.sources)}</div></td>
        </tr>`;
    }).join('');
  }

  function renderCards(items, map) {
    els.cards.innerHTML = items.map((c) => {
      const latest = c.latest || {};
      const note = c.notes ? `<div><dt>口径说明</dt><dd>${esc(c.notes)}</dd></div>` : '';
      const dateNote = latest.dateNote ? `（${esc(latest.dateNote)}）` : '';
      return `
        <article class="fund-card" data-company-id="${esc(c.id)}">
          <h3>${esc(c.name)}</h3>
          <p class="co-pos">${esc(c.positioning)}</p>
          <dl>
            <div><dt>路线</dt><dd>${esc(map.get(c.route)?.short || c.route)}</dd></div>
            <div><dt>最新披露日期</dt><dd>${esc(latest.date)}${dateNote}</dd></div>
            <div><dt>轮次 / 上市状态</dt><dd>${esc(latest.round)} · ${esc(latest.status)}</dd></div>
            <div><dt>披露金额</dt><dd>${esc(latest.amount)}</dd></div>
            <div><dt>主要投资方</dt><dd>${esc(investorsText(latest.investors))}</dd></div>
            <div><dt>芯片路线与产品进展</dt><dd>${esc(productProgress(c))}</dd></div>
            <div><dt>对行业意味着什么</dt><dd>${esc(c.meaning)}</dd></div>
            ${note}
            <div><dt>来源</dt><dd class="src-list">${sourceLinks(c.sources)}</dd></div>
          </dl>
        </article>`;
    }).join('');
  }

  function renderCandidates(map) {
    const list = state.data.candidates || [];
    els.candList.innerHTML = list.map((item) => `
      <li>
        <strong>${esc(item.name)} · ${esc(map.get(item.route)?.short || item.route)}</strong>
        <span>${esc(item.summary)}</span>
        <a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">查看来源 ↗</a>
      </li>`).join('');
  }

  function renderEmpty() {
    const html = `
      <div class="empty-state">
        <h3>没有找到匹配的公司</h3>
        <p>试试更换关键词，或清空筛选条件。</p>
        <button type="button" class="empty-reset" id="empty-reset">查看全部公司</button>
      </div>`;
    els.tableWrap.hidden = true;
    els.cards.classList.add('is-empty');
    els.cards.innerHTML = html;
    document.getElementById('empty-reset')?.addEventListener('click', resetFilters);
  }

  function render() {
    if (!state.data) return;
    const map = routeMap();
    renderRouteTabs();
    renderBanner(map);
    els.searchClear.hidden = !state.query;
    for (const btn of els.sortPills.querySelectorAll('[data-sort]')) {
      btn.setAttribute('aria-pressed', String(btn.dataset.sort === state.sort));
    }
    const items = filterAndSort(map);
    els.resultMeta.textContent = `显示 ${items.length} / ${state.data.companies.length} 家`;
    if (!items.length) {
      els.tbody.innerHTML = '';
      renderEmpty();
      return;
    }
    els.tableWrap.hidden = false;
    els.cards.classList.remove('is-empty');
    renderTable(items, map);
    renderCards(items, map);
  }

  function resetFilters() {
    state.route = 'all';
    state.query = '';
    els.search.value = '';
    if (location.hash) history.replaceState(null, '', location.pathname);
    render();
  }

  els.routeStrip.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-route]');
    if (!tab) return;
    state.route = tab.dataset.route;
    if (state.route === 'all') {
      if (location.hash) history.replaceState(null, '', location.pathname);
    } else {
      history.replaceState(null, '', `#${state.route}`);
    }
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

  window.addEventListener('hashchange', () => {
    if (!state.data) return;
    state.route = readHashRoute();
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

  fetch('data/china-ai-chip-funding.json', { cache: 'no-cache' })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((json) => {
      state.data = json;
      state.route = readHashRoute();
      renderHero();
      renderObservations();
      renderCandidates(routeMap());
      render();
    })
    .catch(() => {
      els.resultMeta.textContent = '融资数据加载失败';
      els.cards.innerHTML = '<div class="empty-state"><h3>暂时无法加载融资数据</h3><p>请刷新页面，或前往 <a href="https://github.com/smile-xuc/Bringup/blob/master/docs/data/china-ai-chip-funding.json">GitHub 数据 ↗</a> 查看。</p></div>';
    });
})();
