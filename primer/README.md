<!-- HERO:START -->
<div align="center">

<sub><a href="../README.md">🏠 Bringup</a> &nbsp;›&nbsp; <b>📚 AI 通识</b></sub>

# 📚 AI 通识（Primer）

`AI 通识` · `板块索引`

</div>

---
<!-- HERO:END -->

> 本板块分两阶组织：**第一阶**给刚接触 AI 硬件的读者 5 分钟建立直觉，**第二阶**给要选芯片、算毛利、谈授权的硬件团队拆透工程边界。
>
> 与其他板块的关系：[`solutions/`](../solutions/README.md) 回答「怎么做」，[`awesome/`](../awesome/) 回答「生态里有什么」，本板块回答「**这些概念到底是什么、底层物理与商业约束在哪**」。

## 第一阶：5 分钟入门速通（站内直读）

如果你刚关注 AI 硬件，建议先按顺序读完这 5 篇轻量科普（均配首屏交互示例，手机与桌面均可直接阅读）：

- [从天猫精灵到全双工：多段式与前后台架构为什么会并存？](https://smile-xuc.github.io/Bringup/voice-evolution.html)（更新于 2026-12-20）— 讲清三代语音演进、347 ms–5.5 s 延迟差距，以及为什么便宜的多段式与好用的全双工会长期并存。
- [谁都能看懂的大模型速通：大模型、Token、上下文与量化到底是什么？](https://smile-xuc.github.io/Bringup/llm-basics.html)（更新于 2026-12-20）— 不堆公式，5 分钟搞懂参数规模（4B/9B/MoE）、Token 计费、上下文窗口与 INT4 量化。
- [端侧推理真相：一定要本地大模型吗？本地跑就一定快吗？](https://smile-xuc.github.io/Bringup/edge-inference-basics.html)（更新于 2026-12-20）— 拆穿“本地大模型一定更快”的直觉误区，讲清内存带宽瓶颈与端云分工原则。
- [同样是对硬件说话，背后差在哪？看懂语音硬件的 L1、L2、L3](https://smile-xuc.github.io/Bringup/voice-agent-runtime.html)（更新于 2026-12-17）— 从调灯、整理清单到打印奖状，拆开三层能力，再看 Qwen Audio Agent 怎样让前台对话和后台任务同时进行。
- [TurboQuant 解读：模型的「草稿纸」为什么会占满显存？](https://smile-xuc.github.io/Bringup/kv-cache-quantization.html)（更新于 2026-08-20）— 拖动滑块亲手看懂 KV Cache 为什么吃满显存、量化如何省空间。

## 第二阶：硬件团队深度通识（按工程决策顺序）

从入门速通往深处走，下面 7 篇按「**先定端云边界 → 再看芯片与压缩 → 最后算记忆、账单与授权**」重排阅读顺序（文件编号保持原路径以兼容仓内交叉引用）：

| 建议顺序 | 篇名 | 回答什么工程问题 | 对应入门篇 | 更新日期 |
|---|---|---|---|---|
| 1 · 端云切分 | [06 · 端云协同基础](./06-edge-cloud.md) | 端侧该干什么、云端该干什么？延迟 / 隐私 / 成本 / 能力 / 离线 / BOM 六维怎么切？ | [端侧推理真相](https://smile-xuc.github.io/Bringup/edge-inference-basics.html) | 2026-09-16 |
| 2 · 芯片载体 | [02 · 模型规格与芯片载体](./02-model-size-chips.md) | 0.8B 到 397B-A17B MoE 分别需要什么芯片？为什么瓶颈是内存带宽而不是算力（TOPS）？ | [端侧推理真相](https://smile-xuc.github.io/Bringup/edge-inference-basics.html) | 2026-08-20 |
| 3 · 显存压缩 | [03 · KV Cache 量化](./03-kv-cache-quantization.md) | 为什么聊得越久显存占得越多？巨值为什么让「直接粗存」翻车、旋转怎么救回来？另配[交互式学习页](https://smile-xuc.github.io/Bringup/kv-cache-quantization.html) | [大模型速通](https://smile-xuc.github.io/Bringup/llm-basics.html) | 2026-08-20 |
| 4 · 小模型线 | [05 · 蒸馏](./05-distillation.md) | 蒸馏和量化有何不同？何时需要自研 / 采购端侧小模型？和端模型授权怎么一起看？ | [大模型速通](https://smile-xuc.github.io/Bringup/llm-basics.html) | 2026-09-16 |
| 5 · 记忆设计 | [07 · 上下文与记忆](./07-context-memory.md) | context window 和「长记忆」是不是一回事？怎样用最少成本做出「它还记得我」？ | [大模型速通](https://smile-xuc.github.io/Bringup/llm-basics.html) | 2026-09-16 |
| 6 · 成本账本 | [04 · Token 与计费](./04-token-billing.md) | 一次对话到底花多少钱？输入 / 输出 / 缓存 / 音频 token 怎么算？为什么「同传一小时」和「聊五句」不是同一套账？ | [三代语音架构](https://smile-xuc.github.io/Bringup/voice-evolution.html) | 2026-09-16 |
| 7 · 商业授权 | [01 · 开放权重与模型授权](./01-open-weights.md) | 「开源模型」到底开放了什么？License 有哪些商用坑？端模型按台授权是怎么回事？ | [大模型速通](https://smile-xuc.github.io/Bringup/llm-basics.html) | 2026-08-20 |

读完端云切分、芯片载体与显存压缩后，可直接打开[模型 × 芯片推理效率图](https://smile-xuc.github.io/Bringup/edge-inference.html)切换上下文长度，对照 34 款硬件平台的性价比前沿与实测速度，再按[选型方法](../solutions/by-solution/06-edge-hybrid.md#edge-inference)核对证据。

## 新增原理长文

[模型没换，速度翻倍：OpenAI Skydive 的实时流式架构分析](https://smile-xuc.github.io/Bringup/skydive-architecture.html)（更新于 2026-12-19）。同款 GPT-6.1 Terra 下，单步反应提速 17×–26×。按官方披露、社区逆向与云端黑盒三层边界，拆开回合制改成全双工流式之后还缺哪些实证。

[同样是对硬件说话，背后差在哪？看懂语音硬件的 L1、L2、L3](https://smile-xuc.github.io/Bringup/voice-agent-runtime.html)（更新于 2026-12-17）。从调灯、整理清单到打印奖状，拆开三层能力，再看 Qwen Audio Agent 怎样让前台对话和后台任务同时进行。

[Personal Agent 设备，会是什么样？](https://smile-xuc.github.io/Bringup/personal-agent.html)（更新于 2026-12-04）。按场景与五块积木对照七家公开材料（含 OpenMausBot）的闭环、审批与凭证机制。

[最强 AI 离靠谱的“贴身管家”还有多远？看懂 OpenAI LifeVal 背后的评测逻辑](https://smile-xuc.github.io/Bringup/lifeval.html)（更新于 2026-11-29）。用 LifeVal 说明生活类评测如何选题、如何写评分表、如何按实际结果判卷。

[专考普通人 1 分钟就能做对的小事：Google DeepMind 的《人类第一次考试》（HFE）](https://smile-xuc.github.io/Bringup/hfe.html)（更新于 2026-12-05）。用 HFE 说明可靠性下限评测怎样选题、成套出变体、按 family pass⁴ 计分。

[从天猫精灵到全双工：多段式与前后台架构为什么会并存？](https://smile-xuc.github.io/Bringup/voice-evolution.html)（更新于 2026-12-20）。5 分钟看懂三代语音交互演进、347 ms–5.5 s 实测延迟，以及多段式与全双工长期并存的成本逻辑。

[谁都能看懂的大模型速通：大模型、Token、上下文与量化到底是什么？](https://smile-xuc.github.io/Bringup/llm-basics.html)（更新于 2026-12-20）。零门槛建立参数量、MoE、Token、上下文窗口与 INT4 量化的直觉，并联动各篇深度通识。

[端侧推理真相：一定要本地大模型吗？本地跑就一定快吗？](https://smile-xuc.github.io/Bringup/edge-inference-basics.html)（更新于 2026-12-20）。拆解端侧推理与内存带宽物理约束，说清什么时候才真需要本地算力硬件。

## 写作约定

- **读者假设**：硬件/供应链背景的从业者，不要求 AI 技术基础
- **允许比喻，拒绝营销**：可以用生活化类比解释概念，但结论必须客观、可验证
- **数字用量级**：具体单价/性能数字随时间失效，正文用量级区间 + 指向官方来源
- **与品类联动**：每篇给出「对做硬件意味着什么」的落点，并交叉引用相关品类目录
- **配 HTML 阅读页时**：参见[网页文章的目录、进度条和窄屏验收约定](../internal/contribution-reference.md#articles)。

<!-- FOOTER:START -->

---

<table width="100%">
<tr>
<td align="left" width="33%">

<sub>（板块首页）</sub>

</td>
<td align="center" width="34%">

<a href="../README.md">🏠 仓库首页</a>

</td>
<td align="right" width="33%">

<a href="./06-edge-cloud.md">建议首读：06 端云协同基础 →</a>

</td>
</tr>
</table>
<!-- FOOTER:END -->
