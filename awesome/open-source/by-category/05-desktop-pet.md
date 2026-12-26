# 开源项目 · 桌宠 / 桌面 AI 伴侣方向

> 带屏幕、按键或舵机的开源桌面 AI 伴侣与编码 Agent 实体控制台。
> 本页由 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 自动生成（核验日期：**2026-12-25**）。完整交互检索见 [开源 AI 硬件雷达 ↗](https://smile-xuc.github.io/Bringup/open-source.html)。
> 对应商业与工程方案：[`solutions/by-category/05-desktop-pet/`](../../../solutions/by-category/05-desktop-pet/)

## 精选参考项目（4 项）

### StackChan（M5Stack） `必看标杆`

- **仓库**：<https://github.com/m5stack/StackChan>
- **Star / 最近提交**：★ 1,689（最近提交 2026-12-23，核验于 2026-12-25）
- **License**：MIT / Apache-2.0（详见仓库）
- **硬件 / 平台**：M5Stack CoreS3 (ESP32-S3) + 双舵机
- **雷达分组**：桌面 AI 伴侣终端
- **简介**：掌上开源 AI 桌面机器人，软硬件开源且公开量产销售，支持语音对话、双轴舵机情绪动作与 MCP 扩展。
- **为什么值得看**：兼具开源社区生命力与量产结构参考的桌面机器人代表，可与本站 05 桌宠商业产品卡直接对照。
- **关键标签**：M5Stack · 双轴舵机 · 量产对照 · MCP 扩展
- **站内联动**：[看 05 桌宠真机图鉴 ↗](https://smile-xuc.github.io/Bringup/products.html#05-desktop-pet)

### HachimoDock（哈基米机） `必看标杆`

- **仓库**：<https://github.com/ai-maker-lab/HachimoDock>
- **Star / 最近提交**：★ 1,184（最近提交 2026-12-24，核验于 2026-12-25）
- **License**：HachimoDock v1.0（非商业源码可用）
- **硬件 / 平台**：ESP32-P4 + 2.8" MIPI-DSI 屏
- **雷达分组**：桌面 AI 伴侣终端
- **简介**：小米 AI 创客团队开源的桌面 AI 伴侣与 Agent 实体控制台：实时同步 Claude Code / Codex 等最多 3 个 Agent 状态，支持语音写草稿与蓝牙快捷键。
- **为什么值得看**：2026 年复刻体验最完整的开源桌面硬件之一，立创 PCB、3MF 外壳、R367 固件与三端桌面端全公开（商用须获书面授权）。
- **关键标签**：小米开源 · ESP32-P4 · Agent 伴侣 · 立创开源
- **站内联动**：[打开哈基米机 5 步组装教程 ↗](https://smile-xuc.github.io/Bringup/app/#/hardware/hachimodock)

### Claude Desktop Buddy

- **仓库**：<https://github.com/anthropics/claude-desktop-buddy>
- **Star / 最近提交**：★ 2,763（最近提交 2026-04-16，核验于 2026-12-25）
- **License**：MIT
- **硬件 / 平台**：ESP32-S3 / M5Stack (BLE)
- **雷达分组**：桌面 AI 伴侣终端
- **简介**：Anthropic 官方开源的桌面 BLE 硬件伴侣参考实现，演示如何通过蓝牙把桌面 AI 会话状态投射到实体小设备。
- **为什么值得看**：理解「桌面 AI 软件 + 轻量蓝牙外设」协同协议的官方参考范本。
- **关键标签**：Anthropic 官方 · BLE 联动 · 桌面伴侣 · 协议参考

### Clawdmeter

- **仓库**：<https://github.com/HermannBjorgvin/Clawdmeter>
- **Star / 最近提交**：★ 2,440（最近提交 2026-12-23，核验于 2026-12-25）
- **License**：以仓库说明为准
- **硬件 / 平台**：ESP32-S3 / C6 + AMOLED (LVGL)
- **雷达分组**：桌面 AI 伴侣终端
- **简介**：桌面 AI 编码用量实体仪表盘，实时展示 Claude Code 会话与周用量、配像素动画与 BLE HID 快捷键。
- **为什么值得看**：低成本 ESP32 + AMOLED 做「极简高爽感桌面 AI 小屏硬件」的优秀产品感样本。
- **关键标签**：AMOLED 小屏 · LVGL · 编码伴侣 · BLE HID

## 相关延伸与另见

- 桌面互动机器人延伸参考：[`Reachy Mini`](./09-embodied.md#reachy-minipollen)；全链路语音对话固件：[`xiaozhi-esp32`](./03-toys-companion.md#xiaozhi-esp32小智-ai)。

## 维护与贡献

如需增删条目，请编辑 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 后运行 `python3 docs/tools/build_open_source.py`。详见根目录 [`CONTRIBUTING.md`](../../../CONTRIBUTING.md)。
