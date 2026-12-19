<!-- HERO:START -->
<div align="center">

<sub><a href="../../../README.md">🏠 Bringup</a> &nbsp;›&nbsp; <a href="README.md">🤖 Agent 硬件</a> &nbsp;›&nbsp; <b>📖 品类概述</b></sub>

# 📖 本地算力 / Agent Box（Local AI Compute & Agent Hardware）

`🤖 本地算力 / Agent Box` · `品类概述`

</div>

---
<!-- HERO:END -->

## 品类概述

**自带本地算力（NPU / GPU / 大统一内存）、可在设备本体 7×24h 独立运行模型或托管多 Agent 任务的硬件**（边缘常开 Agent 盒、开发算力套件、口袋/桌面本地大模型主机）。Personal Agent 交互正在渗透所有终端品类，本品类专门收敛具备本地推理算力的 Agent 主机与盒子，重点解决隐私不出端、7×24h 常开调度、MCP / 工具调用与端云算力协同。

## 商业化现状（公开信息观察）

- **从「替代手机的纯云端小硬件」转向「本地算力承载节点」**：第一代无本地算力的纯云端独立入口（Humane AI Pin 停售断服、Rabbit R1 $199）已移入历史复盘；当前主力形态向两头分化——百元～数千元的低功耗常开 Agent 盒（OpenClaw / Hermes / Ollama 托管），以及数千～万元级的口袋/桌面本地大模型主机（DGX Spark、Framework Desktop、联想 P7、Olares One、Tiiny Pocket）。
- **卖的是「零 Token 隐私算力 + 7×24h 自动化托管」**：开发者与极客为数据不出端、常开执行定时与多步任务、以及开箱即用的本地模型管理付费。
- **壁垒在异构调度、工具沙箱与软件生态**：内存带宽与量化效率决定本地模型上限，容器/沙箱隔离与 MCP 生态决定 Agent 能否长期放心常开。

> 📊 详细市场判断 → 见 [01-business.md](./01-business.md)

## 推荐架构（千问大模型版本）

**端侧小模型（意图分发 + 离线兜底）+ 云端旗舰模型（复杂推理）**：

- 端侧规则 / 0.5B 级分类：本地执行 / 上云 / 混合
- 简单任务（定时、设备控制、话术）本地完成
- 复杂推理上云调用 Qwen-Plus / Max，保证质量

> 🛠️ 完整接入步骤 → 见 [02-solution.md](./02-solution.md)

## 成本与计费

- **BOM**：约 150–600 元（SoC + RAM + 存储 + 外设，视量级）
- **云端**：典型用户约 8–15 元/台/月（端云协同后）
- **结论**：毛利敏感点在渠道与云费失控；高频意图必须留端

> 💰 详细测算 → 见 [03-cost.md](./03-cost.md)

## 公开案例与对标

NVIDIA DGX Spark / ClawBox / 铠盒 AIBOX-A1 / Olares One / Framework Desktop / Tiiny Pocket / 联想 AI 主机 P7 等公开产品（早期纯云端复盘样本 Humane AI Pin / Rabbit R1 见归档）。

> 📦 案例清单 → 见 [04-cases.md](./04-cases.md)

## 客户高频问答

- 离线时 Agent 能力降级到什么程度？
- 多 Agent 并发怎么控延迟？
- 订阅为什么难跑通？
- 隐私数据如何不出端？

> ❓ 全部 FAQ → 见 [05-faq.md](./05-faq.md)

## Demo

可运行的意图路由器（离线、无需 API Key）：

> 🧪 [`demo/intent-router/`](./demo/intent-router/) → 见 [demo/README.md](./demo/README.md)

---

**参考实现栈**：当前内置示例以千问 / 百炼为主（完整版，欢迎补充其他模型栈）
**说明**：README + 商业 + 方案 + 算账 + 案例 + FAQ + 可跑 demo。欢迎 PR 补工具 Agent / 离线兜底等后续 demo。

<!-- FOOTER:START -->

---

<table width="100%">
<tr>
<td align="left" width="33%">

<sub>（首篇）</sub>

</td>
<td align="center" width="34%">

<a href="README.md">↑ 返回品类首页</a> · <a href="../../../README.md">🏠 仓库首页</a>

</td>
<td align="right" width="33%">

<a href="01-business.md">💼 商业化分析 →</a>

</td>
</tr>
</table>
<!-- FOOTER:END -->
