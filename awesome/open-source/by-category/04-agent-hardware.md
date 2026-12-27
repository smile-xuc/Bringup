# 开源项目 · 本地算力 / Agent 硬件方向

> 全双工前后台语音 Agent、中立开源 RTC 骨架、嵌入式 Linux/MCU Agent 框架与端侧推理调度层。
> 本页由 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 自动生成（核验日期：**2026-12-27**）。完整交互检索见 [开源 AI 硬件雷达 ↗](https://smile-xuc.github.io/Bringup/open-source.html)。
> 对应商业与工程方案：[`solutions/by-category/04-agent-hardware/`](../../../solutions/by-category/04-agent-hardware/)

## 精选参考项目（10 项）

### PicoClaw（Sipeed） `必看标杆`

- **仓库**：<https://github.com/sipeed/picoclaw>
- **Star / 最近提交**：★ 30,231（最近提交 2026-11-26，核验于 2026-12-27）
- **License**：MIT
- **硬件 / 平台**：嵌入式 Linux ($10 开发板 / RISC-V / ARM)
- **雷达分组**：语音交互与 Agent 硬件
- **简介**：硬件厂商矽速面向 10 美元级嵌入式 Linux 开发板打造的超轻 Go 个人 Agent 运行时：约 10 MB 内存占用、毫秒级启动，内置外设事件总线、音频与 MCP 能力。
- **为什么值得看**：补齐「MCU（MimiClaw）→ 10 美元 Linux 小板（PicoClaw）→ 本地算力盒（Lemonade）」三层边缘 Agent 硬件梯队的中间环，演示低内存嵌入式网关如何常驻运行。
- **关键标签**：10 美元硬件 · 10MB 内存 · 嵌入式网关 · MCP
- **站内联动**：[看 04 本地算力真机图鉴 ↗](https://smile-xuc.github.io/Bringup/products.html#04-agent-hardware)

### Pipecat `必看标杆`

- **仓库**：<https://github.com/pipecat-ai/pipecat>
- **Star / 最近提交**：★ 18,213（最近提交 2026-12-26，核验于 2026-12-27）
- **License**：BSD-2-Clause
- **硬件 / 平台**：Python · WebRTC / WebSocket / 边缘网关
- **雷达分组**：语音交互与 Agent 硬件
- **简介**：全球最主流的开源实时语音与多模态 Agent 流水线框架，原生支持声学打断、多段式串接与全双工 Realtime 自由切换（配套语义断句模型 smart-turn）。
- **为什么值得看**：想在低成本多段式与高体验全双工之间灵活切换，或快速组合各家 ASR/LLM/TTS 跑通硬件语音后台时，这是工程成熟度最高的开源底座。
- **关键标签**：实时语音框架 · 全双工打断 · WebRTC · 语义断句
- **站内联动**：[看懂多段式与全双工并存 ↗](https://smile-xuc.github.io/Bringup/voice-evolution.html)

### LiveKit Agents `必看标杆`

- **仓库**：<https://github.com/livekit/agents>
- **Star / 最近提交**：★ 16,064（最近提交 2026-12-27，核验于 2026-12-27）
- **License**：Apache-2.0
- **硬件 / 平台**：Python / Node.js + ESP32 (client-sdk-esp32)
- **雷达分组**：语音交互与 Agent 硬件
- **简介**：生产级 WebRTC 实时音视频语音 Agent 运行框架，内置语义轮次检测、打断恢复与弱网抗抖动，并配套官方 ESP32 端侧 SDK（livekit/client-sdk-esp32）。
- **为什么值得看**：与火山引擎等云厂方案形成中立开源 RTC 对照，适合出海硬件或需要自建低延迟实时音频通道的团队直接落生产。
- **关键标签**：WebRTC · ESP32 SDK · 语义轮次 · 生产级 RTC
- **站内联动**：[看懂语音硬件 L1–L3 ↗](https://smile-xuc.github.io/Bringup/voice-agent-runtime.html)

### Lemonade `必看标杆`

- **仓库**：<https://github.com/lemonade-sdk/lemonade>
- **Star / 最近提交**：★ 6,516（最近提交 2026-12-24，核验于 2026-12-27）
- **License**：Apache-2.0
- **硬件 / 平台**：Windows / Linux / macOS (CPU / GPU / NPU)
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：端侧统一推理调度服务：对上提供 OpenAI 兼容端点，对下按硬件自动调度 llama.cpp / whisper.cpp / NPU 引擎。
- **为什么值得看**：解决本地 Agent Box「多模态多模型并存与 NPU/GPU 混合调度」的工程范本。
- **关键标签**：推理调度层 · 多引擎 · OpenAI 兼容 · NPU 加速
- **站内联动**：[阅读端侧推理真相科普 ↗](https://smile-xuc.github.io/Bringup/edge-inference-basics.html)

### MimiClaw `必看标杆`

- **仓库**：<https://github.com/memovai/mimiclaw>
- **Star / 最近提交**：★ 5,874（最近提交 2026-12-19，核验于 2026-12-27）
- **License**：MIT
- **硬件 / 平台**：ESP32-S3
- **雷达分组**：语音交互与 Agent 硬件
- **简介**：不依赖 Linux 或外部主机的极简芯片级个人 Agent 固件，在 5 美元级 ESP32-S3 上直接运行 OpenClaw 协议。
- **为什么值得看**：展示极低 BOM 芯片如何做事件驱动型个人 Agent，适合对比「轻终端 + 云/网关」与本地盒子的算力边界。
- **关键标签**：ESP32-S3 · 个人 Agent · 低成本 · OpenClaw
- **站内联动**：[阅读 Personal Agent 专题 ↗](https://smile-xuc.github.io/Bringup/personal-agent.html)

### Qwen Audio Agent `必看标杆`

- **仓库**：<https://github.com/QwenAudio/qwen-audio-agent>
- **Star / 最近提交**：★ 3,429（最近提交 2026-12-23，核验于 2026-12-27）
- **License**：Apache-2.0
- **硬件 / 平台**：Node.js Gateway + ESP32-C3
- **雷达分组**：语音交互与 Agent 硬件
- **简介**：实时语音 Agent 运行框架：Realtime 模型负责前台全双工对话，复杂或长耗时任务异步委派后台 Agent。
- **为什么值得看**：全双工前后台解耦架构的最佳开源参考实现，直接对应本站 L1–L3 分层拆解与延迟实测。
- **关键标签**：全双工打断 · 前后台解耦 · 语义轮次 · 长期记忆
- **站内联动**：[看懂语音硬件 L1–L3 ↗](https://smile-xuc.github.io/Bringup/voice-agent-runtime.html)

### ESP-Claw `必看标杆`

- **仓库**：<https://github.com/espressif/esp-claw>
- **Star / 最近提交**：★ 2,470（最近提交 2026-12-24，核验于 2026-12-27）
- **License**：Apache-2.0
- **硬件 / 平台**：ESP32-S3 / P4 / C5
- **雷达分组**：语音交互与 Agent 硬件
- **简介**：乐鑫官方开源 IoT AI Agent 框架，支持 MCP 协议、Function Calling 与设备端自主工具调用。
- **为什么值得看**：芯片原厂给出的嵌入式 Agent 规范框架，对做 ESP32-S3/P4 产品级架构选型很有参考价值。
- **关键标签**：乐鑫官方 · MCP 协议 · Function Calling · ESP32-P4

### Willow

- **仓库**：<https://github.com/HeyWillow/willow>
- **Star / 最近提交**：★ 3,151（最近提交 2026-11-01，核验于 2026-12-27）
- **License**：Apache-2.0
- **硬件 / 平台**：ESP32-S3 (ESP-BOX)
- **雷达分组**：语音交互与 Agent 硬件
- **简介**：开源本地自托管语音终端，支持低延迟自建推理服务与 Home Assistant 集成。
- **为什么值得看**：隐私优先型家庭本地语音硬件的成熟工程参考，适合研究局域网低延迟语音链路。
- **关键标签**：本地自托管 · 隐私优先 · ESP-BOX · 智能家居

### esp-sr（Espressif）

- **仓库**：<https://github.com/espressif/esp-sr>
- **Star / 最近提交**：★ 1,630（最近提交 2026-12-24，核验于 2026-12-27）
- **License**：ESPRESSIF MIT（限定乐鑫芯片）
- **硬件 / 平台**：ESP32-S3
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：乐鑫端侧语音前端（AFE 降噪回声消除）、WakeNet 唤醒词与 MultiNet 离线命令词识别组件。
- **为什么值得看**：ESP32 语音硬件实现清晰收音、抗回声打断与零云费离线指令的核心组件（可搭配本站 ESP-Skainet 教程）。
- **关键标签**：AFE 降噪 · WakeNet · 离线命令词 · ESP32-S3
- **站内联动**：[查看离线语音控制教程 ↗](https://smile-xuc.github.io/Bringup/app/#/hardware/skainet-control)

### HA Voice PE (ESPHome)

- **仓库**：<https://github.com/esphome/home-assistant-voice-pe>
- **Star / 最近提交**：★ 798（最近提交 2026-12-21，核验于 2026-12-27）
- **License**：ESPHome License
- **硬件 / 平台**：ESP32-S3 + XMOS XU316
- **雷达分组**：语音交互与 Agent 硬件
- **简介**：Home Assistant 官方量产语音硬件（Voice Preview Edition）的完整开源固件与声学硬件配置。
- **为什么值得看**：极少数「真正量产售卖且软硬固件全开源」的桌面语音设备，XMOS 音频前端与物理断电静音键设计值得细读。
- **关键标签**：量产级开源 · XMOS 声学 · 端侧唤醒 · 物理隐私键

## 相关延伸与另见

- 端侧大模型推理引擎：[`llama.cpp`](./_others.md#llamacpp) · [`mlx-lm`](./_others.md#mlx-lmapple-mlx) · [`MNN`](./_others.md#mnnalibaba)；瑞芯微 / Jetson 边缘主机部署：[`RKNN-LLM`](./_others.md#rknn-llmrockchip) · [`RKNN-Toolkit2`](./_others.md#rknn-toolkit2rockchip) · [`jetson-containers`](./_others.md#jetson-containers)。

## 维护与贡献

如需增删条目，请编辑 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 后运行 `python3 docs/tools/build_open_source.py`。详见根目录 [`CONTRIBUTING.md`](../../../CONTRIBUTING.md)。
