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
    ("03-toys-companion", "AI 玩具 / 陪伴方向", "ESP32 语音交互固件、实时音频通道与自托管玩具服务端参考。"),
    ("04-agent-hardware", "本地算力 / Agent 硬件方向", "全双工前后台语音 Agent、中立开源 RTC 骨架、嵌入式 Linux/MCU Agent 框架与端侧推理调度层。"),
    ("05-desktop-pet", "桌宠 / 桌面 AI 伴侣方向", "带屏幕、按键或舵机的开源桌面 AI 伴侣与编码 Agent 实体控制台。"),
    ("06-ai-earphone", "AI 耳机方向", "完整开源 AI 耳机整机目前稀缺，本页收录底层音频流水线与端侧语音/芯片参考（纯手机翻译 App 不再列入硬件主榜）。"),
    ("07-recorder", "录音卡 / 随身记忆方向", "开源随身录音硬件、端侧 VAD、本地离线 ASR 与自定义唤醒词引擎。"),
    ("08-smart-watch", "智能手表 / 健康可穿戴方向", "含原生 AI 能力的开源智能手表整机目前仍属空缺，避免以不含 AI 能力的传统手表固件充数；传统开源手表 OS 仅作底部一句话旁路提示。"),
    ("09-embodied", "具身智能方向", "模仿学习框架、VLA 通用机器人基础模型、低成本开源单臂/双臂移动整机与桌面/足式运控参考。"),
    ("_others", "端侧推理引擎与芯片 SDK", "跨品类通用的端侧大模型/多模态/视觉推理引擎与主流芯片（Apple Silicon / 瑞芯微 / Jetson / 高通 / 乐鑫 / 涂鸦 / Sipeed）工具链。"),
]

CROSS_REFS = {
    "02-ai-glasses": [
        "端侧运行时与芯片模型参考：[`ExecuTorch`](./_others.md#executorchpytorch)（PyTorch 官方穿戴端侧运行时） · [`Qualcomm AI Hub Models`](./_others.md#qualcomm-ai-hub-models)（高通骁龙 / AR 芯片官方端侧模型库）。",
    ],
    "04-agent-hardware": [
        "端侧大模型推理引擎：[`llama.cpp`](./_others.md#llamacpp) · [`mlx-lm`](./_others.md#mlx-lmapple-mlx) · [`MNN`](./_others.md#mnnalibaba)；瑞芯微 / Jetson 边缘主机部署：[`RKNN-LLM`](./_others.md#rknn-llmrockchip) · [`RKNN-Toolkit2`](./_others.md#rknn-toolkit2rockchip) · [`jetson-containers`](./_others.md#jetson-containers)。",
    ],
    "05-desktop-pet": [
        "桌面互动机器人延伸参考：[`Reachy Mini`](./09-embodied.md#reachy-minipollen)；全链路语音对话固件：[`xiaozhi-esp32`](./03-toys-companion.md#xiaozhi-esp32小智-ai)。",
    ],
    "06-ai-earphone": [
        "端侧中文 ASR / TTS 与 VAD 引擎：[`sherpa-onnx`](./07-recorder.md#sherpa-onnx新一代-kaldi) · [`Silero VAD`](./07-recorder.md#silero-vad)；随身低功耗 BLE 录音架构：[`Omi`](./07-recorder.md#omi原-friend)；骁龙可穿戴模型库：[`Qualcomm AI Hub Models`](./_others.md#qualcomm-ai-hub-models)。",
    ],
    "08-smart-watch": [
        "如仅需查阅不含 AI 能力的传统开源手表固件（低功耗 BLE / 表盘 / 传感器采集），可自行检索 [InfiniTime](https://github.com/InfiniTimeOrg/InfiniTime) 或 [AsteroidOS](https://github.com/AsteroidOS/asteroid)。",
    ],
}


def fmt_stars(n: int) -> str:
    return f"{n:,}"


