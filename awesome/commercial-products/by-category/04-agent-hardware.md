# 商业产品 · 本地算力 / Agent Box（个人 AI 主机 · 边缘算力盒）

> 本页收录**自带本地算力（NPU / GPU / 统一内存）、可在设备本体 7×24h 独立承载模型推理与 Agent 任务的硬件**，分为两档：
> 1. **边缘常开 Agent 盒 / 开发算力盒**：低功耗常开、托管 OpenClaw / Hermes / MCP 工具网关或边缘视觉/语音推理；
> 2. **口袋 / 桌面本地大模型主机**：配备大统一内存或独立 GPU/dNPU，本地运行中大型开源模型与多 Agent 工作流。
>
> 文件名编号与 [`solutions/by-category/`](../../../solutions/by-category/) 对齐。精选横评见 [`solutions/by-category/04-agent-hardware/04-cases.md`](../../../solutions/by-category/04-agent-hardware/04-cases.md)。

---

## 已收录产品（按发布时间倒序）

### Khadas Mind Pro 96GB（Khadas）

- **上市状态**：已发布，售价未公布（新闻稿 2026-12-31，查证 2027-01-02）。CES 2027 展示。开售日未见
- **发布时间**：2026-12（2026-12-31 新闻稿发布）
- **官网/渠道**：<https://www.khadas.com>；新闻稿 <https://www.prnewswire.com/news-releases/khadas-brings-ai-creation-and-local-ai-computing-to-ces-2027-with-vim-5-block-and-mind-pro-96gb-302976984.html>
- **形态**：0.43 升模块化小主机。Intel Core Ultra Series 3，96 GB LPDDR5X，最高 9600 MT/s。可通过 Mind Link 外接 Mind Graphics 2 做独显加速，也可接 Mind xPlay 把桌面带走
- **定价**：
  - 首发价：售价未公布 · 查证 2027-01-02
  - 现价：—（售价未公布）
  - MSRP：售价未公布
- **目标市场**：要在小机箱里本地跑大模型、处理长文档、同时开多个开发工具的人
- **AI 能力**：
  - AI 功能：新闻稿写 96 GB 内存可在本地运行大语言模型。在兼容系统上，Strata 可本地部署 Qwen4-35B-A3B 等模型。这是厂商举例，不是第三方实测
  - 端侧推理：本地。内存 96 GB。具体芯片型号新闻稿只写到 Core Ultra Series 3，未给 NPU TOPS
- **大模型方案**：可本地部署模型，新闻稿举例 Qwen4-35B-A3B。不是出厂锁死某一个模型
- **公开数据**：CES 2027 中央馆 26721。未见公开销量
- **关键差异化**：① 0.43 升机身配 96 GB 内存；② 可外接显卡坞和便携屏；③ 售价和完整接口表尚未公布
- **商业模式**：硬件销售，价格待公布
- **另见**：同场发布的创作终端见本页 VIM 5 Block

