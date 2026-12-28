# 开源项目 · AI 耳机方向

音频采集、编解码与耳戴传感平台，整机续航和翻译能力需另测。

[全部分册](../README.md) · [在线雷达](https://smile-xuc.github.io/Bringup/open-source.html) · 1 个项目 · 核验于 2026-12-28

[查看该品类的商业与工程方案](../../../solutions/by-category/06-ai-earphone/)

## 底层能力 · 具体功能用什么实现？

<a id="project-esp-adf"></a>

### esp-adf（Espressif）

[espressif/esp-adf](https://github.com/espressif/esp-adf) · 端侧推理引擎与芯片 SDK · ★ 2,363 · 默认分支最近提交 2026-12-25

- **硬件问题**　耳机或语音终端怎样持续录音并处理音频流？
- **实现入口**　[开发板上的采录与实时预览示例](https://github.com/espressif/esp-adf/tree/60aa07c66bb1e2403a6172326b5d988d0522f3b9/adf_examples/recorder/av_record_live_display)
- **工程取舍**　逐步缩短缓冲，记录延迟和丢帧。移植到耳机还要单独验证蓝牙链路、功耗和编解码器。
- **硬件与许可**　ESP32 / ESP32-S3 · ESPRESSIF MIT（限乐鑫产品）

乐鑫音频栈 · I²S / 蓝牙 · 音频流水线 · ESP32-S3

## 相关参考

- [OpenEarable 2](https://github.com/OpenEarable/open-earable-2) 可参考耳戴传感和真无线音频采集。[音频子系统许可](https://github.com/OpenEarable/open-earable-2/blob/main/LICENSE) 限 nRF53 芯片，尚未核实完整的设备端翻译链路。
- 识别与语音检测可参考 [sherpa-onnx](./07-recorder.md#project-sherpa-onnx) 和 [Silero VAD](./07-recorder.md#project-silero-vad)。低功耗录音另见 [Omi](./07-recorder.md#project-omi)。

## 维护与贡献

本页从[项目数据](../../../docs/data/open-source.json)生成。新增项目请按[收录标准](../README.md#收录标准)回答三问，运行 `python3 docs/tools/build_open_source.py` 同步分册。
