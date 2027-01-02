<div align="center">

<a id="-bringup"></a>

<img src="./docs/app/icons/icon-192.png" width="112" alt="Bringup">

# Bringup

**AI 硬件行业知识库 — 把想法点亮，做成真实产品**

看懂 AI 硬件，做出 AI 硬件。

Bringup 是一个持续生长、开放共建的 AI 硬件行业知识库。<br/>
从真实的产品和用户需求出发，串联技术原理、商业逻辑与工程实践，<br/>
帮助关注 AI 硬件的朋友建立完整认知，也让想动手的人把想法点亮，做成真实产品。

[知识库官网](https://smile-xuc.github.io/Bringup/) ·
[专栏文章](https://smile-xuc.github.io/Bringup/articles.html) ·
[160+ 真机图鉴](https://smile-xuc.github.io/Bringup/products.html) ·
[商业产品文档](awesome/commercial-products/) ·
[9 大品类全案](solutions/by-category/) ·
[开源雷达](https://smile-xuc.github.io/Bringup/open-source.html) ·
[模型 × 芯片推理效率图](https://smile-xuc.github.io/Bringup/edge-inference.html) ·
[芯片融资跟踪](https://smile-xuc.github.io/Bringup/china-ai-chip-funding.html) ·
[在线体验中心](https://smile-xuc.github.io/Bringup/app/) ·
[参与共建](CONTRIBUTING.md)

[![License: CC BY 4.0](https://img.shields.io/badge/Docs-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[![demo-smoke](https://github.com/smile-xuc/Bringup/actions/workflows/demo-smoke.yml/badge.svg)](https://github.com/smile-xuc/Bringup/actions/workflows/demo-smoke.yml)
[![pages](https://github.com/smile-xuc/Bringup/actions/workflows/pages.yml/badge.svg)](https://github.com/smile-xuc/Bringup/actions/workflows/pages.yml)

<p align="center">
  <a href="https://smile-xuc.github.io/Bringup/">
    <img src="./.github/assets/plaza-home-hero.png" width="960" alt="Bringup 知识库首页第一屏：悬浮胶囊顶栏与主视觉「把想法点亮，做成真实产品」。点击打开知识库官网。">
  </a>
</p>

</div>

> 在硬件工程里，**Board Bring-up** 是新板打样回来第一次上电点亮的时刻。在 Bringup，从看懂一款 AI 硬件开始，一步步把自己的想法点亮成真实产品。

---

<a id="广场全景总览"></a>
<a id="快速开始"></a>
<a id="guide"></a>

## 五步读懂路径与阅读地图

零基础建议先从「01 行业入门」建立 4 个基础认知，再看真实品类、底层芯片与商业账本，最后动手点亮原型；已有经验的读者可直接切入最关心的一层。

| 阅读阶段 | 回答的问题 | 仓内核心内容 | 直达入口 |
|---|---|---|---|
| **01 · 行业入门** | 什么是 AI 硬件？三代语音架构、L1–L3、成本模式和端侧真相是什么？ | 4 个行业基础认知 + 5 篇站内 5 分钟直读入门科普（含三代架构、大模型速通、端侧真相、L1–L3 与 KV Cache 图解） | [5 分钟入门 ↗](https://smile-xuc.github.io/Bringup/#primer) · [入门与深度通识](primer/) |
| **02 · 行业品类** | 带着基础认知看：有哪些真实在售产品？解决了什么需求？ | 191 款在售前沿真机拆解（全部按发布时间倒序，另设 10 款停售/早期架构复盘档案）、9 大核心品类市场与公开案例 | [真机图鉴 ↗](https://smile-xuc.github.io/Bringup/products.html) · [GitHub 拆解库](awesome/commercial-products/) · [九大品类全案](#cognition) |
| **03 · 技术深潜** | 掀开外壳看底层：34 款芯片效率如何？多设备如何相互连接？ | 34 芯片 × 8 模型前沿曲线与实测矩阵、国产 AI 芯片融资跟踪、多设备互联架构、7 篇硬件人深度通识、5 种语音架构延迟实测与前沿专题解读 | [芯片效率图 ↗](https://smile-xuc.github.io/Bringup/edge-inference.html) · [芯片融资跟踪 ↗](https://smile-xuc.github.io/Bringup/china-ai-chip-funding.html) · [多设备互联 ↗](https://smile-xuc.github.io/Bringup/hardware-cascade.html) · [延迟实测](benchmark/) · [技术深潜](#tech) |
| **04 · 商业账本** | 谁已经收上钱了？硬件 BOM 和云端 Token 毛利生死线在哪？ | 13 个付费场景跑通状态、玩具/眼镜 BOM + 云账单对照、Friend 常开挂坠商业复盘、9 品类 `03-cost.md` 与在线跑测成本账本 | [商业账本速查](#business) · [成本账本 ↗](https://smile-xuc.github.io/Bringup/app/#/cost-lab) |
| **05 · 工程实践** | 如何选型、搭建、验证，最终做出一个真实产品？ | 在线体验中心（3 个轻量 Demo + 4 篇硬件分步组装教程，含小米哈基米机与 3 条 ESP32 路线）、9 个标准参考 Demo、58 个开源项目及其实现入口 | [在线体验 ↗](https://smile-xuc.github.io/Bringup/app/) · [工程入口](#engineering) · [开源雷达 ↗](https://smile-xuc.github.io/Bringup/open-source.html) |

**按目标快速开始**
- **刚关注 AI 硬件，5 分钟建立完整认知**：先看官网 [01 · 行业入门 ↗](https://smile-xuc.github.io/Bringup/#primer) 与 5 篇入门科普，再逛 [160+ 真机拆解](awesome/commercial-products/)。
- **评估赛道方向、算清生意账**：直奔 [商业账本速查](#business) 及各品类 `01-business.md`、`03-cost.md`。
- **选型芯片与架构、动手验证原型**：看 [芯片效率曲线 ↗](https://smile-xuc.github.io/Bringup/edge-inference.html)、[延迟实测](benchmark/)、[在线体验中心](https://smile-xuc.github.io/Bringup/app/) 与 [精选开源雷达](https://smile-xuc.github.io/Bringup/open-source.html)。

---

<a id="principles"></a>

## Bringup 的内容原则

> **每一次更新，都应该让一个已有的行业问题得到更好的回答。**
>
> 产品会换代，模型会升级，芯片会迭代。Bringup 持续积累的是经得起时间检验的行业认知、分析方法与实践经验。即便三年后，今天收录的大部分产品已经换代，Bringup 依然值得阅读。
>
> **了解 AI 硬件行业，看看 Bringup。**

---

<a id="primer"></a>

## 01 · 行业入门：看具体产品之前的 4 个基础认知与 5 篇速通

刚接触 AI 硬件的读者，建议先建立四条基本认知——**三代语音架构演进与多段式/全双工长期并存、L1/L2/L3 能力分层、设备成本与四种商业模式、以及端侧推理的物理真相**（[前往官网图文版 ↗](https://smile-xuc.github.io/Bringup/#primer)），再顺着 5 篇站内直读科普打通基础概念：

- [从天猫精灵到全双工：多段式与前后台架构为什么会并存？ ↗](https://smile-xuc.github.io/Bringup/voice-evolution.html) · 更新于 2026-12-20
- [谁都能看懂的大模型速通：大模型、Token、上下文与量化到底是什么？ ↗](https://smile-xuc.github.io/Bringup/llm-basics.html) · 更新于 2026-12-20
- [端侧推理真相：一定要本地大模型吗？本地跑就一定快吗？ ↗](https://smile-xuc.github.io/Bringup/edge-inference-basics.html) · 更新于 2026-12-20
- [同样是对硬件说话，背后差在哪？看懂语音硬件的 L1、L2、L3 ↗](https://smile-xuc.github.io/Bringup/voice-agent-runtime.html) · 更新于 2026-12-17
- [TurboQuant 解读：模型的「草稿纸」为什么会占满显存？ ↗](https://smile-xuc.github.io/Bringup/kv-cache-quantization.html) · 更新于 2026-08-20

---

<a id="cognition"></a>

## 02 · 行业品类：真实产品与九大核心赛道

### 在售商业产品拆解库（191 款前沿真机）

严守公开信源，聚焦已量产或高关注度前沿 AI 硬件（覆盖国内外主流模型与芯片技术栈），统一拆解**公开售价、AI 卖点、底层技术方案与商业模式**（同质化 SKU 收拢为速查对照表）；已停售 / 已断服及老世代产品独立沉淀至 [`archive/`](awesome/commercial-products/archive/README.md) 作为长期复盘样本。

- **入口**：[`awesome/commercial-products/`](awesome/commercial-products/)
- **近期收录**：新增 CES 2027 前后 21 款尚未入库的 AI 硬件，包括记忆眼镜 `Lawaken X Pro`、录音卡 `QwenNote A1`、本地小主机 `Khadas Mind Pro 96GB`、移动摄像机器人 `PIXY Cameraman` 等（完整名单见 [`CHANGELOG.md`](CHANGELOG.md)）。此前新增具身原型 `Vesper L1`（跃瓦创新 / Leapwatt，落地灯形态家庭跟拍相机，官网尚未开售），以及陪伴挂坠 `Friend`（2026-12 从买断改到高月费跑腿 Agent 的商业复盘）、录音笔 `Flowtica Scribe`、智能眼镜 `INMO GO3`（眼镜单机 SKU）、`Meta Ray-Ban Display`、`StackChan` 等产品拆解与公开信源核对（完整记录见 [`CHANGELOG.md`](CHANGELOG.md)）。

<a id="热门品类"></a>

### 九大核心品类全案（9 品类 × 6 篇 = 54 篇）

[按需求比较九大品类](solutions/by-category/) · [查看市场规模与数据口径](solutions/by-category/README.md#行业速览)

每个品类均按统一六件套（概述 / 商业判断 / 技术方案 / 成本算账 / 案例 / FAQ）+ 最小可跑参考 Demo 维护：

| 品类 | 核心场景与 AI 能力 | 快速跳转 |
|---|---|---|
| **01 · IPC / AI 视觉** | 事件摘要、自然语言找回放、自定义告警、每日看护总结、一键成片 | [商业](solutions/by-category/01-ipc/01-business.md) · [方案](solutions/by-category/01-ipc/02-solution.md) · [算账](solutions/by-category/01-ipc/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/01-ipc) |
| **02 · AI 眼镜** | 一看即懂（视觉问答）、面对面同传、给 AI 打电话、会议听记、波导提词 | [商业](solutions/by-category/02-ai-glasses/01-business.md) · [方案](solutions/by-category/02-ai-glasses/02-solution.md) · [算账](solutions/by-category/02-ai-glasses/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/02-ai-glasses) |
| **03 · AI 玩具 / 陪伴 / 伴学** | 爸妈声音克隆陪伴、每日学情日报、绘本拍照问答、口语陪练 | [商业](solutions/by-category/03-toys-companion/01-business.md) · [方案](solutions/by-category/03-toys-companion/02-solution.md) · [算账](solutions/by-category/03-toys-companion/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/03-toys-companion) |
| **04 · 本地算力 / Agent Box** | 边缘常开 Agent 盒 / 口袋与桌面本地大模型主机：端侧推理 + 7×24h 多 Agent 托管 | [商业](solutions/by-category/04-agent-hardware/01-business.md) · [方案](solutions/by-category/04-agent-hardware/02-solution.md) · [算账](solutions/by-category/04-agent-hardware/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/04-agent-hardware) |
| **05 · 桌宠** | 语音情绪与动作表情三路同步、每日记忆日记、BLE 降级对话 | [商业](solutions/by-category/05-desktop-pet/01-business.md) · [方案](solutions/by-category/05-desktop-pet/02-solution.md) · [算账](solutions/by-category/05-desktop-pet/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/05-desktop-pet) |
| **06 · AI 耳机** | 跨语言实时同传、随身语音对话、会议录音听记 | [商业](solutions/by-category/06-ai-earphone/01-business.md) · [方案](solutions/by-category/06-ai-earphone/02-solution.md) · [算账](solutions/by-category/06-ai-earphone/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/06-ai-earphone) |
| **07 · 录音卡 / 随身记忆** | 录音卡 / 录音豆 / 语音戒指 / 会议盒：转写纪要、无痕隐私与 Agent 派活 | [商业](solutions/by-category/07-recorder/01-business.md) · [方案](solutions/by-category/07-recorder/02-solution.md) · [算账](solutions/by-category/07-recorder/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/07-recorder) |
| **08 · 智能手表 / 健康可穿戴** | 端侧红线预警 + 云端心率/睡眠/血氧日报解读 + 会员订阅商业化 | [商业](solutions/by-category/08-smart-watch/01-business.md) · [方案](solutions/by-category/08-smart-watch/02-solution.md) · [算账](solutions/by-category/08-smart-watch/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/08-smart-watch) |
| **09 · 具身智能** | VLA 端云协同规划 + 本地安全门校验 + 机械臂 / 四足 / 人形多本体适配 | [商业](solutions/by-category/09-embodied/01-business.md) · [方案](solutions/by-category/09-embodied/02-solution.md) · [算账](solutions/by-category/09-embodied/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/09-embodied) |

<details>
<summary>展开：单品类标准六件套结构说明</summary>

```text
solutions/by-category/0X-xxxx/
├── README.md          # 1 分钟读完的品类概述
├── 01-business.md     # 商业模式与市场判断
├── 02-solution.md     # 技术方案：推荐架构 + 接入步骤 + 多模型补充
├── 03-cost.md         # BOM + 云端用量 + 算账模型
├── 04-cases.md        # 脱敏案例与公开案例
├── 05-faq.md          # 客户高频问答与合规红线
└── demo/              # 最小可跑参考 Demo（无 Key 自动离线 mock）
```

</details>

---

<a id="tech"></a>

## 03 · 技术深潜：芯片前沿、延迟实测与架构演进

### 1. 硬件人深度 7 篇 AI 通识（[`primer/`](primer/)）

承接上面 5 篇零基础速通，按「**端云切分 → 芯片与显存压缩 → 记忆、Token 计费与授权**」重排顺序，专门帮助硬件、供应链与产品团队看懂技术边界、算清账本、谈对合同：
- `06 端云协同切分` → `02 模型规格与芯片载体` → `03 KV Cache 量化` → `05 蒸馏与端侧小模型` → `07 上下文与长记忆` → `04 Token 与计费账本` → `01 开放权重与授权`

### 2. 五种语音硬件架构体感延迟实测（[`benchmark/`](benchmark/)）

按同一组语音样本，比较从说完话到收到首帧音频的等待时间。首页的 347 ms 到 5.5 s 对应轻度问答。下表沿用[方案横评汇总](solutions/by-solution/README.md#方案延迟横评)中的轻度、复杂、搜索三档。[另存的 JSON 样本](benchmark/results/)包含轻度、中度、复杂三档，不能混用。

| 架构路线 | 轻度问答 | 复杂推理 | 联网搜索 | 语义打断 |
|---|---:|---:|---:|---|
| 传统串接（ASR → LLM → TTS，阻塞式） | 5,502 ms | 9,449 ms | 7,416 ms | 不支持 |
| 流式串接（ASR → LLM → TTS，流式） | 2,473 ms | 2,846 ms | 2,980 ms | 不支持 |
| 端到端多模态（HTTP 流式，参考实现：Qwen-Omni） | 1,204 ms | 1,317 ms | 1,318 ms | 支持 |
| 全双工开发套件（参考实现：百炼硬件 Agent 平台） | 997 ms | 1,058 ms | 1,660 ms | 支持 |
| 端到端全双工（WebSocket，参考实现：Qwen-Omni Realtime） | 347 ms | 375 ms | 433 ms | 支持 |

> 表中百炼 / Qwen-Omni 是当前内置的可复现参考实现之一，欢迎共建扩展更多模型栈。表内数字只代表对应样本和测试条件，设备上的实际等待还受网络、端点检测和播放缓冲影响。[查看测试条件与复现脚本](benchmark/)

<a id="深度原理交互长文"></a>
<a id="生态雷达与深度原理"></a>

### 3. 专题深度解读与跨品类方案

- **8 套跨品类核心架构方案**（[`solutions/by-solution/`](solutions/by-solution/)，另附开发者工具导读与历史归档）：涵盖主流模型对照、小智开源生态、端云协同、具身智能、Agent Harness 与开发板使能平台。
- **前沿专题解读与交互式图解**：
  - [模型没换，速度翻倍：OpenAI Skydive 的实时流式架构分析 ↗](https://smile-xuc.github.io/Bringup/skydive-architecture.html) · 更新于 2026-12-19
  - [专考普通人 1 分钟就能做对的小事：Google DeepMind《人类第一次考试》↗](https://smile-xuc.github.io/Bringup/hfe.html) · 更新于 2026-12-05
  - [最强 AI 离靠谱的“贴身管家”还有多远？看懂 OpenAI LifeVal 评测逻辑 ↗](https://smile-xuc.github.io/Bringup/lifeval.html) · 更新于 2026-11-29
  - [Personal Agent 设备，会是什么样？↗](https://smile-xuc.github.io/Bringup/personal-agent.html) · 更新于 2026-12-04
  - [端云实时交互 + Harness 架构拆解（以 Qwen-Omni-Realtime 为例）↗](https://smile-xuc.github.io/Bringup/omni-runtime-host.html) · 更新于 2026-10-04

<a id="多设备协同"></a>

### 4. 多设备互联架构：所有 AI 硬件，都应该「相互连接」

[打开多设备互联架构全文 ↗](https://smile-xuc.github.io/Bringup/hardware-cascade.html) · 更新于 2026-12-20 · 下文是用于讨论终端分工的架构设想，具体产品的连接能力以各品类文档为准。

每台 AI 硬件，不应该都是一座信息孤岛。所有 AI 硬件都应该相互连接：独自用时直连云端、零门槛起步，不必经过手机；靠近彼此后自动交接算力与记忆，让设备之间真正开始互相配合。任务按每个节点当时接得住什么来分配：先看能力，再看忙不忙，再看该不该打断。

手机是常见通道，而不是必经节点；大多数手机只转发，不调度。有 AgentBox 时，前台调度和后台任务默认都在盒子上完成；只有具备前台调度能力的手机，才把前台留在手机上。没有盒子时，各硬件也可直连云端模型独立工作；节点掉线或过载时，交回下一跳接得住的节点（有盒子回盒子，无盒子交云端）。

今天不少在售产品仍是「设备 + 手机 App」的信息孤岛——单独能用往往只是第一步，**真正的相互连接要的是能被调度、能和别的节点交接算力与记忆**。各品类文档会分开写清「今天实际怎么连」和「要实现互联还差什么」。

<a id="edge-inference"></a>

### 5. 模型 × 芯片推理效率图

[打开模型 × 芯片推理效率图](https://smile-xuc.github.io/Bringup/edge-inference.html) · [直接查看示例的模型配置](https://smile-xuc.github.io/Bringup/edge-inference.html?example=9b#matrix) · [离线单文件](./docs/edge-inference.html)

**把采集、推理和执行分开决定。** 例如录音卡在本机采集，附近的电脑可以处理逐字稿，云端可以按需承担长文整理。如果原始音频必须留在本地，还要单独验证离线转写。仅把摘要迁到本地，音频依然可能上传。

| 任务要求 | 优先评估 | 决定能否落地的指标 |
|---|---|---|
| 离线唤醒、即时控制 | 设备本机 | 待机功耗、误唤醒率、断网成功率 |
| 读完长会议、检索私有材料 | 手机、电脑或局域网盒子 | 可用内存、读入速度、持续负载下的温升 |
| 偶发的复杂规划或生成 | 云端或端云协同 | 成功率、网络等待、单次费用、数据授权 |

<details>
<summary>同一个模型，读入和生成的排名为什么会互换？</summary>

| Qwen3.5-9B · 同一量化版本 | 读入 16K（tok/s） | 生成 512（tok/s） |
|---|---:|---:|
| Apple M5 Max | 1,590 | **75.9** |
| NVIDIA GB10 | **2,239** | 36.8 |

[BAEM1N 跨平台测试 · Track B](https://github.com/BAEM1N/llm-bench) 使用 llama.cpp 和 Q4_K_M，取 5 次中位数。两列是独立测试。GB10 读长文更快，M5 Max 连续生成更快。要判断整场会议多久出纪要，还需测转写、分段、传输和实际输出长度。

[![模型与芯片推理效率图局部预览。Qwen3.5-9B 列中的 M5 Max 和 GB10 是上表两条公开参考，其余斜纹格为推算。](./.github/assets/edge-inference-matrix.png)](https://smile-xuc.github.io/Bringup/edge-inference.html?example=9b#matrix)

**读图边界**　公开快照包含 34 个硬件平台、8 个模型、73 条基准记录。其中 7 个平台为预测配置。部分组合只有推算，点击单元格可查条件和来源。云价快照为 2026-12-07，全年按 7×24 满载估算。采购前应换成实际负载、成交价和电费。

[读选型方法和证据说明](./solutions/by-solution/06-edge-hybrid.md#edge-inference) · [模型与芯片](./primer/02-model-size-chips.md) · [上下文与内存](./primer/03-kv-cache-quantization.md) · [端云分工](./primer/06-edge-cloud.md)

</details>

---

<a id="business"></a>

<a id="选型与算账速查"></a>

## 04 · 商业账本：价值分层、付费锚点与算账模型

> **关于成本测算的说明**：这里所有的硬件 BOM、授权费和云端用量测算，都是按公开市场价格估算的参考，不是实际成交价。真正在市场里赚到钱的玩家，往往具备不在公开市场流通的供应链谈判和成本控制能力，这也是中国 AI 硬件产业链高度集中所独有的优势。看这部分时重点看清成本构成就行，真实做项目请换回你自己的供应链报价和合同单价。

<a id="ai-硬件方案分层"></a>

### 1. 先判方案厚薄：AI 硬件三层价值模型（L1 / L2 / L3）

几乎所有 AI 硬件都以语音或极简交互作为入口，背后至少有一层意图路由。真正的成本与体验差距不在「有没有语音」，而在入口后面挂了多厚（查证基准：2026-10）：

| 层级 | 定义与技术特征 | 商业与授权锚点 | 典型形态 |
|---|---|---|---|
| **L1 · 交互与控制（轻量）** | 快问快答 + 设备控制；有意图路由，但不跑复杂多步规划与长任务 | 算力与逻辑薄，常见授权约 1～10 元/台/年（亦有 <5 元/设备终身方案） | 智能音箱、简单物联、基础语音遥控 |
| **L2 · 任务完成（Harness）** | 语音背后接本地或云端 Agent 运行时，调工具、管记忆、多步推理把事办完 | 贵在「能办事」而非「能听见」；按云端用量或高级服务溢价 | 随身个人助理、办公 Agent 硬件、桌面 AI 中枢 |
| **L3 · 生成与外设闭环** | 叠加生图/生视频等生成能力，或接打印机、机械臂等物理执行器形成「说一句 → 生成 → 落地」 | 可叠在 L1 或 L2 之上；按耗材、硬件溢价或生成额度变现 | 儿童一句话生图打印机、桌面/协作机械臂 |

> 看任何一款 AI 硬件时，优先问三句：① 入口是否是语音或极简界面？ ② 背后有没有 Agent Harness 完成多步任务？ ③ 有没有内容生成或物理执行闭环？

<a id="monetization"></a>

### 2. 13 个「能收费」亮点功能与付费锚点速查

下面列出 9 大品类的收费方式和待验证假设。表内价格沿用 2026 年 10 月的案例口径，标为“已跑通”只表示已有相应付费产品，不能据此推断续费率或盈利能力。体验中的时长均为场景示例。可按品类核对[产品与服务来源](awesome/commercial-products/by-category/)。

| 品类 | 亮点功能 | 一句话体验 | 付费锚点与市场跑通状态 |
|---|---|---|---|
| IPC | 自然语言找回放 | 「找昨晚小孩跳沙发那段」→ 5 秒定位 | AI 订阅 5～9.9 元/月（已跑通） |
| IPC | 每日 AI 精彩片段 | 自动剪出今日 30 秒家庭/宠物 vlog | 云存 + AI 套餐加值 |
| 眼镜 | 一看即懂 | 看一眼菜单/药盒/路牌 → 耳机播报翻译与建议 | 硬件溢价 + 翻译功能包（探索期） |
| 眼镜 | 给 AI 打电话 | 按住镜腿实时看眼前画面、边走边聊 | 旗舰档硬件溢价 |
| 玩具 | 爸妈声音陪伴 | 家长录 20 秒 → 用爸妈声音给孩子讲故事 | 硬件一次性溢价（亲情包） |
| 伴学 | 每日学情日报 | 自动汇总今日所学、情绪变化与鼓励建议 | 伴学订阅（探索期） |
| Agent | 一句话多步编排 | 「明早七点叫我，若杭州下雨提前半小时」端云协同 | 硬件溢价（纯订阅已知难跑通） |
| 桌宠 | 情绪 → 动作联动 | 识别语气触发实体表情屏、摇头与摆手 + 陪伴日记 | 硬件买断，云端成本摊入售价 |
| 耳机 | 面对面实时同传 | 开会跨语言同传，免看屏幕边听边说 | 硬件溢价 + 可选时长/离线包 |
| 录音卡 | 一键结构化纪要 | 会后 3 分钟出摘要、决策、待办与原句回溯 | 硬件 + 按月/时长套餐（Plaud 等已跑通） |
| 手表 | 红线预警 + 健康日报 | 本地红线秒级震动 + 云端睡眠/心率/血氧解读日报 | 硬件为主；海外健康会员订阅已跑通（WHOOP / Oura） |
| 具身 | 视觉引导机械臂 | 「把螺丝放进左边盒子」→ 腕部相机看图过安全门执行 | 本体销售 + 场景集成交付 |
| 跨品类 | 随身入口派活给 Agent | 对眼镜/耳机/录音卡说一句话，后台电脑/云端 Agent 办完推回 | Agent 订阅 / 用量额度（探索期） |

### 3. BOM 与云端算账模型

- 各品类硬件 BOM、云端 Token 消耗与毛利测算见 `solutions/by-category/<品类>/03-cost.md`；
- 如需代入自己的合同单价核对真实调用账单差额，可直接使用 [跑测成本账本 ↗](https://smile-xuc.github.io/Bringup/app/#/cost-lab)。

### 4. 商业案例：常开挂坠为什么从买断改成高月费

Friend 是持续有公开商业反馈的陪伴硬件。它先卖会议记录仪，再改成 $99–$249 USD 买断的情感挂坠，2026-12-22 又改成主动办事的跑腿 Agent，硬件加软件收到 $999 USD/月。创始人称活跃用户每月推理成本约 $500–$900 USD；当时总用户约 5,000 人，拥有挂坠的只有几百人。买断价扛不住全天候云端推理，大额投放也没有换成大众留存。完整时间线、没跑通的账和三条可执行建议见 [Friend 公开案例](solutions/by-category/03-toys-companion/04-cases.md)，定价与状态见 [Friend 产品卡](awesome/commercial-products/by-category/03-toys-companion.md)。

<details>
<summary>算一笔录音卡的账，摘要移到本地，两年能省多少钱？</summary>

**只计算真正被替代的云费。** 假设每台录音卡每月处理 10 小时，使用两年，共 240 小时。按[录音卡成本表中的按时长计费示例](./solutions/by-category/07-recorder/03-cost.md)估算，比较两种变化。

| 迁到本地的环节 | 用量与假设单价 | 两年最多可省 |
|---|---:|---:|
| 转写和摘要 | 240 小时 × 约 0.3–0.8 元/小时 | 约 72–192 元 |
| 仅摘要，转写仍在云端 | 240 小时 × 约 0.01 元/小时 | **约 2.4 元** |

这里沿用 2026 年 10 月成本表中的旧方案假设。当前 Demo 使用另一组模型，需按实际账单重算。两种估算均未扣除本地耗电、额外内存、散热和维护费用。

如果只是为了节省摘要费用，额外硬件的预算就很小。若用户愿为离线、隐私或更短等待付费，应单独验证这些收益。再按 **单台净收益 = 可省云费 + 新增收入 − 新增硬件成本 − 运行维护费** 比较方案。

</details>

---

<a id="engineering"></a>

<a id="在线体验与原型验证"></a>

## 05 · 工程实践：选型、原型验证与参考实现

> **关于参考实现的中立说明**：本仓库提供了一套从网页试跑到 Python / ESP32 原型的完整可复现参考实现（当前内置云端示例以百炼 / Qwen 系列为主），用来快速摸清交互体验、延迟与成本；工程边界和架构设计同样适用于其他模型与云平台，欢迎通过 PR 补充更多模型栈与硬件参考实现。

### 1. 三步完成从验证到动手

拿同一段会议录音，分别跑候选方案。核对决策、负责人和截止时间能否回到原话，记录从停止录音到拿到纪要的等待时间和单次费用。最后断网重试，看哪些步骤仍能工作。[打开纪要回放](https://smile-xuc.github.io/Bringup/app/#/s/07-recorder.bailian/default)

**回放能说明交互流程，推理矩阵能筛选硬件，目标设备上的真实任务才能验证速度、续航和可用性。**

1. **浏览器免 Key 预览**：打开 [在线体验中心 ↗](https://smile-xuc.github.io/Bringup/app/)，直接查看 9 大品类全链路样本回放、精选样板（`一看即懂`、`会议纪要`）与 [开发者能力实验室 ↗](https://smile-xuc.github.io/Bringup/app/#/lab)。
2. **自有 Key 网页真跑与核账（BYOK）**：填入自己的 API Key（默认直连官方接入点，录音卡实时会议转写需另配自托管网关），可真跑单次多模态任务、[实时看说会话 `#/session` ↗](https://smile-xuc.github.io/Bringup/app/#/session) 与 [成本账本 `#/cost-lab` ↗](https://smile-xuc.github.io/Bringup/app/#/cost-lab)。
3. **本地代码与第一块开发板**：
   - **9 个标准 Python 参考 Demo**：路径统一为 `solutions/by-category/<品类>/demo/`，无 Key 执行 `python3 run.py` 自动离线 mock，填入 `.env` 即可切换真实调用（规范见 [`solutions/demo-standard/`](solutions/demo-standard/)）。
   - **4 篇硬件分步组装教程**：覆盖小米开源「哈基米机 HachimoDock」桌面 AI 伴侣（5 步复刻指南）与 3 条经典 ESP32 路线（小智 Wi-Fi 语音终端、ESP32 Camera 拍照问答、ESP-Skainet 离线语音控制），含避坑提示、原型 BOM 与预算估算器（见 [硬件组装教程 ↗](https://smile-xuc.github.io/Bringup/app/#/hardware)）。

<a id="百炼参考-demo"></a>

<details>
<summary>展开：9 个品类本地参考 Demo 路径与浏览器真跑运行边界</summary>

| # | 品类 Demo 目录 | 当前内置参考链路 | 在线回放 / 网页真跑 |
|---|---|---|---|
| 01 | [`solutions/by-category/01-ipc/demo/bailian/`](solutions/by-category/01-ipc/demo/bailian/) | 事件抓拍 → `qwen3.7-flash` 事件卡 → 自然语言检索 → 看护日报 | [打开 01 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/c/01-ipc) |
| 02 | [`solutions/by-category/02-ai-glasses/demo/bailian/`](solutions/by-category/02-ai-glasses/demo/bailian/) | `qwen3.8-omni-flash` 看图问答 + TTS；`--realtime` 实时视频通话 | [打开 02 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/c/02-ai-glasses) |
| 03 | [`solutions/by-category/03-toys-companion/demo/bailian/`](solutions/by-category/03-toys-companion/demo/bailian/) | 按键说话 + 摄像头 → `qwen3.8-omni-flash-realtime` + 动作灯光工具 | [打开 03 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/c/03-toys-companion) |
| 04 | [`solutions/by-category/04-agent-hardware/demo/bailian/`](solutions/by-category/04-agent-hardware/demo/bailian/) | 端侧规则先执行 → `qwen3.8-flash` 多轮工具编排 + 断网降级 | [打开 04 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/c/04-agent-hardware) |
| 05 | [`solutions/by-category/05-desktop-pet/demo/bailian/`](solutions/by-category/05-desktop-pet/demo/bailian/) | `qwen3.8-omni-flash-realtime` 表情动作同步 + `qwen3.7-flash` 记忆日记 | [打开 05 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/c/05-desktop-pet) |
| 06 | [`solutions/by-category/06-ai-earphone/demo/bailian/`](solutions/by-category/06-ai-earphone/demo/bailian/) | `qwen3.8-livetranslate-flash-realtime` 实时同传字幕 + 译音 + 说话人区分 | [打开 06 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/c/06-ai-earphone) |
| 07 | [`solutions/by-category/07-recorder/demo/bailian/`](solutions/by-category/07-recorder/demo/bailian/) | `qwen-audio-3.1-asr-flash-filetrans` 异步转写 → `qwen3.8-flash` 纪要 | [打开 07 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/c/07-recorder) |
| 08 | [`solutions/by-category/08-smart-watch/demo/bailian/`](solutions/by-category/08-smart-watch/demo/bailian/) | 本地红线规则先判 → `qwen3.7-flash` 结构化健康日报 → 表盘卡片 | [打开 08 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/c/08-smart-watch) |
| 09 | [`solutions/by-category/09-embodied/demo/bailian/`](solutions/by-category/09-embodied/demo/bailian/) | 腕部相机画面 + 指令 → `qwen3.8-flash` 逐步调用技能（过本地安全门） | [打开 09 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/c/09-embodied) |

- **凭证与安全**：网页在本机浏览器保存 Key。默认直连官方接口，实时连接建立时会使用凭证，不写入页面地址、浏览历史或导出文件。选择自托管实时转写网关前，请核对[网关的凭证与音频处理方式](services/asr-gateway/)。
- **实时会话与记忆**：看说体验单通最长 30 分钟，支持语音插话打断、主动条件监视（最多并行两项）、断线有限次重连与本机多记忆库向量检索；验证清单见 [`internal/VERIFY_BROWSER.md`](internal/VERIFY_BROWSER.md)。

</details>

### 2. 开源 AI 硬件雷达

[在线检索](https://smile-xuc.github.io/Bringup/open-source.html) · [按品类读分册](awesome/open-source/) · [历史归档](awesome/open-source/archive.md)

58 个项目按三层组织，每张卡都能找到一个具体的硬件问题、对应的实现入口和需要验证的工程取舍。

| 从哪里开始 | 可以先看 |
|---|---|
| [产品原型](https://smile-xuc.github.io/Bringup/open-source.html#prototype) · 能做出什么设备？ | Omi、reSpeaker Clip、微雪语音手表参考板 |
| [系统架构](https://smile-xuc.github.io/Bringup/open-source.html#architecture) · 设备、应用和服务怎样协作？ | 小智、Pipecat、Muse Gadget SDK、Frigate |
| [底层能力](https://smile-xuc.github.io/Bringup/open-source.html#component) · 具体功能用什么实现？ | ESP-VISION、ESP-SR、MNN、llama.cpp |

<a id="diy-硬件"></a>

### 3. DIY 硬件

从一块屏、一块开发板和一个外壳开始，看看如何做一个挂件、工牌或摆件。[浏览 DIY 硬件](awesome/diy-hardware/)

<a id="repo-map"></a>

<details>
<summary>展开：仓库完整目录结构</summary>

```text
Bringup/
├── awesome/
│   ├── diy-hardware/         # 自制硬件项目与制作记录
│   ├── commercial-products/  # 191 款在售前沿真机拆解 + archive/ 停售断服复盘
│   └── open-source/          # 开源项目三层索引、品类分册与 archive.md
├── solutions/
│   ├── by-category/          # 九大核心品类全案（01-ipc ～ 09-embodied）
│   ├── by-solution/          # 8 套核心架构方案 + 开发者工具导读 + archive/
│   └── demo-standard/        # 参考 Demo 统一规范、模板与 CI 自检
├── primer/                   # 硬件人必读 7 篇 AI 通识（01–07）
├── benchmark/                # 五种语音交互架构体感延迟实测脚本与音频样本
├── services/asr-gateway/     # 可选自托管 BYOK 实时会议语音网关
├── docs/                     # GitHub Pages 官网、开源雷达、专题长文与体验中心 PWA
├── internal/                 # 研发验收标准、项目定位准则与质量基线
├── faq.md                    # 跨品类通用 FAQ
├── CHANGELOG.md              # 持续维护版本记录
└── CONTRIBUTING.md           # 贡献指南与卡片收录规范
```

</details>

---

<a id="参与贡献"></a>
<a id="反馈与交流"></a>

## 参与共建

每一次能让一个行业问题得到更好回答的补充，都值得留给后来的人。拆解一款新产品、复盘一个停售项目、校准一笔真实的 BOM 或云端账单，或是补充新的模型栈与硬件参考实现，都欢迎提交 PR 或 Issue。

| 贡献类型 | 提交位置与说明 |
|---|---|
| **新增商业产品拆解 / 停售复盘** | 在 [`awesome/commercial-products/`](awesome/commercial-products/) 对应 `by-category/` 下追加产品卡（须写明具体 AI 能力与公开信源） |
| **新增开源硬件项目** | 按[收录三问](CONTRIBUTING.md#推荐开源项目)更新 [JSON 数据](docs/data/open-source.json)，运行生成脚本同步分册 |
| **新增技术方案 / 多模型参考栈 / 成本校准** | 在 [`solutions/by-solution/`](solutions/by-solution/) 新增横切方案，或校准各品类 `03-cost.md` / `04-cases.md` 与 `benchmark/` |
| **新增完整品类** | 在 [`solutions/by-category/`](solutions/by-category/) 下按统一六件套 + 标准参考 Demo 提交新赛道 |

[一页贡献指南](CONTRIBUTING.md) · [提交修改前自查](.github/PULL_REQUEST_TEMPLATE.md) · [补充证据或反例](https://github.com/smile-xuc/Bringup/issues/new?template=evidence.md) · [安全说明](SECURITY.md) · [社区准则](CODE_OF_CONDUCT.md)

PR 会自动运行无 Key mock 冒烟、站内死链检查及 Pages 浏览器回归测试。

- **问题反馈 / 收录申请 / 行业交流**：提交 [GitHub Issues](https://github.com/smile-xuc/Bringup/issues)
- **商业化合作交流**：新建 Issue，标题以 `[business]` 开头

---

## License

| 内容范围 | 许可协议 |
|---|---|
| 文档（Markdown、表格、架构图、网页文章） | [**CC BY 4.0**](https://creativecommons.org/licenses/by/4.0/) — 可自由复制、修改、商用，需署名来源 |
| 代码（`demo/`、`docs/app/`、`services/` 下的脚本与示例） | [**MIT**](LICENSE) — 可自由使用，无担保 |

第三方协议说明：参考实现中调用的第三方云服务 SDK 或上游开源框架遵循各自原厂/上游协议，具体商业集成边界见各项目卡片说明。
