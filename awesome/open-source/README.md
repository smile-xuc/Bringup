# 开源 AI 硬件项目库

[在线检索](https://smile-xuc.github.io/Bringup/open-source.html) · 58 个项目 · 12 个精选 · 核验于 2026-12-28 · [历史归档](./archive.md)

从一件想做的设备出发，找到对应的代码、图纸或示例，再判断要验证哪些成本和性能指标。下文的工程建议供选型时验证，实测结果另标条件。

## 先看哪一层？

### 产品原型 · 能做出什么设备？（16 项）

| 精选项目 | 硬件问题 | 实现入口 |
|---|---|---|
| [Omi（原 Friend）](./by-category/07-recorder.md#project-omi) | 随身录音吊坠离开手机后，音频该存在哪里？ | [设备端的麦克风、存储和电源管理](https://github.com/BasedHardware/omi/tree/9e7e8440f261c5e83b1e718dcfe50f2e9fade889/omi/firmware/omi/src) |
| [OpenSource-Ai-Glasses](./by-category/02-ai-glasses.md#project-opensource-ai-glasses) | 独立 Linux 眼镜怎样把第一视角音频传出来？ | [RV1106B 端的音频流服务](https://github.com/Iam5tillLearning/OpenSource-Ai-Glasses/blob/2e05a5a8d7a7e0c8b8d969bd4d509067a2ad7b19/samples/audio_streaming/audio_server.c) |
| [reSpeaker Clip](./by-category/07-recorder.md#project-respeaker-clip) | 录音夹离线采录，回到手机旁怎样同步？ | [双麦采集、Opus 存储与同步指令](https://github.com/Seeed-Studio/reSpeaker_Clip/tree/ea4e9f2ea9bf83c1746853be7e2f9ff00fb04108/applications/clip) |
| [微雪 ESP32-S3 语音手表参考板](./by-category/08-smart-watch.md#project-waveshare-watch) | 手表怎样在表盘和语音助手之间切换麦克风？ | [出厂固件里的小智语音会话](https://github.com/waveshareteam/ESP32-S3-Touch-AMOLED-2.06/blob/b69801e9f059a4ee1a7b7871e56bd6b99ebfe4fe/examples/factory/components/XiaozhiApp/XiaozhiApp.cpp) |
| [StackChan（M5Stack）](./by-category/05-desktop-pet.md#project-stackchan) | 桌面机器人怎样用转头和点头回应一句话？ | [双轴舵机的运动控制](https://github.com/m5stack/StackChan/blob/0ba4c6ba3aa3d910c2240466132fadfcd0b8a7f5/firmware/main/stackchan/motion/motion.cpp) |

### 系统架构 · 设备、应用和服务怎样协作？（20 项）

| 精选项目 | 硬件问题 | 实现入口 |
|---|---|---|
| [xiaozhi-esp32（小智 AI）](./by-category/03-toys-companion.md#project-xiaozhi-esp32) | 语音玩具被打断后，如何从播报切回收音？ | [唤醒、收音与播报的状态切换](https://github.com/78/xiaozhi-esp32/blob/1fd830add132c9778658314689f59aef453a0b4e/main/application.cc) |
| [PicoClaw（Sipeed）](./by-category/04-agent-hardware.md#project-picoclaw) | 低成本 Linux 网关如何让个人 Agent 感知 USB 设备插拔？ | [Linux 的 USB 设备事件源](https://github.com/sipeed/picoclaw/blob/bbf6893ca7afad27f1d00a0f5a45982a549c6ed6/pkg/devices/sources/usb_linux.go) |
| [Qwen Audio Agent](./by-category/04-agent-hardware.md#project-qwen-audio-agent) | 助手在后台执行长任务时，前台还能继续对话吗？ | [会话与后台任务的协调器](https://github.com/QwenAudio/qwen-audio-agent/blob/399fda964338fa8fa3a683a3330bda230a79efca/server/src/orchestration/session-task-coordinator.mjs) |
| [Frigate NVR](./by-category/01-ipc.md#project-frigate) | 多路监控里，哪些事件值得保存和复核？ | [检测事件的创建、更新和结束](https://github.com/blakeblackshear/frigate/blob/04be047ef74dd5ab8a7cda765ec2bdb5fcfff94d/frigate/events/maintainer.py) |

### 底层能力 · 具体功能用什么实现？（22 项）

| 精选项目 | 硬件问题 | 实现入口 |
|---|---|---|
| [ESP-VISION](./by-category/01-ipc.md#project-esp-vision) | 低成本摄像头每次触发都要把图片发给大模型吗？ | [按键拍照并向视觉模型提问](https://github.com/espressif/esp-vision/blob/776b053843bc89e007034c06ea1ae9ee7e62d31b/example/07-Network/01-Cloud-AI/openai_compatible_vision.py) |
| [llama.cpp](./by-category/_others.md#project-llama-cpp) | 本地模型能多快读完上下文，又能多快开始回答？ | [llama-bench 的提示处理与生成基准](https://github.com/ggml-org/llama.cpp/tree/fd36a77cf9f29abaabf0ab43dbd0667110077e15/tools/llama-bench) |
| [sherpa-onnx（新一代 Kaldi）](./by-category/07-recorder.md#project-sherpa-onnx) | 录音设备怎样一边收音一边输出局部识别结果？ | [Zipformer 麦克风分块识别示例](https://github.com/k2-fsa/sherpa-onnx/blob/372085d359e260744843084ba9f5849a62ff96cb/cxx-api-examples/zipformer-transducer-simulate-streaming-microphone-cxx-api.cc) |

## 按工程方向检索

| 在线筛选 | 收录数 | 涵盖内容 |
|---|---:|---|
| [语音交互与 Agent 硬件](https://smile-xuc.github.io/Bringup/open-source.html#voice-agent) | 12 | 面向 AI 玩具、语音陪伴、家居语音终端与边缘 Agent 盒的开源固件、前后台协议与自托管服务端。 |
| [视觉与边缘 IPC 硬件](https://smile-xuc.github.io/Bringup/open-source.html#vision-ipc) | 8 | 面向家用 NVR、端侧 VLM 复核、开源摄像头整机与 MCU 机器视觉的实战项目。 |
| [AI 眼镜与随身可穿戴](https://smile-xuc.github.io/Bringup/open-source.html#wearable) | 5 | 随身录音夹、语音手表参考板、独立眼镜与跨设备交互。 |
| [桌面 AI 伴侣终端](https://smile-xuc.github.io/Bringup/open-source.html#desktop-companion) | 3 | 把会话状态、按键反馈和舵机动作带到桌面。 |
| [具身智能与开源机器人](https://smile-xuc.github.io/Bringup/open-source.html#embodied) | 9 | 模仿学习框架、低成本开源机械臂、桌面表情机器人与四足/双足运控参考。 |
| [端侧推理引擎与芯片 SDK](https://smile-xuc.github.io/Bringup/open-source.html#edge-runtime-sdk) | 21 | AI 硬件研发绕不开的端侧 LLM/ASR/视觉推理底座与主流芯片（乐鑫 / 瑞芯微 / Jetson / 高通 / 涂鸦 / Hailo）工具链。 |

## 按产品品类阅读

每个项目只计入一份主分册，其他场景通过关联链接查阅。

| 分册 | 主收录数 | 适用场景 |
|---|---:|---|
| [IPC / AI 视觉方向](./by-category/01-ipc.md) | 9 | IPC / 边缘视觉、本地 NVR、端侧 VLM 复核与开源摄像头整机参考。 |
| [AI 眼镜方向](./by-category/02-ai-glasses.md) | 2 | 低成本第一视角视觉原型、嵌入式 Linux 独立眼镜参考板与跨机型智能眼镜开源操作系统。 |
| [AI 玩具 / 陪伴方向](./by-category/03-toys-companion.md) | 3 | 语音终端、实时音频通道与自托管后端。 |
| [本地算力 / Agent 硬件方向](./by-category/04-agent-hardware.md) | 11 | 全双工前后台语音 Agent、中立开源 RTC 骨架、嵌入式 Linux/MCU Agent 框架与端侧推理调度层。 |
| [桌宠 / 桌面 AI 伴侣方向](./by-category/05-desktop-pet.md) | 3 | 带屏幕、按键或舵机的开源桌面 AI 伴侣与编码 Agent 实体控制台。 |
| [AI 耳机方向](./by-category/06-ai-earphone.md) | 1 | 音频采集、编解码与耳戴传感平台，整机续航和翻译能力需另测。 |
| [录音卡 / 随身记忆方向](./by-category/07-recorder.md) | 6 | 随身录音、离线同步、端侧语音检测、本地转写与唤醒词。 |
| [智能手表 / 健康可穿戴方向](./by-category/08-smart-watch.md) | 1 | 从语音手表开发板切入，比较表盘、语音会话和唤醒功耗。参考板与量产整机分开评估。 |
| [具身智能方向](./by-category/09-embodied.md) | 9 | 模仿学习框架、VLA 通用机器人基础模型、低成本开源单臂/双臂移动整机与桌面/足式运控参考。 |
| [端侧推理引擎与芯片 SDK](./by-category/_others.md) | 13 | 跨品类通用的端侧大模型/多模态/视觉推理引擎与主流芯片（Apple Silicon / 瑞芯微 / Jetson / 高通 / 乐鑫 / 涂鸦 / Sipeed）工具链。 |

## 收录标准

新增项目或实质更新时，选一个主层次，在条目和 PR 中回答三个问题。

1. **硬件问题**　它解决了哪台设备在什么场景里遇到的真实问题？
2. **实现入口**　最值得读哪段代码、配置、图纸或示例？链接到具体文件或目录，说明看什么。
3. **工程取舍**　它能帮助判断什么成本、性能或工程取舍？给出比较条件或待测指标。

收录 AI 硬件、固件、参考板，以及有明确设备接入或端侧部署路径的架构和组件。个人 Agent 需能说明如何接入设备。纯手机应用、纯自动驾驶或飞控、无 AI 功能的传统固件留在相关背景资料中。

确认关键实现近一年有实质维护，代码开源或有明确的源码可用许可。模型、素材、硬件文件和平台服务另有条款时分别标注。同一做法优先补已有条目，保留 1–3 个有实质差异的代表。

修改 [项目数据](../../docs/data/open-source.json) 后运行 `python3 docs/tools/build_open_source.py` 同步分册。参阅[贡献指南](../../CONTRIBUTING.md)和[字段示例](../../internal/contribution-reference.md#open-source)。
