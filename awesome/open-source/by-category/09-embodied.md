# 开源项目 · 具身智能方向

模仿学习框架、VLA 通用机器人基础模型、低成本开源单臂/双臂移动整机与桌面/足式运控参考。

[全部分册](../README.md) · [在线雷达](https://smile-xuc.github.io/Bringup/open-source.html) · 9 个项目 · 核验于 2026-12-28

[查看该品类的商业与工程方案](../../../solutions/by-category/09-embodied/)

## 产品原型 · 能做出什么设备？

<a id="project-so-arm100"></a>

### SO-101 / SO-100

[TheRobotStudio/SO-ARM100](https://github.com/TheRobotStudio/SO-ARM100) · 具身智能与开源机器人 · ★ 8,683 · 默认分支最近提交 2026-11-20

- **硬件问题**　怎样组装一套能采集遥操作数据的主从机械臂？
- **实现入口**　[SO-101 主臂与从臂的打印件](https://github.com/TheRobotStudio/SO-ARM100/tree/141aea7bcac2744d92998e30268c413202a56f96/STL/SO101)
- **工程取舍**　分别列出舵机、打印件、夹爪和校准工时。先核对 SO-101，旧 SO-100 用户再对照旧版图纸。
- **硬件与许可**　3D 打印 + STS3215 总线舵机 · Apache-2.0

机械臂 · 遥操作 · 3D 打印

<a id="project-xlerobot"></a>

### XLeRobot

[Vector-Wangel/XLeRobot](https://github.com/Vector-Wangel/XLeRobot) · 具身智能与开源机器人 · ★ 5,991 · 默认分支最近提交 2026-12-08

- **硬件问题**　双臂机器人装上移动底盘后，如何同步遥操作？
- **实现入口**　[键盘控制底盘与机械臂的示例](https://github.com/Vector-Wangel/XLeRobot/blob/7af6d56384391a04f5e9ec4978639eb59c0bf113/software/examples/4_xlerobot_teleop_keyboard.py)
- **工程取舍**　先分别测移动、抓取，再测试同时操作时的延迟与供电峰值，判断底盘带来的额外负担。
- **硬件与许可**　双臂 SO-100/101 + 移动底盘 + Jetson Orin · Apache-2.0
- **延伸阅读**　[看 09 具身智能真机图鉴](https://smile-xuc.github.io/Bringup/products.html#09-embodied)

移动底盘 · 双臂遥操作 · LeRobot

<a id="project-opencat"></a>

### OpenCat（Petoi）

[PetoiCamp/OpenCat-Quadruped-Robot](https://github.com/PetoiCamp/OpenCat-Quadruped-Robot) · 具身智能与开源机器人 · ★ 5,685 · 默认分支最近提交 2026-12-25

- **硬件问题**　四足桌宠怎样把上层指令变成稳定的动作？
- **实现入口**　[动作技能的加载与执行](https://github.com/PetoiCamp/OpenCat-Quadruped-Robot/blob/f4283c6bf7f8d2c0d8b50e1c434a334904f8db94/src/skill.h)
- **工程取舍**　固定同一组动作，比较预设步态与实时控制对算力和响应速度的要求。语音识别需另接。
- **硬件与许可**　ESP32 / Arduino + Raspberry Pi · MIT

四足机器狗 · 步态控制 · ESP32 + RPi · 教育 / 原型

<a id="project-openarm"></a>

### OpenArm

[enactic/openarm](https://github.com/enactic/openarm) · 具身智能与开源机器人 · ★ 3,803 · 默认分支最近提交 2026-12-23

- **硬件问题**　机械臂需要更细的力控时，关节和驱动该怎么选？
- **实现入口**　[OpenArm 关节与整机硬件资料](https://github.com/enactic/openarm/tree/205dbebd9533a78020a8144d57490ccab85a3d91/website/docs/hardware)
- **工程取舍**　按负载、自由度、反馈方式和装配难度拆开报价，判断何时值得从普通舵机升级。
- **硬件与许可**　7-DOF 准直驱执行器 + MuJoCo · Apache-2.0（硬件仓 CERN-OHL-S-2.0）
- **延伸阅读**　[CAD、STL 与物料清单](https://github.com/enactic/openarm_hardware)

7-DOF 人形臂 · 准直驱 · 力控操作 · MuJoCo

<a id="project-reachy-mini"></a>

### Reachy Mini（Pollen）

[pollen-robotics/reachy_mini](https://github.com/pollen-robotics/reachy_mini) · 具身智能与开源机器人 · ★ 1,747 · 默认分支最近提交 2026-12-17

- **硬件问题**　桌面机器人怎样跟着说话人的脸转头？
- **实现入口**　[相机追踪与头部动作示例](https://github.com/pollen-robotics/reachy_mini/blob/67514b7b4e622db14cc9710f002a27bc70901f6d/examples/head_tracking.py)
- **工程取舍**　逐步降低视觉处理帧率，观察跟随滞后和抖动，找出可接受的主机负载。
- **硬件与许可**　Reachy Mini · Python SDK · Apache-2.0

桌面交互机器人 · 情绪表达 · 多模态互动 · Pollen

<a id="project-microduck"></a>

### Microduck

[pollen-robotics/microduck](https://github.com/pollen-robotics/microduck) · 具身智能与开源机器人 · ★ 14,724 · 默认分支最近提交 2026-12-21

- **硬件问题**　双足机器人如何把训练好的步态部署到真机？
- **实现入口**　[板载策略、控制循环与舵机的分工](https://github.com/pollen-robotics/microduck/blob/40f02ee9a4d21d5dd97a4194ff83a688341cf137/docs/design/architecture.md)
- **工程取舍**　对比仿真和真机的动作误差、控制周期和跌倒次数，把重新标定的工时计入复现成本。
- **硬件与许可**　RK3566 · 双足机器人 · Apache-2.0（训练仓部分 STL 为 CC BY-NC-SA 4.0）
- **延伸阅读**　[训练与导出 ONNX](https://github.com/pollen-robotics/microduck_rl) · [3D 文件许可](https://github.com/pollen-robotics/microduck_rl/blob/5cb94acc14fdaeca0e0e2b20e076b18761db0aaf/LICENSE-MODELS.md) · [国内器件适配](https://github.com/JoyandAI/OpenMicroDuck) · [机器人真机图鉴](https://smile-xuc.github.io/Bringup/products.html#09-embodied)

双足控制 · 强化学习 · ONNX

## 系统架构 · 设备、应用和服务怎样协作？

<a id="project-lerobot"></a>

### LeRobot（Hugging Face）

[huggingface/lerobot](https://github.com/huggingface/lerobot) · 具身智能与开源机器人 · ★ 29,727 · 默认分支最近提交 2026-12-24

- **硬件问题**　机械臂示教时，如何把相机画面与关节动作对齐记录？
- **实现入口**　[真机示教数据的采集脚本](https://github.com/huggingface/lerobot/blob/9f4476652dc4371618fcbe1607620e2e3b9e46a2/src/lerobot/scripts/lerobot_record.py)
- **工程取舍**　比较不同帧率下的存储量和动作对齐误差，估算采一批有效示教需要的时间。
- **硬件与许可**　机械臂 · 相机 · Python · Apache-2.0
- **延伸阅读**　[看 09 具身智能真机图鉴](https://smile-xuc.github.io/Bringup/products.html#09-embodied)

具身学习框架 · VLA / 模仿学习 · Sim-to-Real · 生态底座

<a id="project-openpi"></a>

### openpi（π₀ / π₀.₅）

[Physical-Intelligence/openpi](https://github.com/Physical-Intelligence/openpi) · 具身智能与开源机器人 · ★ 15,106 · 默认分支最近提交 2026-08-24

- **硬件问题**　机器人算力不足时，能否把动作策略放到另一台主机上？
- **实现入口**　[远程策略服务的启动与部署](https://github.com/Physical-Intelligence/openpi/blob/215abfb217dbac7d5f1273282331b9b1866c0479/scripts/serve_policy.py)
- **工程取舍**　测量一批动作能覆盖的时长和网络往返延迟，判断网络抖动时是否会出现控制空档。
- **硬件与许可**　GPU 策略服务 + WebSocket 边缘真机执行 · Apache-2.0
- **延伸阅读**　[看 09 具身智能真机图鉴](https://smile-xuc.github.io/Bringup/products.html#09-embodied)

VLA 基座 · π₀ / π₀.₅ · 策略微调 · 真机部署

<a id="project-isaac-gr00t"></a>

### NVIDIA Isaac GR00T

[NVIDIA/Isaac-GR00T](https://github.com/NVIDIA/Isaac-GR00T) · 具身智能与开源机器人 · ★ 8,535 · 默认分支最近提交 2026-12-08

- **硬件问题**　换一台机械臂，已有模型要怎样适配新的动作空间？
- **实现入口**　[为新机器人配置数据和微调流程](https://github.com/NVIDIA/Isaac-GR00T/blob/83485ee431d67abd90f3d7032e917df368bef05f/getting_started/finetune_new_embodiment.md)
- **工程取舍**　统计新增标注、示教和训练算力，再与直接复用现有策略的任务成功率比较。
- **硬件与许可**　NVIDIA Jetson Orin / Thor + 开源机械臂 · Apache-2.0（N1.7 权重另用 NVIDIA Open Model License）
- **延伸阅读**　[看 09 具身智能真机图鉴](https://smile-xuc.github.io/Bringup/products.html#09-embodied)

GR00T · 动作策略 · 机器人微调

## 维护与贡献

本页从[项目数据](../../../docs/data/open-source.json)生成。新增项目请按[收录标准](../README.md#收录标准)回答三问，运行 `python3 docs/tools/build_open_source.py` 同步分册。
