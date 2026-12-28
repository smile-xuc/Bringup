#!/usr/bin/env python3
"""Validate docs/data/open-source.json and generate awesome/open-source/ Markdown files.

Single source of truth: docs/data/open-source.json
Generated files:
  - awesome/open-source/README.md
  - awesome/open-source/by-category/01-ipc.md .. 09-embodied.md, _others.md

Usage:
  python3 docs/tools/build_open_source.py          # validate & sync Markdown files
  python3 docs/tools/build_open_source.py --check  # validate & check Markdown files are in sync (CI)
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs"
DATA_PATH = DOCS / "data" / "open-source.json"
OSS_DIR = ROOT / "awesome" / "open-source"
BY_CAT_DIR = OSS_DIR / "by-category"

DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
PRONOUN_RE = re.compile(r"[你我]")

SOLUTION_CATS = [
    ("01-ipc", "IPC / AI 视觉方向", "IPC / 边缘视觉、本地 NVR、端侧 VLM 复核与开源摄像头整机参考。"),
    ("02-ai-glasses", "AI 眼镜方向", "低成本第一视角视觉原型、嵌入式 Linux 独立眼镜参考板与跨机型智能眼镜开源操作系统。"),
    ("03-toys-companion", "AI 玩具 / 陪伴方向", "语音终端、实时音频通道与自托管后端。"),
    ("04-agent-hardware", "本地算力 / Agent 硬件方向", "全双工前后台语音 Agent、中立开源 RTC 骨架、嵌入式 Linux/MCU Agent 框架与端侧推理调度层。"),
    ("05-desktop-pet", "桌宠 / 桌面 AI 伴侣方向", "带屏幕、按键或舵机的开源桌面 AI 伴侣与编码 Agent 实体控制台。"),
    ("06-ai-earphone", "AI 耳机方向", "音频采集、编解码与耳戴传感平台，整机续航和翻译能力需另测。"),
    ("07-recorder", "录音卡 / 随身记忆方向", "随身录音、离线同步、端侧语音检测、本地转写与唤醒词。"),
    ("08-smart-watch", "智能手表 / 健康可穿戴方向", "从语音手表开发板切入，比较表盘、语音会话和唤醒功耗。参考板与量产整机分开评估。"),
    ("09-embodied", "具身智能方向", "模仿学习框架、VLA 通用机器人基础模型、低成本开源单臂/双臂移动整机与桌面/足式运控参考。"),
    ("_others", "端侧推理引擎与芯片 SDK", "跨品类通用的端侧大模型/多模态/视觉推理引擎与主流芯片（Apple Silicon / 瑞芯微 / Jetson / 高通 / 乐鑫 / 涂鸦 / Sipeed）工具链。"),
]

# Reference material is deliberately separate from counted projects.
CROSS_REFS = {
    "01-ipc": [
        "传感器端推理可对照 [IMX500 目标检测](https://github.com/raspberrypi/picamera2-examples/blob/main/examples/imx500/imx500_object_detection_demo.py)。",
    ],
    "02-ai-glasses": [
        "低成本夹装方案见 [omiGlass 硬件与固件指南](https://github.com/BasedHardware/omi/blob/main/docs/doc/hardware/omiGlass.mdx)。原 OpenGlass 已迁入 [Omi](./07-recorder.md#project-omi)。",
        "端侧部署可对照 [ExecuTorch](./_others.md#project-executorch) 和 [Qualcomm AI Hub Models](./_others.md#project-qualcomm-ai-hub)。",
    ],
    "03-toys-companion": [
        "[FoloToy](https://github.com/FoloToy/folotoy-server-self-hosting/tree/main/config) 可参考角色配置与自托管部署，公开仓未提供核心服务端实现。",
        "[火山引擎硬件接入指南](https://github.com/volcengine/ai-app-lab/tree/main/demohouse/conversational_ai_embedded) 提供架构图和接入步骤。示例另有[原型自用许可](https://github.com/volcengine/ai-app-lab/blob/main/ARK_LICENSE.md)。",
    ],
    "04-agent-hardware": [
        "主机推理可对照 [llama.cpp](./_others.md#project-llama-cpp)、[mlx-lm](./_others.md#project-mlx-lm) 和 [MNN](./_others.md#project-mnn)。",
        "边缘主机部署可参考 [RKNN-LLM](./_others.md#project-rknn-llm)、[RKNN-Toolkit2](./_others.md#project-rknn-toolkit2) 和 [jetson-containers](./_others.md#project-jetson-containers)。",
    ],
    "05-desktop-pet": [
        "动作反馈另见 [Reachy Mini](./09-embodied.md#project-reachy-mini)，语音固件另见 [小智](./03-toys-companion.md#project-xiaozhi-esp32)。",
    ],
    "06-ai-earphone": [
        "[OpenEarable 2](https://github.com/OpenEarable/open-earable-2) 可参考耳戴传感和真无线音频采集。[音频子系统许可](https://github.com/OpenEarable/open-earable-2/blob/main/LICENSE) 限 nRF53 芯片，尚未核实完整的设备端翻译链路。",
        "识别与语音检测可参考 [sherpa-onnx](./07-recorder.md#project-sherpa-onnx) 和 [Silero VAD](./07-recorder.md#project-silero-vad)。低功耗录音另见 [Omi](./07-recorder.md#project-omi)。",
    ],
    "07-recorder": [
        "Linux 设备可对照 [openWakeWord](https://github.com/dscripka/openWakeWord#license)。代码采用 Apache-2.0，随附预训练模型采用 CC BY-NC-SA 4.0。",
    ],
    "08-smart-watch": [
        "通用表盘和传感器采集可参考 [InfiniTime](https://github.com/InfiniTimeOrg/InfiniTime) 或 [AsteroidOS](https://github.com/AsteroidOS/asteroid)。",
    ],
}

LAYER_IDS = {"prototype", "architecture", "component"}


def meaningful(value) -> bool:
    return isinstance(value, str) and value.strip().lower() not in {
        "", "-", "tbd", "todo", "待补", "待核实", "待补充", "暂无", "以仓库说明为准",
    }


def validate(payload: dict) -> list[str]:
    errors: list[str] = []
    meta = payload.get("meta") or {}
    if not DATE_RE.fullmatch(str(meta.get("updated", ""))):
        errors.append("meta.updated must be YYYY-MM-DD")

    layers = payload.get("layers") or []
    if (len(layers) != len(LAYER_IDS)
            or {layer.get("id") for layer in layers} != LAYER_IDS
            or any(not meaningful(layer.get(key)) for layer in layers for key in ("name", "question"))):
        errors.append("layers must define prototype, architecture and component with names and questions")
    cat_ids = {c["id"] for c in payload.get("categories", []) if c.get("id") and c.get("name")}
    sol_ids = {s[0] for s in SOLUTION_CATS}
    projects = payload.get("projects") or []
    if not projects:
        errors.append("projects must be non-empty")
    seen_ids: set[str] = set()
    seen_repos: set[str] = set()

    for idx, p in enumerate(projects):
        label = p.get("id") or f"index {idx}"
        for field in ("id", "name", "repo", "url", "license", "platform", "problem", "tradeoff"):
            if not meaningful(p.get(field)):
                errors.append(f"[{label}] missing field: {field}")
        if not re.fullmatch(r"[a-z0-9-]+", str(label)) or label in seen_ids:
            errors.append(f"[{label}] invalid or duplicate id")
        seen_ids.add(label)
        repo = str(p.get("repo", ""))
        url = f"https://github.com/{repo}"
        if not re.fullmatch(r"[\w.-]+/[\w.-]+", repo) or p.get("url") != url:
            errors.append(f"[{label}] repo and url must point to the same GitHub repository")
        if repo.lower() in seen_repos:
            errors.append(f"[{label}] duplicate repo: {repo}")
        seen_repos.add(repo.lower())
        for field, allowed in (("layer", LAYER_IDS), ("category", cat_ids), ("solutionCategory", sol_ids)):
            if p.get(field) not in allowed:
                errors.append(f"[{label}] unknown {field}: {p.get(field)}")
        if not DATE_RE.fullmatch(str(p.get("lastCommit", ""))):
            errors.append(f"[{label}] invalid lastCommit")
        if type(p.get("stars")) is not int or p["stars"] < 0:
            errors.append(f"[{label}] invalid stars")
        if not isinstance(p.get("featured"), bool):
            errors.append(f"[{label}] featured must be true or false")
        if not isinstance(p.get("tags"), list) or not p["tags"] or not all(map(meaningful, p["tags"])):
            errors.append(f"[{label}] invalid tags")

        source = p.get("source")
        if (not isinstance(source, dict) or not meaningful(source.get("label"))
                or not re.fullmatch(re.escape(url) + r"/(?:blob|tree)/[^/\s]+/[^\s?#]+(?:#L[\dL-]+)?",
                                    str(source.get("href", "")))):
            errors.append(f"[{label}] source needs a label and a GitHub file or directory inside {repo}")
        if p.get("problem") == p.get("tradeoff"):
            errors.append(f"[{label}] tradeoff must explain a decision beyond the problem")
        for field in ("problem", "tradeoff", "source"):
            if PRONOUN_RE.search(str(p.get(field, ""))):
                errors.append(f"[{label}] field '{field}' contains first/second-person pronoun (你/我)")

        related = p.get("related", [])
        if not isinstance(related, list) or any(
            not isinstance(link, dict) or not meaningful(link.get("label"))
            or not re.fullmatch(r"https://[^\s]+", str(link.get("href", ""))) for link in related
        ):
            errors.append(f"[{label}] related must contain labelled HTTPS links")
        link = p.get("bringupLink")
        if link is not None:
            if not isinstance(link, dict) or not meaningful(link.get("label")) or not meaningful(link.get("href")):
                errors.append(f"[{label}] bringupLink requires label and href")
                continue
            href = link["href"]
            if not href.startswith("https://"):
                target = DOCS / (href.split("#")[0].split("?")[0] or "index.html")
                if target.is_dir():
                    target = target / "index.html"
                if not target.is_file() or not target.resolve().is_relative_to(DOCS):
                    errors.append(f"[{label}] bringupLink target missing in docs/: {href}")
    return errors


def md_link(link: dict) -> str:
    href = link["href"]
    if not href.startswith("https://"):
        href = f"https://smile-xuc.github.io/Bringup/{href}"
    return f"[{link['label']}]({href})"


def render_readme(payload: dict) -> str:
    projects = payload["projects"]
    featured = sum(p["featured"] for p in projects)
    lines = [
        "# 开源 AI 硬件项目库",
        "",
        f"[在线检索](https://smile-xuc.github.io/Bringup/open-source.html) · {len(projects)} 个项目 · {featured} 个精选 · 核验于 {payload['meta']['updated']} · [历史归档](./archive.md)",
        "",
        "从一件想做的设备出发，找到对应的代码、图纸或示例，再判断要验证哪些成本和性能指标。下文的工程建议供选型时验证，实测结果另标条件。",
        "",
        "## 先看哪一层？",
        "",
    ]
    for layer in payload["layers"]:
        items = [p for p in projects if p["layer"] == layer["id"]]
        lines.extend([
            f"### {layer['name']} · {layer['question']}（{len(items)} 项）",
            "",
            "| 精选项目 | 硬件问题 | 实现入口 |",
            "|---|---|---|",
        ])
        for p in items:
            if p["featured"]:
                path = f"./by-category/{p['solutionCategory']}.md#project-{p['id']}"
                lines.append(f"| [{p['name']}]({path}) | {p['problem']} | {md_link(p['source'])} |")
        lines.append("")
    lines.extend([
        "## 按工程方向检索",
        "",
        "| 在线筛选 | 收录数 | 涵盖内容 |",
        "|---|---:|---|",
    ])
    for c in payload["categories"]:
        count = sum(p["category"] == c["id"] for p in projects)
        lines.append(f"| [{c['name']}](https://smile-xuc.github.io/Bringup/open-source.html#{c['id']}) | {count} | {c['description']} |")
    lines.extend([
        "",
        "## 按产品品类阅读",
        "",
        "每个项目只计入一份主分册，其他场景通过关联链接查阅。",
        "",
        "| 分册 | 主收录数 | 适用场景 |",
        "|---|---:|---|",
    ])
    for sid, title, desc in SOLUTION_CATS:
        count = sum(p["solutionCategory"] == sid for p in projects)
        lines.append(f"| [{title}](./by-category/{sid}.md) | {count} | {desc} |")
    lines.extend([
        "",
        "## 收录标准",
        "",
        "新增项目或实质更新时，选一个主层次，在条目和 PR 中回答三个问题。",
        "",
        "1. **硬件问题**　它解决了哪台设备在什么场景里遇到的真实问题？",
        "2. **实现入口**　最值得读哪段代码、配置、图纸或示例？链接到具体文件或目录，说明看什么。",
        "3. **工程取舍**　它能帮助判断什么成本、性能或工程取舍？给出比较条件或待测指标。",
        "",
        "收录 AI 硬件、固件、参考板，以及有明确设备接入或端侧部署路径的架构和组件。个人 Agent 需能说明如何接入设备。纯手机应用、纯自动驾驶或飞控、无 AI 功能的传统固件留在相关背景资料中。",
        "",
        "确认关键实现近一年有实质维护，代码开源或有明确的源码可用许可。模型、素材、硬件文件和平台服务另有条款时分别标注。同一做法优先补已有条目，保留 1–3 个有实质差异的代表。",
        "",
        "修改 [项目数据](../../docs/data/open-source.json) 后运行 `python3 docs/tools/build_open_source.py` 同步分册。参阅[贡献指南](../../CONTRIBUTING.md)和[字段示例](../../internal/contribution-reference.md#open-source)。",
        "",
    ])
    return "\n".join(lines)


def render_category_md(payload: dict, sid: str, title: str, desc: str) -> str:
    items = [p for p in payload["projects"] if p["solutionCategory"] == sid]
    cat_names = {c["id"]: c["name"] for c in payload["categories"]}
    lines = [
        f"# 开源项目 · {title}",
        "",
        f"{desc}",
        "",
        f"[全部分册](../README.md) · [在线雷达](https://smile-xuc.github.io/Bringup/open-source.html) · {len(items)} 个项目 · 核验于 {payload['meta']['updated']}",
        "",
    ]
    if sid != "_others":
        lines.extend([f"[查看该品类的商业与工程方案](../../../solutions/by-category/{sid}/)", ""])
    for layer in payload["layers"]:
        group = [p for p in items if p["layer"] == layer["id"]]
        if not group:
            continue
        lines.extend([f"## {layer['name']} · {layer['question']}", ""])
        for p in sorted(group, key=lambda entry: not entry["featured"]):
            badge = " · 精选" if p["featured"] else ""
            lines.extend([
                f'<a id="project-{p["id"]}"></a>',
                "",
                f"### {p['name']}",
                "",
                f"[{p['repo']}]({p['url']}) · {cat_names[p['category']]}{badge} · ★ {p['stars']:,} · 默认分支最近提交 {p['lastCommit']}",
                "",
                f"- **硬件问题**　{p['problem']}",
                f"- **实现入口**　{md_link(p['source'])}",
                f"- **工程取舍**　{p['tradeoff']}",
                f"- **硬件与许可**　{p['platform']} · {p['license']}",
            ])
            links = [*p.get("related", [])]
            if p.get("bringupLink"):
                links.append(p["bringupLink"])
            if links:
                lines.append("- **延伸阅读**　" + " · ".join(map(md_link, links)))
            lines.extend(["", " · ".join(p["tags"]), ""])

    if sid in CROSS_REFS:
        lines.extend(["## 相关参考", ""])
        lines.extend(f"- {ref}" for ref in CROSS_REFS[sid])
        lines.append("")
    lines.extend([
        "## 维护与贡献",
        "",
        "本页从[项目数据](../../../docs/data/open-source.json)生成。新增项目请按[收录标准](../README.md#收录标准)回答三问，运行 `python3 docs/tools/build_open_source.py` 同步分册。",
        "",
    ])
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="validate JSON and verify generated Markdown files match")
    args = parser.parse_args()

    payload = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    errors = validate(payload)
    if errors:
        for e in errors:
            print(f"ERROR: {e}", file=sys.stderr)
        return 1

    expected: dict[Path, str] = {
        OSS_DIR / "README.md": render_readme(payload),
    }
    for sid, title, desc in SOLUTION_CATS:
        expected[BY_CAT_DIR / f"{sid}.md"] = render_category_md(payload, sid, title, desc)

    if args.check:
        diffs: list[str] = []
        for path, content in expected.items():
            if not path.is_file() or path.read_text(encoding="utf-8") != content:
                diffs.append(str(path.relative_to(ROOT)))
        if diffs:
            print("ERROR: open-source Markdown out of sync with docs/data/open-source.json:", file=sys.stderr)
            for d in diffs:
                print(f"  - {d}", file=sys.stderr)
            print("Run: python3 docs/tools/build_open_source.py", file=sys.stderr)
            return 1
        print(f"open-source.json 与 11 份 Markdown 分册校验通过（收录 {len(payload['projects'])} 个项目，{len(payload['categories'])} 大方向）")
        return 0

    for path, content in expected.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")

    print(f"已同步生成 awesome/open-source/README.md 及 10 份分册（收录 {len(payload['projects'])} 个项目，{len(payload['categories'])} 大方向）")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
