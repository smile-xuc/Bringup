import { PRODUCTS } from '../experience.js';
import { readHistory, statusLabel } from '../history.js';
import { label } from '../data.js';
import { runnerCount, solutionRunnable } from '../live/index.js';
import { LIVE_PRODUCTS } from '../live/product-session.js';
import { PROJECTS, hardwareEstimate } from '../projects.js';
import { loadCredentials } from '../settings.js';
import { fmtYuan, html, icon, mountPage } from '../ui.js';

export function experienceChips(reg, sol) {
  const modes = sol.experience?.modes || [];
  const chips = [];
  if (modes.includes('replay')) chips.push({ label: label(reg.labels.modes, 'replay'), cls: 'accent' });
  if (solutionRunnable(reg, sol)) chips.push({ label: '网页真跑', cls: 'cloud' });
  if (modes.includes('local-run')) chips.push({ label: label(reg.labels.modes, 'local-run'), cls: '' });
  return chips;
}

export const categoryIcon = (cat) => icon(['camera', 'glasses', 'toy', 'chip', 'bot', 'headphones', 'mic', 'watch', 'arm'][Number(cat.no) - 1] || 'chip');

export function savedStacks(reg) {
  return [...reg.stacks.values()].filter((s) => loadCredentials(s.id));
}

export function modeBanner(reg) {
  const saved = savedStacks(reg);
  const n = runnerCount() + LIVE_PRODUCTS.filter((item) => item.kind !== 'link').length;
  if (saved.length) {
    return html`<div class="mode-banner live">${icon('key')}<div><strong>已填 ${saved.map((s) => s.name).join('、')} 的 Key</strong>
      <p>${n} 个 Demo 与实时场景可在浏览器里直接真跑：请求直发官方接入点，按你的账单计费。也可以打开<a href="#/session">实时看说会话</a>对着摄像头或屏幕连续对话。<a href="#/me">管理 Key</a></p></div></div>`;
  }
  return html`<div class="mode-banner">${icon('info')}<div><strong>先跑免费样本，再决定是否填 Key</strong>
    <p>「一看即懂」与「会议纪要」内置离线免费样本，不调用模型、不产生费用。想上传自己的照片/录音或体验全双工实时看说，可在「我的」填入百炼 Key（仅存于本机浏览器）。<a href="#/me">设置 Key 与离线缓存</a></p></div></div>`;
}

export const dataNote = (reg) => `方案注册表 · demo 标准 v${reg.standard}`;

function fmtBom(values) {
  return fmtYuan(values).replace(/\.0(?=[–-]|$)/g, '');
}

function homeTutorialCard(p) {
  const bom = fmtBom(hardwareEstimate(p).bom);
  return html`<article class="tutorial-card ${p.featured ? 'is-featured' : ''}" data-home-tutorial="${p.id}">
    <div class="tutorial-card-head">
      <div class="chips">
        ${p.tag ? html`<span class="chip ${p.featured ? 'ok' : 'accent'}">${p.tag}</span>` : ''}
        ${p.difficulty ? html`<span class="chip">${p.difficulty}</span>` : ''}
        ${p.duration ? html`<span class="chip">${p.duration}</span>` : ''}
      </div>
    </div>
    <h3><a href="#/hardware/${p.id}">${p.title}</a></h3>
    <p class="tutorial-summary">${p.summary}</p>
    <div class="tutorial-steps-mini"><strong>${p.chip}</strong><span>· ${p.stepSummary}</span></div>
    <div class="tutorial-card-foot">
      <span class="tutorial-bom">${bom}<small>/ 台 BOM</small></span>
      <a class="tutorial-cta" href="#/hardware/${p.id}">跟着组装 ${icon('arrow')}</a>
    </div>
  </article>`;
}

