# 贡献格式速查

[回到一页贡献指南](../CONTRIBUTING.md) · [商业产品](#product) · [品类案例](#case) · [模型与成本](#solution) · [开源项目](#open-source) · [品类归属](#category) · [网页文章](#articles) · [提交](#submit)

只查本次改动涉及的部分。正文里的依据、适用条件和反例比填满字段更重要。产品、项目和仓库测试各自能证明什么，见[判断规则](./PROJECT_POSITIONING.md#判断规则)。

<a id="product"></a>

## 商业产品

在[产品库](../awesome/commercial-products/)选一个主品类。收录有明确 AI 功能、已公开销售或众筹达成的产品。概念发布先放在待补清单。完整卡只写一次，其他品类用一行「另见」链接，不重复价格和规格。

按下面顺序复制。除标注选填的两项外，模板中的字段都保留，包括首发价、现价和 MSRP。相同可写「同现价」，查不到写「待核实」，厂商明确说以后公布才写「待定」。另有订阅、预售、促销、渠道或历史价时单列。

```markdown
### 产品名（品牌 / 公司）

- **上市状态**：状态（依据、查证 YYYY-MM-DD）
- **官网/渠道**：<URL>
- **形态**：
- **定价**：
  - 首发价：金额 ISO 代码 · 地区 · [来源](URL) · 查证 YYYY-MM-DD
  - 现价：金额 ISO 代码 · 地区 · [来源](URL) · 查证 YYYY-MM-DD
  - MSRP：金额 ISO 代码 · 地区 · [来源](URL) · 查证 YYYY-MM-DD
- **目标市场**：
- **AI 能力**：
  - AI 功能：完成的任务、实现方式、[依据](URL)及查证日期
- **大模型方案**：
- **公开数据**：
- **关键差异化**：
- **商业模式**：
- **风险事件**：（选填）
- **另见**：（选填）

> 来源：[标题（发布日期）](URL)（查证 YYYY-MM-DD）
```

- 至少附一条官方来源。模型或销量未披露时写明未公开，不推断默认绑定。厂商声称、媒体评测和独立实测分别标注。页面矛盾写在字段旁，列明各方说法与取舍，避免跨卡脚注冲突。
- 上市状态可选「在售、预售、众筹中、停售新客、停售、已关闭服务」。除在售外还需写事件日期并附来源。停售或断服继续留在原位置，数量不变。标题加「〔已停售〕」或「〔已停售·已断服〕」，现价写「—（已停售）」，旧报价移到历史价。
- 停服后写清哪些功能仍可用、哪些依赖中断、此前判断哪部分需要修正。未确认的停服原因标待核实。参考[录音设备产品卡](../awesome/commercial-products/by-category/07-recorder.md)与[Agent 设备历史案例](../awesome/commercial-products/by-category/04-agent-hardware.md)。

<a id="case"></a>

## 品类案例

案例回答产品有哪些值得借鉴的取舍。[各品类](../solutions/by-category/)的 `04-cases.md` 可收公开或脱敏案例，与商业产品卡无须一一对应。已有产品卡时用「另见」互链，未收录时不留空项。

- 保留 HERO、FOOTER、版本与更新月份。引言最多两行。依次写「一、收录原则」、可选的产品横评、关键案例、可选的开源验证，最后是待补充清单。沿用中文章节编号和[现有收录原则](../solutions/by-category/02-ai-glasses/04-cases.md)。
- 标题写 `### 案例：产品名（品牌）— 一句定位`。定位可省，产品名已有品牌时可省括注。非在售产品沿用状态标签。
- 依次写 **公开信息源**、形态、技术路线、**亮点**、公开数据、**可借鉴点**、另见。加粗项必填。来源放第一行，每条附链接和查证日。跨品类对照标题标「〔另见 0X〕」，最多三点，价格以主卡为准。

<a id="solution"></a>

## 模型与成本

- 一个品类的模型方案更新对应的 `02-solution.md`。保留「接入步骤」「能力边界」「官方文档与 SDK 链接」三个二级标题。其他模型放在「能力边界」之前的「其他模型方案」，按模型名分三级标题，依次写定位、链路差异、组件、接入、边界和官方文档。跨品类方法放在[通用方案](../solutions/by-solution/)。
- 修订 `03-cost.md` 或 `04-cases.md` 的数字时，PR 至少提供一个可核对的公开来源。写清地区、计费单位、日期、用量和不含的费用。对比实测要对齐版本、任务、负载和质量标准。标明厂商规格、第三方测量和推算之间的区别。
- 价格、版本或条件变化后，复算原场景，检查品类概述、FAQ、横评、根 README 与首页实际引用的数字。示例见[从月费倒推摄像头处理量](../solutions/by-category/01-ipc/03-cost.md#image-budget)。

<a id="open-source"></a>

## 开源项目

先看[收录标准](../awesome/open-source/README.md#收录标准)。网页、总索引和分册共用 [`docs/data/open-source.json`](../docs/data/open-source.json)。选择一个主层次 `layer`，产品原型为 `prototype`、系统架构为 `architecture`、底层能力为 `component`。跨层项目按最能回答的那个问题归类。

### 三问字段示例

从同层的完整条目复制结构。下面节选 ESP-VISION 的必填内容。

```json
{
  "layer": "component",
  "problem": "低成本摄像头每次触发都要把图片发给大模型吗？",
  "source": {
    "label": "按键拍照并向视觉模型提问",
    "href": "https://github.com/espressif/esp-vision/blob/776b053843bc89e007034c06ea1ae9ee7e62d31b/example/07-Network/01-Cloud-AI/openai_compatible_vision.py"
  },
  "tradeoff": "把行人检测接到拍照示例前，比较上传量、模型费和漏报。两个示例独立，计费需另记实际用量。"
}
```

- **硬件问题**写进 `problem`，指明使用场景。**实现入口**用 `source.label` 说明看什么，`source.href` 指向该仓的具体文件或目录，优先用 GitHub 固定版本链接。**工程取舍**写进 `tradeoff`，列明要比较的成本、性能或工程约束。
- `category` 从数据中的六个工程方向选择，`solutionCategory` 对应[分册](../awesome/open-source/by-category/)文件名去掉扩展名，跨品类工具用 `_others`。一个仓库保留一张主卡。其他实现或许可可用 `related` 链接数组，站内对照用 `bringupLink`，都用 `label` 和 `href`。
- `repo`、`url` 写 GitHub 仓库名和首页。核查 `stars`、`lastCommit`（默认分支最近提交的 UTC 日期）、关键实现的维护情况和 `license`。注明代码、模型、硬件或服务条款的不同限制。有明确来源后再收录。
- `id` 保持稳定，`name`、`platform`、`tags` 供检索。用 `featured` 表示是否适合初次阅读。更新 `meta.updated`，运行下列命令，提交 JSON 与生成结果。PR 中逐项回答三问并附查证依据。

```bash
python3 docs/tools/build_open_source.py
python3 docs/tools/build_open_source.py --check
```

<a id="category"></a>

## 品类归属与新建

先看形态，眼镜归 02、耳机归 06、健康手表和手环归 08、具备物理执行能力的机器人本体归 09。其他设备按主要用途判断，综合官网定位、常用交互和用户付费理由。Agent 能力可以存在于各品类中。

| 用途 | 品类与先例 |
|---|---|
| 拍摄记录 | 01 视觉，如 Looki L1 |
| 角色陪伴或桌面互动 | 03 玩具，如 Moxie。固定在桌面、以动作表情为主的归 05 桌宠 |
| 代办事务 | 04 Agent 硬件，如 Humane AI Pin |
| 长时录音与回忆 | 07 录音卡，如 Limitless Pendant、Bee Pioneer |
| 健康记录 | 08 健康可穿戴，如 Oura Ring |

仍有争议时沿用首次收录的主品类。新建品类先在 [Issues](https://github.com/smile-xuc/Bringup/issues) 说明现有分类为何无法容纳，列举至少三款公开在售产品，说明为何需要单独的商业分析、技术方案和 Demo。先检查编号限制，确保注册表和 schema 支持新编号。

沿用 `solutions/by-category/0X-slug/` 和[现有六份文件及 Demo](../solutions/by-category/README.md#每个品类包含)的结构。首次可用小节标题、TODO 和 `demo/README.md` 占位，在 PR 说明补全计划。可运行示例遵循 [Demo 规范](../solutions/demo-standard/)，运行 `python3 solutions/demo-standard/check.py`。

<a id="articles"></a>

## 网页文章

- 专栏和 AI 通识在标题旁标明「更新于 YYYY-MM-DD」（北京时间）。初稿用首发日期，正文、结论、案例或图解有实质变化时同步更新首页卡片和相关 README 的日期。排版、导航、修链接沿用原日期。价格、实测和资料核对日期在文中单独保留。
- 新专题沿用[语音硬件](../docs/voice-agent-runtime.html)的结构，复用 [reading.css](../docs/reading.css) 和 [reading.js](../docs/reading.js)。首屏选正文里的一个例子，让读者动手改变一个条件、看清结果。示例标明模拟范围，关掉脚本也能读完整篇。
- 顶端约 4 px 的固定进度条不拦截点击。桌面侧栏目录随滚动标记当前章节。
- 窄屏沿用页面断点，通常为 850 px。顶部只固定目录，收起显示当前章节，展开可跳转，选中后收起。用块布局保证吸顶覆盖全文，用 `scroll-margin-top` 防止标题被挡住。局部工具条放目录下方，宽表可横滚、固定左列，避免抢占顶部。
- [KV Cache 交互页](../docs/kv-cache-quantization.html)的窄屏改动隔离在媒体查询内。大于 850 px 保持原样，桌面目录从 1,240 px 显示。用不超过 480 px 的屏幕滚动两章，检查章名更新。用至少 1,280 px 的屏幕对照桌面截图。[运行页面检查](../docs/README.md#浏览器回归检查)。

<a id="submit"></a>

## 引用、格式与提交

- 使用 Markdown 链接，只有官网、渠道和仓库字段可用尖括号链接。全角标点放链接外，中文网址使用编码路径。引用注明作者或出处。核实日期按 UTC+8 写 `YYYY-MM-DD`，事件只确认到月可写 `YYYY-MM`，年份未知请标明。
- 品牌、型号和功能沿用官方写法。价格如 `$189 USD`、`¥2,499 CNY`，中文金额避免用万或亿折算。数字与英文单位间留空格，百分号、角度和摄氏度前不加空格，五位及以上数字加千分位。
- 不写营销排名、未授权客户名、私下报价、转化率、复购率、ARPU 或未公开收入。根 README、`solutions/` 和 `awesome/` 用中性叙述，参见[提交检查](../.githooks/README.md)。讨论只针对事实与方法，保护隐私，尊重不同意见。
- 从独立分支提 [PR](../.github/PULL_REQUEST_TEMPLATE.md)，提交标题如 `docs(ipc): 更正每月图片分析费用`。外部贡献者可先 Fork。按改动检查链接、示例和页面。评审时对照正文核验结论，维护者争取在七天内反馈。
