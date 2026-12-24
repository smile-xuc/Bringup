# 开源项目 · IPC / AI 视觉方向

> IPC / 边缘视觉、本地 NVR、端侧 VLM 复核与开源摄像头整机参考。
> 本页由 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 自动生成（核验日期：**2026-12-25**）。完整交互检索见 [开源 AI 硬件雷达 ↗](https://smile-xuc.github.io/Bringup/open-source.html)。
> 对应商业与工程方案：[`solutions/by-category/01-ipc/`](../../../solutions/by-category/01-ipc/)

## 精选参考项目（8 项）

### Frigate NVR `必看标杆`

- **仓库**：<https://github.com/blakeblackshear/frigate>
- **Star / 最近提交**：★ 38,898（最近提交 2026-12-24，核验于 2026-12-25）
- **License**：MIT
- **硬件 / 平台**：x86 / ARM + GPU / Hailo / Coral
- **雷达分组**：视觉与边缘 IPC 硬件
- **简介**：最主流的开源本地 AI NVR，支持多路 RTSP 实时目标检测、事件追踪、语义检索与智能家居联动。
- **为什么值得看**：做家用/小微 IPC 本地视觉中枢必看的架构样本：把低算力运动初筛与 AI 复核结合得极好。
- **关键标签**：本地 NVR · 多路检测 · RTSP · 事件摘要
- **站内联动**：[看 01 IPC 商业真机图鉴 ↗](https://smile-xuc.github.io/Bringup/products.html#01-ipc)

### cosmo-edge `必看标杆`

- **仓库**：<https://github.com/cosmo-wander-ai/cosmo-edge>
- **Star / 最近提交**：★ 2,472（最近提交 2026-12-24，核验于 2026-12-25）
- **License**：Apache-2.0（运行时与认证硬件另见声明）
- **硬件 / 平台**：BM1688 / RK3576 / RK3588
- **雷达分组**：视觉与边缘 IPC 硬件
- **简介**：C++17 边缘视频分析与端侧 VLM 复核引擎，支持 ONVIF / GB28181 接入与 Web 可视化编排。
- **为什么值得看**：少见的国产算能/瑞芯微 NPU 实战级「小模型检测 + 端侧 VLM 复核」开源参考，紧贴新一代 AI IPC 方向。
- **关键标签**：端侧 VLM · ONVIF/GB28181 · BM1688 · RK3576

### AI-on-the-edge-device

- **仓库**：<https://github.com/jomjol/AI-on-the-edge-device>
- **Star / 最近提交**：★ 9,110（最近提交 2026-12-21，核验于 2026-12-25）
- **License**：Dual Use License v1.0
- **硬件 / 平台**：ESP32-CAM / ESP32-S3
- **雷达分组**：视觉与边缘 IPC 硬件
- **简介**：用 30 元级 ESP32 摄像头运行端侧 TFLite CNN，实现水表/燃气表等模拟仪表的离线数字化读数。
- **为什么值得看**：证明「极小端侧模型 + 明确物理场景」无需上云也能做到工业级稳定，是反衬滥用大模型的绝佳案例。
- **关键标签**：ESP32-CAM · TFLite 端侧 · 工业读表 · 零云费

### OpenMV

- **仓库**：<https://github.com/openmv/openmv>
- **Star / 最近提交**：★ 2,914（最近提交 2026-12-24，核验于 2026-12-25）
- **License**：MIT（详见仓库子模块）
- **硬件 / 平台**：STM32H7 / ARM Cortex-M
- **雷达分组**：视觉与边缘 IPC 硬件
- **简介**：开源 MicroPython 可编程机器视觉相机平台，支持端侧人脸检测、色块/条码追踪与 TFLite Micro 推理。
- **为什么值得看**：做低功耗 MCU 视觉传感器原型时最顺手的开源软硬生态。
- **关键标签**：MicroPython · MCU 视觉 · TFLite Micro · 传感器原型

### OpenIPC Firmware

- **仓库**：<https://github.com/OpenIPC/firmware>
- **Star / 最近提交**：★ 2,433（最近提交 2026-12-24，核验于 2026-12-25）
- **License**：MIT
- **硬件 / 平台**：海思 / 君正 / 星宸 IPC SoC
- **雷达分组**：视觉与边缘 IPC 硬件
- **简介**：面向主流国产 IPC 摄像头芯片的开源替代 Linux 固件，开放 RTSP 流与自定义端侧推理部署能力。
- **为什么值得看**：想真正理解商业安防 IPC 底层芯片架构与开源固件改造边界的必备入口。
- **关键标签**：IPC 底层固件 · Linux · 国产安防芯片 · RTSP

### Luxonis DepthAI

- **仓库**：<https://github.com/luxonis/depthai>
- **Star / 最近提交**：★ 1,070（最近提交 2026-12-08，核验于 2026-12-25）
- **License**：MIT（硬件设计见 oak-hardware）
- **硬件 / 平台**：OAK-D (Myriad X / RVC)
- **雷达分组**：视觉与边缘 IPC 硬件
- **简介**：OAK 空间 AI 摄像头流水线平台，集成双目立体深度感知与片上实时 3D 目标定位（配套开源硬件见 luxonis/oak-hardware）。
- **为什么值得看**：从 2D 视觉迈向 3D 空间感知与机器人眼手协同的标准硬件参考。
- **关键标签**：空间 AI · 双目深度 · 3D 定位 · 开源硬件

### Hailo RPi5 Examples

- **仓库**：<https://github.com/hailo-ai/hailo-rpi5-examples>
- **Star / 最近提交**：★ 960（最近提交 2026-01-25，核验于 2026-12-25）
- **License**：MIT
- **硬件 / 平台**：Raspberry Pi 5 + Hailo-8L (26 TOPS)
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：树莓派 5 搭配官方 AI Kit（Hailo-8L 26 TOPS NPU 加速棒）的实时视觉检测、姿态与分割示例集。
- **为什么值得看**：树莓派生态做低功耗边缘视觉加速最省心的官方参考组合。
- **关键标签**：树莓派 5 · Hailo-8L · 26 TOPS · 边缘视觉

### reCamera（Seeed Studio）

- **仓库**：<https://github.com/Seeed-Studio/OSHW-reCamera-Series>
- **Star / 最近提交**：★ 498（最近提交 2026-09-18，核验于 2026-12-25）
- **License**：Apache-2.0
- **硬件 / 平台**：SOPHON SG2002 (RISC-V + 1 TOPS NPU)
- **雷达分组**：视觉与边缘 IPC 硬件
- **简介**：矽递科技推出的软硬全开源模块化小型 AI 摄像头，内置 RISC-V + 1 TOPS NPU 与可视化流程节点。
- **为什么值得看**：可直接下载原理图、结构件与固件的模块化 AI 相机整机样本。
- **关键标签**：全开源整机 · RISC-V · 模块化相机 · OSHW

## 维护与贡献

如需增删条目，请编辑 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 后运行 `python3 docs/tools/build_open_source.py`。详见根目录 [`CONTRIBUTING.md`](../../../CONTRIBUTING.md)。