export function renderHome(view, reg) {
  document.title = '体验中心 · Bringup';
  const saved = savedStacks(reg).length > 0;
  const recent = readHistory().records.slice(0, 3);
  const dishUrl = new URL('assets/02-ai-glasses.bailian/samples/dish.jpg', reg.root).href;

  mountPage(view, html`
    <section class="home-hero">
      <div class="home-hero-top">
        <p class="kicker"><span>EXPERIENCE LAB</span> · 轻量试跑 · 动手组装</p>
        <a class="chip ${saved ? 'ok' : 'accent'}" href="#/me"><i aria-hidden="true"></i>${saved ? '已填 Key · 可真跑' : '免 Key 样本模式'}</a>
      </div>
      <h1><span class="h-a">先亲手跑三个典型 Demo，</span><span class="h-b">再一步步点亮一台真实硬件</span></h1>
      <p>先用 3 个轻量 Demo 直观感受看图问答、全双工看说与录音纪要，再跟着分步开源教程把第一台 AI 硬件亲手攒起来。170 款在售商业真机请看 <a href="../products.html">真机图鉴 ↗</a>。</p>
    </section>

    <section class="featured-grid" aria-label="三大典型轻量 Demo">
      <a class="featured-card vision" href="#/s/02-ai-glasses.bailian/default">
        <div class="feature-heading">
          <span class="feature-art" aria-hidden="true">${icon('glasses')}</span>
          <span><span class="eyebrow">DEMO 01 · AI 眼镜 / 视觉问答</span><h2>${PRODUCTS['02-ai-glasses.bailian'].title}</h2></span>
          <span class="card-arrow" aria-hidden="true">${icon('arrow')}</span>
        </div>
        <p>拍下眼前菜单、菜品或设备面板直接提问，识别并单独标出画面里看不清的地方。</p>
        <div class="feature-preview image-preview" aria-hidden="true">
          <img src="${dishUrl}" alt="" width="640" height="480">
          <span class="image-frame"></span>
          <span class="preview-caption">示例照片<span>看见 · 理解 · 标出不确定项</span></span>
        </div>
        <span class="feature-link"><span>开始体验 <span class="feature-free">免费样本 · 支持传图</span></span>${icon('arrow')}</span>
      </a>

      <a class="featured-card duplex" href="#/session">
        <div class="feature-heading">
          <span class="feature-art" aria-hidden="true">${icon('headphones')}</span>
          <span><span class="eyebrow">DEMO 02 · 全双工 / 实时交互</span><h2>实时看说会话</h2></span>
          <span class="card-arrow" aria-hidden="true">${icon('arrow')}</span>
        </div>
        <p>接通麦克风、摄像头或共享屏幕连续对话，体验随时插话打断、主动画面监视与双语切换。</p>
        <div class="feature-preview duplex-preview" aria-hidden="true">
          <div class="duplex-head">
            <span class="duplex-pill"><i class="duplex-dot"></i>FULL-DUPLEX LIVE</span>
            <span>~350 ms 响应</span>
          </div>
          <div class="duplex-turns">
            <span class="duplex-turn user">“等一下，看我手里这块板子是什么芯片？”</span>
            <span class="duplex-turn ai">已打断 · 识别为 ESP32-P4，正在读引脚…</span>
          </div>
          <div class="duplex-tags"><b>随时插话打断</b><b>双路主动监视</b><b>多记忆库</b></div>
        </div>
        <span class="feature-link"><span>打开实时看说 <span class="feature-free">填 Key 直连</span></span>${icon('arrow')}</span>
      </a>

      <a class="featured-card recorder" href="#/s/07-recorder.bailian/default">
        <div class="feature-heading">
          <span class="feature-art" aria-hidden="true">${icon('mic')}</span>
          <span><span class="eyebrow">DEMO 03 · 录音卡 / 会议纪要</span><h2>${PRODUCTS['07-recorder.bailian'].title}</h2></span>
          <span class="card-arrow" aria-hidden="true">${icon('arrow')}</span>
        </div>
        <p>上传一段会议录音，自动生成摘要、决议与待办清单，每条结论都能跳回原句核对并修正。</p>
        <div class="feature-preview audio-preview" aria-hidden="true">
          <div class="audio-sample">
            <span class="sample-play">${icon('play')}</span>
            <span class="sample-wave">${Array.from({ length: 28 }, () => html`<i></i>`)}</span>
            <span class="sample-time">WAV</span>
          </div>
          <div class="note-sample">
            <span class="note-label">${icon('file')}会议纪要 · 带原句回溯</span>
            <span class="note-line"></span>
            <span class="note-line short"></span>
            <span class="note-tags"><b>摘要</b><b>决定</b><b>待办</b></span>
          </div>
        </div>
        <span class="feature-link"><span>开始体验 <span class="feature-free">免费样本 · 支持传录音</span></span>${icon('arrow')}</span>
      </a>
    </section>

    <div class="realtime-substrip" aria-label="更多实时硬件模拟">
      <span class="realtime-substrip-label"><strong>更多实时模拟（BYOK）：</strong>同一把百炼 Key 还可直接试跑</span>
      <div class="realtime-substrip-links">
        <a class="substrip-pill" href="#/live/toy">AI 玩具动作</a>
        <a class="substrip-pill" href="#/live/pet">桌面宠物表情日记</a>
        <a class="substrip-pill" href="#/live/earphone">同传耳机实时翻译</a>
      </div>
    </div>

    <section class="section" data-home-tutorials aria-label="硬件动手组装教程">
      <div class="section-head-app">
        <div>
          <p class="kicker"><span>TUTORIALS</span> · 从开源图纸到实物点亮</p>
          <h2><span class="h-a">硬件动手组装教程，</span><span class="h-b">一步步带你把机器攒起来</span></h2>
          <p>收录 4 篇可直接跟做的开源复刻教程：从小米开源桌面 AI 伴侣「哈基米机 HachimoDock」，到 3 条经典 ESP32-S3 语音、拍照与纯离线路线。</p>
        </div>
        <a class="section-more-link" href="#/hardware">查看全部 ${PROJECTS.length} 篇教程 ${icon('arrow')}</a>
      </div>
      <div class="tutorial-grid">${PROJECTS.map(homeTutorialCard)}</div>
    </section>

    ${recent.length ? html`<section class="section"><div class="section-title"><h2>最近体验</h2><a href="#/me">查看历史</a></div><div class="panel">${recent.map((r) => html`<a class="history-preview" href="#/me?history=${encodeURIComponent(r.id)}"><span><strong>${PRODUCTS[r.trace.solution]?.title || r.trace.title}</strong><small>${new Date(r.trace.ran_at).toLocaleString('zh-CN')}</small></span><span class="chip">${statusLabel(r.trace)}</span></a>`)}</div></section>` : ''}

    ${modeBanner(reg)}

    <section class="section" aria-label="配套工程工具与全站入口">
      <div class="section-title"><h2>配套工具与知识库直达</h2><small>算账 · 实验室 · 商业真机与开源雷达</small></div>
      <div class="tools-strip">
        <a class="tool-tile" href="#/cost-lab">
          <span class="workspace-icon" aria-hidden="true">${icon('chart')}</span>
          <span><strong>跑测成本账本</strong><p>导入自有合同单价，核对每次调用真实账单</p></span>
        </a>
        <a class="tool-tile" href="#/lab">
          <span class="workspace-icon" aria-hidden="true">${icon('code')}</span>
          <span><strong>开发者能力实验室</strong><p>免 Key 演练 CLI、媒体证据与任务编排</p></span>
        </a>
        <a class="tool-tile" href="../products.html">
          <span class="workspace-icon" aria-hidden="true">${icon('camera')}</span>
          <span><strong>170 款商业真机图鉴 ↗</strong><p>9 大品类在售真机实拍、定价与核心参数</p></span>
        </a>
        <a class="tool-tile" href="../open-source.html">
          <span class="workspace-icon" aria-hidden="true">${icon('chip')}</span>
          <span><strong>开源雷达 ↗</strong><p>58 个项目，按产品原型、系统架构、底层能力查找实现</p></span>
        </a>
        <a class="tool-tile" href="../china-ai-chip-funding.html">
          <span class="workspace-icon" aria-hidden="true">${icon('chip')}</span>
          <span><strong>芯片融资 ↗</strong></span>
        </a>
        <a class="tool-tile" href="../ces-2027.html">
          <span class="workspace-icon" aria-hidden="true">${icon('chip')}</span>
          <span><strong>CES 2027 专题 ↗</strong></span>
        </a>
      </div>
    </section>

    <p class="footnote">
      数据：<a href="${reg.repo.url || 'https://github.com/smile-xuc/Bringup'}" rel="noopener">smile-xuc/Bringup</a> · ${dataNote(reg)}<br>
      免费样本不产生费用；真实调用费用以服务商账单为准 · <a href="../">返回知识库首页</a>
    </p>`);
}
