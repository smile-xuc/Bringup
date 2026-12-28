# 参与 Bringup

**每一次更新，都应该让一个已有的行业问题得到更好的回答。**

发现一条反例、一项过时的价格或一个讲不通的判断？[直接提 Issue](https://github.com/smile-xuc/Bringup/issues/new?template=evidence.md)，贴上原文和依据即可。只想修正错字、链接或代码，可以直接提 PR。

## 先找到要改的那句话

| 新线索 | 读者会问什么 | 从哪里改起 |
|---|---|---|
| 新产品 | 它解决了哪件以前做不好的事？ | [产品卡](./awesome/commercial-products/)和[品类案例](./solutions/by-category/) |
| 新模型 | 哪个任务现在能做了？效果和成本有何变化？ | 品类下的 `02-solution.md`、`03-cost.md` |
| 新芯片 | 哪一步值得搬到本地？多大用量下才划算？ | [端云方案](./solutions/by-solution/06-edge-hybrid.md#edge-inference)和[推理效率图](./docs/README.md#更新推理效率图) |
| 停售或断服 | 老用户还能用什么？原来依赖了哪项服务？ | 保留原卡，补事件日期、来源和受影响的功能 |

**示例**　摄像头月费 9.90 元，能覆盖每天 300 张图片的分析费吗？按[原表的历史单价和 30 天用量](./solutions/by-category/01-ipc/03-cost.md#image-budget)，仅图片分析就要 16.29 元。把算式和适用条件留在原表，下一次调价还能重算。

## 推荐开源项目

先在[项目库](./awesome/open-source/)找相近实现。选一个主层次，**产品原型**说明能做出什么设备，**系统架构**说明各部分如何协作，**底层能力**说明具体功能如何实现。

新增项目或实质更新时，在项目卡和 PR 中都回答三问。

1. **硬件问题**　哪台设备在什么场景遇到了什么问题？
2. **实现入口**　最值得读哪一段实现？贴出代码、图纸或示例的具体文件或目录链接，说明看什么。
3. **工程取舍**　它能帮助判断什么成本、性能或工程取舍？给出比较条件或待测指标。

例如，摄像头是否要每次都上传图片？指到拍照问答和板端行人检测两段实现，再说明如何在同一批画面上比较模型费和漏报。没实测时把结果留作待验证项。

请核对[收录标准](./awesome/open-source/README.md#收录标准)和[字段示例](./internal/contribution-reference.md#open-source)，编辑 [JSON 数据](./docs/data/open-source.json)，运行 `python3 docs/tools/build_open_source.py`，连同生成的分册一起提交。

## 提交前读一遍改后的正文

1. **问题有答案吗？** 写清新证据支持、修正或推翻了哪条判断。还不能下结论时，写清缺什么证据。
2. **别人能复核吗？** 给出公开来源和日期，或可复现的测试条件。区分厂商说法、实测和推算。不要提交密钥、未授权客户资料或内部报价。
3. **下次能找到吗？** 更新原文和受影响的摘要，旧数据保留日期与口径。不要只把结论留在 PR 评论中。

[提交 PR 的模板](./.github/PULL_REQUEST_TEMPLATE.md) · [产品卡、案例与开源项目格式](./internal/contribution-reference.md) · [新建品类](./internal/contribution-reference.md#category) · [Demo 规范](./solutions/demo-standard/) · [网页文章](./internal/contribution-reference.md#articles) · [安全说明](./SECURITY.md) · [社区准则](./CODE_OF_CONDUCT.md)
