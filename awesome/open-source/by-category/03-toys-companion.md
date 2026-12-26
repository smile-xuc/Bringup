# 开源项目 · AI 玩具 / 陪伴方向

> ESP32 语音交互固件、实时音频通道与自托管玩具服务端参考。
> 本页由 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 自动生成（核验日期：**2026-12-25**）。完整交互检索见 [开源 AI 硬件雷达 ↗](https://smile-xuc.github.io/Bringup/open-source.html)。
> 对应商业与工程方案：[`solutions/by-category/03-toys-companion/`](../../../solutions/by-category/03-toys-companion/)

## 精选参考项目（5 项）

### xiaozhi-esp32（小智 AI） `必看标杆`

- **仓库**：<https://github.com/78/xiaozhi-esp32>
- **Star / 最近提交**：★ 35,020（最近提交 2026-12-24，核验于 2026-12-25）
- **License**：MIT
- **硬件 / 平台**：ESP32-S3 (ESP-IDF)
- **雷达分组**：语音交互与 Agent 硬件
- **简介**：基于 MCP 协议的开源 AI 语音硬件固件，内置唤醒词、Opus 音频流、多板卡适配与多大模型接入。
- **为什么值得看**：国内社区最成熟的 ESP32 语音硬件实战代码库，从声学采集、协议设计到板型适配都能直接对照参考。
- **关键标签**：ESP32-S3 · MCP 协议 · 语音唤醒 · Opus 流式
- **站内联动**：[查看小智分步组装教程 ↗](https://smile-xuc.github.io/Bringup/app/#/hardware/xiaozhi-voice)

### xiaozhi-esp32-server

- **仓库**：<https://github.com/xinnan-tech/xiaozhi-esp32-server>
- **Star / 最近提交**：★ 11,678（最近提交 2026-12-24，核验于 2026-12-25）
- **License**：MIT
- **硬件 / 平台**：Python Server + ESP32
- **雷达分组**：语音交互与 Agent 硬件
- **简介**：小智 ESP32 配套自托管后端服务，串联 ASR、LLM、TTS、声纹与设备会话管理。
- **为什么值得看**：与小智固件配对搭建端云闭环的原型参考；上线生产前须另行补齐多租户鉴权、配额与限流。
- **关键标签**：自托管后端 · ASR/TTS 编排 · 声纹识别 · 设备管控
- **站内联动**：[查看小智分步组装教程 ↗](https://smile-xuc.github.io/Bringup/app/#/hardware/xiaozhi-voice)

### volcengine/ai-app-lab

- **仓库**：<https://github.com/volcengine/ai-app-lab>
- **Star / 最近提交**：★ 2,459（最近提交 2026-12-22，核验于 2026-12-25）
- **License**：Apache-2.0
- **硬件 / 平台**：ESP32-S3-Korvo-2
- **雷达分组**：语音交互与 Agent 硬件
- **简介**：火山引擎官方 AI 应用示例库，含嵌入式硬件 RTC 实时语音对话与多模态交互参考实现。
- **为什么值得看**：对比 WebSocket 与 RTC 实时音频通道在弱网抗抖动和打断延迟上的差异时，这是最直接的云厂参照。
- **关键标签**：RTC 实时语音 · 豆包 / 火山 · 嵌入式 Demo · 抗抖动

### ElatoAI

- **仓库**：<https://github.com/akdeb/elatoai>
- **Star / 最近提交**：★ 2,144（最近提交 2026-11-23，核验于 2026-12-25）
- **License**：MIT
- **硬件 / 平台**：ESP32-S3 (Arduino)
- **雷达分组**：语音交互与 Agent 硬件
- **简介**：面向 ESP32-S3 的轻量实时语音 AI 方案，通过中继服务支持 OpenAI Realtime 等多款海外实时语音模型。
- **为什么值得看**：出海硬件团队验证海外 Realtime API 延迟、话术与硬件端交互时的极简起步代码。
- **关键标签**：出海参考 · Realtime API · Arduino · WebSocket

### FoloToy Server

- **仓库**：<https://github.com/FoloToy/folotoy-server-self-hosting>
- **Star / 最近提交**：★ 614（最近提交 2026-09-19，核验于 2026-12-25）
- **License**：GPL-3.0
- **硬件 / 平台**：ESP32 + 自托管服务端
- **雷达分组**：语音交互与 Agent 硬件
- **简介**：商业 AI 毛绒玩具 FoloToy 官方开源的自托管服务端，支持自由切换多种 LLM、STT 与 TTS。
- **为什么值得看**：直接参考真实出货 AI 玩具的角色配置、内容安全边界与低频对话服务端结构。
- **关键标签**：AI 玩具 · 角色扮演 · 自托管 · 多模型切换

## 维护与贡献

如需增删条目，请编辑 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 后运行 `python3 docs/tools/build_open_source.py`。详见根目录 [`CONTRIBUTING.md`](../../../CONTRIBUTING.md)。
