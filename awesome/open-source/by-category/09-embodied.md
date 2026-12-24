# 开源项目 · 具身智能方向

> 模仿学习框架、低成本开源机械臂、桌面表情机器人与四足/双足运控参考。
> 本页由 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 自动生成（核验日期：**2026-12-25**）。完整交互检索见 [开源 AI 硬件雷达 ↗](https://smile-xuc.github.io/Bringup/open-source.html)。
> 对应商业与工程方案：[`solutions/by-category/09-embodied/`](../../../solutions/by-category/09-embodied/)

## 精选参考项目（6 项）

### LeRobot（Hugging Face） `必看标杆`

- **仓库**：<https://github.com/huggingface/lerobot>
- **Star / 最近提交**：★ 29,661（最近提交 2026-12-24，核验于 2026-12-25）
- **License**：Apache-2.0
- **硬件 / 平台**：硬件无关（原生支持 SO-100 等）
- **雷达分组**：具身智能与开源机器人
- **简介**：Hugging Face 主导的具身智能开源学习框架，涵盖数据采集、模仿学习、VLA 预训练策略与真机部署。
- **为什么值得看**：当前具身智能开源生态的事实标准底座，几乎所有低成本开源机械臂都围绕它构建工作流。
- **关键标签**：具身学习框架 · VLA / 模仿学习 · Sim-to-Real · 生态底座
- **站内联动**：[看 09 具身智能真机图鉴 ↗](https://smile-xuc.github.io/Bringup/products.html#09-embodied)

### SO-ARM100 / SO-101 `必看标杆`

- **仓库**：<https://github.com/TheRobotStudio/SO-ARM100>
- **Star / 最近提交**：★ 8,651（最近提交 2026-11-20，核验于 2026-12-25）
- **License**：Apache-2.0
- **硬件 / 平台**：3D 打印 + STS3215 总线舵机
- **雷达分组**：具身智能与开源机器人
- **简介**：千元级全开源主从遥操作机械臂（SO-100 / SO-101），与 LeRobot 原生无缝打通。
- **为什么值得看**：个人或小团队花最低成本亲手跑通「遥操作采数据 → 训练策略 → 真机抓取」闭环的第一块敲门砖。
- **关键标签**：千元机械臂 · 遥操作 · LeRobot 原生 · 3D 打印

### OpenCat（Petoi）

- **仓库**：<https://github.com/PetoiCamp/OpenCat-Quadruped-Robot>
- **Star / 最近提交**：★ 5,676（最近提交 2026-12-08，核验于 2026-12-25）
- **License**：MIT
- **硬件 / 平台**：ESP32 / Arduino + Raspberry Pi
- **雷达分组**：具身智能与开源机器人
- **简介**：成熟的开源小型四足机器人软硬件框架，支持步态控制、语音交互、视觉模块与强化学习接入。
- **为什么值得看**：在百元到千元价位研究足式运动控制与上层大模型协同的经典开源底座。
- **关键标签**：四足机器狗 · 步态控制 · ESP32 + RPi · 教育 / 原型

### OpenArm

- **仓库**：<https://github.com/enactic/openarm>
- **Star / 最近提交**：★ 3,800（最近提交 2026-12-23，核验于 2026-12-25）
- **License**：Apache-2.0
- **硬件 / 平台**：7-DOF 准直驱执行器 + MuJoCo
- **雷达分组**：具身智能与开源机器人
- **简介**：全开源 7 自由度人形机械臂与力控柔顺操作平台，面向物理 AI 与双臂操作研究。
- **为什么值得看**：当舵机臂精度和力控不够用时，进阶研究力反馈与灵巧操作的高质量开源硬件。
- **关键标签**：7-DOF 人形臂 · 准直驱 · 力控操作 · MuJoCo

### Reachy Mini（Pollen）

- **仓库**：<https://github.com/pollen-robotics/reachy_mini>
- **Star / 最近提交**：★ 1,738（最近提交 2026-12-21，核验于 2026-12-25）
- **License**：Apache-2.0
- **硬件 / 平台**：开源桌面表达机器人生态
- **雷达分组**：具身智能与开源机器人
- **简介**：Pollen Robotics 联合开源社区推出的桌面级表情与互动机器人平台，专为 AI 开发者设计。
- **为什么值得看**：介于「桌面伴侣」与「具身交互」之间的高完成度开源整机设计参考。
- **关键标签**：桌面交互机器人 · 情绪表达 · 多模态互动 · Pollen

### Unitree Qmini（宇树）

- **仓库**：<https://github.com/unitreerobotics/Qmini>
- **Star / 最近提交**：★ 952（最近提交 2025-09-17，核验于 2026-12-25）
- **License**：CC-BY-NC-SA-4.0
- **硬件 / 平台**：3D 打印双足 + RPi 4B + ONNX Runtime
- **雷达分组**：具身智能与开源机器人
- **简介**：宇树科技开源的桌面级可 3D 打印双足机器人，展示 Isaac Gym 强化学习训练到树莓派实时部署的完整链路。
- **为什么值得看**：罕见的头部机器人厂商开放的双足强化学习部署范本，适合理解双足运控 Sim-to-Real。
- **关键标签**：开源双足 · 强化学习 · Sim-to-Real · 宇树开源

## 维护与贡献

如需增删条目，请编辑 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 后运行 `python3 docs/tools/build_open_source.py`。详见根目录 [`CONTRIBUTING.md`](../../../CONTRIBUTING.md)。
