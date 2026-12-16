<a id="-bringup"></a>
<a id="bringup"></a>

# <img src="./docs/app/icons/icon-192.png" width="38" alt=""> Bringup · AI 硬件全景指南

**看懂 AI 硬件，做出 AI 硬件。**

从一副眼镜、一张录音卡开始，了解九类产品解决了什么问题，背后的技术怎么工作，又靠什么赚钱。想动手时，可以打开样本、运行原型，自己验证。

[阅读全景指南](https://smile-xuc.github.io/Bringup/) · [模型 × 芯片推理效率图](https://smile-xuc.github.io/Bringup/edge-inference.html) · [体验中心](https://smile-xuc.github.io/Bringup/app/) · [开源项目雷达](https://smile-xuc.github.io/Bringup/open-source.html)

<a id="广场全景总览"></a>
<a id="快速开始"></a>
<a id="guide"></a>

| 阅读路径 | 核心问题 | 拿一场会来拆解 |
|---|---|---|
| **[01 行业认知](#热门品类)** | 专用设备解决了什么问题？ | 比较[耳机](./solutions/by-category/06-ai-earphone/)和[录音卡](./solutions/by-category/07-recorder/)，看当场听懂与会后核对有什么不同 |
| **[02 技术洞察](#edge-inference)** | 哪些任务值得留在本地？ | 拆开[录音、转写、摘要](./solutions/by-solution/06-edge-hybrid.md)，看音频和文字分别去了哪里 |
| **[03 商业判断](#选型与算账速查)** | 卖出设备以后，谁为服务付费？ | 从[单台成本](./solutions/by-category/07-recorder/03-cost.md)算出每月多录一小时，谁要多付多少钱 |
| **[04 工程实践](#在线体验与原型验证)** | 怎样验证真实体验？ | [打开会议样本](https://smile-xuc.github.io/Bringup/app/#/s/07-recorder.bailian/default)，核对每条待办能否找到原话 |

[专题与资料库](#生态雷达与深度原理) · [DIY 硬件](#diy-硬件) · [多设备协同](#多设备协同) · [目录树](#repo-map) · [参与贡献](#参与贡献)

<a id="热门品类"></a>

## 01　行业认知 · 九类 AI 硬件，分别解决什么问题？

**同一句话，两个价值完全不同的时刻。** 开会时，翻译要赶在对方换话题前送到耳边。会后复盘时，记录要能分清谁承诺了什么、原话在哪里。前者要看对话能否顺畅进行，后者要看核对一条待办要花多久。

把产品放回使用场景，技术和商业问题就连了起来。耳机要在佩戴、收音和响应速度之间取舍。录音卡要保证记录完整，还得算清每多录一小时，谁来承担转写和整理的费用。

[按四种用途看九类产品](./solutions/by-category/#行业速览) · [从在售与停服案例核对产品承诺](./awesome/commercial-products/)

### 一台设备背后，谁收钱，谁承担成本？

| 参与方 | 以录音卡为例 | 需要查证的条件 |
|---|---|---|
| 用户与采购方 | 买设备，也可能购买转写分钟数或团队服务 | 赠送时长、超额费用、能否导出和离线使用 |
| 品牌与运营方 | 收硬件款，持续承担云服务、更新与售后 | 一次销售的毛利能覆盖多久的服务，重度用户是否需要另收费 |
| 芯片、模组与方案商 | 提供采集、存储和本地计算能力 | 单台物料成本、按台授权、适配费与后续维护分别由谁承担 |
| 模型与云服务商 | 处理音频和逐字稿 | 转写按时长还是 Token 收费，摘要、存储和重试是否另计 |

**端侧推理改变了成本发生的时间。** 云端按使用量持续付费，增加内存和算力往往要在出货时先付钱。使用频次、设备寿命和本地能替代的任务比例，会改变同一颗芯片的商业价值。

### 九类产品对照

按典型用途比较。先找同一件事还有谁能做，再看什么条件会让专用设备失去优势。

| 品类 | 硬件多做了什么，还要验证什么 | 快速跳转 |
|---|---|---|
| **01 · [IPC / AI 视觉](./solutions/by-category/01-ipc/)** | 固定位置持续记录。搜到一个事件时，能否准确跳回原片？ | [商业](./solutions/by-category/01-ipc/01-business.md) · [方案](./solutions/by-category/01-ipc/02-solution.md) · [算账](./solutions/by-category/01-ipc/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/01-ipc) |
| **02 · [AI 眼镜](./solutions/by-category/02-ai-glasses/)** | 腾出双手，沿视线拍摄。遇到小字和逆光，能否看清要问的东西？ | [商业](./solutions/by-category/02-ai-glasses/01-business.md) · [方案](./solutions/by-category/02-ai-glasses/02-solution.md) · [算账](./solutions/by-category/02-ai-glasses/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/02-ai-glasses) |
| **03 · [AI 玩具 / 陪伴 / 伴学](./solutions/by-category/03-toys-companion/)** | 把对话和玩具动作放在一起。新鲜感过后，孩子还会主动互动吗？ | [商业](./solutions/by-category/03-toys-companion/01-business.md) · [方案](./solutions/by-category/03-toys-companion/02-solution.md) · [算账](./solutions/by-category/03-toys-companion/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/03-toys-companion) |
| **04 · [Agent 硬件](./solutions/by-category/04-agent-hardware/)** | 把口头请求交给常在线的助手。任务中断后，能否查明执行到了哪一步？ | [商业](./solutions/by-category/04-agent-hardware/01-business.md) · [方案](./solutions/by-category/04-agent-hardware/02-solution.md) · [算账](./solutions/by-category/04-agent-hardware/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/04-agent-hardware) |
| **05 · [桌宠](./solutions/by-category/05-desktop-pet/)** | 在桌面上用动作回应。主动打招呼是在陪伴，还是打断工作？ | [商业](./solutions/by-category/05-desktop-pet/01-business.md) · [方案](./solutions/by-category/05-desktop-pet/02-solution.md) · [算账](./solutions/by-category/05-desktop-pet/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/05-desktop-pet) |
| **06 · [AI 耳机](./solutions/by-category/06-ai-earphone/)** | 把译音直接送到耳边。两人轮流说话时，翻译能否跟得上？ | [商业](./solutions/by-category/06-ai-earphone/01-business.md) · [方案](./solutions/by-category/06-ai-earphone/02-solution.md) · [算账](./solutions/by-category/06-ai-earphone/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/06-ai-earphone) |
| **07 · [录音卡 / 会议盒子](./solutions/by-category/07-recorder/)** | 随手开录，事后查证。多人插话时，负责人和期限还能对上原话吗？ | [商业](./solutions/by-category/07-recorder/01-business.md) · [方案](./solutions/by-category/07-recorder/02-solution.md) · [算账](./solutions/by-category/07-recorder/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/07-recorder) |
| **08 · [智能手表 / 健康可穿戴](./solutions/by-category/08-smart-watch/)** | 贴身连续记录变化。充电和摘戴造成的缺口，会怎样影响趋势解读？ | [商业](./solutions/by-category/08-smart-watch/01-business.md) · [方案](./solutions/by-category/08-smart-watch/02-solution.md) · [算账](./solutions/by-category/08-smart-watch/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/08-smart-watch) |
| **09 · [具身智能](./solutions/by-category/09-embodied/)** | 接触并移动物体。位置变了，动作还能完成吗？失败时人能否及时接手？ | [商业](./solutions/by-category/09-embodied/01-business.md) · [方案](./solutions/by-category/09-embodied/02-solution.md) · [算账](./solutions/by-category/09-embodied/03-cost.md) · [体验 ↗](https://smile-xuc.github.io/Bringup/app/#/c/09-embodied) |

<details>
<summary><strong>展开 13 个功能场景与收费方式</strong></summary>

下表汇集产品案例和待验证设想。时延是场景描述，公开标价只能证明有此报价，付费率和利润需要另行验证。[查产品与来源](./awesome/commercial-products/)

| 品类 | 亮点功能 | 一句话体验 | 收费方式与观察 |
|---|---|---|---|
| 📷 IPC | **自然语言找回放** | 「找昨晚小孩跳沙发那段」→ 5 秒定位 | AI 订阅 5～9.9 元/月（有公开套餐） |
| 📷 IPC | **每日 AI 精彩片段** | 自动剪出今日 30 秒家庭/宠物 vlog | 云存 + AI 套餐加值 |
| 👓 眼镜 | **一看即懂** | 看一眼菜单/药盒/路牌 → 耳机播报翻译与建议 | 硬件溢价 + 翻译功能包（探索期） |
| 👓 眼镜 | **给 AI 打电话** | 按住镜腿实时看眼前画面、边走边聊 | 旗舰档硬件溢价 |
| 🧸 玩具 | **爸妈声音陪伴** | 家长录 20 秒 → 用爸妈声音给孩子讲故事 | 硬件一次性溢价（亲情包） |
| 🧸 伴学 | **每日学情日报** | 自动汇总今日所学、情绪变化与鼓励建议 | 伴学订阅（探索期） |
| 🤖 Agent | **一句话多步编排** | 「明早七点叫我，若杭州下雨提前半小时」端云协同 | 硬件溢价（订阅需求待验证） |
| 🪴 桌宠 | **情绪 → 动作联动** | 识别语气触发实体表情屏、摇头与摆手 + 陪伴日记 | 硬件买断，云端成本摊入售价 |
| 🎧 耳机 | **面对面实时同传** | 开会跨语言同传，免看屏幕边听边说 | 硬件溢价 + 可选时长 / 离线包 |
| 🎙️ 录音卡 | **一键结构化纪要** | 会后 3 分钟出摘要、决策、待办与原句回溯 | 硬件 + 按月/时长套餐（如 Plaud） |
| ⌚ 手表 | **红线预警 + 健康日报** | 本地红线秒级震动 + 云端睡眠/心率/血氧解读日报 | 硬件为主；海外健康有会员订阅（WHOOP / Oura） |
| 🦾 具身 | **视觉引导机械臂** | 「把螺丝放进左边盒子」→ 腕部相机看图逐步过安全门执行 | 本体销售 + 场景集成交付 |
| 🧭 跨品类 | **[随身入口派活给 Agent](https://smile-xuc.github.io/Bringup/hardware-cascade.html)** | 对眼镜/耳机/录音卡说一句话，后台电脑/云端 Agent 办完推回 | Agent 订阅 / 用量额度（探索期） |

</details>

<a id="edge-inference"></a>

## 02　技术洞察 · 哪些任务值得留在本地？

**把采集、推理和执行分开决定。** 例如录音卡在本机采集，附近的电脑可以处理逐字稿，云端可以按需承担长文整理。如果原始音频必须留在本地，还要单独验证离线转写。仅把摘要迁到本地，音频依然可能上传。

| 任务要求 | 优先评估 | 决定能否落地的指标 |
|---|---|---|
| 离线唤醒、即时控制 | 设备本机 | 待机功耗、误唤醒率、断网成功率 |
| 读完长会议、检索私有材料 | 手机、电脑或局域网盒子 | 可用内存、读入速度、持续负载下的温升 |
| 偶发的复杂规划或生成 | 云端或端云协同 | 成功率、网络等待、单次费用、数据授权 |

[从麦克风到回答，读懂语音硬件的三种做法](https://smile-xuc.github.io/Bringup/voice-agent-runtime.html)

### 同一个模型，读入和生成的排名会互换

[打开模型 × 芯片推理效率图](https://smile-xuc.github.io/Bringup/edge-inference.html) · [直接查看下表的模型配置](https://smile-xuc.github.io/Bringup/edge-inference.html?example=9b#matrix) · [离线单文件](./docs/edge-inference.html)

| Qwen3.5-9B · 同一量化版本 | 读入 16K（tok/s） | 生成 512（tok/s） |
|---|---:|---:|
| Apple M5 Max | 1,590 | **75.9** |
| NVIDIA GB10 | **2,239** | 36.8 |

[BAEM1N 跨平台测试 · Track B](https://github.com/BAEM1N/llm-bench) 使用 llama.cpp 和 Q4_K_M，取 5 次中位数。两列是独立测试。GB10 读长文更快，M5 Max 连续生成更快。要判断整场会议多久出纪要，还需测转写、分段、传输和实际输出长度。

[![模型与芯片推理效率图局部预览。Qwen3.5-9B 列中的 M5 Max 和 GB10 是上表两条公开参考，其余斜纹格为推算。](./.github/assets/edge-inference-matrix.png)](https://smile-xuc.github.io/Bringup/edge-inference.html?example=9b#matrix)

**读图边界**　公开快照包含 34 个硬件平台、8 个模型、73 条基准记录。其中 7 个平台为预测配置。部分组合只有推算，点击单元格可查条件和来源。云价快照为 2026-12-07，全年按 7×24 满载估算。采购前应换成实际负载、成交价和电费。

[读选型方法和证据说明](./solutions/by-solution/06-edge-hybrid.md#edge-inference) · [模型与芯片](./primer/02-model-size-chips.md) · [上下文与内存](./primer/03-kv-cache-quantization.md) · [端云分工](./primer/06-edge-cloud.md)

<a id="选型与算账速查"></a>

## 03　商业判断 · 卖出设备以后，谁为服务付费？

[录音卡的收费方式](./solutions/by-category/07-recorder/01-business.md)可能包含随设备赠送的分钟数，也可能另卖时长包。用户眼里的免费额度，对品牌仍是服务支出。使用越频繁，买断价能覆盖的时间越短。判断订阅能否成立，还需要看超额后有多少人继续用、愿意付多少钱。

**只计算真正被替代的云费。** 假设每台录音卡每月处理 10 小时，使用两年，共 240 小时。按[录音卡成本表中的按时长计费示例](./solutions/by-category/07-recorder/03-cost.md)估算，比较两种变化。

| 迁到本地的环节 | 用量与假设单价 | 两年最多可省 |
|---|---:|---:|
| 转写和摘要 | 240 小时 × 约 0.3–0.8 元/小时 | 约 72–192 元 |
| 仅摘要，转写仍在云端 | 240 小时 × 约 0.01 元/小时 | **约 2.4 元** |

这里沿用 2026 年 10 月成本表中的旧方案假设。当前 Demo 使用另一组模型，需按实际账单重算。两种估算均未扣除本地耗电、额外内存、散热和维护费用。

如果只是为了节省摘要费用，额外硬件的预算就很小。若用户愿为离线、隐私或更短等待付费，应单独验证这些收益。再按 **单台净收益 = 可省云费 + 新增收入 − 新增硬件成本 − 运行维护费** 比较方案。

<a id="ai-硬件方案分层"></a>

### 方案分层如何影响成本

语音产品可以按职责区分三层。它们可以叠加，也可以分布在不同设备上。表中授权价格为 2026 年 10 月的参考量级。

| 层级 | 定义与技术特征 | 商业与授权锚点 | 典型形态 |
|---|---|---|---|
| **L1 · 交互与控制（轻量）** | 快问快答 + 设备控制；有意图路由，但**无复杂 Harness**（不跑多步规划与长任务） | 算力与逻辑薄，常见授权约 **1～10 元/台/年**（亦有 <5 元/设备终身方案） | 智能音箱、简单物联、基础语音遥控 |
| **L2 · 任务完成（Harness）** | 本地或云端运行 Agent，调用工具、管理记忆、执行多步任务 | 成本随工具调用次数、上下文和任务轮数变化，可按用量或高级服务收费 | Qwen Live Harness、千问办公、随身个人助理硬件 |
| **L3 · 生成与外设闭环** | 叠加生图 / 生视频等生成能力，或接打印机、机械臂等物理执行器形成「说一句 → 生成 → 落地」 | 可叠在 L1 或 L2 之上；按耗材、硬件溢价或生成额度变现 | 儿童一句话生图打印机、桌面/协作机械臂 |

[13 套跨品类方案](./solutions/by-solution/) · [Token 与计费](./primer/04-token-billing.md) · [硬件团队的七篇 AI 通识](./primer/)

<a id="在线体验与原型验证"></a>

## 04　工程实践 · 怎样验证真实体验？

拿同一段会议录音，分别跑候选方案。核对决策、负责人和截止时间能否回到原话，记录从停止录音到拿到纪要的等待时间和单次费用。最后断网重试，看哪些步骤仍能工作。[打开纪要回放](https://smile-xuc.github.io/Bringup/app/#/s/07-recorder.bailian/default)

**区分三种证据。** 回放能说明交互流程，推理矩阵能筛选硬件，目标设备上的真实任务才能验证速度、续航和可用性。

<details>
<summary><strong>查看五条语音链路的首帧延迟与复现方法</strong></summary>

以下使用[方案横评汇总](./solutions/by-solution/README.md#方案延迟横评)的轻度、复杂、搜索三档数据。仓库另存的 [JSON 样本](./benchmark/results/) 为轻度、中度、复杂三档，数值与汇总不同。比较时应使用同一批记录。[查看计时条件和脚本](./benchmark/)

| 架构路线 | 轻度问答 | 复杂推理 | 联网搜索 | 语义打断 |
|---|---:|---:|---:|:-:|
| 传统串接（ASR → LLM → TTS，阻塞式） | 5,502 ms | 9,449 ms | 7,416 ms | 不支持 |
| 流式串接（ASR → LLM → TTS，流式） | 2,473 ms | 2,846 ms | 2,980 ms | 不支持 |
| Qwen-Omni 端到端（HTTP 流式） | 1,204 ms | 1,317 ms | 1,318 ms | 支持 |
| 百炼硬件 Agent 开发平台（全双工套件） | 997 ms | 1,058 ms | 1,660 ms | 支持 |
| **Qwen-Omni Realtime（WebSocket 双工）** | **347 ms** | **375 ms** | **433 ms** | **支持** |

</details>

### 先看样本回放

打开 **[在线体验中心](https://smile-xuc.github.io/Bringup/app/)**（支持手机添加到主屏幕离线回看）：

- **精选交互样板**：[👓 一看即懂](https://smile-xuc.github.io/Bringup/app/#/s/02-ai-glasses.bailian/default)（识别/读字/翻译/解释，单独标出「看不清/无法确定」项） · [🎙️ 会议纪要](https://smile-xuc.github.io/Bringup/app/#/s/07-recorder.bailian/default)（结构化摘要/决策/待办 + 点击定位原句 + 人工修正）
- **九大品类全链路回放**：直接查看 9 个品类的真实输入输出轨迹、单次调用成本、硬件模组需求与合规要点
- **开发者能力实验室（[`#/lab`](https://smile-xuc.github.io/Bringup/app/#/lab)）**：在浏览器内免 Key 演练 Bailian CLI 命令校验、媒体证据时间线、纯语音任务编排与视觉上下文状态机（配套本地指南见 [`12-agent-capabilities.md`](./solutions/by-solution/12-agent-capabilities.md)）

### 用自己的 Key 验证调用与费用

在体验中心「[我的](https://smile-xuc.github.io/Bringup/app/#/me)」页填入你自己的百炼 API Key（仅保存在本机浏览器存储，直连官方接入点，不经第三方中转）：

- **单次任务真跑**：支持 `01 IPC`、`02 眼镜拍照即问`、`04 Agent 硬件`、`07 录音卡纪要`（含配合[自托管网关](./services/asr-gateway/README.md)的实时录音转写）、`08 智能手表`、`09 具身智能` 上传个人图片或短录音实跑
- **实时多模态对话（[`看说体验 #/session`](https://smile-xuc.github.io/Bringup/app/#/session)）**：打开摄像头或共享屏幕，接通 `qwen3.8-omni-flash-realtime` 边看边聊；支持语音插话打断、主动条件监视（如看屏解说 / 咳嗽提醒）、到点提醒、多记忆库向量检索与中英双语切换。同一把 Key 也可直接体验 [🧸 玩具 `#/live/toy`](https://smile-xuc.github.io/Bringup/app/#/live/toy)、[🪴 桌宠 `#/live/pet`](https://smile-xuc.github.io/Bringup/app/#/live/pet)、[🎧 同传耳机 `#/live/earphone`](https://smile-xuc.github.io/Bringup/app/#/live/earphone)
- **跑测成本账本（[`#/cost-lab`](https://smile-xuc.github.io/Bringup/app/#/cost-lab)）**：导入你自己的合同单价与运行轨迹，按请求 ID 去重核算真实调用开销与账单差额

<details>
<summary><strong>展开：浏览器真跑与实时看说（#/session）详细运行边界说明</strong></summary>

- **凭证与安全**：API Key 仅存本机 `localStorage` / `sessionStorage`；HTTP 请求直发百炼官方域名；实时 Omni 会话仅在内存态发往官方 `wss` 域名的连接参数中使用 Key，不写入页面 URL、历史或导出文件；页面不加载第三方脚本。
- **前台与后台分工**：看说体验单通最长 30 分钟；主对话负责低延迟语音交互，联网事实查询、按需看图、主动条件监视（最多并行两项，如「持续报告屏幕」仅送画面、「关注咳嗽提醒」仅送声音）与到点提醒通过独立连接与播报队列异步执行，开口说话即打断当前播报。
- **重连与容错**：主连接、后台监视或看图异常断开时自动有限次重连续接（额度不足则立即停止）；单帧过大自动压缩，超时不重复盲发；页面不含本地编码后台，遇到编码委托指令会明确告知（完整桌面后台委托需在 macOS 运行 [Qwen-Live-Harness](./solutions/by-solution/11-qwen-live-harness.md)）。
- **本机多记忆库**：支持新建、切换与重命名记忆库；通话中记录长期事实（最多 128 条）与近期事项，挂断后自动整理摘要，跨会话提问结合 `text-embedding-v4` 向量与关键词时间加权检索，所有记忆与向量仅留在本机浏览器。
- **验证状态说明**：仓库自动化冒烟测试覆盖主要前端流程与本地 mock 服务；涉及真实云端计费与物理手机兼容性的清单见 [`internal/VERIFY_BROWSER.md`](./internal/VERIFY_BROWSER.md)。

</details>

### 在本地运行 Demo 或制作硬件原型

<a id="百炼参考-demo"></a>

- **3 条 ESP32 硬件参考设计（[`app/#/hardware`](https://smile-xuc.github.io/Bringup/app/#/hardware)）**：覆盖「小智 Wi-Fi 语音终端」「ESP-Skainet 离线语音控制」「ESP32 Camera 拍照问答」的硬件链路、原型 BOM、共享研发预算与开源许可证边界。
- **9 个品类统一标准 Python Demo**：路径统一为 `solutions/by-category/<品类>/demo/bailian/`，无 Key 时执行 `python3 run.py` 自动进入离线 mock（不联网、不计费），填好 `.env` 即可切真实调用（统一规范见 [`demo-standard`](./solutions/demo-standard/README.md)）。

<details>
<summary><strong>展开查看 9 个品类的本地 Demo 路径、模型链路与在线回放入口</strong></summary>

| # | 品类 Demo 目录 | 核心模型链路 | 在线回放 / 网页真跑 |
|---|---|---|---|
| 01 | [`01-ipc/demo/bailian/`](./solutions/by-category/01-ipc/demo/bailian/) | 事件抓拍 → `qwen3.7-flash` 事件卡 → 自然语言检索 → 看护日报 | [打开 01 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/s/01-ipc.bailian) |
| 02 | [`02-ai-glasses/demo/bailian/`](./solutions/by-category/02-ai-glasses/demo/bailian/) | `qwen3.8-omni-flash` 看图问答 + TTS；`--realtime` 实时视频通话 | [打开 02 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/s/02-ai-glasses.bailian) |
| 03 | [`03-toys-companion/demo/bailian/`](./solutions/by-category/03-toys-companion/demo/bailian/) | 按键说话 + 摄像头 → `qwen3.8-omni-flash-realtime` + 动作灯光工具 | [打开 03 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/s/03-toys-companion.bailian) |
| 04 | [`04-agent-hardware/demo/bailian/`](./solutions/by-category/04-agent-hardware/demo/bailian/) | 端侧规则先执行 → `qwen3.8-flash` 多轮工具编排 + 断网降级 | [打开 04 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/s/04-agent-hardware.bailian) |
| 05 | [`05-desktop-pet/demo/bailian/`](./solutions/by-category/05-desktop-pet/demo/bailian/) | `qwen3.8-omni-flash-realtime` 表情动作同步 + `qwen3.7-flash` 记忆日记 | [打开 05 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/s/05-desktop-pet.bailian) |
| 06 | [`06-ai-earphone/demo/bailian/`](./solutions/by-category/06-ai-earphone/demo/bailian/) | `qwen3.8-livetranslate-flash-realtime` 实时同传字幕 + 译音 + 说话人区分 | [打开 06 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/s/06-ai-earphone.bailian) |
| 07 | [`07-recorder/demo/bailian/`](./solutions/by-category/07-recorder/demo/bailian/) | `qwen-audio-3.1-asr-flash-filetrans` 异步转写 → `qwen3.8-flash` 纪要 | [打开 07 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/s/07-recorder.bailian) |
| 08 | [`08-smart-watch/demo/bailian/`](./solutions/by-category/08-smart-watch/demo/bailian/) | 本地红线规则先判 → `qwen3.7-flash` 结构化健康日报 → 表盘卡片 | [打开 08 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/s/08-smart-watch.bailian) |
| 09 | [`09-embodied/demo/bailian/`](./solutions/by-category/09-embodied/demo/bailian/) | 腕部相机画面 + 指令 → `qwen3.8-flash` 逐步调用技能（过本地安全门） | [打开 09 方案页 ↗](https://smile-xuc.github.io/Bringup/app/#/s/09-embodied.bailian) |

</details>

<a id="生态雷达与深度原理"></a>

## 附录　专题与资料库

| 想继续查什么 | 从哪里读 |
|---|---|
| 哪些产品已发布、停售或停止服务 | [商业产品档案与原始信源](./awesome/commercial-products/) |
| 有没有可复用的硬件与代码 | [开源项目雷达](https://smile-xuc.github.io/Bringup/open-source.html) · [按品类精读](./awesome/open-source/by-category/) |
| 如何选开发板、模型和运行框架 | [硬件开发平台](./solutions/by-solution/13-enabling-platforms.md) · [技术方案索引](./solutions/by-solution/) |
| 如何看授权、计费、量化和记忆 | [AI 通识](./primer/) · [常见问题](./faq.md) |
| 最近更新了什么 | [更新记录](./CHANGELOG.md) |

<a id="深度原理交互长文"></a>

### 交互式专题

1. **[Personal Agent 设备，会是什么样？](https://smile-xuc.github.io/Bringup/personal-agent.html)** —— 围绕闭环、审批与凭证五块积木，横向对照七家公开机制（含 OpenMausBot）。
2. **[同样是对硬件说话，背后差在哪？看懂语音硬件的 L1、L2、L3](https://smile-xuc.github.io/Bringup/voice-agent-runtime.html)** —— 同样说一句话，看清指令控制、Agent 办事和生成外设三档的差别，以及工程上最容易踩的四个坑。
3. **[Qwen-Omni-Realtime + Harness 多模态实时交互方案](https://smile-xuc.github.io/Bringup/omni-runtime-host.html)** —— 可视化拆解模型、Runtime Host 与硬件终端各自的职责边界。
4. **[TurboQuant 解读：模型的「草稿纸」为什么会占满显存？](https://smile-xuc.github.io/Bringup/kv-cache-quantization.html)** —— 用交互式滑块直观理解 KV Cache、长上下文与量化压缩。
5. **[人类第一次考试 HFE](https://smile-xuc.github.io/Bringup/hfe.html)** —— 怎样验证模型在基础任务上的稳定性。
6. **[LifeVal](https://smile-xuc.github.io/Bringup/lifeval.html)** —— 怎样判断个人助理是否真的办完了一件事。

## DIY 硬件

自己动手做的小硬件，主要给人启发：一块便宜的屏、一块开发板、一个外壳，就能做成挂件、工牌或摆件。

[看 DIY 硬件](./awesome/diy-hardware/README.md)

---

## 多设备协同

眼镜采集画面，手机转发，电脑执行任务。把三台设备放在同一条链路里，就要说清谁持有数据、谁能执行，以及掉线时如何交接。[看多设备如何协同](https://smile-xuc.github.io/Bringup/hardware-cascade.html)

<a id="repo-map"></a>

<details>
<summary><strong>展开：单品类目录结构与全仓库文件树</strong></summary>

### 每个品类包含的标准六件套 + Demo

```text
solutions/by-category/0X-xxxx/
├── README.md        # 1 分钟读完的品类概述
├── 01-business.md   # 商业模式与市场判断（品牌商必读）
├── 02-solution.md   # 技术方案：推荐架构 + 接入步骤 + 多模型补充
├── 03-cost.md       # BOM + 云端用量 + 算账模型
├── 04-cases.md      # 脱敏案例与公开案例
├── 05-faq.md        # 客户高频问答与合规红线
└── demo/            # 最小可跑 demo（Python）
    └── bailian/     # 统一标准参考 demo：python3 run.py，无 Key 自动 mock
```

### 仓库整体目录树

```text
bringup/
├── solutions/
│   ├── README.md              # 双维度入口说明（品类 × 方案）
│   ├── by-category/           # 九大商业化品类全案（01-ipc ～ 09-embodied）
│   ├── by-solution/           # 13 套跨品类技术方案导读（千问 / 小智 / 端云 / 视频配音 / Harness …）
│   └── demo-standard/         # 参考 demo 统一标准、模板与 CI 自检；生成网页 APP 注册表与回放
├── benchmark/                 # 五种语音交互架构体感延迟实测脚本与音频样本
├── awesome/
│   ├── open-source/           # 开源项目索引（139+ 项目 HTML 大盘 + 01–09 品类精读卡）
│   ├── commercial-products/   # 商业产品卡与停售案例
│   └── diy-hardware/          # DIY 硬件案例
├── primer/                    # 硬件人 AI 通识（01–07：授权 / 规格 / KV / Token / 蒸馏 / 端云 / 记忆）
├── services/asr-gateway/      # 可选自托管 BYOK 实时会议语音网关
├── docs/                      # GitHub Pages：全景指南首页、交互图表和专题文章
│   ├── edge-inference.html    # 模型 × 芯片推理效率图（公开快照，支持离线打开）
│   ├── open-source.html       # 在线可搜索的 139+ 开源 AI 硬件项目雷达
│   └── app/                   # 在线体验中心 PWA：方案回放 + 浏览器真跑 + 硬件路线 + 成本账本
├── internal/                  # 研发验收标准、项目定位准则与质量基线档案
├── faq.md                     # 跨品类通用 FAQ
├── CHANGELOG.md               # 持续维护版本记录
└── CONTRIBUTING.md            # 贡献指南与投稿入口
```

</details>

---

## 参与贡献

**每一次更新，都应该让一个已有的行业问题得到更好的回答。**

例如，一台摄像头每月收 9.90 元，能负担多少次图片分析？[从成本表倒推用量上限](./solutions/by-category/01-ipc/03-cost.md#image-budget)，就知道哪种使用频率需要重新算账。型号会换，读者仍能用这套方法比较下一代产品。

[补充证据或反例](https://github.com/smile-xuc/bringup/issues/new?template=evidence.md) · [一页贡献指南](./CONTRIBUTING.md) · [提交修改前自查](./.github/PULL_REQUEST_TEMPLATE.md)

## 反馈与交流

- **[GitHub Issues](https://github.com/smile-xuc/bringup/issues)**：问题反馈 / 建议 / 申请收录新品或开源仓库 / 行业经验交流
- **商业化合作交流**：新建 Issue，标题以 `[business]` 开头

## License

| 内容范围 | 许可协议 |
|---|---|
| 文档（Markdown、表格、架构图、网页文章） | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) — 可自由复制、修改、商用，需署名来源 |
| 代码（含交互工具、Demo 和服务脚本） | [MIT](./LICENSE) — 可自由使用，无担保 |

> **第三方协议说明**：示例中调用的第三方云服务 SDK 或上游开源框架遵循各自原厂/上游协议，具体商业集成边界见各项目卡片说明。

[![License: CC BY 4.0](https://img.shields.io/badge/Docs-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[![demo-smoke](https://github.com/smile-xuc/bringup/actions/workflows/demo-smoke.yml/badge.svg)](https://github.com/smile-xuc/bringup/actions/workflows/demo-smoke.yml)
[![pages](https://github.com/smile-xuc/bringup/actions/workflows/pages.yml/badge.svg)](https://github.com/smile-xuc/bringup/actions/workflows/pages.yml)
