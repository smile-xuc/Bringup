# Awesome · 精选开源 AI 硬件项目库

> 本目录由单一数据源 [`docs/data/open-source.json`](../../docs/data/open-source.json) 统一生成与校验（核验日期：**2026-12-27**）。
> 遵循「**少而精、高度相关、真实活跃、能直接帮到 AI 硬件建设者**」原则，当前精选 **58 个**标杆项目，覆盖 **6 大工程方向**；已官方 Archive、长期停更或历史启蒙项目另存于 [`archive.md`](./archive.md)。

## 1. 在线交互雷达（推荐）

- **在线检索与筛选**：**[Bringup 开源 AI 硬件雷达 ↗](https://smile-xuc.github.io/Bringup/open-source.html)**（支持按 6 大方向筛选、必看标杆过滤、关键词搜索，以及按 Star / 最近活跃排序）

| 工程方向 | 收录数 | 定位说明 |
|---|---:|---|
| **语音交互与 Agent 硬件** | 13 | 面向 AI 玩具、语音陪伴、家居语音终端与边缘 Agent 盒的开源固件、前后台协议与自托管服务端。 |
| **视觉与边缘 IPC 硬件** | 7 | 面向家用 NVR、端侧 VLM 复核、开源摄像头整机与 MCU 机器视觉的实战项目。 |
| **AI 眼镜与随身可穿戴** | 4 | 随身录音吊坠、低成本 DIY 智能眼镜原型与跨机型智能眼镜开源操作系统。 |
| **桌面 AI 伴侣终端** | 4 | 2026 最活跃的开源硬件细分形态：带屏幕、按键或舵机的桌面 AI 伴侣与编码 Agent 实体控制台。 |
| **具身智能与开源机器人** | 9 | 模仿学习框架、低成本开源机械臂、桌面表情机器人与四足/双足运控参考。 |
| **端侧推理引擎与芯片 SDK** | 21 | AI 硬件研发绕不开的端侧 LLM/ASR/视觉推理底座与主流芯片（乐鑫 / 瑞芯微 / Jetson / 高通 / 涂鸦 / Hailo）工具链。 |

## 2. 按解决方案品类精读（MD 分册）

文件编号与 [`solutions/by-category/`](../../solutions/by-category/) 保持对齐，每个项目仅归入一个主品类，避免重复维护：

| 分册 | 主收录数 | 方向说明 |
|---|---:|---|
| [`01-ipc.md`](./by-category/01-ipc.md) | 8 | IPC / AI 视觉方向 — IPC / 边缘视觉、本地 NVR、端侧 VLM 复核与开源摄像头整机参考。 |
| [`02-ai-glasses.md`](./by-category/02-ai-glasses.md) | 3 | AI 眼镜方向 — 低成本第一视角视觉原型、嵌入式 Linux 独立眼镜参考板与跨机型智能眼镜开源操作系统。 |
| [`03-toys-companion.md`](./by-category/03-toys-companion.md) | 5 | AI 玩具 / 陪伴方向 — ESP32 语音交互固件、实时音频通道与自托管玩具服务端参考。 |
| [`04-agent-hardware.md`](./by-category/04-agent-hardware.md) | 10 | 本地算力 / Agent 硬件方向 — 全双工前后台语音 Agent、中立开源 RTC 骨架、嵌入式 Linux/MCU Agent 框架与端侧推理调度层。 |
| [`05-desktop-pet.md`](./by-category/05-desktop-pet.md) | 4 | 桌宠 / 桌面 AI 伴侣方向 — 带屏幕、按键或舵机的开源桌面 AI 伴侣与编码 Agent 实体控制台。 |
| [`06-ai-earphone.md`](./by-category/06-ai-earphone.md) | 1 | AI 耳机方向 — 完整开源 AI 耳机整机目前稀缺，本页收录底层音频流水线与端侧语音/芯片参考（纯手机翻译 App 不再列入硬件主榜）。 |
| [`07-recorder.md`](./by-category/07-recorder.md) | 5 | 录音卡 / 随身记忆方向 — 开源随身录音硬件、端侧 VAD、本地离线 ASR 与自定义唤醒词引擎。 |
| [`08-smart-watch.md`](./by-category/08-smart-watch.md) | 0 | 智能手表 / 健康可穿戴方向 — 含原生 AI 能力的开源智能手表整机目前仍属空缺，避免以不含 AI 能力的传统手表固件充数；传统开源手表 OS 仅作底部一句话旁路提示。 |
| [`09-embodied.md`](./by-category/09-embodied.md) | 9 | 具身智能方向 — 模仿学习框架、VLA 通用机器人基础模型、低成本开源单臂/双臂移动整机与桌面/足式运控参考。 |
| [`_others.md`](./by-category/_others.md) | 13 | 端侧推理引擎与芯片 SDK — 跨品类通用的端侧大模型/多模态/视觉推理引擎与主流芯片（Apple Silicon / 瑞芯微 / Jetson / 高通 / 乐鑫 / 涂鸦 / Sipeed）工具链。 |
| [`archive.md`](./archive.md) | — | 历史归档（已官方 Archive 或长期停更的经典参考项目） |

## 3. 准入标准（宁缺毋滥）

1. **高度相关**：须为 AI 硬件本体/固件/参考板，或做 AI 硬件绕不开的端侧推理引擎与芯片 SDK；不收录纯手机 App、纯自动驾驶/飞控及不含 AI 能力的传统固件。
2. **真实活跃与清晰许可**：具备明确开源/源码可用许可，近一年有实质维护，不收录无 License 个人空壳仓。
3. **去同质化堆砌**：同一赛道仅保留最具架构示范价值与文档完整度的 1–3 个标杆，避免重复套壳。
4. **单一事实源同步**：新增或调整项目只需编辑 [`docs/data/open-source.json`](../../docs/data/open-source.json)，再运行 `python3 docs/tools/build_open_source.py` 即可自动同步全部分册与雷达页。

详见根目录 [`CONTRIBUTING.md`](../../CONTRIBUTING.md)。
