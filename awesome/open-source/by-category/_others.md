# 开源项目 · 端侧推理引擎与芯片 SDK

> 跨品类通用的端侧大模型/视觉推理引擎与主流芯片（瑞芯微 / Jetson / 高通 / 乐鑫 / 涂鸦 / Sipeed）工具链。
> 本页由 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 自动生成（核验日期：**2026-12-25**）。完整交互检索见 [开源 AI 硬件雷达 ↗](https://smile-xuc.github.io/Bringup/open-source.html)。

## 精选参考项目（9 项）

### llama.cpp `必看标杆`

- **仓库**：<https://github.com/ggml-org/llama.cpp>
- **Star / 最近提交**：★ 140,523（最近提交 2026-12-24，核验于 2026-12-25）
- **License**：MIT
- **硬件 / 平台**：ARM / x86 / Apple Silicon / CUDA / Vulkan
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：端侧与边缘本地大模型推理的事实标准引擎，支持 GGUF 量化、视觉多模态与跨平台零依赖部署。
- **为什么值得看**：所有本地算力盒、AI PC 与边缘节点压测读入/生成速度的基准引擎，直接对应本站 34 芯片效率图。
- **关键标签**：LLM 推理 · GGUF 量化 · 端侧基准 · 全平台
- **站内联动**：[打开 34 芯片推理效率图 ↗](https://smile-xuc.github.io/Bringup/edge-inference.html)

### RKNN-Toolkit2（Rockchip） `必看标杆`

- **仓库**：<https://github.com/airockchip/rknn-toolkit2>
- **Star / 最近提交**：★ 3,661（最近提交 2026-10-20，核验于 2026-12-25）
- **License**：RKNN SDK License
- **硬件 / 平台**：RK3588 / RK3576 / RK3568 / RV1106
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：瑞芯微 NPU 官方模型转换、量化与板端推理工具链（配套示例库见 airockchip/rknn_model_zoo）。
- **为什么值得看**：国产 AI IPC、家庭算力盒与桌面终端出货量最大的 NPU 生态，做量产端侧部署几乎绕不开。
- **关键标签**：瑞芯微 NPU · RK3588/3576 · 模型量化 · 国产量产主力

### ncnn（Tencent）

- **仓库**：<https://github.com/Tencent/ncnn>
- **Star / 最近提交**：★ 24,236（最近提交 2026-12-23，核验于 2026-12-25）
- **License**：BSD-3-Clause
- **硬件 / 平台**：ARM / RISC-V / x86 / Vulkan GPU
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：腾讯开源的无第三方依赖高性能端侧神经网络推理框架，深度优化 ARM 与 RISC-V 边缘设备。
- **为什么值得看**：在没有专用大 NPU 的嵌入式 Linux 设备上跑轻量视觉/检测模型时，体积与效率控制极佳。
- **关键标签**：端侧视觉推理 · 零依赖 · ARM / RISC-V · 轻量高效

### jetson-containers

- **仓库**：<https://github.com/dusty-nv/jetson-containers>
- **Star / 最近提交**：★ 4,914（最近提交 2026-12-21，核验于 2026-12-25）
- **License**：MIT
- **硬件 / 平台**：NVIDIA Jetson Orin / Thor
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：NVIDIA Jetson 生态官方维护的容器化 LLM、VLM、视觉与语音部署镜像库。
- **为什么值得看**：在 Jetson Orin / Thor 上快速拉起端侧 VLM 与具身推理环境，少踩 CUDA/JetPack 版本坑。
- **关键标签**：Jetson · 端侧 VLM · Docker 镜像 · 边缘主机

### tflite-micro

- **仓库**：<https://github.com/tensorflow/tflite-micro>
- **Star / 最近提交**：★ 3,192（最近提交 2026-12-24，核验于 2026-12-25）
- **License**：Apache-2.0
- **硬件 / 平台**：MCU (ESP32 / STM32 / Cortex-M)
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：面向百 KB 级内存微控制器的端侧神经网络推理引擎，用于关键词检测、姿态异常与极轻量视觉。
- **为什么值得看**：把「端侧预筛、不滥调云端」做到几元钱 MCU 里的工业标准工具。
- **关键标签**：MCU 推理 · 超低功耗 · 端侧预筛 · 百 KB 内存

### TuyaOpen（涂鸦）

- **仓库**：<https://github.com/tuya/tuyaopen>
- **Star / 最近提交**：★ 1,997（最近提交 2026-12-24，核验于 2026-12-25）
- **License**：Apache-2.0
- **硬件 / 平台**：T2 / T3 / T5AI / ESP32
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：涂鸦开源的跨芯片 AI+IoT 嵌入式开发框架，集成端云语音对话、配网与设备量产能力。
- **为什么值得看**：观察传统消费 IoT 模组大厂如何做「低成本量产级 AI 硬件接入」的典型参照。
- **关键标签**：AIoT 框架 · 多芯片适配 · 量产栈 · 消费电子

### Qualcomm AI Hub Models

- **仓库**：<https://github.com/qualcomm/ai-hub-models>
- **Star / 最近提交**：★ 1,298（最近提交 2026-12-24，核验于 2026-12-25）
- **License**：BSD-3-Clause
- **硬件 / 平台**：Qualcomm Snapdragon / QCS / AR1
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：高通官方针对骁龙与 QCS 边缘平台优化的 100+ 端侧量化模型库，覆盖视觉、Whisper 与端侧 LLM。
- **为什么值得看**：高通是中高端 AI 眼镜、智能耳机与移动计算盒子的主力芯片厂，适合评估端侧模型实跑能力。
- **关键标签**：高通骁龙 · AI 眼镜芯片 · 端侧量化 · 官方模型库

### esp-dl（Espressif）

- **仓库**：<https://github.com/espressif/esp-dl>
- **Star / 最近提交**：★ 1,262（最近提交 2026-12-23，核验于 2026-12-25）
- **License**：MIT
- **硬件 / 平台**：ESP32-S3 / ESP32-P4
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：乐鑫官方轻量深度学习推理库，针对 ESP32-S3 / P4 的 SIMD 向量指令做了量化加速。
- **为什么值得看**：在极低成本 ESP32-S3/P4 上做端侧人脸检测、人体预筛或轻量音频分类的官方加速引擎。
- **关键标签**：ESP32-P4 · SIMD 加速 · 端侧推理 · MIT

### Sipeed MaixPy v4

- **仓库**：<https://github.com/sipeed/MaixPy>
- **Star / 最近提交**：★ 890（最近提交 2026-12-16，核验于 2026-12-25）
- **License**：Apache-2.0
- **硬件 / 平台**：MaixCAM (RISC-V + NPU)
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：面向 MaixCAM 等 RISC-V + NPU 边缘视觉板卡的 Python 快速开发栈，一行代码调用端侧目标检测与 OCR。
- **为什么值得看**：零嵌入式 C++ 背景的开发者，用 Python 半天就能在百元级 RISC-V 视觉板上跑出端侧 AI 原型。
- **关键标签**：MaixCAM · Python 边缘 AI · RISC-V · 快速原型

## 维护与贡献

如需增删条目，请编辑 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 后运行 `python3 docs/tools/build_open_source.py`。详见根目录 [`CONTRIBUTING.md`](../../../CONTRIBUTING.md)。
