# 开源项目 · 桌宠 / 桌面 AI 伴侣方向

带屏幕、按键或舵机的开源桌面 AI 伴侣与编码 Agent 实体控制台。

[全部分册](../README.md) · [在线雷达](https://smile-xuc.github.io/Bringup/open-source.html) · 3 个项目 · 核验于 2026-12-28

[查看该品类的商业与工程方案](../../../solutions/by-category/05-desktop-pet/)

## 产品原型 · 能做出什么设备？

<a id="project-stackchan"></a>

### StackChan（M5Stack）

[m5stack/StackChan](https://github.com/m5stack/StackChan) · 桌面 AI 伴侣终端 · 精选 · ★ 1,699 · 默认分支最近提交 2026-12-23

- **硬件问题**　桌面机器人怎样用转头和点头回应一句话？
- **实现入口**　[双轴舵机的运动控制](https://github.com/m5stack/StackChan/blob/0ba4c6ba3aa3d910c2240466132fadfcd0b8a7f5/firmware/main/stackchan/motion/motion.cpp)
- **工程取舍**　以语音开始、打断为时间点，测动作滞后和停止时间，再权衡动作幅度、噪声与响应速度。
- **硬件与许可**　M5Stack CoreS3 (ESP32-S3) + 双舵机 · MIT（固件、服务端和遥控器代码）
- **延伸阅读**　[K151 实验性语音转头与看图问答](https://github.com/openai/openai-live-esp32/tree/4d7aacd963479d09f14b685946e8e4d0c42b8fa2/examples/stackchan) · [看 05 桌宠真机图鉴](https://smile-xuc.github.io/Bringup/products.html#05-desktop-pet)

M5Stack · 双轴舵机 · 量产对照 · MCP 扩展

<a id="project-hachimodock"></a>

### HachimoDock（哈基米机）

[ai-maker-lab/HachimoDock](https://github.com/ai-maker-lab/HachimoDock) · 桌面 AI 伴侣终端 · ★ 1,190 · 默认分支最近提交 2026-12-24

- **硬件问题**　桌面小屏怎样同时呈现多个编程助手的状态？
- **实现入口**　[电脑与桌面终端的通信协议](https://github.com/ai-maker-lab/HachimoDock/blob/4afcf5ff98951873615ae0345509735b99c6c028/firmware/protocol.md)
- **工程取舍**　对比只同步状态与同步完整对话的数据量和隐私风险，确认商用前需另行授权的部分。
- **硬件与许可**　ESP32-P4 + 2.8" MIPI-DSI 屏 · HachimoDock v1.0（非商业源码可用）
- **延伸阅读**　[打开哈基米机 5 步组装教程](https://smile-xuc.github.io/Bringup/app/#/hardware/hachimodock)

多 Agent · ESP32-P4 · 蓝牙快捷键

<a id="project-claude-desktop-buddy"></a>

### Claude Desktop Buddy

[anthropics/claude-desktop-buddy](https://github.com/anthropics/claude-desktop-buddy) · 桌面 AI 伴侣终端 · ★ 2,771 · 默认分支最近提交 2026-04-16

- **硬件问题**　只靠蓝牙，桌面小设备能显示助手正在等待授权吗？
- **实现入口**　[ESP32 的 BLE 会话桥接](https://github.com/anthropics/claude-desktop-buddy/blob/a280c6421931431ba6905aee9d2b50b2bfd8c103/src/ble_bridge.cpp)
- **工程取舍**　测量断连重连后状态恢复的时间，判断少一个联网服务是否值得依赖常开的电脑。
- **硬件与许可**　ESP32 / M5StickC Plus · BLE · MIT（不含第三方 GIF 素材）

Anthropic 官方 · BLE 联动 · 桌面伴侣 · 协议参考

## 相关参考

- 动作反馈另见 [Reachy Mini](./09-embodied.md#project-reachy-mini)，语音固件另见 [小智](./03-toys-companion.md#project-xiaozhi-esp32)。

## 维护与贡献

本页从[项目数据](../../../docs/data/open-source.json)生成。新增项目请按[收录标准](../README.md#收录标准)回答三问，运行 `python3 docs/tools/build_open_source.py` 同步分册。
