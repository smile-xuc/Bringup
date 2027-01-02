# Changelog

本仓库的所有重要变更记录于此。
格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [SemVer](https://semver.org/lang/zh-CN/)。

## [Unreleased]

### 收录 CES 2027 前后尚未入库的 AI 硬件
- 在 [`awesome/commercial-products/`](./awesome/commercial-products/) 新增 21 张产品卡，覆盖 CES 2027 前后已公开、库内尚未收录的型号。已有的千问 AI 眼镜 N1、QwenNote A2、Flowtica Scribe 不重复收录。
- 类目分布：02 AI 眼镜 3 款（Lawaken X Pro、MUSEVE 智能眼镜、Scouter）；03 玩具陪伴 2 款（OlloNi SS1、COCOMO）；04 本地算力 5 款（Khadas Mind Pro 96GB、VIM 5 Block、QwenBook、Violoop、MEMKEE MIND）；05 桌宠 2 款（OlloNeon、INU）；06 AI 耳机 1 款（Qwen Clip）；07 录音与随身记忆 7 款（Flowtica Verso、QwenNote A1、Neo 1、Areta、WIZPR Ring 2、Aina Ring、MUSEVE Badge）；09 具身智能 1 款（PIXY Cameraman）。
- 价格和上市状态按 2027-01-02 能打开的公开页书写。尚未公布的售价写明未公布；原型、预售、众筹分开标注。Lawaken 价格口径前后不一，卡片并列两套说法。全站真机口径由 170 款更新为 191 款。
- 体验中心单测 `hangup patch updates the durable profile and upcoming items` 不再写死 `2027-01-01` 过期日，改为相对今天往后 30 天，避免跨年后检索不到仍应保留的近期事项。

### 开源项目库按最新架构补齐 12 个核心标杆（46 → 58）
- **补齐 5 大结构性缺口**（[`docs/data/open-source.json`](./docs/data/open-source.json)、[`awesome/open-source/`](./awesome/open-source/README.md)）：沿严苛准入线核验仓库代码与 `LICENSE` 原文后，新增 **12 个高纯度标杆**（精选总数更新至 **58 个**），重点对齐全双工语音演进、34 芯片效率图、本地算力 Agent Box 与具身 VLA 主线：
  - **实时语音与嵌入式边缘 Agent（+3）**：`Pipecat`（BSD-2-Clause）、`LiveKit Agents`（Apache-2.0，配套官方 ESP32 SDK）、`PicoClaw`（MIT，$10 Linux 开发板轻量 Agent 运行时）。
  - **端侧推理引擎与芯片 SDK（+5）**：`MNN`（Apache-2.0，端侧 LLM/VLM/CV 全栈）、`Silero VAD`（MIT，2 MB 端侧语音断句）、`mlx-lm`（MIT，Apple Silicon 统一内存基准引擎）、`ExecuTorch`（BSD-3-Clause，PyTorch 穿戴/端侧运行时）、`RKNN-LLM`（BSD-3-Clause，瑞芯微 NPU 大模型工具链 v2.0）。
  - **具身智能 VLA 与移动整机（+3）**：`openpi`（Apache-2.0，$\pi_0 / \pi_{0.5}$ VLA 栈）、`NVIDIA Isaac GR00T`（Apache-2.0，通用机器人基础模型）、`XLeRobot`（Apache-2.0，$660 双臂移动家用机器人）。
  - **独立嵌入式 Linux AI 眼镜（+1）**：`OpenSource-Ai-Glasses`（Apache-2.0，RV1106B 独立眼镜参考平台）。
- **同步全站口径与缓存**：自动重生成 11 份 `awesome/open-source/` 分册，同步更新官网首页（`50+` / `58 个`）、体验中心入口与离线缓存版本（`aihw-app-v102`）、`README.md`、`docs/README.md`、`docs/app/README.md`、`docs/products.html`（`170 款`）、`.github/assets/plaza-home-hero.png` 及 `home-smoke.mjs` 回归断言。

### 收录 Vesper L1 原型
- 在 [`awesome/commercial-products/by-category/09-embodied.md`](./awesome/commercial-products/by-category/09-embodied.md) 新增跃瓦创新 / Leapwatt 的 Vesper L1 原型卡。官网尚未开售，价格待核实。跟拍写明为端侧，自动剪辑需联网。01 IPC 页加一行另见。在售真机口径由 169 款更新为 170 款，09 类目由 21 款更新为 22 款。

### 开源项目库「少而精」重构、单一数据源同步与门面焕新
- **开源项目库高纯度精简与重构**（[`docs/data/open-source.json`](./docs/data/open-source.json)、[`docs/tools/build_open_source.py`](./docs/tools/build_open_source.py)、[`awesome/open-source/`](./awesome/open-source/README.md)）：逐项核验原 93 个 HTML 雷达项目与 4 个仅 MD 项目，移出纯自动驾驶、飞控、纯手机 App、不含 AI 能力的传统手表固件、停更老仓、无 License 小仓与同质化套壳，补录小米开源「哈基米机 `HachimoDock`」，收敛为 **46 个高纯度开源标杆**与 **6 大工程方向**（语音交互与 Agent 硬件 / 视觉与边缘 IPC / AI 眼镜与随身可穿戴 / 桌面 AI 伴侣 / 具身智能与机器人 / 端侧推理引擎与芯片 SDK）；由 `docs/data/open-source.json` 单一数据源自动生成 `awesome/open-source/` 全部 11 份 Markdown 文档并接入 CI `--check` 校验，彻底根治 HTML 与 MD 两张皮。
- **升级 [`docs/open-source.html`](./docs/open-source.html) 视觉与互动体验**（配套 [`docs/open-source.css`](./docs/open-source.css)、[`docs/open-source.js`](./docs/open-source.js)）：全面对齐官网暖纸底色与悬浮毛玻璃胶囊顶栏，新增每张卡片专属的「为什么值得看」推荐理由、必看标杆过滤、按 Star / 最近活跃排序，以及直连站内组装教程、专栏与真机图鉴的双向入口；同步更新 `home-smoke.mjs`、`README.md` 滞后文案及 `.github/assets/` 首页与体验中心最新截图。

### 补录 Friend 商业案例与最新定价
- 在 [`awesome/commercial-products/by-category/03-toys-companion.md`](./awesome/commercial-products/by-category/03-toys-companion.md) 新增 Friend 产品卡，记录 2026-12-22 从买断改到硬件加软件 $999 USD/月、网页聊天 $199 USD/月，以及官网仍写 Coming soon 的状态。
- 在 [`solutions/by-category/03-toys-companion/04-cases.md`](./solutions/by-category/03-toys-companion/04-cases.md) 补商业复盘：三次转向、用户规模、买断制与常开云端推理对不上的账，以及给硬件团队的三条建议。根 README 与官网首页商业账本增加入口。在售真机口径由 168 款更新为 169 款。

### 开源项目库补录 cosmo-edge
- 在 [`awesome/open-source/by-category/01-ipc.md`](./awesome/open-source/by-category/01-ipc.md) 与 [`docs/open-source.html`](./docs/open-source.html) 收录 [cosmo-edge](https://github.com/cosmo-wander-ai/cosmo-edge)（Apache-2.0，C++17 边缘视频分析与端侧 VLM 推理引擎）。活跃项目总数由 92 更新为 93；Star 快照按 2026-12-21 核对为 2,330。v1.2.0 目前仅 BM1688 经实机安装/升级/回滚验证；仓库公开的 72 小时双 CV 与 VLM 路数属 v1.1 历史厂商自测，不作为 v1.2.0 或第三方复现结论。

### 新增 Bringup 专栏文章中心与 RSS 订阅
- **新增独立专栏页** [`docs/articles.html`](./docs/articles.html)（配套 [`docs/articles.css`](./docs/articles.css)、[`docs/articles.js`](./docs/articles.js)）：汇总全部 18 篇原创内容（11 篇站内交互长文 + 7 篇 `primer/` 硬件团队深度通识），支持顶部置顶推荐、按专题动态 Tab（`入门科普` / `架构与技术` / `评测与洞察` / `团队通识`，预留 `产品拆解` 与 `随笔与观点` 自动亮起）、难度/仅看站内筛选、关键词与标签点选搜索，以及「最新发布倒序 / 推荐学习顺序」一键切换。
- **建立单一数据源与自动 RSS 生成**（[`docs/data/articles.json`](./docs/data/articles.json)、[`docs/tools/build_articles.py`](./docs/tools/build_articles.py)、[`docs/feed.xml`](./docs/feed.xml)）：新增校验与 RSS 2.0 生成脚本并接入 `.github/workflows/pages.yml`（自动核对无遗漏 HTML 文章、日期与文章页 `<time class="updated">` 及 `primer/` 头部日期一致、RSS 保持最新）。
- **打通全站专栏双向导流**：在首页悬浮顶栏、`01 行业入门` / `03 技术深潜` 分区、真机图鉴、开源雷达、根 `README.md` 及全部 11 篇站内阅读页顶栏/页脚接入「专栏 / 全部专栏」直达入口，并同步补齐 `docs/tools/home-smoke.mjs` 专栏多端回归校验。

### 体验中心视觉统一、轻量 Demo 聚焦与硬件组装教程升级
- **对齐官网首页视觉与导航体系**（[`docs/app/index.html`](./docs/app/index.html)、[`docs/app/css/app.css`](./docs/app/css/app.css)）：移除旧版桌面端左侧白底管理后台侧边栏，统一接入首页暖纸画布（`#fafaf8` + 淡蓝/淡紫/淡桃光晕）、`1120px` 居中阅读视口、`20px` 柔和玻璃态卡片、双色调标题（`.h-a` / `.h-b`）与悬浮毛玻璃胶囊顶栏（`体验 / 硬件 / 成本 / 我的` + `← 知识库首页`）；移动端保留悬浮底部 Dock。
- **体验中心首页去重聚焦**（[`docs/app/js/pages/home.js`](./docs/app/js/pages/home.js)、[`docs/app/js/pages/category.js`](./docs/app/js/pages/category.js)）：移除体验中心首页已过时的九大商业化品类卡片区（商业真机已统一迁至 `docs/products.html` 168 款实拍图鉴，旧 `#/c/:id` 深链仍保留兼容并增加前往真机图鉴的提示横幅）；首页首屏聚焦 **3 个典型轻量 Demo**（`AI 眼镜 · 一看即懂`、`全双工 · 实时看说会话`、`录音卡 · 会议纪要`）+ 一行式实时模拟入口（玩具 / 桌宠 / 同传耳机），紧接 **4 篇硬件分步组装教程** 与配套工程工具条。
- **新增小米开源「哈基米机 HachimoDock」分步组装教程并升级硬件页**（[`docs/app/js/projects.js`](./docs/app/js/projects.js)、[`docs/app/js/pages/hardware.js`](./docs/app/js/pages/hardware.js)）：核对 `ai-maker-lab/HachimoDock` 官方仓库（固定提交 `c3bac58`）、立创开源工程与 Releases（固件 R367 / 客户端 v0.1.328），新增 5 步复刻教程（含 ESP32-P4-WIFI6 vs Pico 选型、22-pin 0.5 mm 异向 FPC 排线避坑、刷机命令、Agent 状态联动与非商业许可边界说明）；同步将小智语音终端、ESP32 Camera 拍照问答、ESP-Skainet 离线控制升级为分步组装教程与交互式 BOM 预算器；同步升级 `sw.js` 缓存至 `aihw-app-v100` 及相关回归测试与首页 `#engineering` 入口文案。

### 首页五段式叙事升级与零基础入门科普
- 重构官网首页 [`docs/index.html`](./docs/index.html)（同步 [`docs/home.css`](./docs/home.css)、[`docs/home.js`](./docs/home.js) 与根 [`README.md`](./README.md)）为「**01 行业入门 → 02 行业品类 → 03 技术深潜 → 04 商业账本 → 05 工程实践**」五段渐进式路径：
  - **新增 `01 行业入门` 首章**：在看具体品类之前，先用 5 分钟建立 4 个基础认知（认知 01–04：天猫精灵 → 多段式 → 全双工前后台三代演进与长期并存逻辑、L1/L2/L3 能力分层、设备光谱/成本与四种商业模式全景、端侧推理三连问）。
  - **新增 3 篇站内直读零基础科普页**（沿用 `reading.css`/`reading.js` 含首屏交互示例与 `reading-checks.mjs` 回归）：[`docs/voice-evolution.html`](./docs/voice-evolution.html)（《从天猫精灵到全双工》）、[`docs/llm-basics.html`](./docs/llm-basics.html)（《谁都能看懂的大模型速通》）、[`docs/edge-inference-basics.html`](./docs/edge-inference-basics.html)（《端侧推理真相》），与已有 L1–L3 和 KV Cache 图解组成 5 篇入门科普区。
  - **重组 [`primer/`](./primer/README.md) 两阶阅读顺序并建立双向联动**：按「端云切分 → 芯片载体 → 显存量化 → 蒸馏 → 记忆 → 计费 → 授权」重排 7 篇深度通识阅读顺序（保持原路径不破坏既有引用），并为每篇补充指向 5 分钟入门速通的双向互链。
  - **强化 `03 技术深潜` 视觉展示与表达统一**：展开呈现 34 芯片 × 8 模型 **Qwen4-35B-A3B 性价比前沿曲线图**（[`docs/assets/home/edge-frontier-curve.webp`](./docs/assets/home/edge-frontier-curve.webp) + 三条内存路线 + `M5 Max vs GB10` 读写对照）；按首页视觉语言重新绘制「**多设备互联架构**」双态矢量图（主标题「每台 AI 硬件，不应该都是一座信息孤岛」），并重写专题长文 [`docs/hardware-cascade.html`](./docs/hardware-cascade.html)（《所有 AI 硬件，都应该「相互连接」》：拆解单点孤岛、Apple / OPPO 跨端接续启示、AI 耳机无感切换 / 终端网关本地大脑 / 跨设备定时接力 / 感知与表达解耦四大场景，并以专栏一致的双态矢量图替换原白板 PNG），同时将前沿专题与新手科普彻底分流。
  - **做实 `04 商业账本`**：首页直接呈现 6 类典型收费场景「已跑通 / 走量验证 / 探索期 / 已知难跑通」速查表，以及 AI 玩具走量与 AI 眼镜按次/按时长敞口两套 BOM + 云端毛利生死线对照卡，直达 `app/#/cost-lab`。

### 专题解读
- 新增 Skydive 架构长文（[docs/skydive-architecture.html](./docs/skydive-architecture.html)）：同款 GPT-6.1 Terra 下，单步反应提速 17×–26×。按官方披露、社区逆向与云端黑盒三层边界，拆开回合制改成全双工流式之后还缺哪些实证。

### 商业产品图鉴、品类校准与新品补录
- 官网新增 [`docs/products.html`](./docs/products.html) 商业产品图鉴页（与 `awesome/commercial-products/` 单一事实源同步，经 `docs/tools/build_products.py` 构建并纳入 CI 校验），首页「01 · 行业认知」9 大赛道直达各品类图鉴，交互式体验中心入口下移至「04 · 工程实践」动手试验区。
- 重定义 `04` 品类为「**本地算力 / Agent Box**」（聚焦自带 NPU / GPU / 大统一内存的边缘常开 Agent 盒与口袋/桌面本地大模型主机），补录 **NVIDIA DGX Spark**，移除 B 端展厅大屏 `EXCITAI 数字人一体机`；将 `SwitchBot AI Hub`、`SenseCAP Watcher W1-A` 迁入 `01 IPC / AI 视觉`，`Sandbar Stream`、`Pebble Index 01` 迁入 `07 录音卡 / 随身记忆`，`Home Assistant Voice Preview Edition` 迁入 `awesome/diy-hardware/`，`Rabbit R1` 迁入 `archive/` 作为早期纯云端独立入口复盘对照。
- 补齐热门 AI 眼镜与录音卡新品：`02 AI 眼镜` 新增 **Rokid Glasses 2**、**Rokid Color**、**小米 AI 眼镜 / Pro**、**千问 / 夸克 AI 眼镜 S1**、**雷鸟 X3 Pro**；`07 录音卡 / 随身记忆` 新增 **钉钉 DingTalk A1 / A1 Pro**、**千问办公 QwenNote A2**、**安克 × 飞书 AI 录音豆**、**科大讯飞 AI 录音卡 AIR2611**，并将 **出门问问 TicNote** 升格为深度卡；同步修复 `06`/`07`/`08` 速查表历史遗漏的美元价格前缀。

- 全 9 大品类新品补齐与按发布时间倒序重排：共补录 32 款 2024 Q4–2026 Q4 主流与前沿真机（含 `01 IPC` 小米智能摄像机 4 Pro / 鸿蒙智选海雀雀蛋 Max / Aqara G5 Pro、`02 AI 眼镜` 小度 AI 眼镜 Pro / 雷鸟 V3 / 闪极 A1 / 影目 INMO Air3 / 魅族 StarV Air2、`03 玩具陪伴` 芙崽 Fuzozo / 噜咔博士 / BubblePal、`04 本地算力` 极空间 Z425 AI NAS / NVIDIA Jetson AGX Thor / 零刻 GTR9 Pro / 极摩客 EVO-X2、`05 桌宠` Casio Moflin / Yukai Mirumi、`06 AI 耳机` 华为 FreeBuds Pro 5 / Apple AirPods Pro 3 / 讯飞会议耳机 Air 2 & Pro 2 / 字节 Ola Friend、`07 录音记忆` HiDock P1 / Plaud NotePin S / 讯飞智能办公本 X5、`08 智能手表` Apple Watch Series 12 / Garmin Fenix 8 Pro / RingConn Gen 2、`09 具身智能` Figure 03 / 智元灵犀 X2 / Unitree R1 / 石头 Saros Z70 / 众擎 PM01），在售前沿达 165 款（149 深度卡 + 16 速查对照）；为全部 159 张卡片统一补充 `- **发布时间**` 字段，Markdown 源文件与官网图鉴页全部按发布时间倒序排列（最新排在最前），并在「全部在售」视图支持「最新发布倒序 / 按品类分组」切换。
- 继续补录 3 款前沿产品（在售前沿达 168 款，含 84 张本地官方产品图）：`04 本地算力 / Agent Box` 新增 **绿联 MasterAgent MA100**（NVIDIA Jetson Thor T5000 / 2,070 TFLOPS / 128GB）与 **绿联 HomeAgent HA100 / HA100 Pro**（RK3588 26 TOPS & CIX P1+160T 205 TOPS 全屋 AIoT 中枢）；`07 录音卡 / 随身记忆` 新增 **利尔达云鸮 AI 听记系列（B1 / B1 Air 智能胸牌 & P1 智能徽章）**（B 端 4G 独立直传 + 电子墨水工牌 + 销售 SOP 质检 Agent）；同步修复 `docs/tools/home-smoke.mjs` 在按发布时间倒序后的懒加载缩略图滚动检查。
- 商业产品图库全量补齐并内嵌 GitHub Markdown：为此前缺图的 74 款在售前沿产品逐一补采并人工核验本地 WebP 实拍图，实现 **152/152（100%）在售深度产品卡全量配图**（连同归档共 158 张本地图）；新增 [`docs/tools/sync_markdown_images.py`](./docs/tools/sync_markdown_images.py)（纳入 `pages` CI 校验），自动在 `awesome/commercial-products/` 每款产品标题下方嵌入统一宽度的本地实拍图，提升 GitHub 直接阅读体感。
- 实拍图二次全量核验与官网图鉴画廊视觉统一：逐张复核全部 158 张本地产品图，将 33 张场景宣传图、发布会大屏、促销海报、对比图表与纯品牌 Logo 全部替换为干净的硬件本体实拍/渲染图（覆盖 Nest Cam、Arlo、Wyze、Aqara G5 Pro、SenseCAP Watcher、小米摄像机 4 Pro、Ray-Ban Meta Gen 2、Meta Ray-Ban Display、Oakley Meta HSTN、夸克 S1、千问 N1、小度 Pro、StarV Air2、Rokid Color / Style、RayNeo iO、极米 G1+L1、Bee Frontier、讯飞 X5、Garmin Fenix 8 Pro、WHOOP 5.0、Figure 03、Walker S2、PM01、EBO Air 2 Plus、Eagle X、AUBO-i5 等）；并在 [`docs/products.css`](./docs/products.css) / [`docs/products.js`](./docs/products.js) 中引入**统一暖灰画廊内框系统**（纯白/透明棚拍图经 `mix-blend-mode: multiply` 与柔影自然融入统一底台，深色棚拍与实拍图纳入统一 `10px` 留白圆角画框并自动匹配边缘色调），兼顾自然质感与整体网格一致性。

## [3.0.0] - 2026-12-19

### 开源发布准备与口径对齐

- 品牌与开源合规收口：`LICENSE` 版权主体、`.githooks/` 注释、Demo Schema `$id`/`title` 与公共模板头部统一迁至 `Bringup`；新增 [`SECURITY.md`](./SECURITY.md) 与 [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md)。
- 核对全仓数量与链接口径：商业产品拆解数量与实盘 135 张卡片对齐为 `135+`；`primer/README.md` 与 `12-agent-capabilities.md` 中指向专题 HTML 的相对路径改为 GitHub Pages 线上阅读地址；修复或按规则豁免每日全量 `link-check` 报错的 5 组外链（Limitless、AUBO-i5、Miko 3、etnet、Underdog）。
- 统一去厂商化页脚：商业产品库、开源项目库、通用 FAQ 及 9 大品类 54 篇文档底部去掉「版本：千问大模型方案」旧页脚，改为客观中立说明与参考栈标注；同步补齐 `benchmark/README.md` 模型版本口径与 `docs/README.md` 页面索引。
- 目录前沿化精简与归档：
  - 开源项目库（`docs/open-source.html` 与 `awesome/open-source/`）：移除 31 项纯链接合集、非 AI 硬件及极低热度虚标项目，将 20 项已 Archive 或停更超 1.5–2 年的历史项目归档至 [`awesome/open-source/archive.md`](./awesome/open-source/archive.md)，补入 4 个高星活跃项目并按 2026-12-19 实测刷新全部 92 个活跃项目的真实 GitHub Star 数（收敛为 9 个核心方向）。
  - 商业产品库（`awesome/commercial-products/`）：将 4 款停售/断服复盘样本（Humane AI Pin、Moxie、Limitless Pendant、智能憨憨）与 5 款老世代产品独立归档至 [`awesome/commercial-products/archive/README.md`](./awesome/commercial-products/archive/README.md)；纠正 2 款品类归属（MOBUDDY AI Puffo → 03、极米记得 → 02）；将 06/07/08 品类中 17 款同质化竞品收拢为页尾紧凑速查对照表，并清理已完成待办与非硬件 SaaS 草稿。
  - 跨品类方案（`solutions/by-solution/`）：将 `04-talk-to-fengge.md` 与 `07-video-dubbing/` 移入 [`archive/`](./solutions/by-solution/archive/README.md)，将 `09–11` 收拢为配套开发者工具分组，顶层聚焦 8 套核心硬件架构方案。

### AI 硬件行业知识库与端侧推理

- [贡献指南](./CONTRIBUTING.md)缩为一页。Issue 收集问题和证据，PR 说明哪处正文得到改进。以[摄像头月费能覆盖多少张图片](./solutions/by-category/01-ipc/03-cost.md#image-budget)为例，补充了可复算的方法。
- 首页与根 README 从行业认知、技术洞察、商业判断、工程实践四个角度讲解 AI 硬件。首页保留九大品类的体验入口，README 提供拆解文档、收费场景与成本对照。
- 新增[模型 × 芯片推理效率图](./docs/edge-inference.html)和[端云选型方法](./solutions/by-solution/06-edge-hybrid.md#edge-inference)，标明公开基准、推算、预测配置和云价快照的适用范围。

### 品牌与信息架构焕新（Bringup）

- 项目品牌正式升级为 **Bringup**（AI 硬件开源广场 · 把想法点亮成真实产品），站内外链接同步迁移至 `smile-xuc/bringup`。
- 重构根 `README.md` 与官网首页 `docs/index.html` 信息架构：确立「选型速查 / 动手验证 / 生态追踪」三大脉络，补齐近期收录、延迟实测横评与 AI 通识直达入口。
- 新增在线可搜索的 139+ 开源 AI 硬件项目雷达页（`docs/open-source.html`），去重 `awesome/open-source/ai-hardware-projects.html` 旧页。
- 梳理仓库物理目录：将 `benchmark/` 提级为顶层目录；移除 `docs/designs/` 历史废弃原型包（减少 13 MB Pages 体积）；将 9 份内部验收与走查文档从 `docs/` 抽离至独立 `internal/` 目录。
- 精简体验中心首页（`docs/app/js/pages/home.js`）、实时看说页（`session.js`）及配套文档中的长篇运行边界说明，改为清晰摘要 + 可展开技术规格面板，优化导航入口可见度。

### 修复

- 根目录 README 第一张图更新为首页文案改版后的广场第一屏截图
- 根目录 README 在标题上方加上透明底 logo，并把第一张图换成广场首页第一屏，链到广场官网
- 将站点 logo 与 favicon 改为透明底，并补上根路径 favicon.ico 与 kv-cache-quantization 页的图标链接
- 更换 Bringup 项目 logo 与 favicon（站点图标、体验中心品牌标，以及广场 / 开源雷达 / omni-runtime-host 顶栏标）
- 按新正文对齐 HFE 原理长文（[docs/hfe.html](./docs/hfe.html)），标题去掉「看懂」，并同步首页深度原理卡片标题
- 看说体验打开摄像头或屏幕后，状态改为实时通话会持续发送这一路画面。「按住说话」仍是单次提问。体验中心的页面和脚本改为向服务器重新校验，避免刚发布的版本被浏览器旧缓存挡住
- 广场首页顶部导航在滚动到对应分区时高亮当前项（桌面与移动抽屉同步）
- 广场首页、体验中心和 Omni 文顶栏去掉品牌名里的 SQUARE，只保留 Bringup

### 新增

- 改版广场首页（[docs/index.html](./docs/index.html)）：悬浮胶囊顶栏、两句式标题、短中文小节标签、首屏单一主操作「打开体验中心」，动手验证旁可复制的三步上手，以及在「04 深度原理」阅读卡片区加入《人类第一次考试》（HFE）入口
- 新增 HFE 原理长文（[docs/hfe.html](./docs/hfe.html)）：用 544 道基础题说明可靠性下限评测怎样选题、成套出变体、按 family pass⁴ 计分
- 新增方案导读 `solutions/by-solution/13-enabling-platforms.md`：开发板 + Agent 平台这类造 AI 硬件的使能层，工作示例为灵机一动 Agent 平台 2.0 + LJWB130 开发板（参数为招募稿口径），并写入开发者平台公开入口与登录页口径
- 新增 LifeVal 原理长文（[docs/lifeval.html](./docs/lifeval.html)）：用 169 件日常琐事说明这套评测考什么、谁写评分表、怎样按实际结果判卷
- 体验中心实时会话矩阵扩展：使用同一把百炼 Key 接通玩具（`#/live/toy`）、桌宠（`#/live/pet`）、同传耳机（`#/live/earphone`）与「看说体验」（`#/session`，接通 `qwen3.8-omni-flash-realtime`）：
  - **多模态与主动监视**：支持摄像头/共享屏幕（实时 1 FPS 或按需看图）、最多两项并行后台监视（屏幕持续报告仅看画面、咳嗽/身体关注仅听声音、变化解说）与到点提醒队列播报。
  - **语音打断与双语切换**：支持麦克风/播报独立静音、开口即停播报、预设音色切换，以及中英文对话与后台回执语言自适应。
  - **本机多记忆库与向量检索**：支持新建/切换/重命名记忆库、可选 60 秒视觉记忆、挂断后 `qwen3.7-plus` 长期资料整理，以及 `text-embedding-v4` 向量 + 关键词时间加权检索（数据仅存本机浏览器）。
  - **断线容错与安全边界**：主连接、后台监视、看图与朗读连接异常断开时自动有限次续接（额度耗尽即停）；Key 仅在内存态发往官方 `wss` 域名的连接参数中使用，不写入 URL、历史或导出；编码委托仍限 macOS 端 `Qwen-Live-Harness`。
- 根 README 增加「AI 硬件方案分层」：共同底座、L1 交互与控制、L2 任务完成（harness）、L3 生成与外设闭环，以及读案例的三问。价位锚点为常见约 1～10 元/台/年，市场上也有 <5 元/设备终身的方案（查证/写入日 2026-10-26）。「快速开始」增加「理解方案厚薄」；`docs/app/README.md` 与 `solutions/by-solution/README.md` 回链该节
- 体验中心开发者工具与开源运行时：`solutions/by-solution/` 新增 09 百炼 CLI、10 Qwen-MM-Plugins、11 Qwen-Live-Harness（仅 macOS）导读，08 补 npm 2.0.1 版本针脚与本仓示例，品类方案页互链。专题 demo：`04-agent-hardware/demo/bailian-cli/`（A，无 Key 停在鉴权，`demo-smoke` 只跑 `--mock`）、`02-ai-glasses/demo/mm-plugins-core/`（B，fixture PDF + MCP 直连自检，`core` 无需 DashScope Key）、`04-agent-hardware/demo/qwen-audio-agent/`（C 前台语音回合；D `acp-edit/` 语音委派后台改文件）；Demo E 看屏解说为 11 页 macOS 附录。A / C / D 待真 Key 验证，B 待 Harness 实测。体验中心 02 / 04 增加 4 张开发者工具卡，品类页把未接入的栈收进「规划中」折叠，专题 demo 说明改为本机运行、以目录 README 为准
- 体验广场对齐官网视觉系统：统一暖白／深灰／亮蓝色值、字体栈、按钮悬停与选中状态；照片和录音卡使用同一品牌色，绿色保留给语义状态。同步浏览器与 PWA 底色、中性边线和阴影，修复成本页多行状态提示覆盖按钮，SW 升级 v10
- 体验广场统一清爽浅色：纸白／冰蓝背景、湖蓝主操作、薄荷辅助色，照片说明栏、Toast 与弹层同步减轻。系统深色和旧外观偏好不再触发黑色页面；仅迁移外观键，保留凭证与历史，兼容旧缓存模块并升级 SW v9
- 体验广场现代应用界面迭代：中性色与细边线工作区、蓝色状态强调、图像／录音体验预览、统一线性图标；手机单列、平板紧凑导航、桌面完整侧栏与明暗主题。增加短入场／悬停／按压反馈、延迟加载提示、减少动效与跳到内容入口；照片／录音支持本机拖放、核验状态及提问字数提示。交互回归接入 Pages CI，SW 升级 v8；设计依据见 `docs/app/UI_DESIGN.md`
- 官网与体验广场产品走查：各级页面增加固定官网返回入口，设置支持不保存返回体验，品类页增加快捷跳转；成本导航按实际功能命名，无效地址提供恢复入口。补全离线回放缓存与失败提示、SW v7 写入确认；TurboQuant 两张宽表支持手机横滑，保留原有内容与设计。跨页面与真实 SW 回归接入 Pages CI，见 `docs/PRODUCT_REVIEW.md`
- 实时交互方案子页统一官网视觉，改为 Qwen-Omni-Realtime + harness 多模态硬件方案，更新模型／宿主职责、当前协议与参考骨架范围；加入页内侧边导航、搜索与交互链路示意。首页更新 TurboQuant 文章标题，学习页仅补返回首页入口
- 项目官网首页重设计：能力预览、九个商业化品类与工程资料入口，配套手机导航、键盘可操作的预览切换、命令复制和减少动效支持；新增五种宽度及无 JavaScript 的浏览器回归并接入 Pages CI
- 同一静态 WEB 适配桌面与 Pad 横竖屏；新增硬件与跑测导航、3 条 ESP32 链路的原型 BOM／研发／共享服务器预算、固定提交许可依据与商业集成条件
- 九个品类按商业化方向展示，新增 31 个代表项目及交付依据；商业／开发者用途可重叠筛选，参考实现和本仓验证独立标注，分析见 `docs/app/PROJECT_POSITIONING.md`
- 跑测账本支持用户单价、轨迹核账、请求去重、未知费用与账单差额；新增默认 mock 的固定样本 runner，真实模式显式确认软预算、凭证只读环境，费用未知／失败即停止后续场景；失败 HTTP／中断 SSE 保留调用证据
- 新增桌面／Pad、项目用途筛选／硬件成本、账本导入导出与实际 SW v6 首次安装离线回归；本轮 review 见 `docs/app/ITERATION_REVIEW.md`，尚未做真实计费或板卡实测
- 网页功能广场精选「一看即懂」「会议纪要」：个人照片与问题、短录音上传、凭证配置后返回原体验、可复制/下载的结果和有容量限制的本机文字历史；原始素材与临时语音地址不写入历史
- 浏览器真跑分开记录文字首包、整段语音地址就绪和总耗时，缺失用量标未知、推导费用标估算；增加素材/响应/历史/轨迹契约回归和 `docs/app/VERIFY_BROWSER.md` 实测清单，真实 Key 与手机实机仍待验证
- PWA 首次安装缓存方案注册表，旧缓存清理限定在本 APP 命名空间；补桌面 Chrome 断网刷新、两个精选样本的离线回放/导出和同源缓存隔离回归
- #37（51109f4）：`02-ai-glasses` 商业卡补 Ray-Ban Meta Audio、Meta Ray-Ban Display；`04-cases` 同步 Display 在售状态
- #39（60217d9）：网页 APP MVP（`docs/app/`：首页 / 品类 / 方案 / 我的；读 #40 注册表；用户自填百炼 Key）
- #42（99e013b）：商业卡 StackChan、智能憨憨、NEO、Bumi、大头 BoBo
- #43（279d3ba）：商业卡 小米手环 11、小天才 Z12、OpenFit 2 AI、Kieslect Open2
- #44（3880571）：商业卡 EXCITAI 数字人一体机、ED-CLAWBOX、成者 StarryHub Bot30
- `solutions/by-solution/07-video-dubbing/`：AI 视频翻译配音（多说话人转写、音节预算翻译、声音复刻、零重叠混音），交付配音成片与字幕 JSON
- `solutions/by-solution/08-qwen-audio-agent.md`：Qwen Audio Agent 开源实时语音 harness 导读；「贡献新方案」写明开源 harness 的收录要点；HTML 大盘补收录
- Lemonade：awesome 04 开源卡与 HTML 大盘、`06-edge-hybrid.md` §2.1、04 技术方案互链；方案总览 06 行指向这一层；04 商业判断增加「维护者判断（2026-10）」
- Muse Charm：04 案例页与 awesome 商业卡页的待补充清单各加一行；CONTRIBUTING 新增「品类归属」
- `solutions/demo-standard/`：百炼参考 demo 统一标准 v0.2（目录按「品类 × 栈」、统一 `.env.example`、一条启动命令、README「三步跑通」、无 Key 自动 mock、`solution.yaml` 最小清单与 schema、`VERIFY.md` 验证记录格式）、百炼模板、`check.py` 自检、离线语音样本合成工具
  - v0.2：填了 `DASHSCOPE_WORKSPACE_ID` 时，全部 HTTP / WebSocket（含流式 ASR、TTS）都走业务空间专属域名；文本模型分默认档 `qwen3.7-flash` / 质量档 `qwen3.8-flash`；成本可写区间，`VERIFY.md` 增加「待实测」；`check.py` 拦下 10-10 下线模型、快照名和写死的域名
  - v0.3：给配套网页 APP 用的数据——`build_registry.py` 从 9 个 `solution.yaml` 生成方案注册表 `docs/app/data/registry.json`，从各玩法的 `run.py --mock --trace` 生成回放轨迹，并复制样本与 mock 产出，CI 逐字节校验；栈声明 `stacks/bailian.yaml` 写明用户要填的凭证与接入点；词表 `vocab.yaml`（回放舞台、硬件部件、能力、合规标签）；`solution.yaml` 升 `aihw/solution@0.2`（`features`、`experience`、`hardware`、`metrics.unit`、`models[].regions`）；`demo_kit` 增加 `--trace` 与可复现的 `today()` / `now()`
- `docs/app/data/`：配套网页 APP 读取的方案注册表、11 份回放轨迹（9 个方案，02 的 `--realtime` 与 04 的 `--offline` 各一份）与资源副本，由 `build_registry.py` 生成
- `03-toys-companion/demo/bailian/`：毛绒玩具实时语音试点（`qwen3.8-omni-flash-realtime`，按键说话 + 看图 + Function Calling 控制动作灯光；示意用量按官方音频输入 7、输出 12.5 Token / 秒折算），待真 Key 验证
- `07-recorder/demo/bailian/`：录音卡纪要试点（`qwen-audio-3.1-asr-flash` 转写 + 说话人分离 → `qwen3.7-flash` 纪要，`--quality` 用 `qwen3.8-flash`；长录音一律经百炼临时存储走 `qwen-audio-3.1-asr-flash-filetrans` 异步转写，同步结果疑似截断时提示），待真 Key 验证
- `01-ipc/demo/bailian/`：看护摄像头事件理解（`qwen3.7-flash` 看图生成结构化事件卡 → App 自然语言检索 → 看护日报；`--quality` 整条链路换 `qwen3.8-flash`），待真 Key 验证
- `02-ai-glasses/demo/bailian/`：眼镜「一看即懂」（`qwen3.8-omni-flash` 看图听问 + `qwen-audio-3.0-tts-flash` 流式播报；`--realtime` 用 `qwen3.8-omni-flash-realtime` 给 AI 打电话，画面每秒 1 帧），待真 Key 验证
- `04-agent-hardware/demo/bailian/`：桌面 AI 盒子工具编排（端侧规则先执行 → `qwen3.8-flash` Function Calling 多轮编排本地设备与云端服务，`--cheap` 换 `qwen3.7-flash`；语音指令经 `qwen-audio-3.1-asr-flash` 转写；断网降级到端侧规则），待真 Key 验证
- `05-desktop-pet/demo/bailian/`：桌宠实时语音陪伴（`qwen3.8-omni-flash-realtime` + `pet_expression` 工具切换屏幕表情与动作；结束时 `qwen3.7-flash` 写陪伴日记、提炼记忆，下次开机注入系统提示词），待真 Key 验证
- `06-ai-earphone/demo/bailian/`：耳机实时同传（`qwen3.8-livetranslate-flash-realtime`，原生 WebSocket 按实时节奏推流 → 英文字幕增量 + 译音，自动区分说话人；`--text-only` 只出字幕），待真 Key 验证
- `08-smart-watch/demo/bailian/`：手表健康日报（本地红线规则先判 → `qwen3.7-flash` 按 JSON Schema 输出日报 → 表盘窄卡片与 App 日报；`--quality` 换 `qwen3.8-flash`，`--speak` 用 `qwen-audio-3.0-tts-flash` 抬腕播报），待真 Key 验证
- `09-embodied/demo/bailian/`：桌面机械臂看图规划（`qwen3.8-flash` 看图后逐步调用技能，每次调用先过本地安全门，模拟执行并回传结果；`--cheap` 换 `qwen3.7-flash`），待真 Key 验证
- `.github/workflows/demo-smoke.yml`：全部 demo 在无 Key 的 mock / 离线模式下冒烟 + 密钥扫描 + 清单校验（Python 3.9 / 3.12）
- `awesome/open-source/by-category/`：从 HTML 大盘挑真实仓库填充分册卡片（去空壳占位；01–09 + `_others`）
- `.github/PULL_REQUEST_TEMPLATE.md`：对齐 CONTRIBUTING §七字段
- `.github/workflows/link-check.yml`：lychee 链接检查（push/PR；首周 `fail: false`）

### 变更

- 按用户重写稿对齐语音原理文（[docs/voice-agent-runtime.html](./docs/voice-agent-runtime.html)）：新标题与导语、去掉「讲人话」复读，下半篇改为工程深水区四个坑，并同步 README 入口标题
- 按建议稿更新广场首页文案与导航（[docs/index.html](./docs/index.html)）：立项参考、热门品类、在线体验、专题解读、真机与开源
- #41（a117b8f）：`CONTRIBUTING.md` 收录门槛（AI 功能）
- 04 称呼补上「口袋助手」：根 README、品类总览（行业速览、代表场景）、`solutions/README.md`、awesome 开源 04 标题与引言、primer 品类表；网页 APP 注册表同步代表场景
- 「多模态交互开发套件」统一改为「百炼硬件 Agent 开发平台（Agent Studio for Hardware）」，各页首次出现注明原名。帮助中心页面标题截至 2026-10-02 仍是旧名，见 08 方案页的名称说明
- 02 / 04 / 06 / 07 技术方案补「随身入口派活给云端或家里电脑上的 Agent」，链回根 README 亮点表
- 根 `README.md`：「功能广场 APP 设计」一节改为「网页 APP」（入口、回放与浏览器真跑的范围、凭证只存本机），原型改为设计存档链接；亮点表补 04 / 08 / 09 并按品类编号排序，桌宠、耳机、录音卡的付费锚点按品类页改写，末尾加跨品类亮点「一句话派活给 Agent」（眼镜、耳机、录音卡等随身设备只当入口，任务交给云端或家里电脑上的 Agent 执行，付费锚点标「探索期」）；百炼参考 demo 表加「网页 APP」回放列；仓库结构补 `docs/app/`、`solutions/benchmark/`、`.github/workflows/`；加 demo 冒烟与 Pages 徽章；商业合作入口改为 Issue 标题以 `[business]` 开头（仓库没有这个标签）
- `solutions/README.md`、`solutions/by-category/README.md`：补网页 APP 入口
- 根 `README.md`：删除「脑洞实验室（待验证）」一节。能用现有能力实现的三个方向并入品类方案的进阶玩法：01 宠物动态、02 药盒识别 + 用药提醒、05 情绪周报；亲子异地陪伴（未成年人虚拟亲属红线）、眼镜熟人识别（未授权人脸识别）、具身家务教学（现有能力只能编排预置技能）不做
- 根 `README.md`、`solutions/README.md`、`solutions/by-category/README.md`：补 9 个百炼参考 demo 的入口
- `.github/workflows/link-check.yml`：PR 只对本次改动的 Markdown / HTML 查外链（经 `--files-from` 交给 lychee），并对全仓站内链接做一次离线检查（`--offline`，不联网）；全仓外链检查改为 master 每日定时（01:00 UTC）并可手动触发，push 不再跑全量
- 05 桌宠参考 demo：日记与记忆的日期在 mock 下固定为 2026-10-01，mock 输出不再随运行日期变化；02 / 03 的 WebSocket 握手失败改为一行可读报错
- 品类文档与 `by-solution/01-qwen`：2026-10-10 下线的模型换成现行模型；Realtime 成本按 3.8 代改写；03 / 05 / 06 / 07 成本按 2026-10 目录价重算；改正同传「仅 Tina 音色」「约 3 秒」、「Qwen3-ASR + 热词」、v3.5 配系统音色等过时说法，以及失效的百炼文档链接和 CLI 包名
- 旧 demo `01 physical-sense`、`02 kit-chat`、`02 omni-realtime`、`03 voice-clone`：补 `--mock`（无 Key 时自动进入），live 依赖改为按需导入；`physical-sense` 不再打印 Key 片段
- 旧 demo `02 kit-chat`：视觉模型 `qwen-vl-plus`（2026-10-10 下线）换成 `qwen3.7-flash` 并关闭思考；播报从没有系统音色的 `cosyvoice-v3.5-flash` 换成 `cosyvoice-v3-flash`；`06 livetranslate-ws` 改用主线模型名
- 旧 demo `02 kit-chat`、`02 omni-realtime`、`03 voice-clone`、`06 livetranslate-ws`：DashScope SDK 依赖升到 `dashscope>=1.26.5`
- `awesome/open-source/README.md`：写清 HTML 大盘 vs MD 品类入口双轨与主品类映射
- 根 `README.md`：Discussions 未开启时入口改为 Issue，消除空转承诺
- 第 3 批：内容模板规范 v1 写入 `CONTRIBUTING.md`（商业产品卡、04-cases 条目、开源卡、内容格式通则）。公开标价保留，并区分首发价 / 现价 / MSRP；品类内其他模型改写入现有 `02-solution.md` 的小节
- 第 4 批：商业产品卡、公开案例与开源卡按同一套模板整理结构与字段；不新增价格或来源链接
- 第 5 批：给现有卡片和案例补来源 URL 与查证日期；按打开的官方页改冲突句，打不开的来源不写链接
- 第 6 批：04 / 08 / 09 技术方案补接入步骤、能力边界、官方文档三节；03 补接入步骤；01 / 02 对应标题改为二级标题。其他模型改为写入现有 `02-solution.md` 小节。根 README 脑洞实验室改为状态表，并链上网信办拟人化互动办法原文。行业速览来源列标「待核实」
- 第 7 批 7a：01 / 03 / 09 补商业产品卡与公开案例。openpilot 主卡改到开源 `_others`，01 分册留另见
- 第 7 批 7b：04 / 06 / 08 补商业产品卡与公开案例。W4 Plus 并入时空壶 W4 系列卡。Humane 停售句仍用 The Verge 与 TechCrunch，未加回 Reuters

## [2.5.0] - 2026-09-13

### 新增

#### 九品类完整版补齐（合并 #1 / #2 / #3）

- `04-agent-hardware`：商业 / 方案 / 算账 / 案例 / FAQ + `demo/intent-router`（mock 可跑）
- `06-ai-earphone`：完整文档 + `demo/livetranslate-ws`（`--mode mock`）
- `07-recorder`：完整文档 + `demo/map-reduce-summary`（mock 可跑）
- `08-smart-watch`：完整文档 + `demo/metrics-prompt`（mock 可跑）
- `09-embodied`：完整文档 + `demo/vla-intent-router`（mock 可跑）
- 对应 `awesome/commercial-products/by-category/` 产品卡补齐（含 01/02/03/05/09 与 04/06/07/08）

### 变更

- 根 `README.md`、`solutions/README.md`、`solutions/by-category/README.md`、`docs/index.html`：完整版计数 **4 → 9**（九品类均为完整版）
- 入口状态标签：04 / 06 / 07 / 08 / 09 由「占位版」改为「完整版」

## [2.4.0] - 2026-09-08

### 新增

#### `solutions/by-category/05-desktop-pet/` 升为完整版

- `01-business.md`：利润逻辑、四形态、客户画像、订阅未跑通、决策树、与玩具品类边界
- `03-cost.md`：BOM、三段式 / Realtime 云端量级、记忆日记增量、售价规模效应与空白模板
- `04-cases.md`：Looi / EMO / Vector / Eilik / 小智横评与可借鉴点
- `05-faq.md`：商业、链路选型、三路同步、记忆、拟人化互动合规
- `demo/stream-tag-parser/`：离线可跑的流式标签解析器（跨 token 缓冲、去标签、超限 WARN）

### 变更

- 根 `README.md`、`solutions/README.md`、`solutions/by-category/README.md`、`docs/index.html`：完整版计数 3 → 4，桌宠状态改为完整版
- `02-solution.md` 10.3 节：修正「每 token 清空缓冲」的错误示例，改为指向可跑 demo

## [2.3.0] - 2026-09-03

### 修复

九品类编号升格后，入口页、方案树、生态索引与若干交叉链接仍停在六品类旧编号，状态标签也和目录不一致。本版只做对齐，不改方案结论。

- 根 `README.md`、`solutions/README.md`、`docs/index.html`：品类数改为 9；AI 眼镜改回完整版、桌宠改回占位版；Agent 硬件 / 手表 / 具身从「计划中」改为已收录的占位版并补入口
- `solutions/by-solution/`：千问品类适配表补 04 / 08 / 09；小智方案页失效路径 `04-desktop-pet` / `05-ai-earphone` 改为 `05` / `06`
- `solutions/by-category/06-ai-earphone/`：录音卡交叉链接 `06-recorder` → `07-recorder`
- `awesome/`：Markdown 分册编号与 `solutions/by-category/` 对齐（桌宠 `04→05`、耳机 `05→06`、录音卡 `06→07`），并补 04 / 08 / 09 占位页与 `_others.md`
- `CONTRIBUTING.md`：删除已下线的 `future/README.md` 认领路径；新增品类编号示例改为 `10-` 起
- `faq.md`：补 Agent 硬件 / 手表 / 具身 FAQ 入口
- `solutions/benchmark/README.md`：已覆盖清单补上 Omni Realtime 与套件 push2talk 实测；待补项不再把已完成的方案 4 写成未做
- 04 / 08 / 09 品类补齐占位文件（`01-business` / `04-cases` / `05-faq` / `demo/README`），消除 README 死链

### 变更

- GitHub 仓库描述改为与 v2 定位一致（商业化案例库，不再写 starter kit）
- `docs/index.html`：删除「这个仓库的立场」区块

## [2.2.1] - 2026-08-20

### 新增

- `primer/03-kv-cache-quantization.md`：KV Cache 量化通识篇
- `docs/kv-cache-quantization.html`：配套交互式学习页

### 变更

- `docs/index.html` 与 `docs/omni-runtime-host.html`：由暗色靛蓝改为暖纸浅色画布

## [2.2.0] - 2026-08-20

### 变更

#### 模型代际更新（2026-08）

按新一代千问模型公开资料同步仓库模型信息：

- `solutions/by-solution/01-qwen/README.md`：能力地图补 Qwen3.8-Max、Qwen-Audio-3.0-Realtime / -TTS；1.3 节补 Realtime 协议两条模型线（Omni 全模态 / Audio-3.0 音频专用）与三档轮次控制；新增「模型代际速览」节与第三方评测速览（AA Speech-to-Speech Index、Speech Arena、Omni 对比，均标注以官方公布为准）
- `solutions/by-solution/01-qwen/omni-realtime/README.md`：第 7 节补音频专用 Qwen-Audio-3.0-Realtime 模型线说明（smart_turn / push-to-talk）
- `solutions/by-solution/README.md`：方案总览千问行补 Qwen-Audio-3.0
- `solutions/benchmark/README.md`：待补清单加入 Qwen-Audio-3.0-Realtime 实测项
- `faq.md`：Q5 实时对话方案补 Audio-3.0-Realtime；Q6 补 qwen3.8-max；Q8 TTS 补 Qwen-Audio-3.0-TTS 新一代能力
- `primer/01-open-weights.md`：补「旗舰级权重首次开放」动向（Qwen3.8-Max）
- `primer/02-model-size-chips.md`：规格档位表补 0.8B / 2B（穿戴与入门边缘）与 397B-A17B（云端 MoE，标注超出端侧范围）

### 修复

- `faq.md` 头部两个失效品类链接：桌宠 `04→05-desktop-pet`、AI 耳机 `05→06-ai-earphone`

### 案例

- `solutions/by-category/03-toys-companion/04-cases.md`：新增公开案例 Mooni M1（听力熊 Teeni.AI × 阿里云通义联名随身 AI 对话智能体，信源为极客公园等公开报道）

## [2.1.1] - 2026-08-20

### 变更

#### `docs/` 门面页与架构页视觉改版

两页统一到一套设计系统，去掉此前偏模板化的观感（径向光晕背景、标题 emoji、高饱和标签底色、纯系统字体）。

- 配色：近黑画布 `#0a0a0f` + 靛蓝强调色 `#4D6BFE`，层级由 1px 低透明度描边和抬升面色区分，不使用阴影与渐变装饰
- 字体：标题 Space Grotesk、正文 DM Sans、代码与数据 JetBrains Mono，经 Google Fonts 引入
- 版式：新增全大写宽字距英文 eyebrow 小标签与中文标题配对；分隔改用 `·` 中点而非粗分割线
- `docs/index.html` 结构重排为 导航 → 首屏 → 数据条 → 仓库立场 → 热门品类 → 深度方案 → 怎么用 → 生态索引 → 贡献 → 页脚；「怎么用」新增可一键复制的终端命令块
- `docs/omni-runtime-host.html` 沿用同一套 token；分类标签改为描边式，折叠箭头改用 CSS 三角，筛选栏在导航下方吸顶

### 修复

- 卡片与 callout 的渐变收尾由 `transparent` 关键字改为同色 alpha 0，消除 sRGB 插值经过透明黑导致的可见色带
- `html` 增加 `scroll-padding-top`，锚点跳转不再被吸顶导航遮挡标题
- 修正 `.sec-head p`、`.cta p`、`.role p` 后代选择器压过 `.eyebrow` 的优先级问题，eyebrow 标签恢复强调色

## [2.1.0] - 2026-08-19

### 新增

#### `solutions/by-solution/01-qwen/omni-realtime/` — Omni 实时端到端方案 · Runtime Host 中间层

千问方案的子形态：用 Qwen-Omni-Realtime 做端到端实时语音，配一层自建宿主（Runtime Host）把模型接到硬件上。适合桌面 / 伴随机器人等对首字延迟和拟人度要求高的高价值单品。内容基于真实项目配置快照做架构反推，已脱敏。

- `README.md` — 15 节方案主文档：链路总览、能力核对清单、六类职责、三条落地路径、三个执行语义、`session.update` 时机与四条硬约束、首包成本对照、成本结构、三阶段落地、三个坑、合规提示
- `session.update.template.json` — 脱敏首包模板，含三类前缀的代表性工具与全部占位槽
- `instructions.template.md` — 提示词骨架：章节顺序 + 六个动态槽位 + 各段写法
- `harness_skeleton.py` — Runtime Host 最小可运行骨架（MIT）：建连、装配、前缀路由、`function_call_output` 回传、事件注入、会话滚动、打断
- `.env.example` — 环境变量样例

#### `docs/omni-runtime-host.html` — 交互式架构页

Runtime Host 架构的可视化版本，含搜索、分类标签过滤、折叠区块，风格与门面页一致。

### 变更

- `solutions/by-solution/01-qwen.md` 升级为目录 `solutions/by-solution/01-qwen/`：原总览内容迁至 `01-qwen/README.md`，Omni 实时端到端方案作为子目录 `01-qwen/omni-realtime/` 收纳其下，避免读者误以为它是独立于千问的平级方案
- `01-qwen/README.md` 新增 1.3 节「端到端实时语音：Qwen-Omni-Realtime + Runtime Host 中间层」，能力地图补充 Realtime 指向
- `solutions/by-solution/README.md`、`solutions/README.md`、根 `README.md`、`docs/index.html` 同步更新入口与目录树至嵌套后的路径

### 修复

- 修正 `01-qwen/README.md` 品类适配表三个失效链接：桌宠 `04→05-desktop-pet`、AI 耳机 `05→06-ai-earphone`、录音卡 `06→07-recorder`

## [2.0.0] - 2026-06-24

### ⚠️ BREAKING CHANGE：仓库定位重构

仓库定位从**「AI 硬件 starter kit / 项目目录」**整体转向**「AI 硬件行业热门品类的商业化最佳实践案例库」**。
不是 API 文档镜像，不是开源项目导航，而是从「这门生意能不能做、怎么搭、怎么算账」出发的工程化案例集。

仓库定位**客观中立**：

- **示例方案**：以**千问大模型**作为示例方案进行端到端演示
- **后续会补充**：豆包 / Kimi / 智谱 / DeepSeek / OpenAI 等主流方案；优秀方案商的端到端方案；端侧/混合方案
- **欢迎贡献**：参见 `CONTRIBUTING.md`

### 新增

#### `solutions/` — 6 个热门品类的商业化方案（核心内容）

每个品类目录下统一结构：`README.md` + `01-business.md` + `02-solution.md` + `03-cost.md` + `04-cases.md` + `05-faq.md` + `demo/`。

- `01-toys-companion/` AI 玩具 / 陪伴 / 儿童伴学（**完整版**）
  - 自定义对话角色 + 声音克隆，IP 与儿童陪伴双线
  - 订阅制目前**未跑通**，多数处于第一年免费送阶段
- `02-desktop-pet/` 桌宠 / 毛绒（**占位版**）
  - 动作 / 情绪标签 + 情感 TTS，三路同步驱动表情、动作、语音
- `03-recorder/` 录音卡 / 会议盒子（**占位版**）
  - ASR + 纪要 Agent，2–5 分钟出结构化纪要
- `04-ai-earphone/` AI 耳机（**占位版**）
  - 实时翻译 / 对话 / 听记多用途；白牌 AI 化已成卖点，订阅化极度受限
- `05-ipc/` IPC / AI 视觉（**完整版**）
  - 视频以文搜图 + 摘要订阅
  - **唯一已知跑通**的 AI 硬件订阅样板间（Ring / Nest / Arlo / 萤石云 / TP-LINK）
- `06-ai-glasses/` AI 眼镜（**占位版**）
  - 多模态交互套件，端到端打包

#### `awesome/` — 生态资源索引（精选样板的全集补充）

- `awesome/open-source/` 开源项目索引（含 `ai-hardware-projects.html` 交互式目录页），按 6 大品类分类
- `awesome/commercial-products/` 在售商业化产品案例索引，含官网 / 形态 / 定价 / 目标市场 / AI 能力 / 公开数据 / 商业模式等结构化字段

#### `future/` — 路线图（待晋升的早期方向）

- `lobster.md` 具身智能 / 桌面服务机器人方向（含 VLA 端云协同、数据成本、商业化路径分析）
- `watch.md` 智能手表 / 健康可穿戴 AI 化方向（含 Whoop / Oura 订阅样板）
- `README.md` 收录原则与晋升至 `solutions/` 的判定标准

#### 其他根目录文件

- `faq.md` 跨品类通用 FAQ（Q1–Q28，覆盖商业模式 / 选型 / 形态 / 架构 / 合规 / 计费 / 账号 7 章）
- `CONTRIBUTING.md` 贡献指南（含「新增其他大模型方案」「新增方案商端到端方案」「新增品类」「新增开源项目」四类贡献路径）
- `docs/index.html` GitHub Pages 单文件门面页（暗色主题，Hero + 站位声明 + 6 品类卡片 + 角色入口 + 生态索引 + 路线图）
- `docs/README.md` GitHub Pages 启用说明

### 移除

#### 旧版仓库整体下线（v1.x 内容已不再适用新定位）

- `bom/`：5 份 BOM 清单（esp32-voice / quadruped / robot-arm / smart-glasses / vision-rover）
- `catalog/`：v1.1.0 重建后的 9 个端侧 AI 硬件主题目录（voice-ai / vision-ai / wearable / robot / toys / autonomous / edge-inference / dev-board / awesome-lists）
- `getting-started/`：10 篇 hands-on 教程（ESP32 Voice、SO-ARM100、OpenCat、OpenGlass、JetBot、Ollama、Home Assistant、Open_Duck_Mini、Klipper + Obico、ArduPilot）
- `docs/llm-integration-guide.md` / `docs/supply-chain-guide.md`
- `CATALOG.md`：旧根目录索引页

旧内容如需查阅，可在 git 历史中检出 `v1.1.0` tag 或 `68ed1e2` 之前的提交。

### 站位与脱敏原则

- 所有内容客观中立，不为单一厂商背书
- 严格脱敏：不包含具体客户名称、ARPU、转化率、合同金额；所有量级数据使用「个位数 / 十位数 / 百万级」等区间表达
- 订阅可行性统一使用「**已知跑通 / 未跑通**」框架描述

### License

- 内容采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 协议
- 代码采用 [MIT](./LICENSE) 协议

---

## [1.1.0] - 2026-06-22

### 重大变更：分类体系重建（严格 AI + 硬件双重过滤）

- 项目总数从 **908** 精简至 **194**（其中 176 个实际硬件项目 + 18 个 Awesome 参考合集）
- 分类从原先 9 个语义混乱的目录重建为 9 个端侧 AI 硬件主题：
  - 🎙️ `voice-ai.md` 语音对话 AI（26）
  - 👁️ `vision-ai.md` 视觉 AI / 相机（22）
  - 👓 `wearable.md` AI 可穿戴（17）
  - 🤖 `robot.md` AI 机器人（26）
  - 🧸 `toys.md` AI 玩具 / 桌宠（15）
  - 🚗 `autonomous.md` 自动驾驶 / 无人机（24）
  - ⚡ `edge-inference.md` 边缘推理 / TinyML（26）
  - 🔌 `dev-board.md` 开发板 / 参考硬件（20）
  - 📚 `awesome-lists.md` Awesome 合集（18）

### 新增

- `CHANGELOG.md`：版本变更记录
- `catalog/` 下 9 个新主题文件，统一模板：H1 + 筛选标准 + 项目表格（# / Project / ⭐ / Lang / Cost / Diff / Description / Link）+ 选型建议
- `README.md` 新增"精选项目全景"区块，附 8 个分类预览表
- `README.md` 新增 5 步 Quick Start：选赛道 → 看 BOM → 选开发板 → 接 LLM → 跑教程

### 变更

- `CATALOG.md` 重建为 9 段索引，每段显示 3 个代表项目
- `README.md` 文档导航更新为"200+ AI 硬件项目"
- 仓库可见性：private → **public**

### 移除

- 旧分类文件已移入回收站（保留备份）：
  - `catalog/ai-interact.md`
  - `catalog/ai-software.md`
  - `catalog/ai-vision.md`
  - `catalog/kids.md`
  - `catalog/maker.md`
  - `catalog/other.md`
  - `catalog/smart-home.md`
- 删除非 AI 类项目（约 714 条）：
  - 纯固件 / 嵌入式工具：ESP32Marauder、urh、nodemcu-firmware、platformio-core 等
  - 纯软件 / 与硬件无关：AutoGPT、VPN 脚本、Ubuntu 配置脚本、amazon-sagemaker-examples 等
  - 误分类：Embedded-Engineering-Roadmap、Meshtastic（LoRa mesh）、BCN3D-Moveo 等
  - 重复条目：OpenArm、AirSim、lidar-slam-detection 等

### 筛选标准

> AI 模型组件 + 硬件实现 + 公开仓库或完整教程 — 三者必须同时满足

---

## [1.0.2] - 2026-06-22

### 变更

- 索引页（`CATALOG.md`）每个分类显示 3 个代表项目
- 重新归类被误判为软件的硬件项目（360 → 249）
- 文档：`docs/llm-integration-guide.md` 重写阿里云通义多模态实时交互章节，新增千问 AI raw-protocol 方案
- 分类调整：消费电子 → 其他消费电子

### 新增

- 8 个硬件分类 + AI 软件 + 消费电子的结构

---

## [1.0.1] - 2026-06-21

### 变更

- 将 10 个 getting-started 教程按 3 个主题重组：Robotics / AI Apps / Tools
- 合并 Tools 到 AI Applications 区块
- 移除私有知识库引用，补充关联项目

---

## [1.0.0] - 2026-06-21

### 初始发布

- 10 个 getting-started 教程：ESP32 Voice Assistant、SO-ARM100、OpenCat、OpenGlass、JetBot、Ollama、Home Assistant、Open_Duck_Mini、Klipper + Obico、ArduPilot
- 908 个项目目录（catalog/）
- 5 份 BOM 清单（bom/）
- 文档：`docs/llm-integration-guide.md`、`docs/supply-chain-guide.md`
- MIT License、中英双语 README

[2.0.0]: https://github.com/smile-xuc/Bringup/compare/68ed1e2...v2.0.0
[1.1.0]: https://github.com/smile-xuc/Bringup/compare/5c8583a...cf399ee
[1.0.2]: https://github.com/smile-xuc/Bringup/compare/e8279cc...5c8583a
[1.0.1]: https://github.com/smile-xuc/Bringup/compare/762d811...e8279cc
[1.0.0]: https://github.com/smile-xuc/Bringup/commit/762d811
