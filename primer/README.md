<!-- HERO:START -->
<div align="center">

<sub><a href="../README.md">🏠 Bringup</a> &nbsp;›&nbsp; <b>📚 AI 通识</b></sub>

# 📚 AI 通识（Primer）

`AI 通识` · `板块索引`

</div>

---
<!-- HERO:END -->

> 本板块不从属于任何硬件品类，收录**做 AI 硬件之前应该搞清楚的基础概念**——它们决定你能不能看懂方案、算对账、谈对合同。
>
> 与其他板块的关系：[`solutions/`](../solutions/README.md) 回答「怎么做」，[`awesome/`](../awesome/) 回答「生态里有什么」，本板块回答「**这些概念到底是什么**」。

## 篇目

| # | 篇名 | 回答什么问题 | 更新日期 |
|---|---|---|---|
| 01 | [开放权重与模型授权](./01-open-weights.md) | 「开源模型」到底开放了什么？为什么厂商愿意开放？License 有哪些坑？端模型授权是怎么回事？ | 2026-08-20 |
| 02 | [模型规格与芯片载体](./02-model-size-chips.md) | 4B / 9B / 27B / 35B-A3B MoE 分别需要什么样的芯片才能跑？为什么瓶颈是内存带宽而不是算力？ | 2026-08-20 |
| 03 | [KV Cache 量化](./03-kv-cache-quantization.md) | 为什么聊得越久显存占得越多？量化压的是什么？巨值为什么让「直接粗存」翻车、旋转怎么救回来？另配 [交互式学习页](https://smile-xuc.github.io/Bringup/kv-cache-quantization.html) | 2026-08-20 |
| 04 | [Token 与计费](./04-token-billing.md) | 一次对话到底花多少钱？输入 / 输出 / 缓存 / 音频 token 怎么算？为什么「同传一小时」和「聊五句」不是同一套账？ | 2026-09-16 |
| 05 | [蒸馏](./05-distillation.md) | 蒸馏和量化有何不同？何时需要自研 / 采购端侧小模型？和端模型授权怎么一起看？ | 2026-09-16 |
| 06 | [端云协同基础](./06-edge-cloud.md) | 端侧该干什么、云端该干什么？延迟 / 隐私 / 成本 / 能力怎么切？ | 2026-09-16 |
| 07 | [上下文与记忆](./07-context-memory.md) | context window 和「长记忆」是不是一回事？怎样用最少成本做出「它还记得我」？ | 2026-09-16 |

读完 02、03 和 06 后，可用[模型 × 芯片推理效率图](https://smile-xuc.github.io/Bringup/edge-inference.html)试着改变上下文长度，观察内存占用与推理速度，再按[选型方法](../solutions/by-solution/06-edge-hybrid.md#edge-inference)核对证据。

## 新增原理长文

[模型没换，速度翻倍：OpenAI Skydive 的实时流式架构分析](https://smile-xuc.github.io/Bringup/skydive-architecture.html)（更新于 2026-12-19）。同款 GPT-6.1 Terra 下，单步反应提速 17×–26×。按官方披露、社区逆向与云端黑盒三层边界，拆开回合制改成全双工流式之后还缺哪些实证。

[同样是对硬件说话，背后差在哪？看懂语音硬件的 L1、L2、L3](https://smile-xuc.github.io/Bringup/voice-agent-runtime.html)（更新于 2026-12-17）。从调灯、整理清单到打印奖状，拆开三层能力，再看 Qwen Audio Agent 怎样让前台对话和后台任务同时进行。

[Personal Agent 设备，会是什么样？](https://smile-xuc.github.io/Bringup/personal-agent.html)（更新于 2026-12-04）。按场景与五块积木对照七家公开材料（含 OpenMausBot）的闭环、审批与凭证机制。

[最强 AI 离靠谱的“贴身管家”还有多远？看懂 OpenAI LifeVal 背后的评测逻辑](https://smile-xuc.github.io/Bringup/lifeval.html)（更新于 2026-11-29）。用 LifeVal 说明生活类评测如何选题、如何写评分表、如何按实际结果判卷。

[专考普通人 1 分钟就能做对的小事：Google DeepMind 的《人类第一次考试》（HFE）](https://smile-xuc.github.io/Bringup/hfe.html)（更新于 2026-12-05）。用 HFE 说明可靠性下限评测怎样选题、成套出变体、按 family pass⁴ 计分。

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

<a href="./01-open-weights.md">01 开放权重与模型授权 →</a>

</td>
</tr>
</table>
<!-- FOOTER:END -->
