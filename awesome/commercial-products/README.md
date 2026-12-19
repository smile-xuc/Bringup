# Awesome · 商业产品案例库

> 本目录收录公开市场可查证的 AI 硬件商业产品案例，便于对照同类产品如何解决用户需求、怎样收费，以及停服后还能用什么。
> 所有产品均链接到官网/产品页/公开报道，本仓库不代为分发任何商业 SDK 或受限内容。

## 1. 收录原则

- **公开可查**：必须有官网/产品页/公开报道链接
- **收录标准**：聚焦前沿在售或高关注度的代表性产品；同质化竞品以各品类末尾的「同类速查对照表」收拢，避免列表滑向新闻流。已停售、已断服或已换代的历史产品独立归档至 [`archive/README.md`](./archive/README.md)，集中沉淀为商业复盘样本。
- **主品类**：每个产品只在一个品类文件写完整卡片；其他品类最多写一行「另见」，不重复价格和规格数字。参见[品类归属](../../internal/contribution-reference.md#category)
- **客观中立**：不限于使用千问大模型的产品，覆盖 OpenAI/豆包/智谱/Kimi/DeepSeek/方案商等所有路径
- **数据来源**：所有数字（出货量、定价、订阅价格等）必须有公开来源

## 2. 按品类细分

文件名编号与 [`solutions/by-category/`](../../solutions/by-category/) **对齐**。详细产品列表见 [`by-category/`](./by-category/)：

- [`01-ipc.md`](./by-category/01-ipc.md) — IPC/视觉方向商业产品
- [`02-ai-glasses.md`](./by-category/02-ai-glasses.md) — AI 眼镜方向商业产品
- [`03-toys-companion.md`](./by-category/03-toys-companion.md) — 玩具/陪伴方向商业产品
- [`04-agent-hardware.md`](./by-category/04-agent-hardware.md) — 本地算力 / Agent Box（个人 AI 主机与边缘算力盒）
- [`05-desktop-pet.md`](./by-category/05-desktop-pet.md) — 桌宠方向商业产品
- [`06-ai-earphone.md`](./by-category/06-ai-earphone.md) — AI 耳机方向商业产品
- [`07-recorder.md`](./by-category/07-recorder.md) — 录音卡 / 随身记忆 / 会议盒方向商业产品
- [`08-smart-watch.md`](./by-category/08-smart-watch.md) — 智能手表 / 健康可穿戴方向商业产品
- [`09-embodied.md`](./by-category/09-embodied.md) — 具身智能方向商业产品
- [`archive/README.md`](./archive/README.md) — 停售 / 断服复盘与老世代 / 早期纯云端入口归档（10 款）

## 3. 产品卡片格式

字段顺序和填写要求见[可复制的产品卡模板](../../internal/contribution-reference.md#product)。

## 4. 贡献指引

提交新产品 PR 时请：

1. 在 `by-category/` 对应品类的 Markdown 中追加产品卡片
2. 严格遵守"收录原则"
3. **禁止**：销售口径、未公开的内部数据、夸大宣传
4. **欢迎**：方案商完整方案案例（设备 + 模型 + Agent + 端到端实施）

详见根目录 [`CONTRIBUTING.md`](../../CONTRIBUTING.md)。

## 5. 与 solutions/ 案例的关系

- [`solutions/by-category/0X-xxx/04-cases.md`](../../solutions/by-category/)：有借鉴价值的深度案例
- `awesome/commercial-products/by-category/0X.md`：按固定字段收录的产品卡

案例与产品卡不要求一一对应，也不留待补占位。产品已有卡片时，案例用「另见」链到该卡。[查看案例格式](../../internal/contribution-reference.md#case)。

---

**维护口径**：客观中立，按公开信源持续更新（覆盖全技术栈）
**更新日期**：2026-12
