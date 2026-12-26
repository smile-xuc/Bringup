import { PROJECTS, POSITION, REVIEW_DATE, hardwareEstimate, hardwareTrace } from '../projects.js';
import { copyText, html, icon, mountPage, mount, fmtYuan } from '../ui.js';
import { renderOutcome } from '../experience.js';

const money = (values) => fmtYuan(values).replace(/\.0(?=[–-]|$)/g, '');
const badge = () => html`<span class="chip ${POSITION.design.cls}" data-reference-design>${POSITION.design.label}</span>`;
const positioning = (p) => html`<dl class="kv" data-hardware-positioning>
  <dt>上游开源基础</dt><dd data-upstream-basis>${p.assessment.upstream}</dd>
  <dt>许可与适用边界</dt><dd data-integration-boundary>${p.assessment.combination}</dd>
  <dt>本仓交付与验证</dt><dd data-delivery-evidence>${p.assessment.delivery}</dd>
</dl>`;

function tutorialCard(p) {
  const bomRange = money(hardwareEstimate(p).bom);
  return html`<article class="tutorial-card ${p.featured ? 'is-featured' : ''}" data-project-card data-project-id="${p.id}">
    <div class="tutorial-card-head">
      <div class="chips">
        ${p.tag ? html`<span class="chip ${p.featured ? 'ok' : 'accent'}">${p.tag}</span>` : ''}
        ${badge()}
        ${p.difficulty ? html`<span class="chip">${p.difficulty}</span>` : ''}
        ${p.duration ? html`<span class="chip">${p.duration}</span>` : ''}
      </div>
    </div>
    <h3><a href="#/hardware/${p.id}">${p.title}</a></h3>
    <p class="tutorial-summary">${p.summary}</p>
    <div class="tutorial-meta-row">
      ${p.chip ? html`<span class="chip stat">${p.chip}</span>` : ''}
      <span class="chip">${p.tutorialSteps?.length || p.build.length} 步动手流程</span>
    </div>
    ${p.stepSummary ? html`<div class="tutorial-steps-mini"><strong>路线：</strong><span>${p.stepSummary}</span></div>` : ''}
    <div class="tutorial-card-foot">
      <span class="tutorial-bom">${bomRange}<small>/ 台 BOM</small></span>
      <a class="tutorial-cta" href="#/hardware/${p.id}">打开组装教程 ${icon('arrow')}</a>
    </div>
    <details class="tutorial-compliance">
      <summary>上游依据、许可与验证边界</summary>
      ${positioning(p)}
      <p class="small">软件/硬件许可：${p.license}</p>
    </details>
  </article>`;
}

