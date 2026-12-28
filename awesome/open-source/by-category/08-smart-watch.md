# 开源项目 · 智能手表 / 健康可穿戴方向

从语音手表开发板切入，比较表盘、语音会话和唤醒功耗。参考板与量产整机分开评估。

[全部分册](../README.md) · [在线雷达](https://smile-xuc.github.io/Bringup/open-source.html) · 1 个项目 · 核验于 2026-12-28

[查看该品类的商业与工程方案](../../../solutions/by-category/08-smart-watch/)

## 产品原型 · 能做出什么设备？

<a id="project-waveshare-watch"></a>

### 微雪 ESP32-S3 语音手表参考板

[waveshareteam/ESP32-S3-Touch-AMOLED-2.06](https://github.com/waveshareteam/ESP32-S3-Touch-AMOLED-2.06) · AI 眼镜与随身可穿戴 · 精选 · ★ 161 · 默认分支最近提交 2026-12-24

- **硬件问题**　手表怎样在表盘和语音助手之间切换麦克风？
- **实现入口**　[出厂固件里的小智语音会话](https://github.com/waveshareteam/ESP32-S3-Touch-AMOLED-2.06/blob/b69801e9f059a4ee1a7b7871e56bd6b99ebfe4fe/examples/factory/components/XiaozhiApp/XiaozhiApp.cpp)
- **工程取舍**　比较常听和按键唤醒的待机电流、首次响应和误触发。开发板数据不能代替整机续航。
- **硬件与许可**　ESP32-S3 · 2.06 英寸 AMOLED · Apache-2.0（第三方组件另核）
- **延伸阅读**　[原理图](https://github.com/waveshareteam/ESP32-S3-Touch-AMOLED-2.06/tree/b69801e9f059a4ee1a7b7871e56bd6b99ebfe4fe/hardware/schematic) · [WAVE 社区固件与语音闹钟](https://github.com/wangbolocojoy/wave-ai-watch/tree/6e79df89f267c54a6eb64ad5e8f05668301d078b/firmware/xiaozhi-esp32/main/boards/waveshare/esp32-s3-touch-amoled-2.06) · [手表真机图鉴](https://smile-xuc.github.io/Bringup/products.html#08-smart-watch)

智能手表 · 小智 · 语音唤醒

## 相关参考

- 通用表盘和传感器采集可参考 [InfiniTime](https://github.com/InfiniTimeOrg/InfiniTime) 或 [AsteroidOS](https://github.com/AsteroidOS/asteroid)。

## 维护与贡献

本页从[项目数据](../../../docs/data/open-source.json)生成。新增项目请按[收录标准](../README.md#收录标准)回答三问，运行 `python3 docs/tools/build_open_source.py` 同步分册。