def validate(payload: dict) -> list[str]:
    errors: list[str] = []
    meta = payload.get("meta") or {}
    if not DATE_RE.match(str(meta.get("updated", ""))):
        errors.append("meta.updated must be YYYY-MM-DD")

    cats = payload.get("categories") or []
    cat_ids = {c["id"] for c in cats if isinstance(c, dict) and c.get("id") and c.get("name")}
    sol_ids = {s[0] for s in SOLUTION_CATS}
    projects = payload.get("projects") or []
    if not projects:
        errors.append("projects must be non-empty")

    seen_ids: set[str] = set()
    seen_urls: set[str] = set()

    for idx, p in enumerate(projects):
        label = p.get("id") or f"index {idx}"
        for req in ("id", "name", "repo", "url", "stars", "lastPushed", "license", "platform", "category", "solutionCategory", "desc", "why", "tags"):
            if p.get(req) in (None, "", []):
                errors.append(f"[{label}] missing field: {req}")

        if p.get("id") in seen_ids:
            errors.append(f"[{label}] duplicate id")
        seen_ids.add(p.get("id", ""))

        if p.get("url") in seen_urls:
            errors.append(f"[{label}] duplicate url: {p.get('url')}")
        seen_urls.add(p.get("url", ""))

        if p.get("category") not in cat_ids:
            errors.append(f"[{label}] unknown category: {p.get('category')}")
        if p.get("solutionCategory") not in sol_ids:
            errors.append(f"[{label}] unknown solutionCategory: {p.get('solutionCategory')}")
        if not DATE_RE.match(str(p.get("lastPushed", ""))):
            errors.append(f"[{label}] invalid lastPushed: {p.get('lastPushed')}")
        if not isinstance(p.get("stars"), int) or p["stars"] < 0:
            errors.append(f"[{label}] invalid stars")

        # Keep awesome/open-source/ free of first/second-person pronouns for pre-commit hook
        for field in ("desc", "why"):
            if PRONOUN_RE.search(str(p.get(field, ""))):
                errors.append(f"[{label}] field '{field}' contains first/second-person pronoun (你/我)")

        link = p.get("bringupLink")
        if link:
            href = link.get("href", "")
            if not href.startswith(("http://", "https://")):
                file_part = href.split("#")[0].split("?")[0]
                target = DOCS / (file_part if file_part else "index.html")
                if target.is_dir():
                    target = target / "index.html"
                if not target.is_file():
                    errors.append(f"[{label}] bringupLink target missing in docs/: {href}")

    return errors


def render_readme(payload: dict) -> str:
    updated = payload["meta"]["updated"]
    projects = payload["projects"]
    cats = payload["categories"]
    cat_counts = {c["id"]: sum(1 for p in projects if p["category"] == c["id"]) for c in cats}
    sol_counts = {sid: sum(1 for p in projects if p["solutionCategory"] == sid) for sid, _, _ in SOLUTION_CATS}

    lines = [
        "# Awesome · 精选开源 AI 硬件项目库",
        "",
        f"> 本目录由单一数据源 [`docs/data/open-source.json`](../../docs/data/open-source.json) 统一生成与校验（核验日期：**{updated}**）。",
        f"> 遵循「**少而精、高度相关、真实活跃、能直接帮到 AI 硬件建设者**」原则，当前精选 **{len(projects)} 个**标杆项目，覆盖 **{len(cats)} 大工程方向**；已官方 Archive、长期停更或历史启蒙项目另存于 [`archive.md`](./archive.md)。",
        "",
        "## 1. 在线交互雷达（推荐）",
        "",
        f"- **在线检索与筛选**：**[Bringup 开源 AI 硬件雷达 ↗](https://smile-xuc.github.io/Bringup/open-source.html)**（支持按 {len(cats)} 大方向筛选、必看标杆过滤、关键词搜索，以及按 Star / 最近活跃排序）",
        "",
        "| 工程方向 | 收录数 | 定位说明 |",
        "|---|---:|---|",
    ]
    for c in cats:
        lines.append(f"| **{c['name']}** | {cat_counts[c['id']]} | {c['description']} |")

    lines.extend([
        "",
        "## 2. 按解决方案品类精读（MD 分册）",
        "",
        "文件编号与 [`solutions/by-category/`](../../solutions/by-category/) 保持对齐，每个项目仅归入一个主品类，避免重复维护：",
        "",
        "| 分册 | 主收录数 | 方向说明 |",
        "|---|---:|---|",
    ])
    for sid, title, desc in SOLUTION_CATS:
        lines.append(f"| [`{sid}.md`](./by-category/{sid}.md) | {sol_counts[sid]} | {title} — {desc} |")

    lines.extend([
        f"| [`archive.md`](./archive.md) | — | 历史归档（已官方 Archive 或长期停更的经典参考项目） |",
        "",
        "## 3. 准入标准（宁缺毋滥）",
        "",
        "1. **高度相关**：须为 AI 硬件本体/固件/参考板，或做 AI 硬件绕不开的端侧推理引擎与芯片 SDK；不收录纯手机 App、纯自动驾驶/飞控及不含 AI 能力的传统固件。",
        "2. **真实活跃与清晰许可**：具备明确开源/源码可用许可，近一年有实质维护，不收录无 License 个人空壳仓。",
        "3. **去同质化堆砌**：同一赛道仅保留最具架构示范价值与文档完整度的 1–3 个标杆，避免重复套壳。",
        "4. **单一事实源同步**：新增或调整项目只需编辑 [`docs/data/open-source.json`](../../docs/data/open-source.json)，再运行 `python3 docs/tools/build_open_source.py` 即可自动同步全部分册与雷达页。",
        "",
        "详见根目录 [`CONTRIBUTING.md`](../../CONTRIBUTING.md)。",
        "",
    ])
    return "\n".join(lines)