> 来源：[Khadas CES 2027 新闻稿（2026-12-31）](https://www.prnewswire.com/news-releases/khadas-brings-ai-creation-and-local-ai-computing-to-ces-2027-with-vim-5-block-and-mind-pro-96gb-302976984.html)（查证 2027-01-02）

---

### Khadas VIM 5 Block（Khadas）

- **上市状态**：原型（新闻稿写 CES 2027 首次公开演示可工作样机，查证 2027-01-02）。计划 2027 年第一季度推出。价格、供货和配件稍后公布。外观仍可能改
- **发布时间**：2026-12（2026-12-31 公布；计划 2027 年第一季度推出）
- **官网/渠道**：<https://www.khadas.com>；新闻稿同上
- **形态**：带 4.7 英寸触屏的便携小终端。基于 Amlogic A311Y3，与 VIM 5 开发板同台展示。VIM Stand 可扩展接口和有线网口，用来连接 Mind 或其他电脑。VIM 5 开发板本身是另一款产品，不并入本卡
- **定价**：
  - 首发价：售价未公布 · 查证 2027-01-02
  - 现价：—（尚未开售）
  - MSRP：售价未公布
- **目标市场**：想用说话做出一个小应用，并当场在本机试用、修改的人。开发者可用 Mudra OS 里的 Linux 工具改代码，或接传感器
- **AI 能力**：
  - AI 功能：用语音说出想要的应用，AI 生成后可在触屏上试用，再提出修改并马上重试。合作方 OSKernel 计划把个人助手 ATLAS Work AI Hub 带到这台设备上。生成应用所用的模型名未公开
- **大模型方案**：未公开（非千问默认绑定）
- **公开数据**：CES 2027 中央馆 26721。新闻稿写设计基于实物样机，仍可能变化
- **关键差异化**：① 说话生成应用，并在本机屏幕上改；② 和 Mind 电脑分工：Block 负责起步，Mind 负责接着开发；③ 目前仍是待发售样机
- **商业模式**：计划 2027 年第一季度推出，价格未公布
- **另见**：本页 Khadas Mind Pro 96GB

> 来源：[Khadas CES 2027 新闻稿（2026-12-31）](https://www.prnewswire.com/news-releases/khadas-brings-ai-creation-and-local-ai-computing-to-ces-2027-with-vim-5-block-and-mind-pro-96gb-302976984.html)（查证 2027-01-02）

---

### QwenBook（阿里巴巴 / 千问）

- **上市状态**：已发布体验，售价未公布（查证 2027-01-02）。官方页仍在展示产品理念和 2026-10-31 截止的体验官招募。CES 2027 将展示。未见公开零售价和开售日
- **发布时间**：2026-09（2026-09 云栖大会亮相；CES 2027 继续展出）
- **官网/渠道**：<https://www.qianwenai.com/product/qwenbook>
- **形态**：官方定位为 AI 智能体电脑。页面写系统按智能体来设计，可指向当前网页、文件或应用，让助手理解意图。媒体在云栖现场看到可拆卸形态、键盘和能录音的触控笔。完整零售配置未公布
- **定价**：
  - 首发价：售价未公布 · 查证 2027-01-02
  - 现价：—（售价未公布）
  - MSRP：售价未公布
- **目标市场**：办公场景。官方页写开箱即可做办公，并列出 WPS、输入法、打印机、NAS 等合作方
- **AI 能力**：
  - AI 功能：官方页写系统能理解、记忆并持续跟进任务。指向屏幕上的内容即可交代意图，不必先切换应用、复制粘贴。媒体报道称端侧有千问端侧模型，云端另有选择；具体型号以官方后续说明为准，本卡不把媒体型号写成已核配置
- **大模型方案**：千问。端侧与云端的具体版本，官方产品页未列出
- **公开数据**：CES 2027 中央馆 24635。体验官计划招募 100 席，截止 2026-10-31。未见售价和销量
- **关键差异化**：① 把助手做进电脑系统，而不是只装一个聊天窗口；② 可对着当前屏幕内容直接交代任务；③ 售价、续航和芯片配置仍未公布
- **商业模式**：尚未公布零售价和收费方式
- **另见**：同门硬件见 [Qwen Clip](./06-ai-earphone.md)、[QwenNote A1](./07-recorder.md)、[千问 AI 眼镜 N1 / N1 Pro](./02-ai-glasses.md)

> 来源：[Qwen Book 官方页](https://www.qianwenai.com/product/qwenbook) · [36氪 CES 逛展指南（2026-12-25）](https://www.163.com/dy/article/LF1C038B05118DFD.html) · [网易转载云栖现场（2026-09-23）](https://www.163.com/dy/article/L7HJNPJQ05567EZL.html)（均查证 2027-01-02）

---

### BVIO Violoop（BVIO / 本惟无界）

- **上市状态**：已发布，零售价未公布（新闻稿 2026-12-15，查证 2027-01-02）。公开募集已经结束。新闻稿写 Kickstarter 筹得超过 340 万美元、售出超过 8,500 台，随后完成 2,200 万美元种子轮。官网目前同时展示 Violoop X 和 Violoop Go。CES 展商页把 2027-01-06 15:00 写成 Violoop Go 发布，Go 是贴在手机背面的新品，和插在电脑上的 Violoop 不是同一台设备
- **发布时间**：2026-12（2026-12-15 融资新闻稿回顾众筹结果；具体众筹起止日新闻稿未写）
- **官网/渠道**：<https://violoop.ai/>；新闻稿 <https://www.prnewswire.com/news-releases/bvio-technology-raises-22-million-seed-round-to-pioneer-personal-agentic-computing-302967962.html>
- **形态**：巴掌大的外接设备，插在已有电脑上。CES 展商介绍写它用于 Windows 和 Mac，能看懂屏幕，并跨应用整理文件、准备报告、做重复操作。敏感或不可逆的步骤要人明确批准。新闻稿写有实体确认键
- **定价**：
  - 首发价：待核实（众筹档位本次未直接打开 Kickstarter 页）
  - 现价：零售价未公布 · 查证 2027-01-02
  - MSRP：零售价未公布
- **目标市场**：已经有电脑、希望助手看着屏幕把多步操作做完，同时自己保留最后确认的人
- **AI 能力**：
  - AI 功能：看懂当前屏幕，跨软件执行多步任务。CES 介绍写本地优先处理、保留个人记忆，敏感操作需批准。新闻稿写个人数据留在设备侧。模型名未公开
- **大模型方案**：未公开（非千问默认绑定）
- **公开数据**：Kickstarter 超过 340 万美元、超过 8,500 台（新闻稿）。2026-12 种子轮 2,200 万美元，领投 Lanchi Ventures。CES 2027 Eureka Park 61249
- **关键差异化**：① 不换电脑，外接一台能看屏幕、会点软件的设备；② 关键步骤要按实体键确认；③ 1 月 6 日 15:00 发布的是手机配件 Violoop Go，不要和电脑版混为一谈
- **商业模式**：先经 Kickstarter 交付。公开零售价未见
- **另见**：CES 将发布的手机配件 Violoop Go，官网已单列，本卡不收录其规格

> 来源：[BVIO 新闻稿（2026-12-15）](https://www.prnewswire.com/news-releases/bvio-technology-raises-22-million-seed-round-to-pioneer-personal-agentic-computing-302967962.html) · [Violoop 官网](https://violoop.ai/) · [CES 展商页](https://exhibitors.ces.tech/8_0/exhibitor/exhibitor-details.cfm?exhid=001Pp00002R1X1WIAV) · [36氪 CES 逛展指南（2026-12-25）](https://www.163.com/dy/article/LF1C038B05118DFD.html)（均查证 2027-01-02）

---

### MEMKEE MIND（MEMKEE）

- **上市状态**：已发布，售价与开售时间未公布（新闻稿 2026-12-29，查证 2027-01-02）。官网可浏览产品，未见标价购买
- **发布时间**：2026-12（2026-12-29 新闻稿宣布 CES 全球首秀）
- **官网/渠道**：<https://memkee.com>；新闻稿 <https://portal.sina.com.hk/finance/finance-globenewswire/globenewswire/2026/12/28/2027795/your-first-family-agent-memkee-mind-to-make-its-global-debut-at-ces-2027/>
- **形态**：带两轴转动的桌面机器人。机身可左右转，屏幕可上下倾斜。官网写 13.4 英寸触屏。会感知有人靠近，转过来打招呼。同系列还有墨水屏日程板、家庭相册屏和录音手环，本卡只收 MIND
- **定价**：
  - 首发价：售价未公布 · 查证 2027-01-02
  - 现价：—（售价未公布）
  - MSRP：售价未公布
- **目标市场**：需要一起管日程、购物和家庭记忆的家庭。总部在香港
- **AI 能力**：
  - AI 功能：把家人随口说的出差、买菜、生日收成日历、待办和购物清单，给人确认后再改计划。官网写能认出家庭成员，重要操作先征得同意
  - 端侧推理：官网和新闻稿都写在本机运行 40 亿参数语言模型。本地存储最高可扩展到 32 TB。新闻稿写两块 4 TB 固态加一块 24 TB 硬盘。照片识别和助手都在本机运行
- **大模型方案**：本机 40 亿参数语言模型，具体型号未公开（非千问默认绑定）
- **公开数据**：CES 2027 南馆 2 号厅 35939。未见售价和销量
- **关键差异化**：① 家庭共用，而不是只服务一个人；② 模型和家庭资料放在家里；③ 外形是会转头的桌面机器人，主业仍是本地家庭助手
- **商业模式**：售价未公布。官网写不出售家庭数据，也不拿去训练模型

> 来源：[MEMKEE 官网](https://memkee.com) · [GlobeNewswire 转载（2026-12-29）](https://portal.sina.com.hk/finance/finance-globenewswire/globenewswire/2026/12/28/2027795/your-first-family-agent-memkee-mind-to-make-its-global-debut-at-ces-2027/) · [36氪 CES 逛展指南（2026-12-25）](https://www.163.com/dy/article/LF1C038B05118DFD.html)（均查证 2027-01-02）

---

### 联想 AI 主机 P7（联想）

<p><img src="../../../docs/assets/products/04-agent-hardware--ai-p7.webp" alt="联想 AI 主机 P7" width="300"></p>

- **上市状态**：在售（查证 2026-12-16）。12 月 16 日在联想官网首发上市，此前以「技术预览版」形式销售过；联想知识库产品页品名仍为「联想AI主机P7 技术预览版（内存80G+硬盘1T）」
- **发布时间**：2026-12（2026-12-16 正式首发上市）
- **官网/渠道**：联想官网；[联想知识库产品页](https://www.lenovo.com.cn/wiki/product-1059538.html)（官网购买商品页链接待补）
- **形态**：迷你 AI 主机，整机约 300g；最大功耗 30W，媒体称普通充电宝可供电；可 7×24 小时运行。搭载 Linux，用户可自行配置 WorkBuddy、DeepSeek Harness 等 Agent，并可通过模型管理和数据看板查看模型、硬件资源占用和运行状态
- **定价**：
  - 官方参考价：¥19,999（联想知识库，80G+1T 技术预览版；页面注明实际价格以联想官网为准、可能有促销，查证 2026-12-17）
  - 首发价：媒体称 80G 版限时首发价 17,999 元（查证 2026-12-16）
  - 现价：待核实（联想官网商品页实时价待核对）
- **目标市场**：需要在本地长时间跑大模型和 Agent、在意数据不出端的开发者和重度 AI 用户
- **AI 能力**：
  - AI 功能：本地运行大模型并持续执行任务；支持本地运行 256K 上下文的 Qwen3.8-Flash-Next，也可运行 Minimax-H3 视频生成、Qwen-Image-2.1 图像生成，以及文档识别、语音识别与合成等模型（媒体转述）
  - 端侧推理：本地。芯片为此芯 P1 智能体 SoC + 后摩漫界 M50 dNPU。此芯 P1：6nm，12 核 Armv9.2 CPU 与专用 NPU，异构算力 45 TOPS，负责系统运行、任务执行和调度。后摩 M50：存算一体架构，10W 功耗下 160 TOPS，配独立内存。官方称整机本地算力 190 TOPS。内存与存储：快科技称 80GB 版为此芯 P1 分配 32GB + 后摩 M50 独立内存 48GB，首发配置 80GB + 1TB PCIe 4.0 SSD；另有第三方转述存在 36G+512G 版本，待核实。模型上限：联想知识库及官方资料称整机最高可运行 125B 参数 MoE 模型；另媒体转述官方口径称扩展算力可支持 122B 模型与 128K 上下文，Decode 每秒 15 至 65 Token
- **大模型方案**：本地运行开源模型，由用户在模型管理里配置；未见默认绑定某一个模型
- **公开数据**：INT4/INT8 混合量化在工具调用、多步推理、代码生成、长文本检索四项基准上平均达到 BF16 全精度基准模型的 98.3%（官方口径，未见第三方复测）。未见公开销量
- **关键差异化**：① 国产双芯：此芯 P1 管系统，后摩 M50 存算一体 dNPU 管推理；② 约 300g、30W，主打 7×24 小时本地 Agent；③ 联想「天行 AI 计算架构」做异构调度与量化
- **商业模式**：硬件销售

> 来源：[联想知识库产品页](https://www.lenovo.com.cn/wiki/product-1059538.html)（查证 2026-12-17） · [IT之家：联想 AI 主机 P7 明日正式首发](https://www.ithome.com/1/041/973.htm) · [CNMO：联想AI主机P7正式上市](https://www.163.com/dy/article/LE8S5VA1051191D6.html) · [新浪科技转快科技：联想AI主机P7正式上市](https://finance.sina.com.cn/tech/discovery/2026-12-16/doc-inkeirqq1277257.shtml) · [什么值得买：17999 元首发价](https://post.smzdm.com/p/a4q6q047/) · [36氪：联想AI主机产品负责人孙科谈 P7](https://36kr.com/p/4093490403967746)（均查证 2026-12-16）

---

### Truffle¹（Deepshard）

<p><img src="../../../docs/assets/products/04-agent-hardware--truffle.webp" alt="Truffle¹" width="380"></p>

- **上市状态**：在售（美区官方商店，分批发货，查证 2026-12-01）
- **发布时间**：2026-11（2026-11-30 新批次发布上市）
- **官网/渠道**：官网 <https://truffle.net/>（页标题 "Truffle¹ — A computer shaped by you"）；公司页 <https://itsalltruffles.com/>（页标题 "Deepshard"）；美区 Shopify 商店，vendor Deepshard，商品 handle "truffle-1"，店面 JSON <https://checkout.truffle.net/products/truffle-1.js>（三个变体 SKU 均为 "TRUFFLE-1 T1"）。页脚署 "Deepshard, Inc."
- **形态**：官网小节标题 "A new kind of personal computer"。规格 Access 写 "Desktop and iOS apps"；FAQ 写 "You can connect to your Truffle through our desktop and iOS apps." 外出时 FAQ 写可以把机器留在家中并打开远程访问："No, you can keep using it while you’re away. Enable remote access in the desktop or iOS app settings, then leave your Truffle powered on and connected to the internet at home." 供电 "100W USB-C (20V / 5A). Power adapter included"，平均功耗 "60W average"；接口 "1× USB-C (power in)"。无线 "Wi-Fi 5 (802.11ac), dual-band 2.4 / 5 GHz. Bluetooth 5.0"。包装清单 "Truffle¹, 100W USB-C power adapter and USB-C cable, getting started guide"（[官网规格与 FAQ](https://truffle.net/)，查证 2026-12-01）
- **定价**：
  - 首发价：待核实 · 查证 2026-12-01
  - 现价：美区官方商店分三批，价格与可售状态以店面 JSON 为准（price 单位为美分）。三档 compare_at_price 均为空。产品级 price 169900 是已不可售 Batch one 的标价，不能写成当前在售价。首页可见主价格 "$1,999 or $180.43/mo. for 12 mo." 对应在售的 Batch two；其中 "$180.43/mo. for 12 mo." 只是这一批的 12 期分期，不是另一档产品价格。US$1,999 未核实为促销价或 MSRP · [店面 JSON](https://checkout.truffle.net/products/truffle-1.js) · [官网](https://truffle.net/) · 查证 2026-12-01
    - Batch one：US$1,699，已不可售（variant available 为 false）。CMS 发货文案 "Shipping January 31, 2027"
    - Batch two：US$1,999，在售（variant available 为 true）。CMS 发货文案 "Shipping February 28, 2027"。12 期分期见上一行，不单列成售价
    - Batch three：US$2,299，在售（variant available 为 true）。CMS 发货文案 "Shipping March 31, 2027"
  - MSRP：待核实 · 查证 2026-12-01
  - 另售：FAQ 写 "As of today, we also sell 64GB Nvidia truffles with an Orin SoC. While this has less ram, it is also a more expensive product." 价格与库存未公开。询价只见邮件 [shipping@deepshard.org](mailto:shipping@deepshard.org?subject=Request%20for%20purchasing%20Truffle%20with%20an%20Orin%20soc)，主题 "Request for purchasing Truffle with an Orin soc"。当前店面 JSON 只有上述三档 T1 · [官网 FAQ](https://truffle.net/) · [店面 JSON](https://checkout.truffle.net/products/truffle-1.js) · 查证 2026-12-01
- **目标市场**：个人电脑。官网 meta 写 "a personal computer that runs your AI entirely on-device, connects to your apps, and learns your world." 页面未再划分更细的客群
- **AI 能力**：
  - AI 功能：在设备上运行个人 AI，并连接使用者的应用。官网 meta 写 "a personal computer that runs your AI entirely on-device, connects to your apps, and learns your world." 用语言整理数字内容的原文是 "Your digital world, organized by Truffle. Explore it all in one place using nothing but language." 全天主动提示的原文是 "Truffle is on 24/7, proactively surfacing messages about your priorities, interests, and ways it can help." Dream 对应在设备上直接更新模型权重，原文 "Truffle forms an intelligence unique to you by updating its model weights directly on your device." 数据按 FAQ："Truffle can be verifiably air gapped with no information leaving the device. All data is processed and stored locally unless you connect tools like other inference providers and internet enabled services." 同一则 FAQ 写 "All firmware and software to keep data private is developed in house by our team in Los Angeles, CA."（[官网](https://truffle.net/)，查证 2026-12-01）
  - 端侧推理：推理位置按官网 "entirely on-device"，并保留 FAQ 的例外：数据在本地处理与存储，除非接入其他推理提供方和可联网服务。模型句按 FAQ 原文引用："Today, we run Qwen 180B next at full context length on device." 完整 checkpoint 未公开。FAQ 续写 "We evaluate the base model to use based on a number of factors such as intelligence and speed." 以及 "This may change in the future as new models are introduced." 规格行 "Up to 180B parameters on-device"。官网未公布 tok/s。FAQ 写编译器仍在变动，稍后会再说明 prefill & decode，并写 "We want to create a new type of measurement based on “useful speed” rather than raw token speed." 加速器 "Dual T1 accelerators built for quantized inference, linked for tensor parallelism." 以及 "320 INT8 TOPS of AI compute." 主机 "8-core Arm CPU with integrated GPU and NPU"；这颗集成 NPU 与 Dual T1 在规格里分成两行。内存 "128 GB total. 96 GB LPDDR5 dedicated to the AI accelerators, 32 GB system memory"；存储 "512 GB NVMe SSD"。T1 合作按 FAQ："The T1 is the product of a close partnership between us and a fabless CIM NPU vendor in China who tapes out at TSMC." 合作方公司名未公开。64GB Orin SoC 版本见定价「另售」，规格不并入本档 Dual T1（[官网规格与 FAQ](https://truffle.net/)，查证 2026-12-01）
- **大模型方案**：当前默认基座按 FAQ 原文 "Today, we run Qwen 180B next at full context length on device." 完整 checkpoint 未公开；官网写 "This may change in the future as new models are introduced." 不是未写明型号的「千问默认绑定」
- **公开数据**：未见公开销量
- **关键差异化**：① 双 T1 做量化推理与张量并行，规格写 "320 INT8 TOPS of AI compute."，主机集成 NPU 与 Dual T1 分列；② 内存合计 128 GB（加速器 96 GB LPDDR5，系统 32 GB），规格 "Up to 180B parameters on-device"，FAQ 当前模型为 "Qwen 180B next"；③ 默认在设备上处理，FAQ 写明接入其他推理提供方时数据可以离开设备，桌面与 iOS 应用可远程使用留在家中的机器
- **商业模式**：硬件按批次在美区官方商店出售（Batch one 已不可售，Batch two 与 Batch three 在售）。Batch two 的 "$180.43/mo. for 12 mo." 是 12 期分期，不是第二售价。软件订阅价未见公开

> 来源：[Truffle¹ 官网](https://truffle.net/) · [Deepshard 公司页](https://itsalltruffles.com/) · [Truffle¹ 店面 JSON](https://checkout.truffle.net/products/truffle-1.js)（均查证 2026-12-01）

---

### CSDN AMD CTONE 开发者一体机（CSDN / AMD / 创通新科）〔已发布·售价及开售待核实〕

<p><img src="../../../docs/assets/products/04-agent-hardware--csdn-amd-ctone.webp" alt="CSDN AMD CTONE 开发者一体机" width="300"></p>

- **上市状态**：已发布（据 CSDN 来源发布稿，2026-11-06 进博会期间在央视新闻「进博新品汇」由 CSDN、AMD、创通新科发布）。开售 / 预售状态未核实（截至 2026-11-07 未见联名版购买页或公开报价）。
- **发布时间**：2026-11（2026-11-06 进博会发布）
- **官网/渠道**：未见独立联名产品页或购买入口（查证 2026-11-07）。发布稿：[微信稿](https://mp.weixin.qq.com/s/9RqHL-N0qrKvUwehvjFSwg) · [网易转载（页面署来源: CSDN）](https://www.163.com/dy/article/LB2SQEJP0511FQO9.html)。底座参考：[创通新科 F9A 新闻](https://www.ctonetech.com/Index/news/newsinfo?article_id=5168) · [阿迈奇（ACEMAGIC）F9A 商品页](https://acemagic.com/products/f9a-495-ai-workstation)（基础硬件，不是本联名 SKU，其报价不可移用）。CSDN 商城首页未见该联名商品。
- **形态**：桌面本地 AI 开发者一体机，发布稿称以创通新科旗下阿迈奇（ACEMAGIC）F9A 为整机底座；158.5×158.5×81.5 mm；风冷（五热管 + 铜底座 + 涡轮风扇）；发布稿称 CNC 金属机身；四单元远场麦克风（厂商称约 3 米拾音）、内置扬声器；双 USB4、OCuLink、双 2.5GbE、Wi-Fi 7。存储容量与联名交付 SKU 未公开。
- **定价**：
  - 首发价：价格未公开（查证 2026-11-07）
  - 现价：价格未公开（查证 2026-11-07；发布稿未标价，亦未见联名购买页）
  - MSRP：价格未公开（查证 2026-11-07）
  - 订阅 / 软件授权：未公开。不可把基础 F9A 的海外官方预订价或国内媒体报道价写入本栏。
- **目标市场**：开发者与 IT 技术人员；发布稿称既可作为个人 AI 开发终端，也可充当团队算力中枢
- **AI 能力**：
  - AI 功能：发布稿称预装 CSDN 的 AI 原生操作系统 LingOS，将模型服务、智能体工作台与设备管理整合到统一环境；支持本地模型快速部署、选择切换、运行管理与可视化体验；通过统一模型网关将本地模型接入编程工具、智能体及自建应用；可为手机、电脑及可穿戴设备提供模型调用入口，并承诺后续提供模型与系统的 OTA。实现方式：在 F9A 底座上调用本机 CPU / GPU / NPU 算力，并结合 ROCm 软件生态；具体推理框架、ROCm 版本、网关协议、智能体框架与工具执行权限未公开。模型：发布稿称内置 200 多款主流开源大模型，预装模型名单未公开（[微信稿](https://mp.weixin.qq.com/s/9RqHL-N0qrKvUwehvjFSwg) · [网易转载（来源: CSDN）](https://www.163.com/dy/article/LB2SQEJP0511FQO9.html)，查证 2026-11-07）。
  - 端侧推理：本地（发布稿称模型在这台主机上运行）。发布稿称在相应量化与配置条件下最高支持 300B 参数量级本地部署；CTONE 具体模型名、量化、上下文与速度未公开，不能写成任意 300B 稠密模型均可运行。芯片：AMD Ryzen AI Max+ PRO 495，16 核 32 线程 Zen 5；GPU 为 Radeon 8065S（40 CU；发布稿称 RDNA 3.5 架构）；另有 NPU（AMD 芯片页最高 55 TOPS）。统一内存最高 192GB（256-bit LPDDR5x-8533），发布稿与底座官方称可为 GPU 划拨最高 160GB（统一内存分配，不是额外 160GB 独立显存）。平台 AI 算力：发布稿与 F9A 厂商材料称最高 131 TOPS；AMD 芯片页 Overall TOPS 为最高 132 TOPS——两处口径并存，不要自行调和，也不要把 131 写成 NPU 算力。发布稿未说明是否另接云端模型，不能断言完全离线或数据绝不上云（OTA 需要网络）。（[微信稿 / CSDN 同文](https://mp.weixin.qq.com/s/9RqHL-N0qrKvUwehvjFSwg) · [AMD 芯片页](https://www.amd.com/en/products/processors/laptop/ryzen-pro/ai-max-pro-400-series/amd-ryzen-ai-max-plus-pro-495.html) · [创通新科 F9A 新闻](https://www.ctonetech.com/Index/news/newsinfo?article_id=5168) · [阿迈奇 F9A 商品页](https://acemagic.com/products/f9a-495-ai-workstation)，查证 2026-11-07）
- **大模型方案**：本地开源模型服务；发布稿称内置 200 多款，名单及默认模型未公开；统一模型网关供编程工具、智能体与自建应用接入；云端模型接入细节未公开（非千问默认绑定）
- **公开数据**：未见公开销量
- **关键差异化**：① 发布稿称在阿迈奇 F9A 底座上预装 LingOS，把模型服务、智能体工作台与设备管理放在同一环境，而不只提供裸机算力；② 统一内存最高 192GB，发布稿称量化及配置条件下最高支持 300B 参数量级本地部署；③ 发布稿称既可作个人开发终端，也可作团队算力中枢，为手机 / 电脑 / 可穿戴提供模型调用入口（厂商称）
- **商业模式**：联名版定价、是否订阅以及软件授权方式均未公开，不能写成确定的硬件买断或无订阅

> 来源：[微信稿](https://mp.weixin.qq.com/s/9RqHL-N0qrKvUwehvjFSwg) · [网易转载（页面署来源: CSDN，2026-11-06）](https://www.163.com/dy/article/LB2SQEJP0511FQO9.html) · [AMD Ryzen AI Max+ PRO 495 芯片页](https://www.amd.com/en/products/processors/laptop/ryzen-pro/ai-max-pro-400-series/amd-ryzen-ai-max-plus-pro-495.html) · [创通新科 F9A 新闻](https://www.ctonetech.com/Index/news/newsinfo?article_id=5168) · [阿迈奇（ACEMAGIC）F9A 商品页](https://acemagic.com/products/f9a-495-ai-workstation)（底座参考，非联名报价）（均查证 2026-11-07）

---

### MaixStation（Sipeed）〔预订·未发货〕

<p><img src="../../../docs/assets/products/04-agent-hardware--maixstation.webp" alt="MaixStation" width="380"></p>

- **上市状态**：未开售（查证 2026-10-29）。FAQ 写 "Kickstarter, end of 2026."；当前为意向金预约，页面写 "Reservation fee opens soon."；意向金条款 2.1 写 "It is not an order or a purchase contract."（[意向金条款 Version 2026-10-15b](https://sipeed.com/maixstation/terms.html)）
- **发布时间**：2026-10（2026-10 开启预约，拟 2026 年底众筹）
- **官网/渠道**：产品页 <https://sipeed.com/maixstation/>；意向金条款 <https://sipeed.com/maixstation/terms.html>；芯片 [爱芯元智 AX8860P 产品页](https://www.axera-tech.com/zh-hans/product/3295.html)
- **形态**：口袋尺寸本地大模型主机，110 × 110 × 30 mm（363 cm³）；典型负载 40 W，USB-C PD 供电，页面写 "Any 65W bank."；接口含供电 USB-C、USB 3.0、10G SFP+、模式拨杆和屏幕，USB-C 从机模式插笔记本免驱（"Device mode. No drivers."），10G 模式作局域网模型服务器；两台可经 "MCIO 8i · PCIe 5.0 ×8" 直连级联，另有 MaixStation Pro（512GB）与四芯 PCIe 算力卡 MaixBlade（[产品页](https://sipeed.com/maixstation/)）
- **定价**：
  - 首发价：待核实（Kickstarter 未上线；页面 32GB 写 "$1,xxx"、128GB 写 "from $3,xxx"，未给具体数）· 查证 2026-10-29
  - 现价：—（未开售）
  - MSRP：待核实 · 查证 2026-10-29
  - 意向金：$30 USD（微信/支付宝 ¥200 CNY），众筹上线 48 小时内用同邮箱下单、收货后可返 $100 / 台；上线前可申请退款 · [意向金条款](https://sipeed.com/maixstation/terms.html) · 查证 2026-10-29
- **目标市场**：想在本地跑大模型和 coding / 办公 agent、不想按 token 付费的个人开发者和小团队；页面场景列出 vibe coding、本地视频生成、机器人 VLA、办公 agent、全公司共用模型
- **AI 能力**：
  - AI 功能：出厂预装模型和 Web UI，页面写 "Qwen3.8‑Flash‑Next and a web UI, out of the box."；设备上提供 OpenAI / Anthropic 兼容 API，页面写 "OpenAI and Anthropic compatible. Any agent, any phone browser."，可把 Claude Code、Codex、OpenClaw 指向设备 API；页面列出 n8n、MCP、Hermes Agent 等 agent 生态（[产品页](https://sipeed.com/maixstation/)，查证 2026-10-29）
  - 端侧推理：本地，模型在 MaixStation 上运行。框架：页面写 "vLLM, SGLang, PyTorch, llama.cpp and Ollama, NPU‑accelerated."，FAQ 写 vLLM / SGLang 经 AXDSL 编写算子的定制加速后端运行，可直接跑 Hugging Face 模型。系统：FAQ 写 "Debian 13 with Linux 6.18."。模型：128GB 档跑 Qwen3.8-Flash-Next 125B，32GB 档跑 Qwen3.8-27B，两台 256GB 跑 DeepSeek V4-Flash 284B，Pro 512GB 跑 DeepSeek V4.1-Flash 552B（页面写法）。芯片：爱芯元智 AX8860P，"256 TOPS FP4, 256‑bit LPDDR5X‑8533, 273 GB/s"，位于 78 × 78 mm Maix-V 核心板；爱芯官方写 16 核 Cortex-A55 1.65GHz、6 nm 工艺。内存：32GB / 128GB（Pro 512GB），无 64GB 档（[产品页](https://sipeed.com/maixstation/) · [爱芯 AX8860P 产品页](https://www.axera-tech.com/zh-hans/product/3295.html) · [爱芯 AX8860 发布新闻](https://axera-tech.com/zh-hans/news/3291.html)，查证 2026-10-29）
- **大模型方案**：出厂预装 Qwen3.8-Flash-Next，也可自行部署 Hugging Face 等开源模型（千问为出厂预装模型，非独占绑定）
- **公开数据**：未开售，未见销量或预约人数。性能为厂商自报：页面对比 DGX Spark（FP4、两边关闭 MTP），Qwen3.8-27B prefill 1300 vs 1400–1600 tok/s、decode 13 vs 15–17 tok/s；Qwen3.6-35B-A3B prefill 5600 vs 6300–7700、decode 80 vs 80–88；页面写 "Solid bars are today's conservative measurements. AX8860P is still being tuned"（厂商自报，仍在调优）
- **关键差异化**：① 363 cm³ 口袋机身、40 W、可充电宝供电（厂商称）；② 出厂预装千问模型 + Web UI + OpenAI/Anthropic 兼容 API，开箱即用；③ 多机经 MCIO / PCIe 5.0 直连级联，无需交换机（厂商称）
- **商业模式**：硬件一次性销售，计划经 Kickstarter 众筹首发；订阅说法未见

> 来源：[MaixStation 产品页](https://sipeed.com/maixstation/) · [MaixStation 意向金条款](https://sipeed.com/maixstation/terms.html) · [爱芯元智 AX8860P 产品页](https://www.axera-tech.com/zh-hans/product/3295.html) · [爱芯元智 AX8860 发布新闻](https://axera-tech.com/zh-hans/news/3291.html)（均查证 2026-10-29）

---

### Framework Desktop（Framework Computer）

<p><img src="../../../docs/assets/products/04-agent-hardware--framework-desktop.webp" alt="Framework Desktop" width="380"></p>

- **上市状态**：AI Max 300 系列在售，AI Max PRO 400 系列预订（查证 2026-10-12）。300 系列配置页写 "Ships within 5 business days"，其中 Max 385 - 32GB 显示 "Out of stock"；400 系列配置页标 "Pre-order"，写 "Secure your pre-order with a deposit. Cancel any time before shipment for a full refund."，定金 $100.00，批次写 "Limited Batch 1 Ships December - Sold Out" 和 "Limited Batch 2 Ships Nov"
- **发布时间**：2026-09（AI Max PRO 400 系列 2026-09-30 预售；300 系列 2025-02）
- **官网/渠道**：产品页 <https://frame.work/desktop>；规格页 <https://frame.work/desktop?slug=desktop-diy-amd-aimax300&tab=specs>；AI Max 300 系列 DIY 版配置页 <https://frame.work/products/desktop-diy-amd-aimax300/configuration/new>；AI Max PRO 400 系列 DIY 版配置页 <https://frame.work/products/desktop-diy-amd-aimax400/configuration/new>
- **形态**：4.5L 迷你桌面工作站，96.8 × 205.5 × 226.1 mm，3.1 kg；标准 Mini-ITX 主板、FlexATX 400W 电源、120mm CPU 风扇；2 个 M.2 2280 插槽；后置 HDMI 2.1、2 × DP 2.1、2 × USB4、5G 网口、2 × USB-A，前置 2 个可换接口的扩展卡槽；Wi-Fi 7；有 DIY 版（自备系统，可装 Linux 或 Windows）和预装 Fedora 的整机版（[产品页](https://frame.work/desktop) · [规格页](https://frame.work/desktop?slug=desktop-diy-amd-aimax300&tab=specs)）
- **定价**：
  - 首发价：待核实（查证 2026-10-12）
  - 现价：官网售价 $1,269.00 USD 起（DIY 版 AI Max 300 系列，Max 385 - 32GB）（该配置当前缺货）；AI Max PRO 400 系列 $6,799.00 USD 起（DIY 版，Max+ PRO 495 - 192GB，预订）；价格不含税费 · [300 系列配置页](https://frame.work/products/desktop-diy-amd-aimax300/configuration/new) · [400 系列配置页](https://frame.work/products/desktop-diy-amd-aimax400/configuration/new) · 查证 2026-10-12
  - MSRP：待核实（查证 2026-10-12）
- **目标市场**：想在自有硬件上跑大模型的开发者和工作站用户，也面向游戏和创作；产品页写 "Run large AI models on hardware you own."
- **AI 能力**：
  - AI 功能：本地运行开源大模型和 agent，产品页写 "Up to 16 high-performance Zen 5 CPU cores means your OpenClaw or Hermes Agent can power through application and tool-calling too."；可通过 USB4 或 PCIe 网卡多机组集群跑更大的模型（[产品页](https://frame.work/desktop)，查证 2026-10-12）
  - 端侧推理：本地，模型在 Framework Desktop 上运行。产品页写 "Run large AI models on hardware you own."，并写 "Run 300B-class models at 4-bit quantization with headroom to spare for extra context length."。模型：产品页 "Recommended model (as of Sept 2026)" 表列出 Max 385 - 32GB 跑 Qwen3.8-27B（UD-Q4_K_XL，占用 17.6GB）、Max+ 395 - 64GB 跑 Qwen3.5-122B-A10B（Q3_K_S，52.5GB）、Max+ 395 - 128GB 跑 DeepSeek V4 Flash 0731（UD-IQ2_XXS，90.9GB）、Max+ PRO 495 - 192GB 跑 DeepSeek V4.1 Flash Q2（163GB）。芯片：AMD Ryzen AI Max 385（8 核，Radeon 8050S，32 CU）、Ryzen AI Max+ 395（16 核，Radeon 8060S，40 CU）、Ryzen AI Max+ PRO 495（16 核，40 CU）；NPU 算力 300 系列 "Up to 50 TOPS"，400 系列 "Up to 55 TOPS"，GPU 算力未公开。内存：32GB / 64GB / 128GB / 192GB 板载 LPDDR5x（不可升级），256-bit 位宽，PRO 495 为 LPDDR5x-8533（[产品页](https://frame.work/desktop) · [规格页](https://frame.work/desktop?slug=desktop-diy-amd-aimax300&tab=specs)，查证 2026-10-12）
- **大模型方案**：本地运行开源模型，产品页推荐表按内存给出 Qwen 和 DeepSeek 等模型，由用户自选和部署，官网未写默认模型（非千问默认绑定）
- **公开数据**：未见公开销量
- **关键差异化**：① 4.5L 机身最高 192GB 板载内存，官方称可跑 300B 级 4-bit 模型；② 标准 Mini-ITX 主板、FlexATX 电源和 120mm 风扇，可拆出主板自行组装；③ 支持多机集群，产品页写 "USB4 offers a simple and convenient path for enabling pipeline parallelism or multi-agent clusters."（厂商称）
- **商业模式**：硬件一次性销售（官网直销，DIY 版和整机版），另售存储、系统授权、扩展卡和延保等选配

> 来源：[Framework Desktop 产品页](https://frame.work/desktop) · [规格页](https://frame.work/desktop?slug=desktop-diy-amd-aimax300&tab=specs) · [AI Max 300 系列配置页](https://frame.work/products/desktop-diy-amd-aimax300/configuration/new) · [AI Max PRO 400 系列配置页](https://frame.work/products/desktop-diy-amd-aimax400/configuration/new)（均查证 2026-10-12）

---

### 绿联 MasterAgent MA100（绿联 UGREEN）〔预订·未发货〕

<p><img src="../../../docs/assets/products/04-agent-hardware--masteragent-ma100.webp" alt="绿联 MasterAgent MA100" width="300"></p>

- **上市状态**：预订中（2026-09-01 全球发布、2026-09-04 开启早鸟定金预订；官方页写明 Kickstarter 众筹定于 2027-04-13 启动，MA100 预计 2027 年 8 月下旬起发货；查证 2026-12-19）
- **发布时间**：2026-09（2026-09-01 全球发布 / IFA 2026 亮相）
- **官网/渠道**：<https://ai.ugreen.com/pages/ugreen-homeagent-crowdfunding>；[发布博客](https://ai.ugreen.com/blogs/news/ugreen-smart-living-launch-event-homeagent)；绿联中国官网 <https://www.lulian.cn>
- **形态**：桌面旗舰级本地 AI 智能体工作站与多盘位 NAS 融合形态；支持最高 128TB 扩展存储（媒体与规格表列 4 × SATA + 2 × M.2 PCIe Gen3×4 扩展位 + 256GB NVMe 系统盘）、10GbE 网口、4 × 1GbE PoE 网口与 HDMI 2.1；内置 Uliya 本地 AI 助手，联动绿联 SynCare 摄像头、智能音箱与电子纸相框，并通过 Matter / Zigbee / Thread / ONVIF 等协议接入第三方智能家居设备
- **定价**：
  - 众筹价：**$9,999 USD**（Kickstarter 超级早鸟价，需支付 $200 定金锁定 Secret Reward Link，众筹结束前定金可退）· [官方预订页](https://ai.ugreen.com/pages/ugreen-homeagent-crowdfunding) · 查证 2026-12-19
  - MSRP：**$19,999 USD** · [官方预订页](https://ai.ugreen.com/pages/ugreen-homeagent-crowdfunding) · 查证 2026-12-19
  - 现价：—（众筹预订阶段；国内正式零售价待官方公布）
- **目标市场**：极客家庭、AI 开发者、个人工作室与追求“全屋本地智能体 + 大参数本地大模型 + 私有云存储”一体化的重度算力用户
- **AI 能力**：
  - AI 功能：面向本地优先（Local-First）与断网可用场景，支持全屋设备自然语言编排、多路安防视频本地人脸/包裹/跨摄像头轨迹追踪、事件 AI 摘要与关键词视频检索，以及高并发本地大模型推理、多模态内容生成与开发者扩展包部署
  - 端侧推理：本地。核心搭载 **NVIDIA Jetson Thor T5000**（Blackwell 架构）边缘 AI 平台，官网标注峰值 AI 算力 **2,070 TFLOPS（FP4 稀疏）/ 1,035 TFLOPS（FP4 稠密 / FP8 稀疏）/ 517 TFLOPS（FP8 稠密 / FP16 稀疏）**，配备 **128GB LPDDR5X 统一内存**；媒体评测及发布资料称可在本地运行 Qwen3.5-122B 等百亿至千亿级开源模型与多 Agent 工作流
- **大模型方案**：本地部署开源大模型（支持 Qwen 系列等大参数模型）+ 绿联自研 Uliya 智能体交互与 SkillHub 生态（非单一云模型绑定）
- **公开数据**：2026-09-01 于绿联 Smart Living 全球发布会（IFA 2026 同期）作为旗舰压轴发布；官网提供 2 年有限质保并承诺覆盖 Kickstarter 支持者关税
- **关键差异化**：① 全球首批将 NVIDIA Jetson Thor T5000（2,070 TFLOPS FP4 + 128GB 内存）装入多盘位桌面 NAS / Agent 中枢形态的商业整机；② 打通“128TB 私有存储 + PoE 安防 NVR + Matter 全屋中枢 + 百亿参数本地大模型”四合一架构；③ 零强制云订阅费，所有家庭影像、安防视频与个人数据留存局域网内
- **商业模式**：硬件销售（海外 Kickstarter 定金预订 + 零售；周边 SynCare 摄像头、智能相框与音箱作为独立选配附件）

> 来源：[UGREEN HomeAgent / MasterAgent 官方预订页](https://ai.ugreen.com/pages/ugreen-homeagent-crowdfunding) · [UGREEN Smart Living 发布博客](https://ai.ugreen.com/blogs/news/ugreen-smart-living-launch-event-homeagent) · 媒体与 IFA 2026 公开产品资料（查证 2026-12-19）

---

### 绿联 HomeAgent HA100 / HA100 Pro（绿联 UGREEN）〔预订·未发货〕

<p><img src="../../../docs/assets/products/04-agent-hardware--homeagent-ha100-ha100-pro.webp" alt="绿联 HomeAgent HA100 / HA100 Pro" width="300"></p>

- **上市状态**：预订中（2026-09-01 全球发布、2026-09-04 开启早鸟定金预订；官方页写明 Kickstarter 众筹定于 2027-04-13 启动，HA100 预计 2027 年 6 月下旬起发货，HA100 Pro 预计 2027 年 8 月下旬起发货；查证 2026-12-19）
- **发布时间**：2026-09（2026-09-01 全球发布 / IFA 2026 亮相）
- **官网/渠道**：<https://ai.ugreen.com/pages/ugreen-homeagent-crowdfunding>；[HomeAgent 介绍页](https://ai.ugreen.com/pages/what-is-ugreen-homeagent)；[发布博客](https://ai.ugreen.com/blogs/news/ugreen-smart-living-launch-event-homeagent)
- **形态**：面向家庭的本地 AIoT 智能体中枢与多盘位 NAS（2+1 独立存储分区，个人文件与安防录像物理隔离，最高支持 96TB 存储）；内置专用于 AI 模型的 M.2 NVMe SSD 插槽；支持 Matter、Zigbee、Thread、Wi-Fi、Bluetooth 与 ONVIF/RTSP 协议，可本地统一接入绿联 SynCare 摄像头、Uliya 智能音箱及主流第三方智能家居设备（Hue / Aqara / SwitchBot 等）
  - **HA100**：瑞芯微 RK3588（6 TOPS NPU）+ 20 TOPS 内置 AI 加速模块（合计 **26 TOPS**），16GB LPDDR5 内存 + 64GB eMMC，3 × SATA + 1 × M.2，2.5GbE + PoE 接口
  - **HA100 Pro**：此芯 CIX P1 CP8180（45 TOPS 处理器）+ 160 TOPS 内置 AI 加速模块（合计 **205 TOPS**），32GB LPDDR5 内存 + 128GB NVMe 系统盘，3 × SATA + 1 × M.2 PCIe Gen4×4，10GbE + 4 × PoE 接口
- **定价**：
  - 众筹价：**$799 USD**（HA100）/ **$2,699 USD**（HA100 Pro）（Kickstarter 超级早鸟价，需支付 $50 定金锁价，众筹结束前可退）· [UGREEN AIoT 预订页](https://ai.ugreen.com/pages/ugreen-homeagent-crowdfunding) · 查证 2026-12-19
  - MSRP：**$1,599 USD**（HA100）/ **$5,399 USD**（HA100 Pro）· [UGREEN AIoT 预订页](https://ai.ugreen.com/pages/ugreen-homeagent-crowdfunding) · 查证 2026-12-19
  - 现价：—（众筹预订阶段；国内零售价待官方公布）
- **目标市场**：重视家庭安防隐私、反感摄像头云端月费，并希望用一台本地中枢统筹全屋设备、家庭相册与日常自动化的智能家居家庭用户
- **AI 能力**：
  - AI 功能：① **Uliya 本地语音助手**：自然语言控制全屋设备、查询居家状态与编排复杂情景模式（离家/睡眠/聚会），外网断开时核心自动化仍可用；② **本地视觉安防分析**：支持陌生人脸识别、包裹投递/取走记录、婴儿哭声告警、电子围栏、跨摄像头人物轨迹追踪、AI 事件摘要与关键词搜录像；③ **家庭数据自动归档**：手机/电脑自动备份、宝宝成长相册与本地家庭影音库
  - 端侧推理：本地。HA100 以 **26 TOPS（6T + 20T）** 支撑端侧 4B 级模型与家庭基础安防/控制；HA100 Pro 以 **205 TOPS（45T + 160T）** 支撑多路高清摄像头并发 VLM 分析、跨镜头追踪与更复杂的本地智能体编排
- **大模型方案**：端侧本地小/中参数多模态与语言模型 + Uliya 智能体系统（主打数据不出门、免云端订阅）
- **公开数据**：2026-09-01 与 MasterAgent MA100 同期发布；配套推出 SynCare ID500 Pro / OD600 Pro / OD800 Pro 摄像头（早鸟 $89–$199）、Gallery 墨水屏/LCD 智能相框与 Uliya 智能音箱（早鸟 $69）
- **关键差异化**：① 把传统 NAS 升级为“本地 AIoT Agent 中枢”，以一次硬件买断替代多款摄像头云端月费；② HA100 Pro 采用 45T 处理器 + 160T 加速模块（205 TOPS）的高性价比端侧架构，与同档位家用 NVR 拉开明显算力代差；③ 2+1 物理分区隔离安防录像与家庭文档，并支持 Matter 跨生态本地联动
- **商业模式**：硬件买断销售（海外 Kickstarter 超级早鸟预订 + 配套生态外设加购；主打本地化运行、免云端录像月费）

> 来源：[UGREEN HomeAgent 官方预订页](https://ai.ugreen.com/pages/ugreen-homeagent-crowdfunding) · [What Is UGREEN HomeAgent](https://ai.ugreen.com/pages/what-is-ugreen-homeagent) · [UGREEN Smart Living 发布博客](https://ai.ugreen.com/blogs/news/ugreen-smart-living-launch-event-homeagent)（均查证 2026-12-19）

---

### 铠盒 AIBOX-A1（铠盒智能）

<p><img src="../../../docs/assets/products/04-agent-hardware--aibox-a1.webp" alt="铠盒 AIBOX-A1" width="300"></p>

- **上市状态**：在售（产品页标价 ¥1,199 CNY，查证 2026-09-30）
- **发布时间**：2026-06（2026 年中上市）
- **官网/渠道**：<https://agentaibox.com/products/a1>
- **形态**：桌面常开 Agent 盒（RK3576，约 6 TOPS，4GB/64GB）
- **定价**：
  - 首发价：待核实
  - 现价：¥1,199 CNY · [产品页](https://agentaibox.com/products/a1) · 查证 2026-09-30
  - MSRP：待核实
- **目标市场**：家庭中枢 / 个人助理 / 本地 Agent
- **AI 能力**：本地轻量模型 + 云端通义千问等；宣传预装 OpenClaw
- **大模型方案**：本地 + 云端（含千问等，以产品页为准）
- **公开数据**：待核实
- **关键差异化**：① 低功耗常开；② 开箱即用叙事；③ 隐私本地优先
- **商业模式**：硬件买断（本地模型零 Token 叙事）

> 来源：[agentaibox.com/products/a1](https://agentaibox.com/products/a1)（查证 2026-09-30）

---

### ED-CLAWBOX（上海晶珩电子 / EDATEC）

<p><img src="../../../docs/assets/products/04-agent-hardware--ed-clawbox.webp" alt="ED-CLAWBOX" width="300"></p>

- **上市状态**：待核实（渠道待核实，查证 2026-10-02）；官网订购信息写「常备库存」
- **发布时间**：2026-04（2026-04-28 发布文档与常备现货）
- **官网/渠道**：<https://edatec.cn/zh/clawbox> 官网产品页（列有淘宝「上海晶珩电子企业店」入口）
- **形态**：铝合金 CNC 迷你主机，100×100×19 mm，约 247 g；Raspberry Pi CM5（Broadcom BCM2712，4 核 Cortex-A76 @2.4 GHz），4 GB LPDDR4 + 64 GB Micro SD；标准 HDMI + Micro HDMI、千兆网口、USB 3.0×2、双频 Wi-Fi / 蓝牙 5.0；内置 2 个 0.8 W 喇叭；最大功耗 12 W（官网）
- **定价**：
  - 首发价：待核实（查证 2026-10-02）
  - 现价：待核实（查证 2026-10-02）
  - MSRP：待核实（查证 2026-10-02）
- **目标市场**：开发者，以及想要私有化 OpenClaw 节点的个人和小团队
- **AI 能力**：
  - AI 功能：预装极术社区开源的 JishuShell，可一键部署 OpenClaw AI 智能体；Web 面板集中管理 AI 实例、配置、API Key、Skills 和 MCP 工具；用容器化沙箱把 OpenClaw 和系统环境隔离。实现方式：在设备上运行智能体框架，大模型由用户用自己的 API Key 接入，没有内置模型（[ED-CLAWBOX 官网](https://edatec.cn/zh/clawbox)，查证 2026-10-02）
- **大模型方案**：用户自带 Key、自选模型，官网没有写默认模型（非千问默认绑定）。页面不一致：官网同时写「所有数据本地运行，不上云」和「API Key 独立加密管理」，调用云端模型 API 时数据是否离开设备，页面未写
- **公开数据**：未见公开销量；数据手册、用户手册、网络安全证书均标注 2026-04-28
- **关键差异化**：① 工业级外壳，被动散热，可 7×24 小时运行；② 兼容树莓派生态；③ 提供网络安全测试报告（厂商称）
- **商业模式**：硬件销售

> 来源：[ED-CLAWBOX 官网](https://edatec.cn/zh/clawbox)（查证 2026-10-02）

---

### Tiiny Pocket（Tiiny）

<p><img src="../../../docs/assets/products/04-agent-hardware--tiiny-pocket.webp" alt="Tiiny Pocket" width="300"></p>

- **上市状态**：未开售（查证 2026-10-18）。产品介绍页写 "Tiiny Pocket is launching this November."，并有 "Get a Launch Discount" 入口；原商品页已下线
- **发布时间**：2026-03（2026-03-11 众筹，2026 下半年出货）
- **官网/渠道**：产品介绍页 <https://www.tiiny.ai/pages/tiiny-pocket>；官网 <https://tiiny.ai/>；公司页 <https://www.tiiny.ai/pages/about-us>（"About Tiiny Inc."）
- **形态**：口袋大小的本地大模型主机，连接笔记本或台式机使用（连接方式说明待核实）；300g，Type-C × 3，Wi-Fi 802.11a/b/g/n/ac/ax、蓝牙 5.3，内置数字麦克风和单声道音频输出；TDP 30W，需 65W 适配器；双风扇散热，官方称运行噪音 "under 35 dB"；兼容 Windows 11 及以上、macOS 15 及以上。官方称尺寸 "142 × 80 × 22 mm"（[产品介绍页](https://www.tiiny.ai/pages/tiiny-pocket)）。官方称 "Measuring 142.0mm(L) × 80.0mm(W) × 25.3mm(H)"（[公司页](https://www.tiiny.ai/pages/about-us)）
- **定价**：
  - 首发价：待核实（查证 2026-10-18）
  - 现价：待核实（产品介绍页未标价）· 查证 2026-10-18
  - MSRP：待核实（查证 2026-10-18）
- **目标市场**：想在本地运行大模型和 agent、不想按 token 付费或在意数据隐私的个人用户；产品介绍页写 "Runs 24/7 with 0 token fees"，并写 "Have powerful AI, keep your privacy"
- **AI 能力**：
  - AI 功能：自带 TiinyOS，提供模型商店和 agent 商店，可下载运行模型和 agent（如 Hermes、OpenClaw、n8n、Open WebUI、KiloCode）；支持本地对话、可选联网搜索（介绍页写 "Optionally connect to the web for real-time information retrieval and dynamic fact-checking."）、按目标协调多个 agent 执行任务、连接日常工具（原生 MCP）、每晚总结对话形成记忆（"Every night, Tiiny summarizes your conversations, building a memory that grows with you."），以及设备上的私人知识库 Tiiny Vault；可从 Hugging Face 导入模型，产品介绍页写 "Drop-in replacement for OpenAI, Anthropic, and Ollama APIs."（[产品介绍页](https://www.tiiny.ai/pages/tiiny-pocket)，查证 2026-10-18）
  - 端侧推理：本地，模型在 Tiiny Pocket 设备上运行。产品介绍页写 "Everything runs on-device and under your control."，并写 "100% on-device processing."；联网搜索为可选。模型：官方称 "Tiiny Pocket supports officially adapted models up to the 120B class."，推理框架为自家开源的 PowerInfer；介绍页写模型商店 "currently offers over 50 officially adapted open-source models—including Qwen3.8-27B, Qwen3.6-35B-A3B, GPT-OSS-120B, and Gemma"。芯片：SoC 为 "CPU (arm v9.2) + NPU"，30 INT8 TOPS，另配 dNPU，160 INT8 TOPS，SoC 与 dNPU 厂商型号未公开。内存：80GB LPDDR5X @6400MT/s（SoC 上 32GB、dNPU 上 48GB）；存储 1TB PCIe 4.0 SSD（[产品介绍页](https://www.tiiny.ai/pages/tiiny-pocket)，查证 2026-10-18）
- **大模型方案**：本地运行开源模型，用户在模型商店自选或从 Hugging Face 导入，官网未写默认模型（非千问默认绑定）
- **公开数据**：公司页写 Kickstarter 众筹金额 3,069,202 美元（页面 aria-label 原文 "Kickstarter campaign pledged 3,069,202 US dollars"），支持人数待核实；公司页写其为 "The smallest mini PC certified by Guinness World Records"，称 "this 100B LLM local computing powerhouse is a record-breaking achievement by Tiiny Pocket."；未见公开销量
- **关键差异化**：① 口袋尺寸、80GB 内存，官方称支持最高 120B 级模型；② 30W TDP，官方称能效最高 3 倍，介绍页写 "Let every single watt deliver 3x tokens per second."；③ 数据全部留在设备上，产品介绍页写 "AES-256 full-disk encryption."（厂商称）
- **商业模式**：硬件一次性销售；订阅或月费说法待核实

> 来源：[Tiiny Pocket 产品介绍页](https://www.tiiny.ai/pages/tiiny-pocket) · [Tiiny 官网](https://tiiny.ai/) · [Tiiny 公司页](https://www.tiiny.ai/pages/about-us)（均查证 2026-10-18）

---

### ClawBox（ID Robots Ltd）

<p><img src="../../../docs/assets/products/04-agent-hardware--clawbox.webp" alt="ClawBox" width="240"></p>

- **上市状态**：在售（官网直销，查证 2026-10-08）
- **发布时间**：2026-02（2026-02 发布，2026-03 起发货）
- **官网/渠道**：<https://clawbox.com/> 官网直销，价格页写 "no resellers, no marketplaces, no markup"；价格页 <https://clawbox.com/clawbox-price>；硬件页 <https://clawbox.com/local-ai-hardware>
- **形态**：桌面常开 agent 盒子；NVIDIA Jetson Orin Nano 8GB（1024 核 Ampere GPU），67 TOPS，8 GB LPDDR5 统一内存，512 GB NVMe SSD；典型功耗 15 W，待机 7 W，峰值 25 W（[硬件页](https://clawbox.com/local-ai-hardware)）
- **定价**：
  - 首发价：待核实（查证 2026-10-08）
  - 现价：官网售价 €749.00 EUR（一次性）· [价格页](https://clawbox.com/clawbox-price) · 查证 2026-10-08
  - MSRP：待核实（查证 2026-10-08）
- **目标市场**：想在自有硬件上全天候运行 AI 助手的个人用户；首页写 "Your always-on AI assistant, on hardware you own."，官网另设 ClawBox for Teams 页面
- **AI 能力**：
  - AI 功能：预装 OpenClaw 或 Hermes Agent，首页写 "OpenClaw, or Hermes Agent by Nous Research" 和 "You pick which one at checkout"；用 Telegram、WhatsApp、Discord 或语音下发任务，内置 Chromium 浏览器自动化和定时任务（cron）；Coding Agent 接到一句话任务后在盒子上写代码并提交 commit。官方称 "switching between OpenClaw and Hermes Agent takes one click on the device"。官方又称 "Max runs on DeepSeek V4.1 and adds a one-click switch between OpenClaw and Hermes."。实现方式：agent 框架运行在盒子上，模型可选本地模型或云端（ClawBox AI、GPT、Claude、Gemini），模型名见下一行（[官网首页](https://clawbox.com/) · [价格页](https://clawbox.com/clawbox-price)，查证 2026-10-08）
  - 端侧推理：混合。价格页写 "Local AI works without a subscription, and you can optionally connect cloud providers when you want more power."；硬件页写 "All inference happens on the device. Your queries never touch a server."；ClawBox AI 套餐另提供托管云端模型（Free、Pro 为 DeepSeek V4.1 Flash，Max 为 DeepSeek V4.1）。官方称价格页所列本地模型为 "Llama 3.1 8B, CodeLlama, Whisper"。官方称硬件页所列本地模型为 Llama 3.2 1B (Q4) ~45 tok/s、Gemma 2 2B (Q4) ~26 tok/s、Qwen2.5 3B (Q4) ~23 tok/s、Phi-3 Mini 3.8B (Q4) ~22 tok/s，以及 Whisper Large v3、Kokoro TTS。官方称首页设置界面的 Gemma 4 "runs entirely on the box"，参数量未公开。芯片：NVIDIA Jetson Orin Nano，67 TOPS，8 GB LPDDR5 统一内存（[价格页](https://clawbox.com/clawbox-price) · [硬件页](https://clawbox.com/local-ai-hardware) · [官网首页](https://clawbox.com/)，查证 2026-10-08）
- **大模型方案**：本地模型由 Ollama 管理，硬件页写 "All models managed via Ollama. Pull any model with one command."；云端可接 GPT、Claude、Gemini 或 ClawBox AI（非千问默认绑定）
- **公开数据**：未见公开销量；硬件页写模型速度 "measured on a production unit"
- **关键差异化**：① 同一硬件可运行 OpenClaw 或 Hermes Agent；② 本地模型和云端模型在同一设置界面里选；③ 硬件一次性买断，订阅可选（厂商称）
- **商业模式**：硬件一次性销售 + 可选 ClawBox AI 订阅：Free €0.00 EUR；Pro €9.00 EUR/月或 €89.00 EUR/年；Max €49.00 EUR/月或 €479.00 EUR/年。Coding Agent 需要 ClawBox AI Pro 或 Max 套餐（首页原文 "It needs a ClawBox AI Pro or Max plan."）；Memory Shard、云端语音回复和固定远程地址同样在 Pro / Max 套餐内

> 来源：[ClawBox 官网](https://clawbox.com/) · [ClawBox 价格页](https://clawbox.com/clawbox-price) · [ClawBox 硬件页](https://clawbox.com/local-ai-hardware) · [关于 ClawBox](https://clawbox.com/about)（均查证 2026-10-08）

---

### M5Stack AI Pyramid-Pro 8GB（AX8850）（M5Stack）

<p><img src="../../../docs/assets/products/04-agent-hardware--m5stack-ai-pyramid-pro-8gb.webp" alt="M5Stack AI Pyramid-Pro 8GB（AX8850）" width="300"></p>

- **上市状态**：缺货（官方商品 JSON `available:false`，查证 2026-11-26）。商品页写 Out Of Stock；页面 HTML 仍有 Add to cart 字样，卡片取商品 JSON，不称可购。这是目录新增，不表示今日首发
- **发布时间**：2026-02（2026-02-06 发布）
- **官网/渠道**：<https://shop.m5stack.com/products/ai-pyramid-computing-box-pro-8gb-version-ax8850> 商品页；商品数据 <https://shop.m5stack.com/products/ai-pyramid-computing-box-pro-8gb-version-ax8850.js>；文档 <https://docs.m5stack.com/en/ai_hardware/AI_Pyramid-Pro>
- **形态**：金字塔桌面开发型计算盒。文档称 "pyramid‑shaped" AI PC，面向本地推理。SKU 以商品 JSON 为准：`AI-003-PRO`。页面不一致：文档页写 `SKU:AI-003-Pro`，商品页与商品 JSON 写 `AI-003-PRO`，卡片取商品 JSON。8GB LPDDR4x、32GB eMMC
- **定价**：
  - 首发价：待核实（查证 2026-11-26）
  - 现价：官方标价 $399 USD（price 39900，即 $399.00 USD）· [商品数据](https://shop.m5stack.com/products/ai-pyramid-computing-box-pro-8gb-version-ax8850.js) · 查证 2026-11-26。变体 SKU `AI-003-PRO`，`compare_at_price` 为 null，`available` 为 false。这是官方标价，不是可购报价、成交价或可立即下单承诺。商品页写 Regular price $399.00，同时写 Out Of Stock
  - MSRP：待核实（查证 2026-11-26）。`compare_at_price` 为 null；不把商品页 Regular price 写成 MSRP
- **目标市场**：需要本地视觉、多模态和大语言模型推理的开发与边缘部署；文档把它写成 AI PC 与边缘智能终端
- **AI 能力**：
  - AI 功能：通过 AX8850 NPU／AXCL 在本地做视觉识别、多模态和大语言模型推理。文档原文 "visual recognition, multimodal interaction, and on‑device large language model inference"，并写 "Native AXCL Support: One‑click deployment for CNN, Transformer, CLIP, Whisper, Llama 3.2, Qwen 3, InternVL3 and other models"。这是支持部署清单，不是预装模型清单；具体尺寸、量化版本未公开。官方语音助手、Frigate、Immich 出现在 Application Examples，是部署示例，不等于出厂全装好。另有 HDMI 一进一出与双千兆网口（[官方文档](https://docs.m5stack.com/en/ai_hardware/AI_Pyramid-Pro)，查证 2026-11-26）
  - 端侧推理：本地，模型由用户部署到机上运行。芯片：Axera AX8850，八核 Cortex-A55 @ 1.7 GHz。算力：厂商称 "24 TOPS @ INT8"，不是实测大模型速度。内存：8GB 64-bit LPDDR4x；文档默认分配为 "8GB variant (4GB + 4GB): 4GB allocated to system memory; 4GB reserved for hardware acceleration tasks including NPU compute and video encode/decode"。不能说模型独占全部 8GB。文档写可按教程调整分配。存储：32GB eMMC 5.1。供电：文档写 "This device requires a PD adapter with a minimum output of DC 9V@3A (27W). The unit will not power on with a DC 5V supply." 包装清单原文 "1 × AI Pyramid‑Pro"，未列适配器，不写随附电源（[官方文档](https://docs.m5stack.com/en/ai_hardware/AI_Pyramid-Pro)，查证 2026-11-26）
- **大模型方案**：支持部署 CLIP、Whisper、Llama 3.2、Qwen 3、InternVL3 等，由用户经 AXCL 部署，不是出厂预装名单，也没有默认模型（非千问默认绑定）。具体尺寸与量化版本未公开
- **公开数据**：未见公开销量。商品 JSON 未给出可购库存数量；`available` 为 false
- **关键差异化**：① 开发型推理盒，官方标价与可购状态分开，当前缺货；② 支持部署清单与预装模型分开，默认内存是系统 4GB 加加速 4GB；③ 厂商 24 TOPS INT8 与实测大模型速度分开，包装不含电源
- **商业模式**：硬件销售。当前缺货，官方标价 $399 USD 不是可购报价。首发价与 MSRP 待核实
- **另见**：[公开案例](../../../solutions/by-category/04-agent-hardware/04-cases.md)

> 来源：[AI Pyramid-Pro 商品页](https://shop.m5stack.com/products/ai-pyramid-computing-box-pro-8gb-version-ax8850) · [商品数据](https://shop.m5stack.com/products/ai-pyramid-computing-box-pro-8gb-version-ax8850.js) · [AI Pyramid-Pro 官方文档](https://docs.m5stack.com/en/ai_hardware/AI_Pyramid-Pro)（均查证 2026-11-26）

---

### Olares One（Olares）

<p><img src="../../../docs/assets/products/04-agent-hardware--olares-one.webp" alt="Olares One" width="380"></p>

- **上市状态**：在售（查证 2026-10-11）。官方商店写 "In Stock - Ships within 24 Hours"
- **发布时间**：2025-12（2025-12-09 预售，2026 年全面现货）
- **官网/渠道**：产品页 <https://www.olares.com/one>；官方商店 <https://shop.olares.com/products/olares-one>；Olares OS 开源仓库 <https://github.com/beclab/Olares>；官网页脚署名 "Bytefuture (HK) Limited"
- **形态**：桌面 AI 主机，官方称 "Olares One is a dedicated personal cloud device designed for local AI."；320 × 197 × 55 mm，2.15 kg（含电源 3.1 kg）；Thunderbolt 5、2.5G 网口、USB-A、HDMI 2.1 各 1 个，Wi-Fi 7、蓝牙 5.4；电源 330W；预装开源的 Olares OS，也可换装 Windows。官方称噪音 "Whisper-Quiet at Idle 38.8"、"Quiet at Full Power (GPU 175W + CPU 55W) 43.8 (Max)"（产品页散热段）。官方称 "In lab testing, the device generates 19dB when idle and remains under 39dB under maximum load."（产品页 FAQ）（[产品页](https://www.olares.com/one)）
- **定价**：
  - 首发价：待核实（查证 2026-10-11）
  - 现价：官网售价 $4,999.00 USD · [官方商店](https://shop.olares.com/products/olares-one) · 查证 2026-10-11
  - MSRP：待核实（查证 2026-10-11）
- **目标市场**：想在自己硬件上跑本地 AI、agent 和自托管服务的个人、创作者和小团队；产品页写 "World’s best desktop to run OpenClaw locally"，并以 5 人团队分摊 3 年计算成本
- **AI 能力**：
  - AI 功能：预装 Olares OS，可一键部署 200+ 应用，产品页列出 ComfyUI、ACE-Step、DeerFlow、Hunyuan3D、Dify、Open WebUI 等 AI 应用；可常开运行 OpenClaw 等本地 agent，产品页写 "Run local models, fully sandboxed, always on, entirely yours."；另可做私有云盘、密码库、Steam 串流和 Windows 虚拟机（[产品页](https://www.olares.com/one) · [官方商店](https://shop.olares.com/products/olares-one)，查证 2026-10-11）
  - 端侧推理：本地，模型在 Olares One 上运行。产品页写 "All your AI projects and data are 100% locally processed, powered by Olares OS."；官方商店写 "Build, run, and orchestrate AI agents locally."。模型名与参数量未公开，由用户在应用市场自选。芯片：Intel Core Ultra 9 275HX（24 核，最高 5.4GHz）+ NVIDIA GeForce RTX 5090 Mobile，"AI TOPS 1824"，24GB GDDR7 显存，Max TGP 175 W；内存 96GB DDR5 5600MHz（2×48GB，官方称最高可升级到 128GB）；存储 2TB NVMe SSD（PCIe 4.0）（[产品页](https://www.olares.com/one) · [官方商店](https://shop.olares.com/products/olares-one)，查证 2026-10-11）
- **大模型方案**：本地运行开源模型和应用，用户在 Olares 应用市场自选，官网未写默认模型（非千问默认绑定）
- **公开数据**：产品页写 "See why over 3,900 developers love Olares."；未见公开销量
- **关键差异化**：① RTX 5090 Mobile + 96GB 内存的桌面主机，产品页写 "Olares One utilizes the NVIDIA CUDA stack on x86 architecture."；② 自带开源的 Olares OS，应用沙箱隔离、一键部署；③ 数据留在本机，可通过 Olares ID 远程访问（厂商称）
- **商业模式**：硬件一次性销售，系统免费；产品页写 "Olares OS and all future system updates are completely free."

> 来源：[Olares One 产品页](https://www.olares.com/one) · [Olares One 官方商店](https://shop.olares.com/products/olares-one) · [Olares OS GitHub](https://github.com/beclab/Olares)（均查证 2026-10-11）

---

### NVIDIA DGX Spark（NVIDIA）

<p><img src="../../../docs/assets/products/04-agent-hardware--nvidia-dgx-spark.webp" alt="NVIDIA DGX Spark" width="380"></p>

- **上市状态**：在售（官网及 OEM 伙伴渠道，查证 2026-12-19）
- **发布时间**：2025-10（2025-10-15 首发，2026-10 新增 OEM 64GB 配置）
- **官网/渠道**：<https://www.nvidia.com/en-us/products/workstations/dgx-spark/>；NVIDIA 开发者中心 <https://developer.nvidia.com/>
- **形态**：桌面级个人 AI 超级计算机，150 × 150 × 50.5 mm，约 1.2 kg；240W 外置电源（芯片 TDP 140W）；双 QSFP ConnectX-7（200 Gbps，支持多机互联集群）、10GbE 网口、4 × USB-C、HDMI 2.1a；存储最高 4 TB NVMe 自加密 SSD；预装 DGX OS 与完整 CUDA / NVIDIA AI 软件栈
- **定价**：
  - 首发价：128GB 机型早期公布指导价约 $3,000–$3,999 USD 档，后续受内存供应影响官方上调（查证 2026-12-19）
  - 现价：128GB 官方标价 $6,950 USD；OEM 伙伴另提供 64GB 版本，起售价 $4,999 USD · [NVIDIA DGX Spark](https://www.nvidia.com/en-us/products/workstations/dgx-spark/) · 查证 2026-12-19
  - MSRP：同现价
- **目标市场**：需要在桌面本地推理、微调 70B–200B 级开源大模型与多 Agent 编排的 AI 开发者、研究者与小团队
- **AI 能力**：
  - AI 功能：本地运行、微调与原型验证大型语言模型、视觉多模态模型与本地 Agent 工作流；支持 ConnectX-7 200 Gbps 双机/多机高速互联，扩展更大参数量模型部署（[NVIDIA DGX Spark](https://www.nvidia.com/en-us/products/workstations/dgx-spark/)，查证 2026-12-19）
  - 端侧推理：本地。芯片为 NVIDIA GB10 Grace Blackwell Superchip（20 核 Arm CPU：10×Cortex-X925 + 10×Cortex-A725 + Blackwell GPU 6,144 CUDA 核心与第 5 代 Tensor Core），FP4 稀疏算力最高 1 PFLOPS（1,000 AI TOPS）；128 GB 一致性统一 LPDDR5x 内存（273 GB/s 带宽），支持单机加载最高 200B 级量化模型
- **大模型方案**：完整支持 NVIDIA CUDA、NIM、vLLM、llama.cpp、Ollama 及主流开源权重（Qwen、DeepSeek、Llama 等），不绑定单一云厂商模型（非千问默认绑定）
- **公开数据**：官方已面向开发者与 OEM 伙伴（华硕、戴尔、惠普、联想等）出货；实测推算对比见仓内 [`docs/edge-inference.html`](../../../docs/edge-inference.html)（GB10 平台）
- **关键差异化**：① 单机 128GB 统一内存 + 1 PFLOPS FP4 算力，桌面体积下可承载 200B 级模型与微调；② 标配 200 Gbps ConnectX-7，支持多机横向集群；③ 原生完整 CUDA 生态，无需迁移工具链
- **商业模式**：硬件一次性销售（含 90 天 NVIDIA AI Enterprise - DGX Spark 许可）

> 来源：[NVIDIA DGX Spark 产品页](https://www.nvidia.com/en-us/products/workstations/dgx-spark/) · [NVIDIA Developer](https://developer.nvidia.com/)（查证 2026-12-19）

---

### Ubo Pod（Ubo Technology LLC）

<p><img src="../../../docs/assets/products/04-agent-hardware--ubo-pod.webp" alt="Ubo Pod" width="380"></p>

- **上市状态**：预售（官方商店商品名写 "Ubo Agentic Assistant, Pro 4 and 5 Models (Pre-Order)"，页面写 "Pre-Order either Ubo Pro 4 or Pro 5 We will confirm details via email before shipping."，查证 2026-10-08）。官方称交期 "2-3 weeks after your order"。官方又称 "there is a 4-5 week lead-time before you receive your order."
- **发布时间**：2025-10（2025-10 众筹预售）
- **官网/渠道**：<https://www.getubo.com/> 官网；官方商店 <https://shop.getubo.com/products/ubo-pro-4-and-5>；开源代码 <https://github.com/ubopod/ubo_app>
- **形态**：给 Raspberry Pi 4 / 5 用的桌面 AI 助手外壳 + 扩展套件，商店页写 "This unit ships as a kit WITHOUT Raspberry Pi and you need to assemble."，套件不含 Raspberry Pi，需要自行组装；1.54 英寸 240×240 彩屏、7 键硅胶键盘、双麦克风、立体声扬声器、27 颗 RGB LED 灯环、5MP 摄像头、红外收发、温度和环境光传感器；摄像头物理遮挡帘、麦克风硬件断开开关；130 × 99 × 52 mm，340 g；Ubo Pro 5 支持 NVMe 硬盘或 AI 加速器（[官方商店](https://shop.getubo.com/products/ubo-pro-4-and-5) · [硬件页](https://www.getubo.com/hardware)）
- **定价**：
  - 首发价：待核实（查证 2026-10-08）
  - 现价：Pro 4 官网售价 $159.00 USD（官方常规价 $169.00 USD）；Pro 5 官网售价 $199.00 USD（官方常规价 $209.00 USD）· [官方商店](https://shop.getubo.com/products/ubo-pro-4-and-5) · 查证 2026-10-08
  - MSRP：待核实（查证 2026-10-08）。官方称 "Ubo Pro 4 - $159 ($20 off MSRP)"、"Ubo Pro 5 - $199 ($20 off MSRP)"；官方商店数据里官方常规价只比官网售价高 $10，两处说法对不上
- **目标市场**：开发者和想自托管 AI 助手的 Raspberry Pi 用户；首页写 "Give your Raspberry Pi a polished UX."，首页按钮写 "Developer Edition"
- **AI 能力**：
  - AI 功能：可配置多个分工不同的助手（首页写 "Build a crew of assistants each focusing on specific area of expertise."），用语音或内置图形界面控制设备；语音自然语言调用工具，托管 MCP 工具与网关；一键安装 Hermes、OpenClaw、n8n、Home Assistant、Ollama 等 Docker 应用；视觉 AI 识别二维码、字符、手势或物体；红外万能遥控，可接 Home Assistant 当语音卫星。实现方式：开源 Ubo App 跑在 Raspberry Pi 上，大模型名称未公开（[官网首页](https://www.getubo.com/) · [Ubo App 开源仓库](https://github.com/ubopod/ubo_app)，查证 2026-10-08）
  - 端侧推理：混合。首页写 "Run AI models locally and offline. Privacy by verifiability."；软件页写 "Build voice and vision AI assistants with both cloud and local AI models."；开源仓库写 "To run LLM models locally, we recommend a Raspberry Pi 5 with at least 8GB of RAM."。本地语音引擎：开源仓库写 "VOSK, Moonshine, Piper, KoKoro for local voice"；大模型名称与参数量未公开。芯片：Raspberry Pi 4 或 5（套件不含），NPU 算力与内存未公开（[官网首页](https://www.getubo.com/) · [软件页](https://www.getubo.com/software) · [Ubo App 开源仓库](https://github.com/ubopod/ubo_app)，查证 2026-10-08）
- **大模型方案**：本地和云端模型都可接，官网未写默认模型（非千问默认绑定）；Ollama 作为可一键安装的应用列在开源仓库里
- **公开数据**：未见公开销量
- **关键差异化**：① 硬件、软件、机械设计全部开源（首页写 "All designs including mechanical, software, and electrical are open source with complete documentation."）；② 摄像头遮挡帘和麦克风硬件断开开关；③ 红外万能遥控和可插拔传感器扩展（厂商称）
- **商业模式**：硬件套件销售；商店页另列选购配件：MicroSD 升级、NVMe 硬盘（仅 Pro 5）、红外遥控器、AI 加速器用 A/E-key 转接板（仅 Pro 5）

> 来源：[Ubo 官网](https://www.getubo.com/) · [Ubo 官方商店](https://shop.getubo.com/products/ubo-pro-4-and-5) · [硬件页](https://www.getubo.com/hardware) · [软件页](https://www.getubo.com/software) · [Ubo App 开源仓库](https://github.com/ubopod/ubo_app)（均查证 2026-10-08）

---

### 极空间 Z425 AI NAS（极空间）

<p><img src="../../../docs/assets/products/04-agent-hardware--z425-ai-nas.webp" alt="极空间 Z425 AI NAS" width="380"></p>

- **上市状态**：在售（2025-10 发布，国内官方商城及京东旗舰店在售，查证 2026-12-19）
- **发布时间**：2025-10（2025-10 发布上市）
- **官网/渠道**：<https://www.zspace.cn/>；极空间京东 / 天猫官方旗舰店
- **形态**：桌面旗舰级 AI NAS 私有云算力终端，搭载 Intel Core Ultra 5 225H 处理器（集成强 NPU 算力）、多盘位大容量存储、万兆高速网口与专属 UPS 断电保护；面向家庭与小团队 7×24h 私有化数据存储与本地 AI 处理
- **定价**：
  - 首发价：¥7,999 CNY（旗舰版 Z425；同系主流 AI NAS 如 Z4Pro+ / Z2Ultra 约 ¥1,899–¥2,799 CNY）· 2025-10 · 查证 2026-12-19
  - 现价：¥7,999 CNY · 中国大陆 · [极空间官网](https://www.zspace.cn/) · 查证 2026-12-19
  - MSRP：¥7,999 CNY
- **目标市场**：拥有海量本地照片、视频与文档资产，希望在私有云端直接完成本地 AI 检索、文档总结与离线智能体处理的家庭与中小企业团队
- **AI 能力**：
  - AI 功能：内置极空间本地 AI 引擎，支持自然语言搜相册/视频画面、以图搜图、老照片修复、本地文档智能摘要与知识库检索，并支持在 NAS 内直接部署本地大模型与离线智能体应用
  - 端侧推理：本地。依托 Core Ultra NPU / CPU 算力在私有云端离线处理敏感照片、文档与个人知识库，数据不出家庭/企业内网
- **大模型方案**：支持本地内置视觉/语义小模型与 Docker 部署开源大模型（非单一云模型绑定）
- **公开数据**：国内消费级私有云转向「AI NAS（数据 + 本地算力合一）」路线的代表旗舰
- **关键差异化**：① 把本地算力直接建在用户全量数据（TB 级照片/文档/影音）旁边，解决个人 Agent「上下文在哪」的根本问题；② 7×24h 低功耗运行 + 万兆网口 + UPS 保障可靠性；③ 开箱即用，远低于自建服务器门槛
- **商业模式**：硬件销售（无强制月费）

> 来源：[极空间官网](https://www.zspace.cn/) · 2025-10 发布公开资料（查证 2026-12-19）

---

### NVIDIA Jetson AGX Thor 开发者套件（NVIDIA）

<p><img src="../../../docs/assets/products/04-agent-hardware--nvidia-jetson-agx-thor.webp" alt="NVIDIA Jetson AGX Thor 开发者套件" width="380"></p>

- **上市状态**：在售（2025-08 正式全面上市并向全球开售，查证 2026-12-19）
- **发布时间**：2025-08（2025-08 全球开售）
- **官网/渠道**：<https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-thor/>；NVIDIA 开发者中心 <https://developer.nvidia.com/>
- **形态**：面向物理 AI、人形机器人与高端边缘多模态 Agent 的旗舰级嵌入式 AI 计算盒 / 开发者套件；搭载 Blackwell 架构 GPU 与新一代 Arm CPU、大带宽统一内存、多路高速相机与以太网传感器接口（量产级模组为 Jetson T5000）
- **定价**：
  - 首发价：开发者套件 $3,499 USD 起（量产模组 T5000 千片起订 $2,999 USD/片）· 2025-08 · 查证 2026-12-19
  - 现价：$3,499 USD 起 · 全球 · [NVIDIA Jetson Thor](https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-thor/) · 查证 2026-12-19
  - MSRP：$3,499 USD
- **目标市场**：人形机器人本体厂、自主移动机器人（AMR）、工业边缘视觉多 Agent 系统与高校/企业物理 AI 研发团队
- **AI 能力**：
  - AI 功能：在单块低功耗边缘计算平台上实时并发运行视觉-语言-动作（VLA）模型、多路高频视觉感知、大语言模型推理与实时运动控制栈
  - 端侧推理：本地。采用 NVIDIA Blackwell 架构 GPU + Transformer Engine，面向 FP4/FP8 生成式与物理 AI 推理大幅跃升，并完整兼容 NVIDIA Isaac、GR00T 与 Metropolis 软件栈
- **大模型方案**：支持任意开源 LLM / VLM / VLA 权重与 NVIDIA GR00T / TensorRT-LLM / vLLM 生态（非千问默认绑定）
- **公开数据**：继 Jetson AGX Orin 之后的新一代行业旗舰边缘算力底座，已被多家头部人形机器人厂商采用
- **关键差异化**：① 专为多模态 VLA 与物理世界低延迟实时推理设计的 Blackwell 边缘计算平台；② 与量产 T5000 模组软硬同源，便于原型直通量产；③ 与 $249 的 Jetson Orin Nano Super、$6,950 的 DGX Spark 构成完整算力梯队
- **商业模式**：开发套件与量产模组硬件销售

> 来源：[NVIDIA Jetson Thor 官网](https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-thor/)（查证 2026-12-19）

---

### 零刻 GTR9 Pro AI Max+ 395（零刻 / Beelink）

<p><img src="../../../docs/assets/products/04-agent-hardware--gtr9-pro-ai-max-395.webp" alt="零刻 GTR9 Pro AI Max+ 395" width="300"></p>

- **上市状态**：在售（2025-05 官宣，2025-08 正式上架电商平台开售，查证 2026-12-19）
- **发布时间**：2025-08（2025-05 官宣，2025-08 正式开售）
- **官网/渠道**：<https://www.bee-link.com/>；零刻京东 / 天猫官方旗舰店
- **形态**：桌面高性能本地 AI 迷你工作站，搭载 AMD Ryzen AI Max+ 395（Strix Halo，16 核 Zen 5 + Radeon 8060S 40 CU），支持 140W 持续性能释放、128GB 统一 LPDDR5x 内存 + 2TB SSD，并集成 B1 AI 拾音降噪芯片与内置扬声器支持语音交互
- **定价**：
  - 首发价：128GB + 2TB 配置 ¥12,999 CNY（后续亦推出更高容量/495 192GB 进阶版本）· 2025-08 · 查证 2026-12-19
  - 现价：¥12,999 CNY 起 · 中国大陆 · [零刻官网](https://www.bee-link.com/) · 查证 2026-12-19
  - MSRP：¥12,999 CNY 起
- **目标市场**：希望以消费级迷你主机价格在桌面全离线流畅部署 70B–120B 级量化开源大模型与本地 Agent 的开发者与小团队
- **AI 能力**：
  - AI 功能：可本地部署 Ollama、LM Studio、llama.cpp、OpenClaw 等框架，依托超大统一内存一次性加载大参数开源模型与长上下文，同时内置 AI 语音拾音降噪便于桌面语音 Agent 交互
  - 端侧推理：本地。AMD Ryzen AI Max+ 395 统一内存架构支持为 GPU 划拨大比例显存，搭配 140W 静音散热方案持续满载运行
- **大模型方案**：开放兼容任意开源大模型（Qwen、DeepSeek、Llama 等），不绑定云厂商
- **公开数据**：国内首批把 128GB Strix Halo AI 迷你工作站打入 ¥12,999 档的代表机型
- **关键差异化**：① ¥12,999 实现 128GB 大统一内存，性价比直逼多卡主机；② 140W 性能释放兼顾静音与持续推理；③ 内置 AI 拾音芯片天然适配桌面语音 Agent
- **商业模式**：硬件一次性销售

> 来源：[零刻官网](https://www.bee-link.com/) · 2025-08 上市公开资料（查证 2026-12-19）

---

### 极摩客 GMKtec EVO-X2（极摩客 / GMKtec）

<p><img src="../../../docs/assets/products/04-agent-hardware--gmktec-evo-x2.webp" alt="极摩客 GMKtec EVO-X2" width="300"></p>

- **上市状态**：在售（2025-03 亮相，2025-04-07 正式开启预售并全球开售，查证 2026-12-19）
- **发布时间**：2025-04（2025-03 亮相，2025-04-07 正式预售开售）
- **官网/渠道**：<https://www.gmktec.com/>；极摩客京东 / 天猫及海外官方商城
- **形态**：桌面级 Strix Halo 旗舰 AI 迷你主机，搭载 AMD Ryzen AI Max+ 395 处理器（16 核 Zen 5 + Radeon 8060S + 50 TOPS NPU），标配 128GB LPDDR5x 统一内存 + 2TB NVMe SSD，紧凑机身配备双涡轮散热与丰富高速接口
- **定价**：
  - 首发价：128GB + 2TB 首销版 ¥14,999 CNY（海外标价约 $2,067–$2,199 USD）· 2025-04-07 · 查证 2026-12-19
  - 现价：¥14,999 CNY（海外约 $2,199 USD）· 全球 · [GMKtec 官网](https://www.gmktec.com/) · 查证 2026-12-19
  - MSRP：同现价
- **目标市场**：本地运行 70B–120B 级大模型、本地 AI 编程助手与个人多 Agent 工作流的极客与开发团队
- **AI 能力**：
  - AI 功能：依托 128GB 统一内存（可分配高达 96GB+ 给核显）在桌面全离线流畅运行 Qwen、DeepSeek 等大尺寸开源模型及本地 Agent / 图像生成工作流
  - 端侧推理：本地。全球首批零售落地的 AMD Strix Halo（AI Max+ 395）整机，提供三档 TDP 性能模式切换
- **大模型方案**：开放运行任意本地开源模型（llama.cpp / Ollama / ROCm / Vulkan 等），不绑定云服务
- **公开数据**：全球最早上市出货的 Strix Halo 128GB AI 迷你主机标杆（苏姿丰签名亮相机型）
- **关键差异化**：① 全球首发级 128GB Strix Halo 桌面量产整机；② 对比传统独立显存工作站，以迷你体积实现百 GB 级本地大模型容量；③ 海内外同步现货渠道成熟
- **商业模式**：硬件一次性销售

> 来源：[GMKtec 官网](https://www.gmktec.com/) · 2025-04 上市公开资料（查证 2026-12-19）

---

### Jetson Orin Nano Super Developer Kit（NVIDIA）

<p><img src="../../../docs/assets/products/04-agent-hardware--jetson-orin-nano-super-developer-kit.webp" alt="Jetson Orin Nano Super Developer Kit" width="380"></p>

- **上市状态**：在售，经授权分销商销售（查证 2026-10-12）。产品页写 "Purchase from one of our partners."，并写 "It can be purchased through NVIDIA authorized distributors worldwide."；官方博客 2024-12-17 发布时写 "Available today"
- **发布时间**：2024-12（2024-12-17 正式发布）
- **官网/渠道**：产品页 <https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/nano-super-developer-kit/>（"Where to Buy" 列出合作伙伴）；Jetson FAQ <https://developer.nvidia.com/embedded/faq>；官方博客 <https://blogs.nvidia.com/blog/jetson-generative-ai-supercomputer/>；NVIDIA 技术博客 <https://developer.nvidia.com/blog/nvidia-jetson-orin-nano-developer-kit-gets-a-super-boost/>
- **形态**：边缘 AI 开发套件，由 Jetson Orin Nano 8GB 模组和参考载板组成，官方博客写 "The developer kit consists of a Jetson Orin Nano 8GB system-on-module (SoM) and a reference carrier board, providing an ideal platform for prototyping edge AI applications."；支持 SD 卡和外接 NVMe，最多 4 路摄像头；功耗 7W–25W。FAQ 写 "The Jetson Orin Nano Super has no physical hardware and package differences compared to the Jetson Orin Nano Developer Kit."，性能提升来自软件更新（[产品页](https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/nano-super-developer-kit/) · [官方博客](https://blogs.nvidia.com/blog/jetson-generative-ai-supercomputer/) · [Jetson FAQ](https://developer.nvidia.com/embedded/faq)）
- **定价**：
  - 首发价：$249.00 USD，官方博客 2024-12-17 写 "And the price is now $249, down from $499." · [官方博客](https://blogs.nvidia.com/blog/jetson-generative-ai-supercomputer/) · 查证 2026-10-12
  - 现价：待核实。NVIDIA 官网不直接销售，产品页只列合作伙伴 · [产品页](https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/nano-super-developer-kit/) · 查证 2026-10-12
  - MSRP：$399.00 USD，Jetson FAQ 价格表前写 "Here is a summary of volume suggested pricing at 1KU+."，表中 "MSRP (USD)" 一栏写 Jetson Orin Nano Super Developer Kit "$399" · [Jetson FAQ](https://developer.nvidia.com/embedded/faq) · 查证 2026-10-12
- **目标市场**：学习和开发生成式 AI、机器人和计算机视觉的开发者、学生和创客；产品页写 "Ideal for students, educators, and researchers"
- **AI 能力**：
  - AI 功能：开发平台，不带现成的 agent 应用，需开发者自行搭建；官方博客写 "Whether creating LLM chatbots based on retrieval-augmented generation, building a visual AI agent, or deploying AI-based robots, the Jetson Orin Nano Super is an ideal solution to fetch."；可运行 NVIDIA Isaac、Metropolis、Holoscan 等软件（[官方博客](https://blogs.nvidia.com/blog/jetson-generative-ai-supercomputer/)，查证 2026-10-12）
  - 端侧推理：本地，模型在开发套件上运行。产品页写 "The NVIDIA Jetson Orin Nano™ Super Developer Kit is a compact, yet powerful computer that redefines generative AI for small edge devices."，并写 "Bring generative AI to the edge with NVIDIA Jetson™."。模型：产品页只写 "like vision transformers, large language models, vision-language models, and more"；NVIDIA 技术博客写 "This compact yet powerful system can effortlessly handle a wide range of LLMs, VLMs, and Vision Transformers (ViTs), from smaller models to those with up to 8B parameters, such as the Llama-3.1-8B model."，其 Orin Nano Super 基准表列出 Llama 3.1 8B、Llama 3.2 3B、Qwen2.5 7B、Gemma 2 2B、Gemma 2 9B、Phi 3.5 3B、SmolLM2（参数量未公开）（LLM，INT4），以及 VILA 1.5 3B / 8B、LLAVA 1.6 7B、Qwen2 VL 2B、InternVL2.5 4B、PaliGemma2 3B、SmolVLM 2B（VLM）。算力：官方称 "67 INT8 TOPS"（产品页）。官方称 "67 Sparse TOPs"（NVIDIA 技术博客）。GPU 为 NVIDIA Ampere 架构 GPU（1024 CUDA 核心、32 Tensor 核心），6 核 Arm Cortex-A78AE CPU。内存：8GB 128-bit LPDDR5，102 GB/s（[产品页](https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/nano-super-developer-kit/) · [NVIDIA 技术博客](https://developer.nvidia.com/blog/nvidia-jetson-orin-nano-developer-kit-gets-a-super-boost/)，查证 2026-10-12）
- **大模型方案**：由开发者自选开源模型部署，NVIDIA 技术博客写 "Jetson supports the same ML frameworks and optimized inferencing infrastructure as other platforms, such as HuggingFace Transformers, Ollama, llama.cpp, vLLM, MLC, NVIDIA TensorRT-LLM, and more."，官网未写默认模型（非千问默认绑定）
- **公开数据**：未见公开销量
- **关键差异化**：① NVIDIA 称其为 "The most affordable generative AI supercomputer."；② 软件升级把算力从 40 提到 67 TOPS、内存带宽提到 102 GB/s，旧款 Orin Nano 开发套件也能升级（厂商称）；③ 与其他 Jetson 共用 JetPack / CUDA 软件栈
- **商业模式**：硬件经授权分销商销售

> 来源：[Jetson Orin Nano Super Developer Kit 产品页](https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-orin/nano-super-developer-kit/) · [Jetson FAQ](https://developer.nvidia.com/embedded/faq) · [NVIDIA 官方博客（2024-12-17）](https://blogs.nvidia.com/blog/jetson-generative-ai-supercomputer/) · [NVIDIA 技术博客（2024-12-17）](https://developer.nvidia.com/blog/nvidia-jetson-orin-nano-developer-kit-gets-a-super-boost/)（均查证 2026-10-12）

---

## 历史归档与迁移说明

- **视觉中枢与监看设备**：`SwitchBot AI Hub`、`SenseCAP Watcher W1-A` 按形态迁入 [`01-ipc.md`](./01-ipc.md)（家庭本地视觉中枢与桌面 AI 视觉监看）。
- **蓝牙语音记录戒指**：`Sandbar Stream`、`Pebble Index 01` 按形态迁入 [`07-recorder.md`](./07-recorder.md)（随身语音记忆硬件）。
- **开源智能家居语音前端**：`Home Assistant Voice Preview Edition`（ESP32-S3 无本地大模型算力）迁入 [`../../diy-hardware/README.md`](../../diy-hardware/README.md)。
- **早期纯云端独立随身硬件复盘**：`Rabbit R1`（与 `Humane AI Pin`、`Limitless Pendant` 并列对照）迁入 [`../archive/README.md`](../archive/README.md)。
- **B 端商用展厅大屏**：`EXCITAI 数字人一体机` 已移出个人本地算力硬件目录。

## 卡片格式

字段与顺序见[商业产品卡模板](../../../internal/contribution-reference.md#product)。

## 贡献指引

详见根目录 [`CONTRIBUTING.md`](../../../CONTRIBUTING.md)。
