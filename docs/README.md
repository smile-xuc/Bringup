# docs/ — GitHub Pages 线上站点

`master` 下的 `docs/` 是网站发布目录。有独立地址的文件即使未从首页链接也能访问。未确认公开的草稿留在仓库之外，定稿后再连同入口和测试一起提交。[研发与验收资料](../internal/README.md)另存于 `internal/`。

## 页面构成

- [`index.html`](./index.html)：Bringup AI 硬件行业知识库首页（按「01 行业入门 → 02 行业品类 → 03 技术深潜 → 04 商业账本 → 05 工程实践」五段渐进式展开，首页内嵌芯片性价比前沿曲线预览 `assets/home/edge-frontier-curve.webp` 与多设备互联架构双态矢量图），样式和交互分别在 [home.css](./home.css)、[home.js](./home.js)。
- [`articles.html`](./articles.html)：Bringup 专栏文章中心（由 [`data/articles.json`](./data/articles.json) 单一数据源驱动，汇总全部 18 篇原创长文、交互图解与 `primer/` 团队深度通识，支持按专题/难度/仅看站内筛选、实时搜索、最新发布倒序与推荐学习顺序切换，并自动生成 [`feed.xml`](./feed.xml) RSS 订阅源），样式与交互在 [articles.css](./articles.css)、[articles.js](./articles.js)，校验与构建脚本见 [`tools/build_articles.py`](./tools/build_articles.py)。
- [`products.html`](./products.html)：AI 硬件商业产品图鉴（与 `awesome/commercial-products/` 单一事实源同步，全部按发布时间倒序排列，按 9 大核心赛道展示 170 款在售前沿真机与 10 款归档复盘的产品实拍图、发布时间、参考售价、硬件形态、AI 卖点与完整拆解抽屉），样式和交互在 [products.css](./products.css)、[products.js](./products.js)，数据由 [`tools/build_products.py`](./tools/build_products.py) 生成至 [`data/products.json`](./data/products.json)。
- [`edge-inference.html`](./edge-inference.html)：模型 × 芯片推理效率图。数据在 [`data/edge-inference.json`](./data/edge-inference.json)，价格口径为公开市场价格参考。需通过线上页面或本地 HTTP 服务打开。[读图方法](../solutions/by-solution/06-edge-hybrid.md#edge-inference) · [首页示例配置](https://smile-xuc.github.io/Bringup/edge-inference.html?example=9b#matrix)
- [`china-ai-chip-funding.html`](./china-ai-chip-funding.html)：国产 AI 芯片公司融资跟踪。数据在 [`data/china-ai-chip-funding.json`](./data/china-ai-chip-funding.json)，记录公开披露的融资、上市和配售。可按技术路线筛选、搜索，并按披露日期排序。金额保留来源原口径。
- [`ces-2027.html`](./ces-2027.html)：CES 2027 值得看的 AI 硬件。数据在 [`data/ces-2027.json`](./data/ces-2027.json)，可按看点主题或展馆路线浏览 20 款产品。
- [`hardware-cascade.html`](./hardware-cascade.html)：多设备互联架构交互图（「所有 AI 硬件，都应该『相互连接』」）。
- [`open-source.html`](./open-source.html)：开源雷达按产品原型、系统架构、底层能力组织，支持六个工程方向交叉筛选。与 [GitHub 分册](../awesome/open-source/) 共用 [JSON 数据](./data/open-source.json)，样式与交互在 [open-source.css](./open-source.css)、[open-source.js](./open-source.js)，校验与同步脚本见 [`tools/build_open_source.py`](./tools/build_open_source.py)。
- [`app/`](./app/README.md)：在线体验中心 PWA（对齐首页暖纸视觉与悬浮胶囊导航，聚焦 AI 眼镜一看即懂、全双工实时看说、录音卡会议纪要 3 个轻量典型 Demo，以及含小米开源「哈基米机 HachimoDock」在内的 4 篇硬件分步组装教程、开发者能力实验室与跑测成本账本）。
- **零基础入门科普页（对应首页 `01 行业入门`）**：
  - [`voice-evolution.html`](./voice-evolution.html)：《从天猫精灵到全双工：多段式与前后台架构为什么会并存？》
  - [`llm-basics.html`](./llm-basics.html)：《谁都能看懂的大模型速通：大模型、Token、上下文与量化到底是什么？》
  - [`edge-inference-basics.html`](./edge-inference-basics.html)：《端侧推理真相：一定要本地大模型吗？本地跑就一定快吗？》
  - [`voice-agent-runtime.html`](./voice-agent-runtime.html)：《同样是对硬件说话，背后差在哪？看懂语音硬件的 L1、L2、L3》
  - [`kv-cache-quantization.html`](./kv-cache-quantization.html)：《TurboQuant 解读：模型的“草稿纸”为什么会占满显存？》
- **前沿专题深度长文（对应首页 `03 技术深潜`）**：
  - [`skydive-architecture.html`](./skydive-architecture.html)：《模型没换，速度翻倍：OpenAI Skydive 的实时流式架构分析》。用同款 GPT-6.1 Terra 说明单步提速来自全双工流式流水线，并按官方披露、社区逆向与云端黑盒三层边界核对证据。
  - [`hfe.html`](./hfe.html)：《专考普通人 1 分钟就能做对的小事：Google DeepMind 的《人类第一次考试》（HFE）》。用 544 道基础题说明可靠性下限评测怎样选题、成套出变体、按 family pass⁴ 计分。
  - [`lifeval.html`](./lifeval.html)：《最强 AI 离靠谱的“贴身管家”还有多远？看懂 OpenAI LifeVal 背后的评测逻辑》。用 169 件日常琐事说明这套评测考什么、谁写评分表、怎样按实际结果判卷。
  - [`personal-agent.html`](./personal-agent.html)：《Personal Agent 设备，会是什么样？》
  - [`omni-runtime-host.html`](./omni-runtime-host.html)：《Qwen-Omni-Realtime + Harness 的多模态实时交互方案》

## 更新专栏文章与 RSS

每周新增原创长文后，将 HTML 文件放入 `docs/` 并在 [`docs/data/articles.json`](./data/articles.json) 顶部追加一条元数据记录，然后运行：

```bash
python3 docs/tools/build_articles.py          # 校验元数据/日期一致性并更新 docs/feed.xml
python3 docs/tools/build_articles.py --check  # CI 同款校验（检查无未收录 HTML、日期与 RSS 同步）
```

## 更新开源 AI 硬件项目雷达

按[贡献指南](../CONTRIBUTING.md#推荐开源项目)选择层次，补齐硬件问题、实现入口和工程取舍。编辑 [项目数据](./data/open-source.json) 后运行下面的命令。

```bash
python3 docs/tools/build_open_source.py          # 校验并自动同步 awesome/open-source/ 全部 11 份 Markdown
python3 docs/tools/build_open_source.py --check  # CI 同款校验
```

## 更新商业产品图鉴

每当新增或更新 `awesome/commercial-products/` 下的商业产品文档后，运行：

```bash
python3 docs/tools/build_products.py          # 同步生成 docs/data/products.json
python3 docs/tools/build_products.py --check  # 校验 JSON 与 Markdown 一致（CI 同款）
```

如需为新增产品补采官方公开页面缩略图（本地压缩为 WebP，零外链运行时请求）并同步内嵌到 GitHub 商业产品 Markdown 文档：

```bash
python3 docs/tools/fetch_product_images.py
python3 docs/tools/build_products.py
python3 docs/tools/sync_markdown_images.py
```

## 更新国产 AI 芯片融资跟踪

数据位于 [`docs/data/china-ai-chip-funding.json`](./data/china-ai-chip-funding.json)。每周巡检时只改这个文件：有新进展就更新对应公司的 `latest`，把旧记录移入 `history`；新公司优先从 `candidates` 补入。每条记录都要有可打开的公开来源，金额保留原口径。改完后更新 `meta.updated`，再运行：

```bash
python3 docs/tools/validate_china_ai_chip_funding.py
python3 docs/tools/validate_china_ai_chip_funding.py --check
python3 docs/tools/validate_china_ai_chip_funding.py --links
```

## 更新 CES 2027 专题

数据位于 [`docs/data/ces-2027.json`](./data/ces-2027.json)。改完后运行：

```bash
python3 docs/tools/validate_ces_2027.py
python3 docs/tools/validate_ces_2027.py --check
```

## 更新推理效率图

数据位于 [`docs/data/edge-inference.json`](./data/edge-inference.json)，页面按该文件加载，不会自动刷新价格。更新时编辑该文件，确认 `meta.mode` 为 `public`，并核对来源、价格日期与预测标记。价格与成本口径为公开市场价格参考。更新后运行：

```bash
python3 docs/tools/validate_edge_inference.py
python3 docs/tools/validate_edge_inference.py --check
```

同步核对首页、根 README 与 [06 选型方法](../solutions/by-solution/06-edge-hybrid.md#edge-inference) 中引用的数字，重新截取指南示例的前四行作为 [.github/assets/edge-inference-matrix.png](../.github/assets/edge-inference-matrix.png) 预览，再跑首页回归。若上游计算逻辑变化，需同时核对公式和图例。

## 浏览器回归检查

```bash
PLAYWRIGHT_CORE=/path/to/playwright-core/index.mjs \
CHROME=/path/to/chromium node docs/tools/home-smoke.mjs

PLAYWRIGHT_CORE=/path/to/playwright-core/index.mjs \
CHROME=/path/to/chromium node docs/tools/article-smoke.mjs

PLAYWRIGHT_CORE=/path/to/playwright-core/index.mjs \
CHROME=/path/to/chromium node docs/tools/voice-article-smoke.mjs
```

更多说明见 [`app/README.md`](./app/README.md) 与根目录 [`CONTRIBUTING.md`](../CONTRIBUTING.md)。
