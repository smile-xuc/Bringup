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

## 提交前读一遍改后的正文

1. **问题有答案吗？** 写清新证据支持、修正或推翻了哪条判断。还不能下结论时，写清缺什么证据。
2. **别人能复核吗？** 给出公开来源和日期，或可复现的测试条件。区分厂商说法、实测和推算。不要提交密钥、未授权客户资料或内部报价。
3. **下次能找到吗？** 更新原文和受影响的摘要，旧数据保留日期与口径。不要只把结论留在 PR 评论中。

[提交 PR 的模板](./.github/PULL_REQUEST_TEMPLATE.md) · [产品卡、案例与开源项目格式](./internal/contribution-reference.md) · [新建品类](./internal/contribution-reference.md#category) · [Demo 规范](./solutions/demo-standard/) · [网页文章](./internal/contribution-reference.md#articles) · [安全说明](./SECURITY.md) · [社区准则](./CODE_OF_CONDUCT.md)
