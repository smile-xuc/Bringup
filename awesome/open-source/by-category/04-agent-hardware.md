# 开源项目 · 本地算力 / Agent 硬件方向

全双工前后台语音 Agent、中立开源 RTC 骨架、嵌入式 Linux/MCU Agent 框架与端侧推理调度层。

[全部分册](../README.md) · [在线雷达](https://smile-xuc.github.io/Bringup/open-source.html) · 11 个项目 · 核验于 2026-12-28

[查看该品类的商业与工程方案](../../../solutions/by-category/04-agent-hardware/)

## 产品原型 · 能做出什么设备？

<a id="project-ha-voice-pe"></a>

### Home Assistant Voice PE

[esphome/home-assistant-voice-pe](https://github.com/esphome/home-assistant-voice-pe) · 语音交互与 Agent 硬件 · ★ 799 · 默认分支最近提交 2026-12-25

- **硬件问题**　常开语音音箱怎样把唤醒、静音和灯效串起来？
- **实现入口**　[Voice PE 整机的 ESPHome 配置](https://github.com/esphome/home-assistant-voice-pe/blob/08c9fb026dde067b2d181a3dc90325c0afdf0363/home-assistant-voice.yaml)
- **工程取舍**　核对静音键、麦克风和指示灯的联动，区分硬件切断与软件停听能提供的隐私边界。
- **硬件与许可**　ESP32-S3 + XMOS XU316 · ESPHome License（按组件区分 MIT 与 GPL）

量产级开源 · XMOS 声学 · 端侧唤醒 · 物理隐私键

## 系统架构 · 设备、应用和服务怎样协作？

<a id="project-picoclaw"></a>

### PicoClaw（Sipeed）

[sipeed/picoclaw](https://github.com/sipeed/picoclaw) · 语音交互与 Agent 硬件 · 精选 · ★ 30,232 · 默认分支最近提交 2026-08-19

- **硬件问题**　低成本 Linux 网关如何让个人 Agent 感知 USB 设备插拔？
- **实现入口**　[Linux 的 USB 设备事件源](https://github.com/sipeed/picoclaw/blob/bbf6893ca7afad27f1d00a0f5a45982a549c6ed6/pkg/devices/sources/usb_linux.go)
- **工程取舍**　比较事件触发和定时扫描时的空闲占用与响应时间，再决定网关要留多少内存给工具。
- **硬件与许可**　RISC-V / ARM · 嵌入式 Linux · MIT
- **延伸阅读**　[看 04 本地算力真机图鉴](https://smile-xuc.github.io/Bringup/products.html#04-agent-hardware)

个人 Agent · USB 热插拔 · 嵌入式网关 · MCP

<a id="project-qwen-audio-agent"></a>

### Qwen Audio Agent

[QwenAudio/qwen-audio-agent](https://github.com/QwenAudio/qwen-audio-agent) · 语音交互与 Agent 硬件 · 精选 · ★ 3,446 · 默认分支最近提交 2026-12-26

- **硬件问题**　助手在后台执行长任务时，前台还能继续对话吗？
- **实现入口**　[会话与后台任务的协调器](https://github.com/QwenAudio/qwen-audio-agent/blob/399fda964338fa8fa3a683a3330bda230a79efca/server/src/orchestration/session-task-coordinator.mjs)
- **工程取舍**　测试任务返回时用户还在说话的情况，比较立即插播与等到下一轮的等待时间和打断次数。
- **硬件与许可**　Node.js 语音网关 · 客户端 · Apache-2.0
- **延伸阅读**　[看懂语音硬件 L1–L3](https://smile-xuc.github.io/Bringup/voice-agent-runtime.html)

全双工打断 · 前后台解耦 · 语义轮次 · 长期记忆

<a id="project-pipecat"></a>

### Pipecat

[pipecat-ai/pipecat](https://github.com/pipecat-ai/pipecat) · 语音交互与 Agent 硬件 · ★ 18,220 · 默认分支最近提交 2026-12-24

- **硬件问题**　语音助手怎样区分停顿和一句话说完了？
- **实现入口**　[用分类器判断轮次结束的示例](https://github.com/pipecat-ai/pipecat/blob/7d96b511273d93a84ba1a1c762a89ea3a70477e1/examples/turn-management/turn-management-classifier-turn-completion.py)
- **工程取舍**　用同一批带停顿的录音，对比固定静音时长与语义判断的抢话次数、首响延迟。
- **硬件与许可**　Python · WebRTC / WebSocket / 边缘网关 · BSD-2-Clause
- **延伸阅读**　[看懂多段式与全双工并存](https://smile-xuc.github.io/Bringup/voice-evolution.html)

实时语音框架 · 全双工打断 · WebRTC · 语义断句

<a id="project-livekit-agents"></a>

### LiveKit Agents

[livekit/agents](https://github.com/livekit/agents) · 语音交互与 Agent 硬件 · ★ 16,075 · 默认分支最近提交 2026-12-24

- **硬件问题**　麦克风在开发板上，语音模型和工具如何接入同一通话？
- **实现入口**　[服务端语音 Agent 的会话初始化](https://github.com/livekit/agents/blob/a1e3c415fa81fb5f2dee61e68ea5eca2fa58fe61/examples/voice_agents/basic_agent.py)
- **工程取舍**　用板端读温度或控灯的完整往返耗时，分辨瓶颈在联网、语音处理还是工具执行。
- **硬件与许可**　Python 服务端 · ESP32 终端 · Apache-2.0
- **延伸阅读**　[ESP32 语音控灯示例](https://github.com/livekit/client-sdk-esp32/tree/5c81f8aa3c6a4416c8703402ff0c98cb5d0f277c/components/livekit/examples/voice_agent) · [看懂语音硬件 L1–L3](https://smile-xuc.github.io/Bringup/voice-agent-runtime.html)

WebRTC · ESP32 SDK · 语音会话

<a id="project-mimiclaw"></a>

### MimiClaw

[memovai/mimiclaw](https://github.com/memovai/mimiclaw) · 语音交互与 Agent 硬件 · ★ 5,880 · 默认分支最近提交 2026-12-19

- **硬件问题**　只有 ESP32-S3，能否让设备常驻一个会调用工具的助手？
- **实现入口**　[主循环如何组合上下文与工具调用](https://github.com/memovai/mimiclaw/blob/4bb31227a5775667761d0f2aa867a01828f6d977/main/agent/agent_loop.c)
- **工程取舍**　将本地调度和远程模型推理分开核算。断网后再试一次，列出仍能执行的动作。
- **硬件与许可**　ESP32-S3 · MIT
- **延伸阅读**　[阅读 Personal Agent 专题](https://smile-xuc.github.io/Bringup/personal-agent.html)

ESP32-S3 · 个人 Agent · 低成本 · OpenClaw

<a id="project-willow"></a>

### Willow

[HeyWillow/willow](https://github.com/HeyWillow/willow) · 语音交互与 Agent 硬件 · ★ 3,152 · 默认分支最近提交 2026-08-04

- **硬件问题**　家里的语音终端怎样把语音送到局域网推理服务？
- **实现入口**　[终端音频采集与处理](https://github.com/HeyWillow/willow/blob/415ba07007f49873649d36e0b384d72640f1cfac/main/audio.c)
- **工程取舍**　把终端采集、局域网传输和自建推理的时间分开测，判断是否值得让家庭主机常开。
- **硬件与许可**　ESP32-S3 (ESP-BOX) · Apache-2.0

本地自托管 · 隐私优先 · ESP-BOX · 智能家居

<a id="project-esp-claw"></a>

### ESP-Claw

[espressif/esp-claw](https://github.com/espressif/esp-claw) · 语音交互与 Agent 硬件 · ★ 2,477 · 默认分支最近提交 2026-12-26

- **硬件问题**　同一套 Agent 怎样接到不同的 ESP32 外设上？
- **实现入口**　[边缘 Agent 的运行时初始化](https://github.com/espressif/esp-claw/blob/1402b2f8a754453e467dc8fa37ae2b5822856bb0/application/edge_agent/main/app_runtime.c)
- **工程取舍**　更换一块板子，记录需要重写的驱动和能复用的工具接口，再比较移植工时。
- **硬件与许可**　ESP32-S3 / P4 / C5 · Apache-2.0

乐鑫官方 · MCP 协议 · Function Calling · ESP32-P4

<a id="project-muse-gadget-sdk"></a>

### Muse Gadget SDK

[meta/muse-gadget-sdk](https://github.com/meta/muse-gadget-sdk) · 语音交互与 Agent 硬件 · ★ 3,499 · 默认分支最近提交 2026-12-27

- **硬件问题**　同一个个人 Agent 怎样接入不同形态的实体设备？
- **实现入口**　[双屏玩具的麦克风、按键和显示接入](https://github.com/meta/muse-gadget-sdk/tree/c32fbfaebe4b95fa6b0c704c46e96ec20ab26c18/beken/projects/aitoy)
- **工程取舍**　对照设备端与平台端各自执行的动作，测试离线能力，并核对配对服务和 SDK 使用条款。
- **硬件与许可**　ESP32 / BK7258 / Zephyr / Linux · Apache-2.0（平台接入另有条款）
- **延伸阅读**　[按键语音终端](https://github.com/meta/muse-gadget-sdk/tree/c32fbfaebe4b95fa6b0c704c46e96ec20ab26c18/zephyr) · [Linux 设备接入](https://github.com/meta/muse-gadget-sdk/tree/c32fbfaebe4b95fa6b0c704c46e96ec20ab26c18/linux) · [Muse 外设案例](https://github.com/smile-xuc/Bringup/blob/master/solutions/by-category/04-agent-hardware/04-cases.md#L138)

个人 Agent · 外设 · BLE · 双屏玩具

<a id="project-lemonade"></a>

### Lemonade

[lemonade-sdk/lemonade](https://github.com/lemonade-sdk/lemonade) · 端侧推理引擎与芯片 SDK · ★ 6,531 · 默认分支最近提交 2026-12-24

- **硬件问题**　一台边缘主机怎样同时提供对话和转写服务？
- **实现入口**　[多模型加载与调度设计](https://github.com/lemonade-sdk/lemonade/blob/f3fbf79f1a9b597130554910b369d8959c749987/src/cpp/Multi-Model-Spec.md)
- **工程取舍**　比较模型常驻和按需切换的内存峰值与冷启动延迟，判断哪些任务值得一直留在内存里。
- **硬件与许可**　Windows / Linux / macOS (CPU / GPU / NPU) · Apache-2.0
- **延伸阅读**　[阅读端侧推理真相科普](https://smile-xuc.github.io/Bringup/edge-inference-basics.html)

推理调度层 · 多引擎 · OpenAI 兼容 · NPU 加速

## 底层能力 · 具体功能用什么实现？

<a id="project-esp-sr"></a>

### esp-sr（Espressif）

[espressif/esp-sr](https://github.com/espressif/esp-sr) · 端侧推理引擎与芯片 SDK · ★ 1,635 · 默认分支最近提交 2026-12-24

- **硬件问题**　音箱播放声音时，怎样听清旁边人的指令？
- **实现入口**　[音频前端 AFE 的板端测试](https://github.com/espressif/esp-sr/tree/5233ce752c3f8391c7f0f87349402a5f4e82bbfc/test_apps/esp-sr-afe)
- **工程取舍**　在不同音量下启用和关闭回声消除，比较识别率、CPU 负载与麦克风配置的成本。
- **硬件与许可**　ESP32-S3 · ESPRESSIF MIT（限定乐鑫芯片）
- **延伸阅读**　[查看离线语音控制教程](https://smile-xuc.github.io/Bringup/app/#/hardware/skainet-control)

AFE 降噪 · WakeNet · 离线命令词 · ESP32-S3

## 相关参考

- 主机推理可对照 [llama.cpp](./_others.md#project-llama-cpp)、[mlx-lm](./_others.md#project-mlx-lm) 和 [MNN](./_others.md#project-mnn)。
- 边缘主机部署可参考 [RKNN-LLM](./_others.md#project-rknn-llm)、[RKNN-Toolkit2](./_others.md#project-rknn-toolkit2) 和 [jetson-containers](./_others.md#project-jetson-containers)。

## 维护与贡献

本页从[项目数据](../../../docs/data/open-source.json)生成。新增项目请按[收录标准](../README.md#收录标准)回答三问，运行 `python3 docs/tools/build_open_source.py` 同步分册。
