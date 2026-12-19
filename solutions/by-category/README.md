# AI 硬件的九个品类

[← 回到知识库阅读地图](../../README.md#guide) · [看在售与停服案例](../../awesome/commercial-products/) · [看跨品类技术方案](../by-solution/)

## 按需求比较九大品类

一个产品可以有几种用途。先按任务找可替代的产品，再看专用设备多做了哪一步。下表给出一种比较方法。

| 典型用途 | 对照品类 | 设备的优势从哪里来 | 什么情况下优势会消失 |
|---|---|---|---|
| 记录与回看 | [摄像头](./01-ipc/) · [录音卡](./07-recorder/) · [手表](./08-smart-watch/) | 固定位置、随手开录或贴身佩戴，留下事后能查的记录 | 关键时刻没记录，或摘要无法追溯到原始片段 |
| 现场辅助 | [眼镜](./02-ai-glasses/) · [耳机](./06-ai-earphone/) | 沿视线取景、在耳边翻译，减少掏手机的打断 | 拍偏了，或译音到达时对话早已转到下一个话题 |
| 互动与陪伴 | [玩具](./03-toys-companion/) · [桌宠](./05-desktop-pet/) | 用实体动作、表情和共同记忆维持互动 | 动作与语境无关，主动互动反而频繁打扰 |
| 代人办事 | [本地算力 / Agent Box](./04-agent-hardware/) · [具身智能](./09-embodied/) | 自带本地算力 7×24h 持续托管工具与模型，或直接在现场执行动作 | 结果无法核对，纠错比亲自完成还费力 |

**把同一场会放进两类产品里。** [翻译耳机](./06-ai-earphone/02-solution.md)要赶上轮流说话的节奏，[录音卡](./07-recorder/02-solution.md)要分清发言人、把待办指回原话。比较前者要测对话中的等待，比较后者要查漏录、错记和纠错时间。

## 行业速览

<details>
<summary><strong>查看市场规模资料与待核实估算</strong></summary>

下表混有国内销量、全球出货量和未核实的区间估计，不能跨行相加或据此给品类排名。来源链接只支持对应口径的具体数字。营收、AI 增量占比和趋势箭头均待逐项核实。

| # | 品类 | 年出货（万台/年） | 总营收（亿元/年） | AI 增量营收占比 | 趋势 | 来源 |
|---|---|---:|---:|---:|:-:|---|
| 01 | 📷 IPC / AI 视觉 | 待核实 / 5,507（中国消费级销量，2025，洛图） | ~1,000 | ~3-5% | ↑ | [洛图科技（新浪，2026-01-29）](https://finance.sina.com.cn/tech/roll/2026-01-29/doc-inhiyrwa0714712.shtml) |
| 02 | 👓 AI 眼镜 | 1,477.3（全球智能眼镜出货，含 AR/VR，2025，IDC） | ~50-100 | ~30-50% | ↑↑↑ | [IDC](https://www.idc.com/resource-center/blog/2025%E5%B9%B4%E4%B8%AD%E5%9B%BD%E6%99%BA%E8%83%BD%E7%9C%BC%E9%95%9C%E5%B8%82%E5%9C%BA%E5%90%8C%E6%AF%94%E5%A2%9E%E9%95%BF87-1%EF%BC%8C%E8%A1%8C%E4%B8%9A%E4%BB%8E%E7%A1%AC%E4%BB%B6%E9%93%BA%E9%99%88/) |
| 03 | 🧸 AI 玩具 / 陪伴 / 儿童伴学 | ~2,000-3,000 | ~200-300 | ~10-15% | ↑↑ | 待核实 |
| 04 | 🤖 本地算力 / Agent Box（常开 Agent 盒、桌面大模型主机等） | ~50-100 | ~10-20 | ~50%+ | ↑↑ | 待核实 |
| 05 | 🪴 桌宠 | ~100-200 | ~10-30 | ~40%+ | ↑↑ | 待核实 |
| 06 | 🎧 AI 耳机 | ~30,000（TWS 全量）/ ~1,000-2,000（AI 功能款） | ~200-400（AI 功能款） | ~15-25% | ↑↑ | 待核实 |
| 07 | 🎙️ 录音卡 / 会议盒子 | ~200-500 | ~20-50 | ~60%+ | ↑↑ | 待核实 |
| 08 | ⌚ 智能手表 / 健康可穿戴 | ~15,000 | ~1,500 | ~5-10% | ↑ | 待核实 |
| 09 | 🦾 具身智能 | ~1-5（本体级） | ~10-30 | ~80%+ | ↑↑↑ | 待核实 |

> **数据口径**：表中附来源链接的数值有逐项出处，其余仍待核实；01 中国内销为洛图销量口径，02 为 IDC 智能眼镜出货口径（含 AR/VR）。带 `~` 的为区间。「AI 增量营收占比」指 AI 相关订阅 / 增值服务 / 因 AI 溢价的部分在总营收中的占比，不含基础硬件成本。
>
> **口径说明**：出货以消费级为主；耳机品类 TWS 全量 vs AI 功能款分别列示；具身智能按"本体级"计数，控制器 / 模组不计入。
>
> **欢迎校准**：数据可能已过时或与实际有偏差，欢迎通过 PR 补充最新数据来源，参考 [CONTRIBUTING.md](../../CONTRIBUTING.md)。

</details>

## 品类总览

| # | 品类 | 状态 | 核心能力 | 代表场景 |
|---|---|:-:|---|---|
| 01 | [📷 IPC / AI 视觉](./01-ipc/) | ✅ 完整版 | 事件摘要、自然语言检索、自定义事件告警、每日总结、一键成片等 | 家用安防 / 户外门铃 / 商用监控 / 可穿戴拍摄 |
| 02 | [👓 AI 眼镜](./02-ai-glasses/) | ✅ 完整版 | 一看即懂（视觉问答）、同声传译、实时音视频交互、会议听记 | 音频眼镜 / 拍照眼镜 / AI 显示眼镜（单绿光波导） |
| 03 | [🧸 AI 玩具 / 陪伴 / 儿童伴学](./03-toys-companion/) | ✅ 完整版 | 爸妈声音陪伴（声音克隆）、学情日报、拍照问答、口语陪练 | AI 挂件 / 毛绒陪伴 / 儿童伴学 / 养成系潮玩 |
| 04 | [🤖 本地算力 / Agent Box](./04-agent-hardware/) | ✅ 完整版 | 本地大模型推理 + 7×24h 多 Agent 托管与端云协同 | 边缘常开 Agent 盒 / 口袋与桌面本地大模型主机 |
| 05 | [🪴 桌宠](./05-desktop-pet/) | ✅ 完整版 | 动作情绪标签三路同步 + 每日记忆日记 + BLE 降级对话 + Agent 后台热配置 | 桌面陪伴 / 情感互动 |
| 06 | [🎧 AI 耳机](./06-ai-earphone/) | ✅ 完整版 | 实时翻译 / 对话 / 听记多用途 | 出海办公 / 同传 / 录音助手 |
| 07 | [🎙️ 录音卡 / 随身记忆](./07-recorder/) | ✅ 完整版 | ASR + 纪要 Agent，结构化纪要 | 录音卡 / 录音豆 / 语音戒指 / 会议盒 |
| 08 | [⌚ 智能手表 / 健康可穿戴](./08-smart-watch/) | ✅ 完整版 | 健康指标解读 + 订阅商业化 | 运动健康 / 睡眠监测 |
| 09 | [🦾 具身智能](./09-embodied/) | ✅ 完整版 | VLA 端云协同 + 多本体形态适配 | 机械臂 / 四足 / 人形 |

## 每个品类包含

```
solutions/by-category/0X-xxx/
├── README.md        # 品类概述（推荐先看）
├── 01-business.md   # 商业模式与市场判断（品牌商必读）
├── 02-solution.md   # 技术方案（开发者可读）
├── 03-cost.md       # BOM + 云端用量 + 算账模型
├── 04-cases.md      # 脱敏案例与公开案例
├── 05-faq.md        # 客户高频问答
└── demo/            # 最小可跑 demo
    └── bailian/     # 百炼参考 demo：python3 run.py，无 Key 自动 mock
```

## 百炼参考 demo

9 个品类各有一个，路径统一为 `<品类>/demo/bailian/`：在 `.env` 填好 Key 后运行 `python3 run.py`；没有 Key 时同一条命令自动进入 mock，不联网、不计费。目前均为「待真 Key 验证」，标准见 [demo-standard](../demo-standard/README.md)。

9 个方案都能在[网页 APP](https://smile-xuc.github.io/Bringup/app/)里直接看回放；01、02 拍照即问、04、07、08、09 填自己的百炼 Key 可以在浏览器里真跑。

| # | 品类 | 入口 | 跑通的链路 |
|---|---|---|---|
| 01 | 📷 IPC / AI 视觉 | [`demo/bailian/`](./01-ipc/demo/bailian/) | 事件抓拍 → `qwen3.7-flash` 看图生成事件卡 → 自然语言检索 → 看护日报 |
| 02 | 👓 AI 眼镜 | [`demo/bailian/`](./02-ai-glasses/demo/bailian/) | 拍照即问（`qwen3.8-omni-flash` + `qwen-audio-3.0-tts-flash`）；`--realtime` 给 AI 打电话（`qwen3.8-omni-flash-realtime`） |
| 03 | 🧸 AI 玩具 / 陪伴 | [`demo/bailian/`](./03-toys-companion/demo/bailian/) | 按键说话 + 眼睛摄像头 → `qwen3.8-omni-flash-realtime` 实时语音，Function Calling 控制动作与灯光 |
| 04 | 🤖 Agent 硬件 | [`demo/bailian/`](./04-agent-hardware/demo/bailian/) | 端侧规则先执行 → `qwen3.8-flash` 多轮编排本地设备与云端服务，断网降级 |
| 05 | 🪴 桌宠 | [`demo/bailian/`](./05-desktop-pet/demo/bailian/) | `qwen3.8-omni-flash-realtime` 实时语音 + 表情动作工具；`qwen3.7-flash` 陪伴日记与记忆 |
| 06 | 🎧 AI 耳机 | [`demo/bailian/`](./06-ai-earphone/demo/bailian/) | `qwen3.8-livetranslate-flash-realtime` 实时同传：字幕 + 译音 + 说话人区分 |
| 07 | 🎙️ 录音卡 / 会议盒子 | [`demo/bailian/`](./07-recorder/demo/bailian/) | `qwen-audio-3.1-asr-flash` 转写 + 说话人分离 → `qwen3.7-flash` 纪要卡片 |
| 08 | ⌚ 智能手表 / 健康可穿戴 | [`demo/bailian/`](./08-smart-watch/demo/bailian/) | 本地红线规则先判 → `qwen3.7-flash` 健康日报 → 表盘卡片，可选语音播报 |
| 09 | 🦾 具身智能 | [`demo/bailian/`](./09-embodied/demo/bailian/) | 腕部相机画面 + 指令 → `qwen3.8-flash` 逐步调用技能，每次调用先过本地安全门 |

## 推荐阅读顺序

| 角色 | 推荐路径 |
|---|---|
| 品牌商 | `README.md` → `01-business.md` → `04-cases.md` |
| 方案商 | `README.md` → `01-business.md` → `02-solution.md` → `03-cost.md` |
| 开发者 | `02-solution.md` → `demo/` |
| ODM / 工厂 | `03-cost.md` → `02-solution.md` |

---

> 想换个视角看？切到 [**按方案**](../by-solution/) 维度，从模型 / 框架视角看跨品类落地。
