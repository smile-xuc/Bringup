# 开源项目 · AI 玩具 / 陪伴方向

语音终端、实时音频通道与自托管后端。

[全部分册](../README.md) · [在线雷达](https://smile-xuc.github.io/Bringup/open-source.html) · 3 个项目 · 核验于 2026-12-28

[查看该品类的商业与工程方案](../../../solutions/by-category/03-toys-companion/)

## 系统架构 · 设备、应用和服务怎样协作？

<a id="project-xiaozhi-esp32"></a>

### xiaozhi-esp32（小智 AI）

[78/xiaozhi-esp32](https://github.com/78/xiaozhi-esp32) · 语音交互与 Agent 硬件 · 精选 · ★ 35,194 · 默认分支最近提交 2026-12-27

- **硬件问题**　语音玩具被打断后，如何从播报切回收音？
- **实现入口**　[唤醒、收音与播报的状态切换](https://github.com/78/xiaozhi-esp32/blob/1fd830add132c9778658314689f59aef453a0b4e/main/application.cc)
- **工程取舍**　连续说两轮，量从打断到重新收音的时间。缓冲太长会拖慢切换，太短容易丢掉开头。
- **硬件与许可**　ESP32-S3 (ESP-IDF) · MIT
- **延伸阅读**　[查看小智分步组装教程](https://smile-xuc.github.io/Bringup/app/#/hardware/xiaozhi-voice)

ESP32-S3 · MCP 协议 · 语音唤醒 · Opus 流式

<a id="project-xiaozhi-esp32-server"></a>

### xiaozhi-esp32-server

[xinnan-tech/xiaozhi-esp32-server](https://github.com/xinnan-tech/xiaozhi-esp32-server) · 语音交互与 Agent 硬件 · ★ 11,724 · 默认分支最近提交 2026-12-25

- **硬件问题**　多台语音玩具连到同一服务时，如何隔离会话？
- **实现入口**　[设备连接与会话生命周期](https://github.com/xinnan-tech/xiaozhi-esp32-server/blob/7db100bf0223836a3b00b8021cad7b8191ce0a0c/main/xiaozhi-server/core/connection.py)
- **工程取舍**　按同时在线、同时说话两种负载分别测内存和响应时间，估算一台服务器能带多少设备。
- **硬件与许可**　Python Server + ESP32 · MIT
- **延伸阅读**　[查看小智分步组装教程](https://smile-xuc.github.io/Bringup/app/#/hardware/xiaozhi-voice)

自托管后端 · ASR/TTS 编排 · 声纹识别 · 设备管控

<a id="project-elatoai"></a>

### ElatoAI

[akdeb/ElatoAI](https://github.com/akdeb/ElatoAI) · 语音交互与 Agent 硬件 · ★ 2,148 · 默认分支最近提交 2026-11-23

- **硬件问题**　实时语音玩具怎样在采集和播放之间切换？
- **实现入口**　[Arduino 固件的音频处理](https://github.com/akdeb/ElatoAI/blob/f363ba2e7f0433043261f13f6c29467a54d889b3/firmware-arduino/src/Audio.cpp)
- **工程取舍**　在相同网络下改变缓冲大小，比较首包等待与播放卡顿，再把中继延迟单独计入。
- **硬件与许可**　ESP32-S3 (Arduino) · MIT

出海参考 · Realtime API · Arduino · WebSocket

## 相关参考

- [FoloToy](https://github.com/FoloToy/folotoy-server-self-hosting/tree/main/config) 可参考角色配置与自托管部署，公开仓未提供核心服务端实现。
- [火山引擎硬件接入指南](https://github.com/volcengine/ai-app-lab/tree/main/demohouse/conversational_ai_embedded) 提供架构图和接入步骤。示例另有[原型自用许可](https://github.com/volcengine/ai-app-lab/blob/main/ARK_LICENSE.md)。

## 维护与贡献

本页从[项目数据](../../../docs/data/open-source.json)生成。新增项目请按[收录标准](../README.md#收录标准)回答三问，运行 `python3 docs/tools/build_open_source.py` 同步分册。
