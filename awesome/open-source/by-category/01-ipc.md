# 开源项目 · IPC / AI 视觉方向

IPC / 边缘视觉、本地 NVR、端侧 VLM 复核与开源摄像头整机参考。

[全部分册](../README.md) · [在线雷达](https://smile-xuc.github.io/Bringup/open-source.html) · 9 个项目 · 核验于 2026-12-28

[查看该品类的商业与工程方案](../../../solutions/by-category/01-ipc/)

## 产品原型 · 能做出什么设备？

<a id="project-ai-on-the-edge-device"></a>

### AI-on-the-edge-device

[jomjol/AI-on-the-edge-device](https://github.com/jomjol/AI-on-the-edge-device) · 视觉与边缘 IPC 硬件 · ★ 9,116 · 默认分支最近提交 2026-12-21

- **硬件问题**　指针或数字水表能不能在摄像头上直接读数？
- **实现入口**　[读数后处理和异常值判断](https://github.com/jomjol/AI-on-the-edge-device/blob/8ce759f0a46720eef8f2eb4df372d2af752ee3bc/code/components/jomjol_flowcontroll/ClassFlowPostProcessing.cpp)
- **工程取舍**　记录反光、暗光、跨位时的错读率和人工复核量，再比较固定机位读表与云端看图的费用。
- **硬件与许可**　ESP32-CAM / ESP32-S3 · Dual Use v1.0（商业用途需另行授权）

ESP32-CAM · TFLite · 仪表读数

<a id="project-recamera"></a>

### reCamera 2002 / Pro

[Seeed-Studio/OSHW-reCamera-Series](https://github.com/Seeed-Studio/OSHW-reCamera-Series) · 视觉与边缘 IPC 硬件 · ★ 500 · 默认分支最近提交 2026-09-18

- **硬件问题**　同一块 AI 相机主板能否适配不同镜头和传感器？
- **实现入口**　[reCamera 2002 传感器兼容表](https://github.com/Seeed-Studio/OSHW-reCamera-Series/blob/f5fcf0abce794806ffbd7a274686f022bb0acd4b/hardware/recamera-2002/SENSOR_COMPATIBILITY-CN.md)
- **工程取舍**　按接口、驱动和画质需求选模组。SG2002 与 Pro 的 RV1126B 需要分别核对软件支持。
- **硬件与许可**　SG2002 / RV1126B · Apache-2.0
- **延伸阅读**　[SG2002 实时检测](https://github.com/Seeed-Studio/sscma-example-sg200x/tree/d29178244e6b6887daa70c955b36e1e5ba0889e0/solutions/model_detector)

模块化相机 · 图像传感器 · 硬件图纸

## 系统架构 · 设备、应用和服务怎样协作？

<a id="project-frigate"></a>

### Frigate NVR

[blakeblackshear/frigate](https://github.com/blakeblackshear/frigate) · 视觉与边缘 IPC 硬件 · 精选 · ★ 38,994 · 默认分支最近提交 2026-12-27

- **硬件问题**　多路监控里，哪些事件值得保存和复核？
- **实现入口**　[检测事件的创建、更新和结束](https://github.com/blakeblackshear/frigate/blob/04be047ef74dd5ab8a7cda765ec2bdb5fcfff94d/frigate/events/maintainer.py)
- **工程取舍**　用同一段人进出画面的录像统计重复事件数，估算录像保留量和模型复核次数。
- **硬件与许可**　x86 / ARM + GPU / Hailo / Coral · MIT
- **延伸阅读**　[看 01 IPC 商业真机图鉴](https://smile-xuc.github.io/Bringup/products.html#01-ipc)

本地 NVR · 多路检测 · RTSP · 事件摘要

<a id="project-cosmo-edge"></a>

### cosmo-edge

[cosmo-wander-ai/cosmo-edge](https://github.com/cosmo-wander-ai/cosmo-edge) · 视觉与边缘 IPC 硬件 · ★ 2,643 · 默认分支最近提交 2026-12-25

- **硬件问题**　边缘盒子怎样用视觉语言模型复核检测结果？
- **实现入口**　[Qwen3-VL 复核任务的执行逻辑](https://github.com/cosmo-wander-ai/cosmo-edge/blob/1dccb9a027a9c83cd49dad6922370e217350dfa6/src/flow/qwen3vl/PQwen3VLWorker.cc)
- **工程取舍**　在同一段录像上逐步提高触发频率，观察复核队列、漏报和端到端延迟。
- **硬件与许可**　BM1688 / RK3576 / RK3588 · Apache-2.0（运行时与认证硬件另见声明）

端侧 VLM · ONVIF/GB28181 · BM1688 · RK3576

<a id="project-openipc-firmware"></a>

### OpenIPC Firmware

[OpenIPC/firmware](https://github.com/OpenIPC/firmware) · 视觉与边缘 IPC 硬件 · ★ 2,440 · 默认分支最近提交 2026-12-27

- **硬件问题**　已有摄像头可以保留硬件、换固件接入本地分析吗？
- **实现入口**　[君正芯片不同型号的固件配置](https://github.com/OpenIPC/firmware/tree/0c180436164bb9560f97b3d2be3e360a76cbd0c7/br-ext-chip-ingenic/configs)
- **工程取舍**　先核对 SoC、传感器和闪存，再比较固件移植与外接分析盒的成本。取到视频流后仍需推理服务。
- **硬件与许可**　海思 / 君正 / 星宸 IPC SoC · MIT

IPC 底层固件 · Linux · 国产安防芯片 · RTSP

## 底层能力 · 具体功能用什么实现？

<a id="project-esp-vision"></a>

### ESP-VISION

[espressif/esp-vision](https://github.com/espressif/esp-vision) · 视觉与边缘 IPC 硬件 · 精选 · ★ 68 · 默认分支最近提交 2026-12-25

- **硬件问题**　低成本摄像头每次触发都要把图片发给大模型吗？
- **实现入口**　[按键拍照并向视觉模型提问](https://github.com/espressif/esp-vision/blob/776b053843bc89e007034c06ea1ae9ee7e62d31b/example/07-Network/01-Cloud-AI/openai_compatible_vision.py)
- **工程取舍**　把行人检测接到拍照示例前，比较上传量、模型费和漏报。两个示例独立，计费需另记实际用量。
- **硬件与许可**　ESP32-P4 / ESP32-S3 · Apache-2.0（示例）
- **延伸阅读**　[板端行人检测](https://github.com/espressif/esp-vision/blob/776b053843bc89e007034c06ea1ae9ee7e62d31b/example/03-Machine-Learning/00-ESP-DL/pedestrian_detect.py) · [按事件数算 IPC 月费](https://github.com/smile-xuc/Bringup/blob/master/solutions/by-category/01-ipc/03-cost.md)

IPC · 行人检测 · 拍照问答 · 模型成本

<a id="project-openmv"></a>

### OpenMV

[openmv/openmv](https://github.com/openmv/openmv) · 视觉与边缘 IPC 硬件 · ★ 2,915 · 默认分支最近提交 2026-12-24

- **硬件问题**　微控制器相机能否先在本地找到人脸？
- **实现入口**　[MicroPython 的人脸检测样例](https://github.com/openmv/openmv/blob/6a31257939d730903c7cbebdc8d558a06a6a88cd/scripts/examples/03-Machine-Learning/00-TensorFlow/blazeface_detector.py)
- **工程取舍**　固定光照与距离，改变输入分辨率，记录帧率、内存和漏检数，选出够用的相机配置。
- **硬件与许可**　STM32H7 / ARM Cortex-M · MIT 为主（含 GPL 与专有组件）

MicroPython · MCU 视觉 · TFLite Micro · 传感器原型

<a id="project-depthai-core"></a>

### DepthAI Core

[luxonis/depthai-core](https://github.com/luxonis/depthai-core) · 视觉与边缘 IPC 硬件 · ★ 369 · 默认分支最近提交 2026-12-03

- **硬件问题**　摄像头发现目标后，怎样知道它离设备有多远？
- **实现入口**　[OAK 双目深度与目标框的空间定位](https://github.com/luxonis/depthai-core/blob/236a7d4ff5c9ef7e9708fa23c3c9887be1504329/examples/python/SpatialDetectionNetwork/spatial_detection.py)
- **工程取舍**　在目标距离已知的场景测误差。若只需要判断有人经过，先评估双目模组增加的成本。
- **硬件与许可**　Luxonis OAK 双目相机 · MIT（设备固件依赖另核）

双目深度 · 空间定位 · OAK

<a id="project-hailo-apps"></a>

### Hailo Apps

[hailo-ai/hailo-apps](https://github.com/hailo-ai/hailo-apps) · 端侧推理引擎与芯片 SDK · ★ 556 · 默认分支最近提交 2026-11-25

- **硬件问题**　树莓派接入 Hailo 后，视频流水线还能跑多少帧？
- **实现入口**　[视频检测流水线的构建过程](https://github.com/hailo-ai/hailo-apps/blob/1df9b45c940c6d82f84716d9502176c192072089/hailo_apps/python/pipeline_apps/detection/detection_pipeline.py)
- **工程取舍**　区分 Hailo-8L 的 13 TOPS 和 Hailo-8 的 26 TOPS。用同一路视频测整条链路，找出解码与推理瓶颈。
- **硬件与许可**　Raspberry Pi 5 · Hailo-8L / Hailo-8 · MIT
- **延伸阅读**　[加速卡规格对照](https://www.raspberrypi.com/documentation/accessories/ai-hat-plus.html)

树莓派 · Hailo · 视频检测

## 相关参考

- 传感器端推理可对照 [IMX500 目标检测](https://github.com/raspberrypi/picamera2-examples/blob/main/examples/imx500/imx500_object_detection_demo.py)。

## 维护与贡献

本页从[项目数据](../../../docs/data/open-source.json)生成。新增项目请按[收录标准](../README.md#收录标准)回答三问，运行 `python3 docs/tools/build_open_source.py` 同步分册。
