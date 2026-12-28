# 开源项目 · AI 眼镜方向

低成本第一视角视觉原型、嵌入式 Linux 独立眼镜参考板与跨机型智能眼镜开源操作系统。

[全部分册](../README.md) · [在线雷达](https://smile-xuc.github.io/Bringup/open-source.html) · 2 个项目 · 核验于 2026-12-28

[查看该品类的商业与工程方案](../../../solutions/by-category/02-ai-glasses/)

## 产品原型 · 能做出什么设备？

<a id="project-opensource-ai-glasses"></a>

### OpenSource-Ai-Glasses

[Iam5tillLearning/OpenSource-Ai-Glasses](https://github.com/Iam5tillLearning/OpenSource-Ai-Glasses) · AI 眼镜与随身可穿戴 · 精选 · ★ 511 · 默认分支最近提交 2026-12-19

- **硬件问题**　独立 Linux 眼镜怎样把第一视角音频传出来？
- **实现入口**　[RV1106B 端的音频流服务](https://github.com/Iam5tillLearning/OpenSource-Ai-Glasses/blob/2e05a5a8d7a7e0c8b8d969bd4d509067a2ad7b19/samples/audio_streaming/audio_server.c)
- **工程取舍**　对比眼镜端处理和传到手机处理的发热、带宽及延迟。公开内容以系统和应用软件为主。
- **硬件与许可**　瑞芯微 RV1106B (嵌入式 Linux) · Apache-2.0（系统与应用软件）
- **延伸阅读**　[看 02 AI 眼镜真机图鉴](https://smile-xuc.github.io/Bringup/products.html#02-ai-glasses)

RV1106B · 嵌入式 Linux · 独立眼镜 · C++ SDK

## 系统架构 · 设备、应用和服务怎样协作？

<a id="project-mentraos"></a>

### MentraOS

[Mentra-Community/MentraOS](https://github.com/Mentra-Community/MentraOS) · AI 眼镜与随身可穿戴 · ★ 2,508 · 默认分支最近提交 2026-12-27

- **硬件问题**　同一个手机应用怎样和多款眼镜通信？
- **实现入口**　[蓝牙连接与设备交互示例](https://github.com/Mentra-Community/MentraOS/tree/d97c9fbefa1c7cc1a88a78b3f5c77cc627377555/examples/bluetooth)
- **工程取舍**　先列出各机型能访问的麦克风、摄像头与显示接口，计算通用功能之外的适配工作量。
- **硬件与许可**　Android / iOS + 多款光波导智能眼镜 · Apache-2.0
- **延伸阅读**　[看 02 AI 眼镜真机图鉴](https://smile-xuc.github.io/Bringup/products.html#02-ai-glasses)

智能眼镜 OS · 多机型适配 · 实时字幕 · 应用生态

## 相关参考

- 低成本夹装方案见 [omiGlass 硬件与固件指南](https://github.com/BasedHardware/omi/blob/main/docs/doc/hardware/omiGlass.mdx)。原 OpenGlass 已迁入 [Omi](./07-recorder.md#project-omi)。
- 端侧部署可对照 [ExecuTorch](./_others.md#project-executorch) 和 [Qualcomm AI Hub Models](./_others.md#project-qualcomm-ai-hub)。

## 维护与贡献

本页从[项目数据](../../../docs/data/open-source.json)生成。新增项目请按[收录标准](../README.md#收录标准)回答三问，运行 `python3 docs/tools/build_open_source.py` 同步分册。
