(() => {
  'use strict';

  const DATA_URL = 'data/products.json';
  const CAT_TINTS = {
    '01-ipc': 'rgba(52, 91, 232, .14)',
    '02-ai-glasses': 'rgba(118, 92, 238, .15)',
    '03-toys-companion': 'rgba(244, 152, 94, .18)',
    '04-agent-hardware': 'rgba(42, 138, 128, .15)',
    '05-desktop-pet': 'rgba(232, 122, 150, .16)',
    '06-ai-earphone': 'rgba(72, 130, 230, .15)',
    '07-recorder': 'rgba(84, 114, 142, .16)',
    '08-smart-watch': 'rgba(54, 156, 108, .15)',
    '09-embodied': 'rgba(196, 118, 56, .16)',
    'archive': 'rgba(120, 128, 122, .14)',
  };

  const state = {
    data: null,
    cat: 'all', // 'all' | '01-ipc'..'09-embodied' | 'archive'
    q: '',
    status: 'all', // 'all' | 'onsale' | 'pre' | 'other'
    allView: 'timeline', // 'timeline' (newest-first flat) | 'grouped' (01..09)
    activeId: null,
    lastFocus: null,
  };

  const els = {
    stats: document.getElementById('hero-stats'),
    catStrip: document.getElementById('cat-strip'),
    searchInput: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear'),
    statusBar: document.getElementById('status-pills'),
    viewSwitch: document.getElementById('view-switch'),
    resultMeta: document.getElementById('result-meta'),
    catBanner: document.getElementById('cat-banner'),
    catalogRoot: document.getElementById('catalog-root'),
    compactRoot: document.getElementById('compact-root'),
    cesReturnWrap: document.getElementById('ces-return-wrap'),
    cesReturn: document.getElementById('ces-return'),
    drawerBackdrop: document.getElementById('drawer-backdrop'),
    drawerPanel: document.getElementById('drawer-panel'),
    drawerHeadMeta: document.getElementById('drawer-head-meta'),
    drawerBody: document.getElementById('drawer-body'),
    drawerFoot: document.getElementById('drawer-foot'),
    drawerClose: document.getElementById('drawer-close'),
    menuToggle: document.querySelector('[data-menu-toggle]'),
    mobileNav: document.getElementById('site-nav'),
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function catById(id) {
    return state.data.categories.find((c) => c.id === id) || null;
  }

  function allItems() {
    return [...state.data.products, ...state.data.archived];
  }

  function parseRoute() {
    const hash = decodeURIComponent(location.hash.replace(/^#/, '')).trim();
    const params = new URLSearchParams(location.search);
    const validCats = new Set(state.data.categories.map((c) => c.id));
    validCats.add('all');
    validCats.add('archive');

    const candidate = hash || params.get('cat') || 'all';
    state.cat = validCats.has(candidate) ? candidate : 'all';

    if (params.has('q') && !state.q) {
      state.q = params.get('q') || '';
      els.searchInput.value = state.q;
    }
  }

  function updateHash(catId) {
    const nextHash = catId === 'all' ? '' : `#${catId}`;
    const nextUrl = location.pathname + location.search + nextHash;
    const currentUrl = location.pathname + location.search + location.hash;
    if (currentUrl !== nextUrl) {
      history.replaceState(null, '', nextUrl);
    }
  }

  function renderStats() {
    const s = state.data.stats;
    const pad2 = (n) => String(n).padStart(2, '0');
    els.stats.innerHTML = `
      <span class="stat-pill"><strong>${s.active_total}</strong> 款在售前沿真机（${s.featured_products} 深度卡 + ${s.compact_products} 速查对照）</span>
      <span class="stat-pill"><strong>${pad2(s.categories)}</strong> 大核心赛道</span>
      <span class="stat-pill"><strong>${s.with_images}</strong> 张官方实拍缩略图</span>
      <span class="stat-pill"><strong>${pad2(s.archived_total)}</strong> 款停售 / 归档复盘</span>
    `;
  }

  function renderTabs() {
    const s = state.data.stats;
    const tabs = [];
    tabs.push(`
      <button type="button" class="cat-tab" role="tab" data-cat="all" aria-selected="${state.cat === 'all'}">
        <span>全部在售</span>
        <span class="cat-count">${s.active_total}</span>
      </button>
    `);
    for (const c of state.data.categories) {
      tabs.push(`
        <button type="button" class="cat-tab" role="tab" data-cat="${esc(c.id)}" aria-selected="${state.cat === c.id}">
          <span class="cat-num">${esc(c.num)}</span>
          <span>${esc(c.short)}</span>
          <span class="cat-count">${c.total_count}</span>
        </button>
      `);
    }
    tabs.push('<span class="cat-sep" aria-hidden="true"></span>');
    tabs.push(`
      <button type="button" class="cat-tab is-archive" role="tab" data-cat="archive" aria-selected="${state.cat === 'archive'}">
        <span>停售 / 归档复盘</span>
        <span class="cat-count">${s.archived_total}</span>
      </button>
    `);
    els.catStrip.innerHTML = tabs.join('');

    const activeBtn = els.catStrip.querySelector('[aria-selected="true"]');
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    }
  }

  function renderBanner() {
    if (state.cat === 'all') {
      els.catBanner.hidden = true;
      els.catBanner.innerHTML = '';
      document.title = 'AI 硬件商业产品图鉴 · Bringup 行业知识库';
      return;
    }

    if (state.cat === 'archive') {
      els.catBanner.hidden = false;
      els.catBanner.className = 'cat-banner is-archive';
      els.catBanner.innerHTML = `
        <div>
          <div class="cat-banner-kicker">ARCHIVE · 停售 / 断服与老世代复盘档案</div>
          <h2>为什么保留这些已退场或换代的产品？</h2>
          <p>收录已停售断服的行业警世案例（如 Humane AI Pin、Jibo、Moxie）以及已迭代至新一代的老款代表机型。它们帮助团队复盘硬件订阅失灵、云端断服与产品定位偏差。</p>
          <div class="cat-doc-links">
            <a class="doc-chip" href="https://github.com/smile-xuc/Bringup/blob/master/awesome/commercial-products/archive/README.md" target="_blank" rel="noopener">GitHub 归档文档 ↗</a>
          </div>
        </div>
      `;
      document.title = '停售与老世代归档 · Bringup AI 硬件产品图鉴';
      return;
    }

    const cat = catById(state.cat);
    if (!cat) {
      els.catBanner.hidden = true;
      return;
    }
    document.title = `${cat.name} · Bringup AI 硬件产品图鉴`;
    els.catBanner.hidden = false;
    els.catBanner.className = 'cat-banner';
    els.catBanner.innerHTML = `
      <div>
        <div class="cat-banner-kicker">
          <span class="cat-banner-icon" aria-hidden="true"><svg class="icon"><use href="#icon-${esc(cat.icon)}"/></svg></span>
          <span>赛道 ${esc(cat.num)} · ${cat.count} 篇深度卡${cat.compact_count ? ` + ${cat.compact_count} 款速查对照` : ''}</span>
        </div>
        <h2>${esc(cat.name)} — ${esc(cat.tagline)}</h2>
        <p>${esc(cat.intro)}</p>
        <div class="cat-doc-links">
          <a class="doc-chip" href="${esc(cat.docs_commercial)}" target="_blank" rel="noopener">GitHub 完整拆解 ↗</a>
          <a class="doc-chip" href="${esc(cat.docs_business)}" target="_blank" rel="noopener">商业判断 01-business ↗</a>
          <a class="doc-chip" href="${esc(cat.docs_solution)}" target="_blank" rel="noopener">技术方案 02-solution ↗</a>
          <a class="doc-chip" href="${esc(cat.docs_cost)}" target="_blank" rel="noopener">成本算账 03-cost ↗</a>
        </div>
      </div>
      <div class="cat-try-box">
        <small>看完真实在售产品后，想亲手试跑这个品类的样本回放或成本账本？</small>
        <a class="try-btn" href="${esc(cat.app_url)}">进入体验中心控制台 <span aria-hidden="true">↗</span></a>
      </div>
    `;
  }

  function matchesFilters(item) {
    if (state.cat !== 'archive' && state.status !== 'all') {
      if (state.status === 'onsale' && item.status_kind !== 'onsale') return false;
      if (state.status === 'pre' && !['preorder', 'crowdfund'].includes(item.status_kind)) return false;
      if (state.status === 'other' && ['onsale', 'preorder', 'crowdfund'].includes(item.status_kind)) return false;
    }
    if (state.q) {
      const needle = state.q.toLowerCase();
      const hay = [
        item.name,
        item.brand,
        item.price_headline,
        item.form_short,
        item.ai_short,
        item.model_stack,
        item.target_market,
        item.business_model,
        ...(item.tags || []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(needle);
    }
    return true;
  }

  function blueprintHtml(item, showCatBadge) {
    const cat = catById(item.category);
    const icon = cat ? cat.icon : 'chip';
    const num = cat ? cat.num : 'AR';
    const tint = CAT_TINTS[item.category] || CAT_TINTS.archive;
    const brandText = item.brand || (cat ? cat.short : 'ARCHIVE');
    return `
      <div class="p-blueprint" style="--bp-tint:${tint}">
        <div class="p-bp-top">
          ${showCatBadge ? '' : `<span class="p-bp-code">SPEC · ${esc(num)}</span>`}
        </div>
        <div class="p-bp-center">
          <div class="p-bp-icon" aria-hidden="true"><svg class="icon"><use href="#icon-${esc(icon)}"/></svg></div>
          <div class="p-bp-title">
            <span class="p-bp-brand">${esc(brandText)}</span>
            <span class="p-bp-name">${esc(item.name)}</span>
          </div>
        </div>
        <div class="p-bp-foot">
          <span>${esc(item.release_label ? '发布 ' + item.release_label : (item.verified_date ? '核验 ' + item.verified_date : '公开信源拆解'))}</span>
          <span>DETAIL ↗</span>
        </div>
      </div>
    `;
  }

  function resolveImageStyle(item) {
    if (!item.image) return 'none';
    if (item.image_style) return item.image_style;
    const w = item.image_w || 0;
    const h = item.image_h || 0;
    if (w && h && w / h >= 1.25 && w / h <= 2.25) return 'editorial-cover';
    return 'editorial-contain';
  }

  function renderProductVisual(item, showCatBadge, isDrawer) {
    if (!item.image) return blueprintHtml(item, showCatBadge);
    const style = resolveImageStyle(item);
    const imgTag = `<img src="${esc(item.image)}" alt="${esc(item.name)} 产品参考图" width="${item.image_w || 640}" height="${item.image_h || 400}"${isDrawer ? '' : ' loading="lazy" decoding="async"'} data-fallback-id="${esc(item.id)}">`;
    if (style === 'studio-alpha' || style === 'studio-white') {
      return imgTag;
    }
    const frameBg = item.image_bg ? ` style="--frame-bg:${esc(item.image_bg)}"` : '';
    return `<div class="p-frame p-frame-${esc(style)}"${frameBg}>${imgTag}</div>`;
  }

  function renderCard(item, showCatBadge) {
    const cat = catById(item.category);
    const imgStyle = resolveImageStyle(item);
    const mediaClass = item.image ? `p-media is-${imgStyle}` : 'p-media';
    const imgMarkup = renderProductVisual(item, showCatBadge, false);

    const tagsHtml = (item.tags || [])
      .slice(0, 3)
      .map((t) => `<span class="p-tag">${esc(t)}</span>`)
      .join('');

    const officialLink = item.official_url
      ? `<a href="${esc(item.official_url)}" target="_blank" rel="noopener">官网 ↗</a>`
      : '';

    return `
      <article class="p-card" data-product-id="${esc(item.id)}">
        <div class="${mediaClass}" data-open-drawer="${esc(item.id)}" role="button" tabindex="-1" aria-label="查看 ${esc(item.name)} 完整拆解">
          ${imgMarkup}
          <div class="p-badges">
            ${showCatBadge && cat ? `<span class="p-cat-badge">${esc(cat.num)} ${esc(cat.short)}</span>` : ''}
            <span class="status-badge status-${esc(item.status_kind)}">${esc(item.status_label)}</span>
          </div>
        </div>
        <div class="p-body">
          <div class="p-head">
            <div class="p-meta-row">
              <span class="p-brand">${esc(item.brand || (cat ? cat.name : '归档产品'))}</span>
              ${item.release_label ? `<span class="p-release">发布 ${esc(item.release_label)}</span>` : ''}
            </div>
            <button type="button" class="p-title-btn" data-open-drawer="${esc(item.id)}">${esc(item.name)}</button>
          </div>
          <div class="p-price">
            <span class="p-price-label">参考售价</span>
            <span class="p-price-val">${esc(item.price_headline)}</span>
          </div>
          <div class="p-specs">
            <div class="p-spec-row">
              <strong>硬件形态 / 规格</strong>
              <span>${esc(item.form_short || '详见完整拆解卡片')}</span>
            </div>
            <div class="p-spec-row">
              <strong>核心 AI 卖点</strong>
              <span>${esc(item.ai_short || '详见完整拆解卡片')}</span>
            </div>
          </div>
          ${tagsHtml ? `<div class="p-tags">${tagsHtml}</div>` : ''}
          <div class="p-foot">
            <button type="button" class="p-detail-btn" data-open-drawer="${esc(item.id)}">完整拆解 →</button>
            <div class="p-links">
              <a href="${esc(item.github_url)}" target="_blank" rel="noopener">GitHub ↗</a>
              ${officialLink}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderCompactSection(catIds) {
    const items = [];
    for (const cid of catIds) {
      const list = state.data.compact[cid] || [];
      for (const it of list) {
        if (state.q) {
          const hay = `${it.name} ${it.brand} ${it.price} ${it.highlights} ${it.status}`.toLowerCase();
          if (!hay.includes(state.q.toLowerCase())) continue;
        }
        items.push(it);
      }
    }
    if (!items.length) {
      els.compactRoot.hidden = true;
      els.compactRoot.innerHTML = '';
      return 0;
    }
    els.compactRoot.hidden = false;
    els.compactRoot.innerHTML = `
      <div class="compact-wrap">
        <div class="compact-head">
          <h3>品类速查对照（更多在售机型 · ${items.length} 款）</h3>
          <p>与仓库品类文档中的横向速查表保持同步，便于快速比对形态、参考价与定位</p>
        </div>
        <div class="compact-grid">
          ${items
            .map((it) => {
              const cat = catById(it.category);
              return `
                <article class="compact-item">
                  <div class="compact-top">
                    <strong>${esc(it.name)}</strong>
                    <span>${esc(it.price || '价格见官网')}</span>
                  </div>
                  <p>${esc(it.highlights || '详见 GitHub 速查表')}</p>
                  <div class="compact-foot">
                    <span>${esc(it.brand || (cat ? cat.short : ''))}${it.status ? ' · ' + esc(it.status) : ''}</span>
                    <a href="${esc(it.github_url)}" target="_blank" rel="noopener">GitHub 速查表 ↗</a>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
    return items.length;
  }

  function sortNewestFirst(list) {
    return [...list].sort((a, b) => {
      const da = a.release_date || '0000-00-00';
      const db = b.release_date || '0000-00-00';
      if (db !== da) return db.localeCompare(da);
      return (b.verified_date || '').localeCompare(a.verified_date || '');
    });
  }

  function renderCatalog() {
    els.statusBar.hidden = state.cat === 'archive';
    if (els.viewSwitch) els.viewSwitch.hidden = state.cat !== 'all' || Boolean(state.q) || state.status !== 'all';
    els.searchClear.hidden = !state.q;

    let pool = [];
    let compactCats = [];
    if (state.cat === 'archive') {
      pool = state.data.archived;
    } else if (state.cat === 'all') {
      pool = state.data.products;
      compactCats = state.data.categories.map((c) => c.id);
    } else {
      pool = state.data.products.filter((p) => p.category === state.cat);
      compactCats = [state.cat];
    }

    const filtered = sortNewestFirst(pool.filter(matchesFilters));
    const compactShown = state.cat === 'archive' ? 0 : renderCompactSection(compactCats);

    const catLabel =
      state.cat === 'all'
        ? '全部在售 · 按发布时间倒序'
        : state.cat === 'archive'
          ? '停售 / 归档 · 按发布时间倒序'
          : `${(catById(state.cat) || {}).name || state.cat} · 按发布时间倒序`;

    const totalShown = filtered.length + (state.status === 'all' ? compactShown : 0);
    if (state.status !== 'all') {
      els.compactRoot.hidden = true;
    }

    els.resultMeta.textContent =
      compactShown && state.status === 'all'
        ? `显示 ${filtered.length} 篇深度卡 + ${compactShown} 款速查 · ${catLabel}`
        : `显示 ${filtered.length} 款 · ${catLabel}`;

    if (!filtered.length && !(compactShown && state.status === 'all')) {
      els.catalogRoot.innerHTML = `
        <div class="empty-state">
          <h3>没有找到匹配的产品</h3>
          <p>当前筛选条件下暂无结果，可以清空搜索词或切换回全部状态。</p>
          <button type="button" class="empty-reset" id="reset-filters">重置筛选条件</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-filters');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.q = '';
          state.status = 'all';
          els.searchInput.value = '';
          syncStatusButtons();
          renderCatalog();
        });
      }
      return;
    }

    if (state.cat === 'archive') {
      const disc = filtered.filter((p) => p.archive_group === 'discontinued');
      const legacy = filtered.filter((p) => p.archive_group !== 'discontinued');
      const blocks = [];
      if (disc.length) {
        blocks.push(`
          <div class="group-heading">
            <h3>已停售 / 断服复盘</h3>
            <span>${disc.length} 款 · 按发布时间倒序</span>
          </div>
          <div class="product-grid">${disc.map((p) => renderCard(p, false)).join('')}</div>
        `);
      }
      if (legacy.length) {
        blocks.push(`
          <div class="group-heading">
            <h3>老世代 / 早期架构归档</h3>
            <span>${legacy.length} 款 · 按发布时间倒序</span>
          </div>
          <div class="product-grid">${legacy.map((p) => renderCard(p, false)).join('')}</div>
        `);
      }
      els.catalogRoot.innerHTML = blocks.join('');
    } else if (state.cat === 'all' && !state.q && state.status === 'all' && state.allView === 'grouped') {
      // Optional grouped view (each category internally sorted newest-first)
      const blocks = [];
      for (const c of state.data.categories) {
        const items = filtered.filter((p) => p.category === c.id);
        if (!items.length) continue;
        blocks.push(`
          <div class="group-heading">
            <h3>${esc(c.num)} · ${esc(c.name)}</h3>
            <span>${items.length} 篇深度卡${c.compact_count ? ` + ${c.compact_count} 款速查` : ''} · <a href="#${esc(c.id)}" data-jump-cat="${esc(c.id)}" style="color:var(--blue)">只看本品类 →</a></span>
          </div>
          <div class="product-grid">${items.map((p) => renderCard(p, false)).join('')}</div>
        `);
      }
      els.catalogRoot.innerHTML = blocks.join('');
    } else {
      const showCatBadge = state.cat === 'all';
      els.catalogRoot.innerHTML = `
        <div class="product-grid">${filtered.map((p) => renderCard(p, showCatBadge)).join('')}</div>
      `;
    }

    // Bind graceful image fallbacks
    els.catalogRoot.querySelectorAll('img[data-fallback-id]').forEach((img) => {
      img.addEventListener(
        'error',
        () => {
          const item = allItems().find((x) => x.id === img.dataset.fallbackId);
          if (!item || !img.parentElement) return;
          img.parentElement.className = 'p-media';
          img.replaceWith(htmlToNode(blueprintHtml(item)));
        },
        { once: true }
      );
    });
  }

  function htmlToNode(html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = html.trim();
    return tpl.content.firstElementChild;
  }

  function openDrawer(productId) {
    const item = allItems().find((p) => p.id === productId);
    if (!item) return;

    state.activeId = productId;
    state.lastFocus = document.activeElement;
    const cat = catById(item.category);

    els.drawerHeadMeta.innerHTML = `
      <span class="status-badge status-${esc(item.status_kind)}" style="margin-left:0">${esc(item.status_label)}</span>
      ${cat ? `<span class="p-cat-badge" style="box-shadow:none;border:1px solid var(--line)">${esc(cat.num)} ${esc(cat.name)}</span>` : '<span class="p-cat-badge" style="box-shadow:none;border:1px solid var(--line)">归档复盘</span>'}
    `;

    const heroStyle = resolveImageStyle(item);
    const heroHtml = item.image
      ? `<div class="drawer-hero-img is-${esc(heroStyle)}">${renderProductVisual(item, false, true)}</div>`
      : '';

    const pricingHtml = (item.pricing_details || []).length
      ? `<ul class="drawer-list">${item.pricing_details.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`
      : `<p>${esc(item.price_headline)}</p>`;

    const highlightsHtml = (item.highlights || []).length
      ? `
        <div class="drawer-section">
          <h4>核心差异化与亮点</h4>
          <ol class="drawer-list">${item.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ol>
        </div>
      `
      : '';

    const sourcesHtml = (item.sources || []).length
      ? `
        <div class="drawer-section">
          <h4>公开参考信源（与 GitHub 文档同步）</h4>
          <div class="drawer-sources">
            ${item.sources
              .map((s) => `<a class="source-link" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`)
              .join('')}
          </div>
        </div>
      `
      : '';

    els.drawerBody.innerHTML = `
      ${heroHtml}
      <div class="drawer-title-block">
        <h2>${esc(item.name)}</h2>
        <div class="drawer-brand-row">
          ${item.brand ? `<span>品牌：${esc(item.brand)}</span>` : ''}
          ${item.release_detail ? `<span>· 发布：${esc(item.release_detail)}</span>` : ''}
          ${item.verified_date ? `<span>· 核验：${esc(item.verified_date)}</span>` : ''}
        </div>
      </div>

      <div class="drawer-section">
        <h4>定价与订阅明细</h4>
        ${pricingHtml}
      </div>

      <div class="drawer-section">
        <h4>硬件形态与核心规格</h4>
        <p>${esc(item.form_full || '暂无详细硬件规格记录')}</p>
      </div>

      <div class="drawer-section">
        <h4>AI 功能与体验亮点</h4>
        <p>${esc(item.ai_full || '暂无详细 AI 功能记录')}</p>
      </div>

      <div class="drawer-grid-2">
        <div class="drawer-section">
          <h4>底层模型栈</h4>
          <p>${esc(item.model_stack || '待公开 / 见官方文档')}</p>
        </div>
        <div class="drawer-section">
          <h4>商业模式</h4>
          <p>${esc(item.business_model || '待核实')}</p>
        </div>
      </div>

      ${item.target_market ? `<div class="drawer-section"><h4>目标人群与市场</h4><p>${esc(item.target_market)}</p></div>` : ''}
      ${highlightsHtml}
      ${item.public_data ? `<div class="drawer-section"><h4>公开市场 / 销量数据</h4><p>${esc(item.public_data)}</p></div>` : ''}
      ${item.risk ? `<div class="drawer-risk"><strong>风险与观察提示</strong>${esc(item.risk)}</div>` : ''}
      ${sourcesHtml}
    `;

    els.drawerFoot.innerHTML = `
      <a class="drawer-cta drawer-cta-primary" href="${esc(item.github_url)}" target="_blank" rel="noopener">在 GitHub 查看原卡片 ↗</a>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${item.official_url ? `<a class="drawer-cta drawer-cta-secondary" href="${esc(item.official_url)}" target="_blank" rel="noopener">产品官网 ↗</a>` : ''}
        ${cat ? `<a class="drawer-cta drawer-cta-secondary" href="${esc(cat.app_url)}">去体验中心 ↗</a>` : ''}
      </div>
    `;

    els.drawerBackdrop.hidden = false;
    requestAnimationFrame(() => {
      els.drawerBackdrop.classList.add('is-open');
      document.body.classList.add('drawer-open');
      els.drawerClose.focus();
    });
  }

  function closeDrawer() {
    if (!state.activeId) return;
    state.activeId = null;
    els.drawerBackdrop.classList.remove('is-open');
    document.body.classList.remove('drawer-open');
    setTimeout(() => {
      if (!state.activeId) els.drawerBackdrop.hidden = true;
    }, 200);
    if (state.lastFocus && typeof state.lastFocus.focus === 'function') {
      state.lastFocus.focus();
    }
  }

  function selectCategory(catId, scrollTop = true) {
    state.cat = catId;
    updateHash(catId);
    renderTabs();
    renderBanner();
    renderCatalog();
    if (scrollTop) {
      const dockTop = document.querySelector('.filter-dock').offsetTop - 76;
      if (window.scrollY > dockTop) {
        window.scrollTo({ top: Math.max(0, dockTop), behavior: 'smooth' });
      }
    }
  }

  function syncStatusButtons() {
    els.statusBar.querySelectorAll('.status-pill').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.status === state.status));
    });
  }

  function bindEvents() {
    els.catStrip.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      selectCategory(btn.dataset.cat);
    });

    els.searchInput.addEventListener('input', () => {
      state.q = els.searchInput.value.trim();
      renderCatalog();
    });

    els.searchClear.addEventListener('click', () => {
      state.q = '';
      els.searchInput.value = '';
      els.searchInput.focus();
      renderCatalog();
    });

    els.statusBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-status]');
      if (!btn) return;
      state.status = btn.dataset.status;
      syncStatusButtons();
      renderCatalog();
    });

    if (els.viewSwitch) {
      els.viewSwitch.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-view]');
        if (!btn) return;
        state.allView = btn.dataset.view;
        els.viewSwitch.querySelectorAll('.view-pill').forEach((p) => {
          p.setAttribute('aria-pressed', String(p.dataset.view === state.allView));
        });
        renderCatalog();
      });
    }

    els.catalogRoot.addEventListener('click', (e) => {
      const jump = e.target.closest('[data-jump-cat]');
      if (jump) {
        e.preventDefault();
        selectCategory(jump.dataset.jumpCat);
        return;
      }
      const trigger = e.target.closest('[data-open-drawer]');
      if (trigger) {
        openDrawer(trigger.dataset.openDrawer);
      }
    });

    els.drawerClose.addEventListener('click', closeDrawer);
    els.drawerBackdrop.addEventListener('click', (e) => {
      if (e.target === els.drawerBackdrop) closeDrawer();
    });
    const closeMenu = () => {
      if (!els.menuToggle || !els.mobileNav) return;
      els.menuToggle.setAttribute('aria-expanded', 'false');
      els.mobileNav.classList.remove('is-open');
    };
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (state.activeId) {
        closeDrawer();
        return;
      }
      if (els.menuToggle && els.menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        els.menuToggle.focus();
      }
    });

    window.addEventListener('hashchange', () => {
      parseRoute();
      renderTabs();
      renderBanner();
      renderCatalog();
    });

    if (els.menuToggle && els.mobileNav) {
      els.menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = els.menuToggle.getAttribute('aria-expanded') === 'true';
        els.menuToggle.setAttribute('aria-expanded', String(!open));
        els.mobileNav.classList.toggle('is-open', !open);
      });
      els.mobileNav.addEventListener('click', (e) => {
        if (e.target.closest('a')) closeMenu();
      });
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.site-header') && !e.target.closest('#site-nav')) closeMenu();
      });
    }
  }

  function safeCesReturn(value) {
    if (typeof value !== 'string') return '';
    const trimmed = value.trim();
    if (!trimmed.startsWith('ces-2027.html')) return '';
    if (trimmed.includes('://') || trimmed.startsWith('//') || trimmed.includes('\\')) return '';
    return trimmed;
  }

  function setupCesReturn() {
    const params = new URLSearchParams(location.search);
    if (params.get('from') === 'ces2027') {
      try { sessionStorage.setItem('bringup-ces-visit', '1'); } catch (err) { /* ignore */ }
    }
    let show = params.get('from') === 'ces2027';
    try { show = show || sessionStorage.getItem('bringup-ces-visit') === '1'; } catch (err) { /* ignore */ }
    if (!show || !els.cesReturnWrap || !els.cesReturn) return;
    let href = 'ces-2027.html';
    try {
      href = safeCesReturn(sessionStorage.getItem('bringup-ces-return')) || href;
    } catch (err) { /* ignore */ }
    els.cesReturn.href = href;
    els.cesReturnWrap.hidden = false;
    els.cesReturn.addEventListener('click', () => {
      try { sessionStorage.removeItem('bringup-ces-visit'); } catch (err) { /* ignore */ }
    });
  }

  async function init() {
    bindEvents();
    setupCesReturn();
    try {
      const resp = await fetch(DATA_URL, { cache: 'no-cache' });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      state.data = await resp.json();
      parseRoute();
      renderStats();
      renderTabs();
      renderBanner();
      renderCatalog();
    } catch (err) {
      els.catalogRoot.innerHTML = `
        <div class="empty-state">
          <h3>无法加载产品数据</h3>
          <p>请通过本地 HTTP 服务访问，或前往 <a href="https://github.com/smile-xuc/Bringup/tree/master/awesome/commercial-products" style="color:var(--blue);text-decoration:underline">GitHub 商业产品目录 ↗</a> 直接查阅。</p>
        </div>
      `;
    }
  }

  init();
})();
