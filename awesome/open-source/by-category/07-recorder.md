# 开源项目 · 录音卡 / 随身记忆方向

随身录音、离线同步、端侧语音检测、本地转写与唤醒词。

[全部分册](../README.md) · [在线雷达](https://smile-xuc.github.io/Bringup/open-source.html) · 6 个项目 · 核验于 2026-12-28

[查看该品类的商业与工程方案](../../../solutions/by-category/07-recorder/)

## 产品原型 · 能做出什么设备？

<a id="project-omi"></a>

### Omi（原 Friend）

[BasedHardware/omi](https://github.com/BasedHardware/omi) · AI 眼镜与随身可穿戴 · 精选 · ★ 14,263 · 默认分支最近提交 2026-12-27

- **硬件问题**　随身录音吊坠离开手机后，音频该存在哪里？
- **实现入口**　[设备端的麦克风、存储和电源管理](https://github.com/BasedHardware/omi/tree/9e7e8440f261c5e83b1e718dcfe50f2e9fade889/omi/firmware/omi/src)
- **工程取舍**　对比边录边传和本地暂存的续航、丢段率与同步时间，再决定是否加存储器。
- **硬件与许可**　nRF52840 · BLE · 手机 · MIT
- **延伸阅读**　[omiGlass 眼镜原型](https://github.com/BasedHardware/omi/blob/9e7e8440f261c5e83b1e718dcfe50f2e9fade889/docs/doc/hardware/omiGlass.mdx) · [看 07 录音卡真机图鉴](https://smile-xuc.github.io/Bringup/products.html#07-recorder)

随身录音 · 蓝牙同步 · AI 记忆 · omiGlass

<a id="project-respeaker-clip"></a>

### reSpeaker Clip

[Seeed-Studio/reSpeaker_Clip](https://github.com/Seeed-Studio/reSpeaker_Clip) · AI 眼镜与随身可穿戴 · 精选 · ★ 19 · 默认分支最近提交 2026-12-18

- **硬件问题**　录音夹离线采录，回到手机旁怎样同步？
- **实现入口**　[双麦采集、Opus 存储与同步指令](https://github.com/Seeed-Studio/reSpeaker_Clip/tree/ea4e9f2ea9bf83c1746853be7e2f9ff00fb04108/applications/clip)
- **工程取舍**　用同一小时录音比较 BLE、Wi-Fi 和 USB 的传输时间与耗电。转写和摘要的模型费单独算。
- **硬件与许可**　nRF5340 · Zephyr · Apache-2.0（固件、SDK 和应用）
- **延伸阅读**　[录音卡成本测算](https://github.com/smile-xuc/Bringup/blob/master/solutions/by-category/07-recorder/03-cost.md)

录音夹 · Opus · 离线录音 · BLE

## 底层能力 · 具体功能用什么实现？

<a id="project-sherpa-onnx"></a>

### sherpa-onnx（新一代 Kaldi）

[k2-fsa/sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) · 端侧推理引擎与芯片 SDK · 精选 · ★ 16,925 · 默认分支最近提交 2026-12-26

- **硬件问题**　录音设备怎样一边收音一边输出局部识别结果？
- **实现入口**　[Zipformer 麦克风分块识别示例](https://github.com/k2-fsa/sherpa-onnx/blob/372085d359e260744843084ba9f5849a62ff96cb/cxx-api-examples/zipformer-transducer-simulate-streaming-microphone-cxx-api.cc)
- **工程取舍**　用同一段长录音统计首次出字、最终定稿和错字率，判断实时字幕与会后转写是否共用模型。
- **硬件与许可**　RPi / 嵌入式 Linux / Android / iOS / PC · Apache-2.0

中文 ASR/TTS · VAD / 声纹 · 嵌入式部署 · 离线语音

<a id="project-whisper-cpp"></a>

### whisper.cpp

[ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp) · 端侧推理引擎与芯片 SDK · ★ 56,507 · 默认分支最近提交 2026-12-11

- **硬件问题**　录音盒不用联网，能边录边出字幕吗？
- **实现入口**　[麦克风分窗与 Whisper 转写循环](https://github.com/ggml-org/whisper.cpp/blob/c331e9ca30b539cb5104150cabd654b6d6cd011c/examples/stream/stream.cpp)
- **工程取舍**　比较窗口长度对字幕延迟、重复文本和 CPU 占用的影响，决定分段还是整段转写。
- **硬件与许可**　C/C++ · 树莓派 / 移动端 / 边缘盒子 · MIT

离线 ASR · C/C++ · 隐私转写 · 量化部署

<a id="project-silero-vad"></a>

### Silero VAD

[snakers4/silero-vad](https://github.com/snakers4/silero-vad) · 端侧推理引擎与芯片 SDK · ★ 11,006 · 默认分支最近提交 2026-11-26

- **硬件问题**　录音卡能否在上传前滤掉长时间静音？
- **实现入口**　[语音片段边界与阈值计算](https://github.com/snakers4/silero-vad/blob/446da2ad95fc90d67a3b12e12ea3f5410b9b3ec4/src/silero_vad/utils_vad.py)
- **工程取舍**　比较不同阈值下保留的音频分钟数和轻声漏切次数，再按有效音频的计费规则估算节省额。
- **硬件与许可**　ONNX / C++ / Python · 树莓派 / 移动端 / 网关 · MIT
- **延伸阅读**　[看懂多段式与全双工并存](https://smile-xuc.github.io/Bringup/voice-evolution.html)

语音活动检测 · 静音裁剪 · VAD

<a id="project-livekit-wakeword"></a>

### LiveKit WakeWord

[livekit/livekit-wakeword](https://github.com/livekit/livekit-wakeword) · 端侧推理引擎与芯片 SDK · ★ 345 · 默认分支最近提交 2026-12-16

- **硬件问题**　自定义唤醒词怎样在 ESP32 上离线触发？
- **实现入口**　[I²S 麦克风与本地唤醒回调](https://github.com/livekit/livekit-wakeword/blob/e8a324c467330afb3ed458982eff17779cbaf7d7/client/esp32/examples/i2s_mic/main/main.c)
- **工程取舍**　用目标语言和实际噪声测每小时误唤醒次数及漏唤醒率，另计训练语料和计算资源。
- **硬件与许可**　ESP32 · I²S 麦克风 · Apache-2.0（代码）
- **延伸阅读**　[ESPHome 唤醒模型及许可](https://github.com/esphome/micro-wake-word-models/blob/40ff33f57f8fc6ad71a75ef085abbf742495b225/README.md)

离线唤醒 · TFLite Micro · ESP32

## 相关参考

- Linux 设备可对照 [openWakeWord](https://github.com/dscripka/openWakeWord#license)。代码采用 Apache-2.0，随附预训练模型采用 CC BY-NC-SA 4.0。

## 维护与贡献

本页从[项目数据](../../../docs/data/open-source.json)生成。新增项目请按[收录标准](../README.md#收录标准)回答三问，运行 `python3 docs/tools/build_open_source.py` 同步分册。
