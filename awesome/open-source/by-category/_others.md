# 开源项目 · 端侧推理引擎与芯片 SDK

跨品类通用的端侧大模型/多模态/视觉推理引擎与主流芯片（Apple Silicon / 瑞芯微 / Jetson / 高通 / 乐鑫 / 涂鸦 / Sipeed）工具链。

[全部分册](../README.md) · [在线雷达](https://smile-xuc.github.io/Bringup/open-source.html) · 13 个项目 · 核验于 2026-12-28

## 系统架构 · 设备、应用和服务怎样协作？

<a id="project-tuyaopen"></a>

### TuyaOpen（涂鸦）

[tuya/TuyaOpen](https://github.com/tuya/TuyaOpen) · 端侧推理引擎与芯片 SDK · ★ 2,000 · 默认分支最近提交 2026-12-24

- **硬件问题**　带屏语音设备怎样串起配网、对话与设备控制？
- **实现入口**　[Tuya AI 聊天终端应用](https://github.com/tuya/TuyaOpen/tree/606fd126ba3a12c374bd951316f2bd250f7a8b07/apps/tuya.ai/your_chat_bot)
- **工程取舍**　列出配网、账号和云服务依赖，断网复测可用功能，对比平台接入和自建服务的维护量。
- **硬件与许可**　T2 / T3 / T5AI / ESP32 · Apache-2.0

AIoT 框架 · 多芯片适配 · 量产栈 · 消费电子

## 底层能力 · 具体功能用什么实现？

<a id="project-llama-cpp"></a>

### llama.cpp

[ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) · 端侧推理引擎与芯片 SDK · 精选 · ★ 140,957 · 默认分支最近提交 2026-12-27

- **硬件问题**　本地模型能多快读完上下文，又能多快开始回答？
- **实现入口**　[llama-bench 的提示处理与生成基准](https://github.com/ggml-org/llama.cpp/tree/fd36a77cf9f29abaabf0ab43dbd0667110077e15/tools/llama-bench)
- **工程取舍**　固定模型、量化和上下文长度，分别记录提示处理与逐词生成速度，再选内存和算力。
- **硬件与许可**　ARM / x86 / Apple Silicon / CUDA / Vulkan · MIT
- **延伸阅读**　[打开 34 芯片推理效率图](https://smile-xuc.github.io/Bringup/edge-inference.html)

LLM 推理 · GGUF 量化 · 端侧基准 · 全平台

<a id="project-ncnn"></a>

### ncnn（Tencent）

[Tencent/ncnn](https://github.com/Tencent/ncnn) · 端侧推理引擎与芯片 SDK · ★ 24,280 · 默认分支最近提交 2026-12-27

- **硬件问题**　ARM 摄像头怎样用轻量模型检测画面里的物体？
- **实现入口**　[NanoDet 的图像预处理、检测和解码](https://github.com/Tencent/ncnn/blob/660ad009149cccbf2500554630260defcd7cf86e/examples/nanodet.cpp)
- **工程取舍**　在目标板上拆分缩放、推理和后处理耗时，确认换更快的模型能缩短多少总延迟。
- **硬件与许可**　ARM / RISC-V / x86 / Vulkan GPU · BSD-3-Clause

端侧视觉推理 · 零依赖 · ARM / RISC-V · 轻量高效

<a id="project-mnn"></a>

### MNN（Alibaba）

[alibaba/MNN](https://github.com/alibaba/MNN) · 端侧推理引擎与芯片 SDK · ★ 16,862 · 默认分支最近提交 2026-12-25

- **硬件问题**　手机或边缘板本地看图问答，瓶颈在视觉编码还是文字生成？
- **实现入口**　[多模态模型的视觉评测脚本](https://github.com/alibaba/MNN/blob/2343666eb449f851be5a3adac5d32b0dd00498ac/transformers/llm/benchmark/llm_vision_test.sh)
- **工程取舍**　固定问题和输出长度，改变图片尺寸，对照首字延迟和峰值内存，决定是否先裁图。
- **硬件与许可**　ARM / Android / iOS / Linux / Vulkan / CANN · Apache-2.0
- **延伸阅读**　[阅读端侧推理真相科普](https://smile-xuc.github.io/Bringup/edge-inference-basics.html)

端侧 LLM/VLM · 国产主力引擎 · ARM / Metal · Qwen 部署

<a id="project-mlx-lm"></a>

### mlx-lm（Apple MLX）

[ml-explore/mlx-lm](https://github.com/ml-explore/mlx-lm) · 端侧推理引擎与芯片 SDK · ★ 8,093 · 默认分支最近提交 2026-12-16

- **硬件问题**　用 Mac mini 做家庭模型主机，需要多大统一内存？
- **实现入口**　[MLX 的模型基准测试](https://github.com/ml-explore/mlx-lm/blob/bd0c171d51c5791b9640688ae23b915cf3fdf4b5/mlx_lm/benchmark.py)
- **工程取舍**　在同一台主机上改变上下文和量化精度，记录峰值内存与生成速度，给并发请求留余量。
- **硬件与许可**　Apple Silicon (M 系列统一内存主机) · MIT
- **延伸阅读**　[打开 34 芯片推理效率图](https://smile-xuc.github.io/Bringup/edge-inference.html)

Apple Silicon · 统一内存 · 本地 LLM · 量化推理

<a id="project-executorch"></a>

### ExecuTorch（PyTorch）

[pytorch/executorch](https://github.com/pytorch/executorch) · 端侧推理引擎与芯片 SDK · ★ 5,266 · 默认分支最近提交 2026-12-27

- **硬件问题**　已有 PyTorch 模型能否跑到穿戴设备的高通芯片上？
- **实现入口**　[Qualcomm 后端的导出与执行示例](https://github.com/pytorch/executorch/tree/faa274dec7108eda3ec8936d5c25f85bc7ef99c4/examples/qualcomm)
- **工程取舍**　先核对芯片与算子支持，再测模型转换后精度和整机功耗，估算适配成本。
- **硬件与许可**　高通 HTP / Apple MLX / ARM Ethos-U / 移动端 · BSD-3-Clause
- **延伸阅读**　[看 02 AI 眼镜真机图鉴](https://smile-xuc.github.io/Bringup/products.html#02-ai-glasses)

PyTorch 端侧 · 可穿戴 NPU · 高通 / ARM · Meta 生态

<a id="project-jetson-containers"></a>

### jetson-containers

[dusty-nv/jetson-containers](https://github.com/dusty-nv/jetson-containers) · 端侧推理引擎与芯片 SDK · ★ 4,914 · 默认分支最近提交 2026-10-12

- **硬件问题**　Jetson 设备怎样复现一套能跑本地大模型的环境？
- **实现入口**　[llama.cpp 容器构建与测试](https://github.com/dusty-nv/jetson-containers/tree/271f90d3cc8635283ced920dd34d98f739262190/packages/llm/llama_cpp)
- **工程取舍**　对齐 JetPack 和依赖版本，比较容器镜像占用、首次构建时间与手工部署工时。
- **硬件与许可**　NVIDIA Jetson Orin / Thor · MIT

Jetson · 端侧 VLM · Docker 镜像 · 边缘主机

<a id="project-rknn-toolkit2"></a>

### RKNN-Toolkit2（Rockchip）

[airockchip/rknn-toolkit2](https://github.com/airockchip/rknn-toolkit2) · 端侧推理引擎与芯片 SDK · ★ 3,662 · 默认分支最近提交 2026-10-13

- **硬件问题**　怎样把训练好的视觉模型转换给瑞芯微 NPU？
- **实现入口**　[YOLOv5 从 ONNX 到 RKNN 的示例](https://github.com/airockchip/rknn-toolkit2/tree/2c723177a94fac65cbc036d722907ddbc91980cf/rknn-toolkit2/examples/onnx/yolov5)
- **工程取舍**　用同一批真实图片比较量化前后的漏检与延迟。先确认目标芯片支持的算子和工具版本。
- **硬件与许可**　RK3588 / RK3576 / RK3568 / RV1106 · RKNN SDK License

瑞芯微 NPU · RK3588/3576 · 模型量化 · 国产量产主力

<a id="project-rknn-llm"></a>

### RKNN-LLM（Rockchip）

[airockchip/rknn-llm](https://github.com/airockchip/rknn-llm) · 端侧推理引擎与芯片 SDK · ★ 1,833 · 默认分支最近提交 2026-12-22

- **硬件问题**　瑞芯微边缘盒能否直接对摄像头截图做问答？
- **实现入口**　[多模态示例的图像输入和生成流程](https://github.com/airockchip/rknn-llm/blob/fb810a5e1233222602a9e54611b9897cfb98de5b/examples/multimodal_model_demo/infer.py)
- **工程取舍**　同时测视觉编码、首字延迟和内存峰值，再与上传一张图的通信和模型费比较。
- **硬件与许可**　RK3588 / RK3576 / RK3562 / RV1126B · Rockchip 许可（含第三方组件条款）
- **延伸阅读**　[打开 34 芯片推理效率图](https://smile-xuc.github.io/Bringup/edge-inference.html)

瑞芯微 LLM · RK3588/3576 · 端侧 VLM · NPU 量化

<a id="project-tflite-micro"></a>

### tflite-micro

[tensorflow/tflite-micro](https://github.com/tensorflow/tflite-micro) · 端侧推理引擎与芯片 SDK · ★ 3,192 · 默认分支最近提交 2026-12-17

- **硬件问题**　没有操作系统的微控制器能识别几个简单口令吗？
- **实现入口**　[micro_speech 的音频预处理与推理](https://github.com/tensorflow/tflite-micro/tree/0afb6241d6e1e08e2f09efc4db2ba9eda538794c/tensorflow/lite/micro/examples/micro_speech)
- **工程取舍**　合计模型、工作区和音频缓冲的内存用量，评估现有 MCU 能否在其他任务运行时持续监听。
- **硬件与许可**　MCU (ESP32 / STM32 / Cortex-M) · Apache-2.0

MCU 推理 · 超低功耗 · 端侧预筛 · 百 KB 内存

<a id="project-qualcomm-ai-hub"></a>

### Qualcomm AI Hub Models

[qualcomm/ai-hub-models](https://github.com/qualcomm/ai-hub-models) · 端侧推理引擎与芯片 SDK · ★ 1,299 · 默认分支最近提交 2026-12-24

- **硬件问题**　在高通平台试跑转写模型，需要先准备哪些输入？
- **实现入口**　[Whisper Base 的推理示例](https://github.com/qualcomm/ai-hub-models/blob/822d69e7e0a3548a4ea8795c7584967533e5e9ae/src/qai_hub_models/models/whisper_base/demo.py)
- **工程取舍**　在目标芯片上用同一段录音测实时率和峰值内存，分别核对代码、权重和部署工具的许可。
- **硬件与许可**　Qualcomm Snapdragon / QCS / AR1 · BSD-3-Clause

高通骁龙 · AI 眼镜芯片 · 端侧量化 · 官方模型库

<a id="project-esp-dl"></a>

### esp-dl（Espressif）

[espressif/esp-dl](https://github.com/espressif/esp-dl) · 端侧推理引擎与芯片 SDK · ★ 1,266 · 默认分支最近提交 2026-12-25

- **硬件问题**　ESP32 摄像头能在上传前先判断画面里有没有人脸吗？
- **实现入口**　[板端人脸检测与图像输入](https://github.com/espressif/esp-dl/tree/ffd9cbc4ca4cf31e9b3613b817ee06f45fe66c30/examples/human_face_detect)
- **工程取舍**　在不同距离和光照下统计漏检、误触发和单帧耗时，判断节约的云端请求是否值得。
- **硬件与许可**　ESP32-S3 / ESP32-P4 · MIT

ESP32-P4 · SIMD 加速 · 端侧推理 · MIT

<a id="project-sipeed-maixpy"></a>

### Sipeed MaixPy v4

[sipeed/MaixPy](https://github.com/sipeed/MaixPy) · 端侧推理引擎与芯片 SDK · ★ 890 · 默认分支最近提交 2026-12-16

- **硬件问题**　用 Python 做视觉原型，能否直接在 MaixCAM 上实时运行？
- **实现入口**　[YOLO11 相机采集和目标检测](https://github.com/sipeed/MaixPy/blob/d56d4df988e175f5483823932a1c22bc63d44d74/examples/vision/ai_vision/nn_yolo11_detect.py)
- **工程取舍**　对照开关画面显示时的帧率，分清显示、采集和模型推理各自的时间开销。
- **硬件与许可**　MaixCAM (RISC-V + NPU) · Apache-2.0

MaixCAM · Python 边缘 AI · RISC-V · 快速原型

## 维护与贡献

本页从[项目数据](../../../docs/data/open-source.json)生成。新增项目请按[收录标准](../README.md#收录标准)回答三问，运行 `python3 docs/tools/build_open_source.py` 同步分册。
