# Security Policy

## 凭证与隐私边界

Bringup 是一个公开的 AI 硬件行业知识库与纯静态参考实现集合，不托管公共模型代理或用户账号后端：

- **本地参考 Demo（`solutions/by-category/*/demo/`、`benchmark/`）**：真实调用仅从本机环境变量或被 `.gitignore` 忽略的 `.env` 读取凭证；无 Key 时自动离线 mock。请勿在代码、Issue、PR、日志或截图中粘贴任何 API Key、AccessKey、Token 或私密客户资料。
- **在线体验中心（`docs/app/`）**：采用 BYOK（自带密钥）模式。用户填写的凭证仅保存在当前设备浏览器存储（`sessionStorage` 或勾选后的 `localStorage`），页面通过 CSP 限制直连官方声明的接入点，不写入页面 URL、浏览历史或导出轨迹。注意同源下的其他 `smile-xuc.github.io` 页面共享浏览器存储，在公共设备上请勿勾选长期保存。
- **可选自托管 ASR 网关（`services/asr-gateway/`）**：仓库不提供公共托管网关。如需实时会议转写，需由用户部署在自己可控的服务器上，并严格配置 `--origin` 白名单（禁止 `*`）与 TLS（`wss://`）。详细协议边界见 [`services/asr-gateway/README.md`](./services/asr-gateway/README.md)。

## 报告安全问题

如果发现以下问题，**请勿直接公开提交 Issue**：

- 仓库或提交历史中意外暴露了密钥、凭据或未授权的敏感资料；
- `docs/app/`、`services/asr-gateway/` 或参考脚本存在 XSS、CSP 绕过、凭据泄露、命令注入或 SSRF 风险；
- 依赖或构建流程存在安全漏洞。

请通过 GitHub Security Advisories 私密报告：

- **Private Vulnerability Reporting**：<https://github.com/smile-xuc/Bringup/security/advisories/new>

若无法使用该入口，也可联系维护者在私有通道跟进。维护者会在 7 天内确认并评估修复方案。