export function renderHardware(view, reg, id) {
  document.title = '硬件动手组装教程 · Bringup';
  const project = PROJECTS.find((p) => p.id === id);
  if (id && !project) {
    mountPage(view, html`<h1>没有这个硬件教程</h1><a href="#/hardware">返回全部硬件教程</a>`);
    return;
  }
  if (!project) {
    mountPage(view, html`
      <header class="home-hero">
        <div class="home-hero-top">
          <p class="kicker"><span>HARDWARE TUTORIALS</span> · 分步组装指南</p>
          <span class="chip">资料核对：${REVIEW_DATE}</span>
        </div>
        <h1><span class="h-a">跟着一步步做，</span><span class="h-b">点亮你的第一台 AI 硬件</span></h1>
        <p>精选 4 篇可直接动手的开源硬件复刻教程：从周末就能焊装跑起来的「小米哈基米机 HachimoDock」，到 3 条经典 ESP32-S3 语音、拍照与纯离线路线，附完整 BOM 预算、避坑提示与上电验收清单。</p>
      </header>
      <div class="tutorial-grid">${PROJECTS.map(tutorialCard)}</div>
      <section class="section panel">
        <h3>怎么选第一台练手硬件？</h3>
        <p>想一个周末做出桌面实体伴侣并联动 Claude Code / Codex：先看 <strong>HachimoDock（哈基米机）</strong>；想摸透「采集 → 视觉理解」最短链路：选 <strong>ESP32 Camera 拍照问答</strong>；要做全链路对话终端或零云费纯离线控制：分别看 <strong>小智 Wi-Fi 语音终端</strong> 与 <strong>ESP-Skainet</strong>。</p>
        <p class="small">BOM 区间为人民币单台原型采购估算，非供应商报价或量产成本。商业化整机图鉴请看 <a href="../products.html">170 款在售真机图鉴 ↗</a>，账单核对请看 <a href="#/cost-lab">跑测成本账本</a>。</p>
      </section>`);
    return;
  }

  document.title = `${project.title} · 组装教程 · Bringup`;
  const est = hardwareEstimate(project);
  const steps = project.tutorialSteps || project.build.map((detail, i) => ({ title: `步骤 ${i + 1}`, detail }));
  const demoHref = project.demoHref || `#/s/${project.scene}/${project.variant}`;
  const demoLabel = project.demoLabel || '先验证对应网页能力';

  const page = mountPage(view, html`
    <div class="subbar"><a class="back-link" href="#/hardware">${icon('back')}全部硬件组装教程</a></div>
    <header class="page-head">
      <div class="chips">
        ${project.tag ? html`<span class="chip ${project.featured ? 'ok' : 'accent'}">${project.tag}</span>` : ''}
        ${badge()}
        ${project.difficulty ? html`<span class="chip">${project.difficulty}</span>` : ''}
        ${project.duration ? html`<span class="chip">${project.duration}</span>` : ''}
      </div>
      <h1>${project.title}</h1>
      <p>${project.summary}</p>
    </header>

    <section class="tutorial-detail-specs" aria-label="硬件关键参数">
      <div class="spec-tile"><small>单台原型 BOM</small><strong>${money(est.bom)}</strong></div>
      <div class="spec-tile"><small>核心主控与外设</small><strong>${project.chip || 'ESP32 系列'}</strong></div>
      <div class="spec-tile"><small>预计上手时间</small><strong>${project.duration || '1–2 周'}</strong></div>
      <div class="spec-tile"><small>开源许可概况</small><strong>${project.license.split('；')[0].split('（')[0]}</strong></div>
    </section>

    <section class="section panel">
      <div class="btn-row tutorial-actions">
        <a class="primary-action" href="${demoHref}">${demoLabel}</a>
        <button type="button" class="secondary-action" data-simulate>免费演练链路</button>
        <button type="button" class="secondary-action" data-offline>模拟断网</button>
      </div>
      <p class="small tutorial-sim-note">链路演练使用固定本地事件，不联网、不连串口板卡，方便在买料前先理解每一步交互与断网表现。</p>
      <div data-hardware-outcome></div>
    </section>

    <section class="section" aria-label="分步组装教程">
      <div class="section-title"><h2>分步组装与烧录教程</h2><small>共 ${steps.length} 步 · 按顺序操作</small></div>
      <ol class="tutorial-step-list">${steps.map((step, i) => html`
        <li class="tutorial-step-card">
          <span class="step-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <div class="step-body">
            <h3>${step.title}</h3>
            <p>${step.detail}</p>
            ${step.cmd ? html`<div class="cmd"><code>${step.cmd}</code><button type="button" data-copy-cmd="${step.cmd}">复制</button></div>` : ''}
            ${step.tip ? html`<div class="step-tip">${step.tip}</div>` : ''}
            ${step.links?.length ? html`<div class="step-links">${step.links.map((lk) => html`<a href="${lk.url}" rel="noopener">${lk.label} ${icon('link')}</a>`)}</div>` : ''}
          </div>
        </li>`)}</ol>
    </section>

    <section class="section">
      <div class="section-title"><h2>系统数据链路</h2><small>从硬件端到软件 / 云端</small></div>
      <ol class="chain">${project.chain.map((s, i) => html`<li><b>${i + 1}</b><span>${s}</span></li>`)}</ol>
      <p class="info-note">${icon('info')}<span>${project.board}</span></p>
    </section>

    <div class="hardware-workspace">
      <section class="section">
        <div class="section-title"><h2>原型 BOM 清单与预算试算</h2></div>
        <div class="table-wrap"><table class="data-table"><caption>人民币／单台原型采购估算；套件包含的部件不重复相加</caption><thead><tr><th>部件</th><th>参考区间</th></tr></thead><tbody>${project.bom.map((row) => html`<tr><td>${row[0]}</td><td>${money(row.slice(1))}</td></tr>`)}</tbody></table></div>
        <form class="panel tutorial-budget-form" data-budget-form><div class="form-grid">
          <label class="field">原型台数<input name="units" type="number" min="1" max="10000" step="1" value="1"></label>
          <label class="field">研发工时单价（元／小时）<input name="hourly" type="number" min="0" max="10000" value="120"></label>
          <label class="field">单次云费（元）<input name="cloud" type="number" min="0" max="10000" step="any" value="${project.id === 'skainet-control' ? '0' : ''}" placeholder="待你提供实测或预算值"></label>
          <label class="field">每台每天调用次数<input name="uses" type="number" min="0" max="100000" step="1" value="30"></label></div>
          <p class="small">默认 120 元／小时是可编辑的规划假设；个人周末 DIY 可把工时单价改为 0，仅看物料支出。纯离线控制默认没有云推理费。</p></form>
        <div class="panel" data-hardware-budget aria-live="polite"></div>
        <p class="small">费用包含材料、研发工时、原型治具 ${money(project.tooling)} 与共享测试服务器 ${money(project.serverMonthly)}／月。生产 PCB、模具、认证与售后另行报价。</p>
      </section>
      <section class="section">
        <div class="section-title"><h2>上电验收清单与节奏</h2></div>
        <div class="panel"><h3>点亮后的验收标准</h3><ul>${project.acceptance.map((s) => html`<li>${s}</li>`)}</ul></div>
        ${project.tasks.map((t) => html`<div class="panel"><h3>${t[0]} · ${t[1]}–${t[2]} 周</h3><p>${t[3]}</p></div>`)}
        <p class="small">按 1–2 人推进估算；采购物流与返工时间视供应链而定。</p>
      </section>
    </div>

    <section class="section">
      <div class="section-title"><h2>官方仓库与硬件资料</h2><small>${REVIEW_DATE} 核对</small></div>
      <div class="link-list">${project.sources.map((s) => html`<a href="${s.url}" rel="noopener"><span>${s.title}<small> · ${s.commit.length > 10 ? s.commit.slice(0, 7) : s.commit}</small></span>${icon('link')}</a>`)}</div>
    </section>

    <section class="section panel">
      <h3>上游基础、许可条款与当前边界</h3>
      ${positioning(project)}
      <p class="tutorial-license-line"><strong>许可说明：</strong>${project.license}</p>
      <p>${project.licenseNote}</p>
      <h3 class="tutorial-subhead">目前仍需留意的边界</h3>
      <ul>${project.gaps.map((s) => html`<li>${s}</li>`)}</ul>
      <p class="tutorial-cost-link"><a href="#/cost-lab">打开跑测成本账本，核对模型调用费用 →</a></p>
    </section>`);

  page.querySelectorAll('[data-copy-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.dataset.copyCmd));
  });

  const form = page.querySelector('[data-budget-form]');
  form.addEventListener('submit', (e) => e.preventDefault());
  const calculate = () => {
    try {
      const raw = new FormData(form);
      if (['units', 'hourly', 'uses'].some((k) => raw.get(k) === '')) throw Error('请填写数量、工时单价与日调用次数；空值不是零成本');
      const result = hardwareEstimate(project, {
        units: Number(raw.get('units')),
        hourly: Number(raw.get('hourly')),
        usesPerDay: Number(raw.get('uses')),
        cloudPerUse: raw.get('cloud') === '' ? null : Number(raw.get('cloud')),
      });
      mount(page.querySelector('[data-hardware-budget]'), html`<dl class="kv">
        <dt>材料小计</dt><dd>${money(result.hardware)}</dd>
        <dt>研发＋治具</dt><dd>${money(result.nre)}</dd>
        <dt>共享测试服务器／年</dt><dd>${money(result.service)}</dd>
        <dt>云调用／年</dt><dd>${result.cloud === null ? '尚未填写，不能算完整总额' : money(result.cloud)}</dd>
        <dt>已纳入项小计</dt><dd>${money(result.subtotal)}（不含云调用）</dd>
        <dt>首年规划总额</dt><dd>${result.total ? money(result.total) : '未知：缺少云调用单价'}</dd>
      </dl>`);
    } catch (error) {
      mount(page.querySelector('[data-hardware-budget]'), html`<p class="inline-error">${error.message}</p>`);
    }
  };
  form.addEventListener('input', calculate);
  calculate();

  const simulate = (offline) => renderOutcome(page.querySelector('[data-hardware-outcome]'), hardwareTrace(project, { offline }));
  page.querySelector('[data-simulate]').addEventListener('click', () => simulate(false));
  page.querySelector('[data-offline]').addEventListener('click', () => simulate(true));
}
