# 开源项目 · AI 耳机方向

> 完整开源 AI 耳机整机目前稀缺，本页收录底层音频流水线与端侧语音/芯片参考（纯手机翻译 App 不再列入硬件主榜）。
> 本页由 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 自动生成（核验日期：**2026-12-27**）。完整交互检索见 [开源 AI 硬件雷达 ↗](https://smile-xuc.github.io/Bringup/open-source.html)。
> 对应商业与工程方案：[`solutions/by-category/06-ai-earphone/`](../../../solutions/by-category/06-ai-earphone/)

## 精选参考项目（1 项）

### esp-adf（Espressif）

- **仓库**：<https://github.com/espressif/esp-adf>
- **Star / 最近提交**：★ 2,359（最近提交 2026-12-23，核验于 2026-12-27）
- **License**：ESPRESSIF MIT
- **硬件 / 平台**：ESP32 / ESP32-S3
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：乐鑫官方音频开发框架，提供 I²S 编解码、蓝牙音频、流式缓冲与声学流水线组件。
- **为什么值得看**：ESP32 语音玩具、桌面音箱与近耳音频外设的底层音频流水线基础设施。
- **关键标签**：乐鑫音频栈 · I²S / 蓝牙 · 音频流水线 · ESP32-S3

## 相关延伸与另见

- 端侧中文 ASR / TTS 与 VAD 引擎：[`sherpa-onnx`](./07-recorder.md#sherpa-onnx新一代-kaldi) · [`Silero VAD`](./07-recorder.md#silero-vad)；随身低功耗 BLE 录音架构：[`Omi`](./07-recorder.md#omi原-friend)；骁龙可穿戴模型库：[`Qualcomm AI Hub Models`](./_others.md#qualcomm-ai-hub-models)。

## 维护与贡献

如需增删条目，请编辑 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 后运行 `python3 docs/tools/build_open_source.py`。详见根目录 [`CONTRIBUTING.md`](../../../CONTRIBUTING.md)。
