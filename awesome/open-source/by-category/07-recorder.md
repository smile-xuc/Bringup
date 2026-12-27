# 开源项目 · 录音卡 / 随身记忆方向

> 开源随身录音硬件、端侧 VAD、本地离线 ASR 与自定义唤醒词引擎。
> 本页由 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 自动生成（核验日期：**2026-12-27**）。完整交互检索见 [开源 AI 硬件雷达 ↗](https://smile-xuc.github.io/Bringup/open-source.html)。
> 对应商业与工程方案：[`solutions/by-category/07-recorder/`](../../../solutions/by-category/07-recorder/)

## 精选参考项目（5 项）

### sherpa-onnx（新一代 Kaldi） `必看标杆`

- **仓库**：<https://github.com/k2-fsa/sherpa-onnx>
- **Star / 最近提交**：★ 16,860（最近提交 2026-12-24，核验于 2026-12-27）
- **License**：Apache-2.0
- **硬件 / 平台**：RPi / 嵌入式 Linux / Android / iOS / PC
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：覆盖流式/离线 ASR、VAD、TTS、说话人识别与关键词唤醒的全栈嵌入式语音推理框架。
- **为什么值得看**：做中文多端离线语音硬件（录音笔、本地音箱、离线字幕）最实用的全能语音工具箱。
- **关键标签**：中文 ASR/TTS · VAD / 声纹 · 嵌入式部署 · 离线语音

### Omi（原 Friend） `必看标杆`

- **仓库**：<https://github.com/BasedHardware/omi>
- **Star / 最近提交**：★ 14,239（最近提交 2026-12-24，核验于 2026-12-27）
- **License**：MIT
- **硬件 / 平台**：nRF52840 BLE + 手机端协同
- **雷达分组**：AI 眼镜与随身可穿戴
- **简介**：全球最具代表性的全开源随身 AI 录音吊坠：公开 PCB、外壳、BLE 低功耗固件与云/端记忆应用栈。
- **为什么值得看**：做 AI 录音卡、胸针或随身记忆硬件必读的端到端开源范本，低功耗 BLE 传音频与功耗权衡极具参考价值。
- **关键标签**：随身录音 · nRF52840 · BLE 低功耗 · AI 记忆
- **站内联动**：[看 07 录音卡真机图鉴 ↗](https://smile-xuc.github.io/Bringup/products.html#07-recorder)

### whisper.cpp

- **仓库**：<https://github.com/ggml-org/whisper.cpp>
- **Star / 最近提交**：★ 56,423（最近提交 2026-12-11，核验于 2026-12-27）
- **License**：MIT
- **硬件 / 平台**：C/C++ · 树莓派 / 移动端 / 边缘盒子
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：OpenAI Whisper 的纯 C/C++ 高性能边缘移植，支持量化模型在本地完成离线语音转写。
- **为什么值得看**：做离线录音纪要、隐私本地转写或无网 ASR 兜底方案时最省心的推理底座。
- **关键标签**：离线 ASR · C/C++ · 隐私转写 · 量化部署

### Silero VAD

- **仓库**：<https://github.com/snakers4/silero-vad>
- **Star / 最近提交**：★ 10,998（最近提交 2026-11-26，核验于 2026-12-27）
- **License**：MIT
- **硬件 / 平台**：ONNX / C++ / Python · 树莓派 / 移动端 / 网关
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：工业级轻量端侧语音活动检测（VAD）引擎，模型体积约 2 MB，毫秒级判断人声起止，广泛用于实时断句、录音裁剪与降噪前置过滤。
- **为什么值得看**：几乎所有多段式语音硬件、录音卡与会议盒子的「什么时候开始收音、什么时候算说完」第一道关口，极少踩坑的 MIT 标杆组件。
- **关键标签**：端侧 VAD · 2MB 轻量 · 语音断句 · MIT
- **站内联动**：[看懂多段式与全双工并存 ↗](https://smile-xuc.github.io/Bringup/voice-evolution.html)

### openWakeWord

- **仓库**：<https://github.com/dscripka/openWakeWord>
- **Star / 最近提交**：★ 3,036（最近提交 2025-12-30，核验于 2026-12-27）
- **License**：Apache-2.0
- **硬件 / 平台**：Raspberry Pi / Linux / ONNX
- **雷达分组**：端侧推理引擎与芯片 SDK
- **简介**：开源轻量级端侧唤醒词检测框架，支持完全利用合成语音数据低成本训练自定义唤醒词。
- **为什么值得看**：避开商业唤醒词高额授权费，小团队验证自定义唤醒词与误唤醒率的首选开源方案。
- **关键标签**：自定义唤醒词 · 合成训练 · ONNX · 零授权费

## 维护与贡献

如需增删条目，请编辑 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 后运行 `python3 docs/tools/build_open_source.py`。详见根目录 [`CONTRIBUTING.md`](../../../CONTRIBUTING.md)。