def render_category_md(payload: dict, sid: str, title: str, desc: str) -> str:
    updated = payload["meta"]["updated"]
    cat_names = {c["id"]: c["name"] for c in payload["categories"]}
    items = sorted(
        [p for p in payload["projects"] if p["solutionCategory"] == sid],
        key=lambda p: (-int(bool(p.get("featured"))), -p["stars"]),
    )

    lines = [
        f"# 开源项目 · {title}",
        "",
        f"> {desc}",
        f"> 本页由 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 自动生成（核验日期：**{updated}**）。完整交互检索见 [开源 AI 硬件雷达 ↗](https://smile-xuc.github.io/Bringup/open-source.html)。",
    ]
    if sid != "_others":
        lines.append(f"> 对应商业与工程方案：[`solutions/by-category/{sid}/`](../../../solutions/by-category/{sid}/)")
    lines.append("")

    if not items:
        lines.extend([
            "## 当前收录状态",
            "",
            "本品类目前暂无同时满足「原生 AI 能力 + 真开源硬件 + 持续维护」准入标准的标杆整机，暂保持空缺宁缺毋滥。欢迎按 [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) 提交经核验的新项目。",
            "",
        ])
    else:
        lines.extend([f"## 精选参考项目（{len(items)} 项）", ""])
        for p in items:
            badge = " `必看标杆`" if p.get("featured") else ""
            lines.extend([
                f"### {p['name']}{badge}",
                "",
                f"- **仓库**：<{p['url']}>",
                f"- **Star / 最近提交**：★ {fmt_stars(p['stars'])}（最近提交 {p['lastPushed']}，核验于 {updated}）",
                f"- **License**：{p['license']}",
                f"- **硬件 / 平台**：{p['platform']}",
                f"- **雷达分组**：{cat_names.get(p['category'], p['category'])}",
                f"- **简介**：{p['desc']}",
                f"- **为什么值得看**：{p['why']}",
                f"- **关键标签**：{' · '.join(p['tags'])}",
            ])
            bl = p.get("bringupLink")
            if bl:
                href = bl["href"]
                full_url = href if href.startswith("http") else f"https://smile-xuc.github.io/Bringup/{href}"
                lines.append(f"- **站内联动**：[{bl['label']} ↗]({full_url})")
            lines.append("")

    refs = CROSS_REFS.get(sid)
    if refs:
        lines.extend(["## 相关延伸与另见", ""])
        for r in refs:
            lines.append(f"- {r}")
        lines.append("")

    lines.extend([
        "## 维护与贡献",
        "",
        "如需增删条目，请编辑 [`docs/data/open-source.json`](../../../docs/data/open-source.json) 后运行 `python3 docs/tools/build_open_source.py`。详见根目录 [`CONTRIBUTING.md`](../../../CONTRIBUTING.md)。",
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
        print(f"open-source.json 与 11 份 Markdown 分册校验通过（精选 {len(payload['projects'])} 个项目，{len(payload['categories'])} 大方向）")
        return 0

    for path, content in expected.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")

    print(f"已同步生成 awesome/open-source/README.md 及 10 份分册（精选 {len(payload['projects'])} 个项目，{len(payload['categories'])} 大方向）")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
