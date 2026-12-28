# 开源项目历史归档（Archive）

> 本页保留已归档、长期停更、迁移或被替代的历史参考。迁移与维护记录更新于 **2026-12-28**，旧表的 Star 和状态保留原核查口径。
> 活跃前沿项目请看 [开源 AI 硬件项目雷达 ↗](https://smile-xuc.github.io/Bringup/open-source.html) 与 [开源项目主索引](./README.md)。

## 迁移与替代记录

| 原入口 | 调整依据 | 继续阅读 |
|---|---|---|
| [OpenGlass](https://github.com/BasedHardware/OpenGlass) | 上游说明已迁入 Omi，旧仓停止支持 | [omiGlass 眼镜硬件与固件](https://github.com/BasedHardware/omi/blob/main/docs/doc/hardware/omiGlass.mdx) |
| [Hailo RPi5 Examples](https://github.com/hailo-ai/hailo-rpi5-examples) | 上游明确标记为过时示例 | [Hailo Apps](./by-category/01-ipc.md#project-hailo-apps) |
| [DepthAI](https://github.com/luxonis/depthai) | 默认分支仅保留导航，旧代码仍在 main 分支 | [DepthAI Core 空间定位](./by-category/01-ipc.md#project-depthai-core) |
| [Unitree Qmini](https://github.com/unitreerobotics/Qmini) | [默认分支最近提交](https://github.com/unitreerobotics/Qmini/commits/main/) 为 2025-09-17，已超一年。保留双足 DIY 资料 | 同类控制与训练可读 [Microduck](./by-category/09-embodied.md#project-microduck)，两套硬件不同 |

## 小爱音箱外挂世代

| 项目 | 状态 / 最后提交 | 实测 Star | 硬件平台 | 归档原因与前沿替代 |
|---|---|---:|---|---|
| [mi-gpt (小爱接入ChatGPT)](https://github.com/idootop/mi-gpt) | Archived（2026-04-04） | 12,509 | 小爱音箱 | 官方已 Archive（2026-04），代表早期音箱改造阶段；原生硬件推荐 xiaozhi-esp32 / ESP-Claw |
| [Open-XiaoAI](https://github.com/idootop/open-xiaoai) | Archived（2026-04-04） | 2,656 | 小爱音箱Pro | 官方已 Archive（2026-04）；原生语音硬件推荐 xiaozhi-esp32 / Qwen Audio Agent |
| [MiGPT-Next](https://github.com/idootop/migpt-next) | Archived（2026-04-04） | 1,450 | 小爱音箱 | 官方已 Archive（2026-04）；原生硬件推荐 xiaozhi-esp32 / MimiClaw |

## 早期网红硬件原型

| 项目 | 状态 / 最后提交 | 实测 Star | 硬件平台 | 归档原因与前沿替代 |
|---|---|---:|---|---|
| [Open Interpreter 01](https://github.com/openinterpreter/01) | 停更（2024-11-01） | 5,169 | ESP32-S3 / RPi / Desktop | 2024-11 后无提交；实时语音 Agent 硬件前沿推荐 Qwen Audio Agent / ESP-Claw / Omi |
| [Pi-Card](https://github.com/nkasmanoff/pi-card) | 停更（2024-12-22） | 807 | Raspberry Pi 4/5 | 2024-12 后无提交；树莓派/本地语音助手前沿推荐 OpenVoiceOS / Home LLM |
| [ESP32_AI_LLM](https://github.com/Explorerlowi/ESP32_AI_LLM) | 停更（2024-12-08） | 581 | ESP32/ESP32-S3 | 2024-12 后无提交；ESP32 语音接入推荐 xiaozhi-esp32 / ElatoAI |
| [ADeus](https://github.com/adamcohenhillel/ADeus) | 停更（2024-04-22） | 3,437 | Coral AI + Raspberry Pi | 2024-04 后无提交；开源 AI 可穿戴记录前沿推荐 Omi |
| [OpenSourceSmartGlasses](https://github.com/Mentra-Community/OpenSourceSmartGlasses) | 停更（2024-11-27） | 1,272 | ESP32 + 摄像头 + 麦克风 | 2024-11 后停更，社区已全面演进至活跃的 MentraOS |

## 上代芯片与工具链

| 项目 | 状态 / 最后提交 | 实测 Star | 硬件平台 | 归档原因与前沿替代 |
|---|---|---:|---|---|
| [Google Coral Camera Examples](https://github.com/google-coral/examples-camera) | Archived（2024-08-11） | 388 | Coral USB/M.2/Dev Board | 官方已 Archive（2024-08），Coral Edge TPU 生态已停滞；边缘视觉推荐 RKNN / Hailo / Jetson |
| [MaixPy-v1 (K210)](https://github.com/sipeed/MaixPy-v1) | 停更（2024-06-17） | 1,704 | Kendryte K210 / Sipeed Maix | 2024-06 后停更，K210 已被 Sipeed MaixPy v4（MaixCAM / K230）取代 |
| [RKNPU2](https://github.com/rockchip-linux/rknpu2) | 停更（2023-12-13） | 873 | RK3588/RK3568/RV1103 | 2023-12 后停更，已被 airockchip/rknn-toolkit2 取代 |
| [AliOS Things (阿里)](https://github.com/alibaba/AliOS-Things) | 停更（2023-07-04） | 4,631 | HaaS系列/多芯片 | 2023-07 后无提交；AIoT 框架前沿推荐 ESP-IDF / TuyaOpen / ESP-Claw |
| [BeagleBone AI](https://github.com/beagleboard/beaglebone-ai) | 停更（2026-04-14） | 150 | BeagleBone AI (TI AM5729) | 老旧 TI AM5729 平台，主流边缘推理已转向 Jetson Orin / RK3588 / RPi5+Hailo |

## 早期 TinyML 推理框架

| 项目 | 状态 / 最后提交 | 实测 Star | 硬件平台 | 归档原因与前沿替代 |
|---|---|---:|---|---|
| [Tengine (OAID)](https://github.com/OAID/Tengine) | 停更（2025-03-06） | 4,537 | Khadas VIM3/ARM/Rockchip | 2025-03 后无提交；边缘推理前沿推荐 llama.cpp / ncnn / ONNX Runtime / Lemonade |
| [TinyMaix (Sipeed)](https://github.com/sipeed/TinyMaix) | 停更（2025-02-05） | 1,081 | 任何MCU (K210/STM32/RISC-V) | 2025-02 后无提交；MCU 推理推荐 tflite-micro / esp-dl |
| [NNoM](https://github.com/majianjia/nnom) | 停更（2024-04-08） | 1,170 | STM32/nRF/Cortex-M | 2024-04 后无提交；MCU 推理推荐 tflite-micro / esp-dl |
| [TinyEngine (MIT)](https://github.com/mit-han-lab/tinyengine) | 停更（2024-11-27） | 973 | STM32/Arduino/Cortex-M | 2024-11 后无提交（NeurIPS 2020 论文实现）；MCU 推理推荐 tflite-micro / esp-dl |

## 经典创客启蒙（已停更）

| 项目 | 状态 / 最后提交 | 实测 Star | 硬件平台 | 归档原因与前沿替代 |
|---|---|---:|---|---|
| [Dummy-Robot (稚晖君)](https://github.com/peng-zhihui/Dummy-Robot) | 停更（2024-03-14） | 15,923 | 自研驱动板 | 2024-03 后无提交；开源机械臂前沿已转向 LeRobot / SO-ARM100 / OpenArm |
| [ElectronBot (稚晖君)](https://github.com/peng-zhihui/ElectronBot) | 停更（2025-02-08） | 9,638 | STM32 + USB屏 | 2025-02 后无提交，桌宠结构启蒙作品；活跃开源桌宠推荐 StackChan / Reachy Mini |
| [HoloCubic (稚晖君)](https://github.com/peng-zhihui/HoloCubic) | 停更（2023-10-29） | 6,929 | ESP32-PICO-D4 | 2023-10 后无提交，透明显示桌面站经典作品 |
