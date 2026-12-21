# 开源项目 · IPC/视觉方向

> 本页收录 IPC/视觉方向的开源 AI 硬件项目。
> 完整索引见 [在线检索雷达 ↗](https://smile-xuc.github.io/Bringup/open-source.html)（[`docs/open-source.html`](../../../docs/open-source.html)）。
> 对应方案：[`solutions/by-category/01-ipc/`](../../../solutions/by-category/01-ipc/)

## 推荐参考项目

### Frigate NVR

- **仓库**：<https://github.com/blakeblackshear/frigate>
- **Star**：以 HTML 大盘为准
- **License**：MIT
- **框架**：x86/ARM + Coral TPU
- **状态**：活跃
- **简介**：本地 NVR + 实时 AI 物体检测，家庭/小微 IPC 场景的主流开源栈。
- **关键特性**：实时目标检测；人/车/动物追踪；事件录制
- **HTML 品类**：视觉 AI

### cosmo-edge

- **仓库**：<https://github.com/cosmo-wander-ai/cosmo-edge>
- **Star**：以 HTML 大盘为准
- **License**：Apache-2.0（引擎与控制台）；Sophon / RKNN / RKLLM 运行时、商业加密模型与淘宝认证硬件另有授权边界
- **框架**：C++17 · 算能 BM1688 / CV186X · 瑞芯微 RK3576 / RV1126B / RK3588（x86 仅开发路径；RV1126B 不支持 VLM）
- **状态**：活跃（稳定版 v1.2.0，安装包附 SHA256；查证 2026-12-21）
- **简介**：生产级边缘视频分析与端侧 VLM 推理引擎，带 Web 可视化编排。v1.2.0 目前仅 BM1688 经实机安装/升级/回滚验证。仓库给出的 72 小时 8 路双 CV（BM1688 / CV186X / RK3576；RV1126B 为 4 路）及 0.1 FPS/路 VLM（BM1688 / CV186X 过 6 路，RK3576 过 4 路）属 v1.1 历史厂商自测，不能直接等同 v1.2.0 或第三方复现。
- **关键特性**：ONVIF / GB28181；YOLO26；GroundingDINO；BM1688 原生 Laya-V 端侧 VLM 复核
- **HTML 品类**：视觉 AI

### jetson-inference

- **仓库**：<https://github.com/dusty-nv/jetson-inference>
- **Star**：以 HTML 大盘为准
- **License**：MIT
- **框架**：NVIDIA Jetson Nano/Xavier/Orin
- **状态**：活跃
- **简介**：NVIDIA Jetson「Hello AI World」推理部署指南与示例，适合边缘视觉入门。
- **关键特性**：图像分类；目标检测；语义分割；姿态估计
- **HTML 品类**：视觉 AI

### AI-on-the-edge-device

- **仓库**：<https://github.com/jomjol/AI-on-the-edge-device>
- **Star**：以 HTML 大盘为准
- **License**：待核实
- **框架**：ESP32-CAM / ESP32-S3
- **状态**：活跃
- **简介**：用 ESP32 摄像头 + 端侧神经网络数字化模拟仪表读数。
- **关键特性**：CNN 数字识别；TFLite 端侧推理；仪表读数
- **HTML 品类**：视觉 AI

### openpilot（另见）

- **简介**：车载驾驶辅助（ADAS），不是家用 IPC。主卡见 [`_others.md`](./_others.md)。

### DeepCamera（SharpAI）

- **仓库**：<https://github.com/SharpAI/DeepCamera>
- **Star**：以 HTML 大盘为准
- **License**：MIT
- **框架**：RPi / Jetson / x86
- **状态**：活跃
- **简介**：开源 AI 相机技能平台与 AI NVR，含人脸/行人与 VLM 分析能力。
- **关键特性**：人脸识别；行人重识别；Qwen VLM 分析
- **HTML 品类**：视觉 AI

### ESP-WHO（Espressif）

- **仓库**：<https://github.com/espressif/esp-who>
- **Star**：以 HTML 大盘为准
- **License**：待核实
- **框架**：ESP32-S3 / ESP32
- **状态**：活跃
- **简介**：乐鑫官方人脸检测与识别框架，适合低成本摄像头节点。
- **关键特性**：人脸检测；人脸识别；人体检测
- **HTML 品类**：视觉 AI

## 贡献指引

详见根目录 [`CONTRIBUTING.md`](../../../CONTRIBUTING.md)。
