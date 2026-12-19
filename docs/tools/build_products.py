#!/usr/bin/env python3
"""build_products.py — 从 awesome/commercial-products/ 生成 docs/data/products.json。

单一事实源：
  - awesome/commercial-products/by-category/01-ipc.md ～ 09-embodied.md
  - awesome/commercial-products/archive/README.md
  - docs/data/products-images.json（可选本地缩略图映射清单）

用法：
  python3 docs/tools/build_products.py          # 重新生成 docs/data/products.json
  python3 docs/tools/build_products.py --check  # 校验 docs/data/products.json 与源文件一致
"""
from __future__ import annotations

import argparse
import hashlib
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
COMMERCIAL_DIR = ROOT / "awesome" / "commercial-products"
BY_CAT_DIR = COMMERCIAL_DIR / "by-category"
ARCHIVE_MD = COMMERCIAL_DIR / "archive" / "README.md"
DOCS_DIR = ROOT / "docs"
OUT_JSON = DOCS_DIR / "data" / "products.json"
IMG_MANIFEST = DOCS_DIR / "data" / "products-images.json"
REPO_BLOB = "https://github.com/smile-xuc/Bringup/blob/master"

CATEGORIES_META = [
    {
        "id": "01-ipc",
        "num": "01",
        "name": "IPC / AI 视觉",
        "short": "IPC 视觉",
        "icon": "camera",
        "tagline": "不止录下画面，还能用一句话搜回放、总结发生了什么",
        "intro": "家用安防、可视门铃、室内外相机与本地视觉中枢：围绕事件摘要、自然语言找回放、端侧人车宠识别与云存订阅展开。",
    },
    {
        "id": "02-ai-glasses",
        "num": "02",
        "name": "AI 眼镜",
        "short": "AI 眼镜",
        "icon": "glasses",
        "tagline": "眼前看到什么就能问什么，菜单、路牌和外语对话直接听懂",
        "intro": "覆盖无显示拍摄音频眼镜、双目/单目光波导显示眼镜与 XR 计算形态：核心验证「一看即懂」、实时同传、第一视角记录与全天佩戴续航。",
    },
    {
        "id": "03-toys-companion",
        "num": "03",
        "name": "玩具 / 陪伴 / 伴学",
        "short": "玩具陪伴",
        "icon": "toy",
        "tagline": "用爸妈声音讲故事、陪孩子练口语，还能每天整理学情",
        "intro": "涵盖 AI 毛绒玩具、挂件、带屏儿童学伴与银发陪伴机器人：聚焦情绪共鸣、内容安全、声音陪伴与高频复购留存。",
    },
    {
        "id": "04-agent-hardware",
        "num": "04",
        "name": "本地算力 / Agent Box",
        "short": "本地算力盒",
        "icon": "agent",
        "tagline": "自带本地算力，在设备本体 7×24h 跑大模型与托管 Agent",
        "intro": "聚焦自带 NPU / GPU / 大统一内存的边缘常开 Agent 盒、开发算力套件与口袋/桌面本地大模型主机：围绕端侧模型推理、OpenClaw / MCP 工具托管与隐私不出端展开。",
    },
    {
        "id": "05-desktop-pet",
        "num": "05",
        "name": "桌宠",
        "short": "桌宠",
        "icon": "pet",
        "tagline": "听懂你的语气，用表情和动作接话，还会记住聊过的事",
        "intro": "工位与书桌上的情感互动硬件：通过表情屏、舵机/云台动作、触感反馈与长期记忆建立陪伴感，重点比拼硬件买断毛利与活人感。",
    },
    {
        "id": "06-ai-earphone",
        "num": "06",
        "name": "AI 耳机",
        "short": "AI 耳机",
        "icon": "headphones",
        "tagline": "戴上就能面对面实时同传，也能随时开口记下灵感和会议",
        "intro": "覆盖专业双向同传耳机、手机生态旗舰 TWS 翻译档、开放式录音耳挂与带屏智能充电盒：核心指标是同传延迟、拾音降噪与高频随身入口。",
    },
    {
        "id": "07-recorder",
        "num": "07",
        "name": "录音卡 / 随身记忆",
        "short": "录音 / 记忆",
        "icon": "recorder",
        "tagline": "录完直接出摘要、决议和待办，也能按一下就给 Agent 派活",
        "intro": "覆盖超薄磁吸录音卡、录音豆、胸针挂坠、语音笔记戒指与桌面会议盒子：围绕远场/骨传导拾音、4G 独立联网、无痕隐私转写与办公生态闭环展开。",
    },
    {
        "id": "08-smart-watch",
        "num": "08",
        "name": "手表 / 健康可穿戴",
        "short": "健康穿戴",
        "icon": "watch",
        "tagline": "异常指标本地即时提醒，睡眠、心率和血氧汇总成日常解读",
        "intro": "智能指环、无屏恢复腕带、旗舰智能手表与儿童守护表：围绕连续生理传感 + AI 健康教练/睡眠解读与海外高客单会员订阅演进。",
    },
    {
        "id": "09-embodied",
        "num": "09",
        "name": "具身智能",
        "short": "具身智能",
        "icon": "arm",
        "tagline": "看懂现场环境、拆解操作步骤，过安全检查后再动机械臂",
        "intro": "人形机器人、四足机器狗、工业/家用操作机械臂、轮式家庭巡检与空中具身形态：观察 VLA 端云协同、物理执行闭环与真实落地边界。",
    },
]

ARCHIVE_SOURCE_CAT = {
    "Humane AI Pin": "04-agent-hardware",
    "Moxie": "03-toys-companion",
    "Limitless Pendant": "07-recorder",
    "智能憨憨": "03-toys-companion",
    "Vector 2.0": "05-desktop-pet",
    "Timekettle WT2 Edge": "06-ai-earphone",
    "Timekettle M3": "06-ai-earphone",
    "讯飞 SR502": "07-recorder",
    "AUBO-i5": "09-embodied",
}


def strip_md(text: str) -> str:
    """Convert inline Markdown to clean display text."""
    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r"\1", text)
    text = re.sub(r"<(https?://[^>]+)>", r"\1", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    text = re.sub(r"`([^`]+)`", r"\1", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def gh_anchor(heading: str) -> str:
    """Approximate GitHub Markdown heading anchor."""
    h = heading.strip().lower()
    h = re.sub(r"[^\w\u4e00-\u9fff\u3040-\u30ff\u3400-\u4dbf -]", "", h)
    h = h.replace(" ", "-")
    return h


def make_slug(cat_id: str, title: str) -> str:
    clean = re.sub(r"〔[^〕]*〕", "", title)
    clean = re.sub(r"（[^）]*）", "", clean)
    clean = re.sub(r"\([^)]*\)", "", clean).strip().lower()
    ascii_part = re.sub(r"[^a-z0-9]+", "-", clean).strip("-")
    if len(ascii_part) < 3:
        digest = hashlib.sha1(title.encode("utf-8")).hexdigest()[:8]
        ascii_part = (ascii_part + "-" if ascii_part else "") + digest
    return f"{cat_id}--{ascii_part[:42].rstrip('-')}"


def split_name_brand(raw_title: str) -> tuple[str, str, list[str]]:
    tags = re.findall(r"〔([^〕]+)〕", raw_title)
    title = re.sub(r"〔[^〕]+〕", "", raw_title).strip()
    m = re.match(r"^(.+?)（([^）]+)）$", title)
    if m:
        return m.group(1).strip(), m.group(2).strip(), tags
    return title, "", tags


def classify_status(status_raw: str, title_tags: list[str], archived: bool) -> tuple[str, str]:
    joined = status_raw + " " + " ".join(title_tags)
    if archived:
        if "已断服" in joined or "已关闭服务" in joined:
            return "已停售·断服", "discontinued"
        if "停售" in joined or "下架" in joined:
            return "已停售", "discontinued"
        return "老世代归档", "legacy"
    if "已关闭服务" in joined or "已断服" in joined:
        return "已停售·断服", "discontinued"
    if "停售" in joined:
        return "已停售", "discontinued"
    if "原型" in joined or "样机" in joined:
        return "原型观察", "proto"
    if "众筹" in joined:
        return "众筹中", "crowdfund"
    if "预售" in joined or "接受订购" in joined or "预订" in joined or "未开售" in joined or "已发布" in joined:
        return "预售 / 待发", "preorder"
    if "缺货" in joined or "售罄" in joined:
        return "缺货", "oos"
    if "在售" in joined:
        return "在售", "onsale"
    return "待核实", "pending"


def extract_price_headline(pricing_lines: list[str]) -> str:
    """Distill a crisp, scannable price summary for product cards."""
    by_label: dict[str, str] = {}
    last_key: str | None = None
    for line in pricing_lines:
        clean = strip_md(re.sub(r"^\s*-\s*", "", line))
        m = re.match(
            r"^(首发价|现价|MSRP|订阅|会员|预售价|众筹价|促销价|估算|历史价|划线价|经销商价|参考价|意向金)[：:]\s*(.*)$",
            clean,
        )
        if m:
            last_key = m.group(1).strip()
            val = m.group(2).strip()
            by_label[last_key] = val
        elif last_key and not by_label.get(last_key):
            by_label[last_key] = clean

    def short_clause(val: str) -> str:
        val = re.split(
            r"·\s*(?:查证|美国|中国|欧盟|日本|全球|英国|商品|官网|产品|商店|官方|店面|美区|台湾|加拿大|香港|US\s*/|Bee\s|乐乐)",
            val,
        )[0]
        val = re.split(r"。|；|;\s", val)[0]
        val = re.sub(r"\s*（(?:官网售价|建议零售价|[^）]{8,})）", "", val)
        val = re.sub(r"\s*\([^)]{8,}\)", "", val)
        val = re.sub(r"[（(][^）)]*$", "", val)
        val = re.sub(r"https?://\S+", "", val)
        val = re.sub(r"^(?:官网售价|京东标价|单机)\s*", "", val)
        val = val.strip(" ·，,：:")
        if len(val) > 36:
            prices = re.findall(
                r"(?:US\$|\$|¥|€|£|₹|NT\$|HK\$|CAD\s*\$)?\s*[\d,]+(?:\.\d{1,2})?\s*(?:USD|CNY|EUR|GBP|JPY|INR|TWD|CAD|元|美元|日元)?(?:\s*/\s*(?:月|年|month|year|mo|yr))?",
                val,
            )
            prices = [
                p.strip()
                for p in prices
                if re.search(r"\d", p) and re.search(r"[\$¥€£₹]|USD|CNY|EUR|GBP|JPY|INR|TWD|元", p)
            ]
            if prices:
                uniq, seen_nums = [], set()
                for p in prices:
                    num = re.search(r"[\d,]+(?:\.\d+)?", p).group(0)
                    if num not in seen_nums:
                        seen_nums.add(num)
                        uniq.append(p)
                return " / ".join(uniq[:2])
            return val[:34].rstrip(" ·，,") + "…"
        return val

    parts: list[str] = []
    for key in ("现价", "预售价", "众筹价", "促销价", "首发价", "MSRP", "经销商价", "参考价", "估算", "历史价"):
        v = by_label.get(key, "")
        if v and v.startswith("待核实") and "媒体：" in v:
            v = v.split("媒体：", 1)[1].strip()
        if v and not v.startswith(("待核实", "待定", "—", "未公开")):
            sc = short_clause(v)
            if sc and not sc.startswith(("待核实", "待定", "促销价")):
                if key in ("估算", "经销商价") and not sc.startswith("约"):
                    prefix = "约 "
                elif key == "历史价":
                    prefix = "历史 "
                elif key == "MSRP":
                    prefix = "MSRP "
                else:
                    prefix = ""
                parts.append(prefix + sc)
                break

    sub = by_label.get("订阅", "")
    if sub and not sub.startswith(("待核实", "无订阅", "无需")):
        m_sub = re.search(
            r"(?:US\$|\$|¥|€|£)\s*[\d,.]+(?:\s*(?:USD|CNY|EUR|GBP))?\s*/\s*(?:月|年|month|year|mo)",
            sub,
            re.I,
        )
        if m_sub:
            sub_val = re.sub(r"/\s*month", "/月", m_sub.group(0).strip(), flags=re.I)
            sub_str = "订阅 " + sub_val + "起"
            if not parts or m_sub.group(0).strip() not in parts[0]:
                parts.append(sub_str)
        elif "免费" in sub[:30] and len(parts) < 2:
            parts.append("含免费档 + 订阅")
    elif not parts and by_label.get("会员"):
        sc = short_clause(by_label["会员"])
        if sc:
            parts.append("会员 " + sc)
    elif not parts and by_label.get("意向金"):
        sc = short_clause(by_label["意向金"])
        if sc:
            parts.append("意向金 " + sc)

    if not parts:
        return "价格见官网 / 待核实"
    return " · ".join(parts[:2])


def shorten_sentence(text: str, limit: int = 120) -> str:
    s = strip_md(text)
    s = re.sub(r"^(?:[-•*]\s*)+", "", s)
    s = re.sub(r"^(?:AI 功能[：:]\s*|做什么[：:]\s*|核心能力[：:]\s*)+", "", s)
    s = re.sub(r"\s+-\s+(?:底层模型栈|AI 功能|做什么)[：:]", "；", s)
    s = re.sub(r"（[^）]{35,}）", "", s)
    s = re.sub(r"\s*https?://\S+", "", s)
    s = re.sub(r"\s+", " ", s).strip()
    if len(s) <= limit:
        return s
    # Try sentence boundary
    cut = s[:limit]
    for sep in ("。", "；", "; ", ". "):
        idx = cut.rfind(sep)
        if idx >= limit * 0.45:
            return cut[: idx + (1 if sep in ("。", "；") else 0)].strip()
    return cut.rstrip(" ，,、；;") + "…"


def extract_highlights(diff_raw: str) -> list[str]:
    clean = strip_md(diff_raw)
    if not clean or clean.startswith("待核实"):
        return []
    items = re.split(r"[①②③④⑤]", clean)
    out = [re.sub(r"^[；;、，,\s]+|[；;、，,\s。]+$", "", it) for it in items if it.strip()]
    if not out:
        out = [clean]
    return [x[:72] + ("…" if len(x) > 72 else "") for x in out[:3]]


def extract_model_tags(business: str, ai_text: str, model_text: str, form_text: str) -> list[str]:
    joined = f"{business} {ai_text} {model_text} {form_text}"
    sub_check = re.sub(
        r"(?:无(?:强制|需)?|免|不收(?:取)?|零)[^，。；\n]{0,8}(?:订阅|月费|年费|会员)",
        "",
        joined,
    )
    tags: list[str] = []
    rules = [
        ("订阅制", r"订阅|会员|套餐|月费|年付|SaaS"),
        ("硬件买断", r"买断|无订阅|不收订阅|免.{0,6}(?:订阅|月费)|硬件为主|硬件销售"),
        ("端侧 AI", r"端侧|本地|on-device|离线|NPU|TOPS|机内"),
        ("开源生态", r"开源|OpenClaw|ESP32|Raspberry Pi|Home Assistant"),
        ("多模态视觉", r"视觉|摄像头|相机|看图|VLM|VLA|光波导|显示"),
        ("语音交互", r"语音|麦克风|转写|同传|对话|录音"),
    ]
    for label, pat in rules:
        target = sub_check if label == "订阅制" else joined
        if re.search(pat, target, re.I):
            tags.append(label)
    return tags[:3]


def parse_release_date(raw: str) -> tuple[str, str, str]:
    detail = strip_md(raw)
    if not detail:
        return "0000-00-00", "", ""
    m_full = re.search(r"(20[12]\d)-(\d{2})-(\d{2})", detail)
    if m_full:
        iso = f"{m_full.group(1)}-{m_full.group(2)}-{m_full.group(3)}"
        return iso, f"{m_full.group(1)}-{m_full.group(2)}", detail
    m_ym = re.search(r"(20[12]\d)-(\d{2})", detail)
    if m_ym:
        iso = f"{m_ym.group(1)}-{m_ym.group(2)}-00"
        return iso, f"{m_ym.group(1)}-{m_ym.group(2)}", detail
    m_y = re.search(r"(20[12]\d)", detail)
    if m_y:
        iso = f"{m_y.group(1)}-00-00"
        return iso, m_y.group(1), detail
    return "0000-00-00", "", detail


def parse_card(card_md: str, cat_id: str, rel_file: str, archived: bool = False, archive_group: str = "") -> dict | None:
    if "**上市状态**" not in card_md:
        return None
    lines = card_md.splitlines()
    raw_heading = lines[0].lstrip("# ").strip()
    name, brand, title_tags = split_name_brand(raw_heading)

    # Parse top-level bullet fields
    fields: dict[str, list[str]] = {}
    cur_key: str | None = None
    sources_lines: list[str] = []
    for line in lines[1:]:
        if line.strip().startswith(">"):
            sources_lines.append(line.strip().lstrip(">").strip())
            cur_key = None
            continue
        m = re.match(r"^\-\s+\*\*([^*]+)\*\*[：:]\s*(.*)$", line)
        if m:
            cur_key = m.group(1).strip()
            fields[cur_key] = [m.group(2).strip()] if m.group(2).strip() else []
        elif cur_key and (line.startswith("  ") or line.startswith("\t")):
            fields[cur_key].append(line.strip())

    status_raw = " ".join(fields.get("上市状态", []))
    status_label, status_kind = classify_status(status_raw, title_tags, archived)
    release_raw = " ".join(fields.get("发布时间", []))
    release_date, release_label, release_detail = parse_release_date(release_raw)

    channel_raw = " ".join(fields.get("官网/渠道", []))
    url_matches = re.findall(r"https?://[^\s>)\]]+", channel_raw)
    official_url = url_matches[0] if url_matches else ""

    pricing_lines = fields.get("定价", [])
    price_headline = extract_price_headline(pricing_lines)

    form_raw = " ".join(fields.get("形态", []))
    ai_raw = " ".join(fields.get("AI 能力", []))
    model_raw = " ".join(fields.get("大模型方案", []))
    target_raw = " ".join(fields.get("目标市场", []))
    public_data_raw = " ".join(fields.get("公开数据", []))
    diff_raw = " ".join(fields.get("关键差异化", fields.get("关键差异化（教训）", [])))
    biz_raw = " ".join(fields.get("商业模式", []))
    risk_raw = " ".join(fields.get("风险事件", []))
    sources_raw = " ".join(sources_lines)

    dates = re.findall(r"202[4-9]-\d{2}-\d{2}", card_md)
    verified_date = max(dates) if dates else ""

    # Determine source category for archived items
    effective_cat = cat_id
    if archived:
        effective_cat = "archive"
        for k, v in ARCHIVE_SOURCE_CAT.items():
            if raw_heading.startswith(k):
                effective_cat = v
                break

    slug = make_slug(effective_cat if not archived else f"archive-{effective_cat}", raw_heading)

    # Extract clean source links for detail drawer
    source_links = []
    seen_u = set()
    for m in re.finditer(r"\[([^\]]+)\]\((https?://[^)]+)\)", sources_raw + " " + channel_raw):
        u = m.group(2)
        if u not in seen_u:
            seen_u.add(u)
            source_links.append({"label": m.group(1), "url": u})
    if not source_links and official_url:
        source_links.append({"label": "官方页面", "url": official_url})

    return {
        "id": slug,
        "category": effective_cat,
        "archived": archived,
        "archive_group": archive_group,
        "name": name,
        "brand": brand,
        "raw_title": raw_heading,
        "status_label": status_label,
        "status_kind": status_kind,
        "status_detail": strip_md(status_raw),
        "release_date": release_date,
        "release_label": release_label,
        "release_detail": release_detail,
        "official_url": official_url,
        "price_headline": price_headline,
        "pricing_details": [strip_md(re.sub(r"^\s*-\s*", "", x)) for x in pricing_lines if x.strip()],
        "form_short": shorten_sentence(form_raw, 96),
        "form_full": strip_md(form_raw),
        "ai_short": shorten_sentence(ai_raw, 130),
        "ai_full": strip_md(ai_raw),
        "model_stack": shorten_sentence(model_raw, 90) if model_raw else "未公开",
        "target_market": strip_md(target_raw),
        "business_model": strip_md(biz_raw),
        "highlights": extract_highlights(diff_raw),
        "tags": extract_model_tags(biz_raw, ai_raw, model_raw, form_raw),
        "public_data": strip_md(public_data_raw),
        "risk": strip_md(risk_raw),
        "verified_date": verified_date,
        "sources": source_links[:6],
        "github_url": f"{REPO_BLOB}/{rel_file}#{gh_anchor(raw_heading)}",
        "image": None,
        "image_source": None,
    }


def parse_compact_table(md_text: str, cat_id: str, rel_file: str) -> list[dict]:
    m = re.search(r"(?m)^## 同类[^\n]+\n(.*?)(?=^## |\Z)", md_text, re.S)
    if not m:
        return []
    rows = []
    for line in m.group(1).splitlines():
        line = line.strip()
        if not line.startswith("|") or line.startswith("|---") or line.startswith("| 产品"):
            continue
        cols = [c.strip() for c in line.strip("|").split("|")]
        if len(cols) < 5:
            continue
        raw_name = strip_md(cols[0])
        name, brand, _ = split_name_brand(raw_name)
        url_m = re.search(r"\((https?://[^)]+)\)", cols[4])
        rows.append(
            {
                "id": make_slug(cat_id + "-cmp", raw_name),
                "category": cat_id,
                "name": name,
                "brand": brand,
                "form": strip_md(cols[1]),
                "price": strip_md(cols[2]),
                "summary": strip_md(cols[3]),
                "official_url": url_m.group(1) if url_m else "",
                "github_url": f"{REPO_BLOB}/{rel_file}",
            }
        )
    return rows


def build_payload() -> dict:
    img_map: dict[str, dict] = {}
    if IMG_MANIFEST.exists():
        img_map = json.loads(IMG_MANIFEST.read_text(encoding="utf-8"))

    products: list[dict] = []
    compact_by_cat: dict[str, list[dict]] = {}
    archived_products: list[dict] = []

    for cat in CATEGORIES_META:
        cid = cat["id"]
        md_file = BY_CAT_DIR / f"{cid}.md"
        rel_file = md_file.relative_to(ROOT).as_posix()
        txt = md_file.read_text(encoding="utf-8")
        parts = re.split(r"(?m)(?=^## |^### |^#### )", txt)
        cur_subcat = ""
        for part in parts:
            if part.startswith("## "):
                cur_subcat = ""
                continue
            if part.startswith("### ") and "**上市状态**" not in part:
                cur_subcat = part.splitlines()[0].lstrip("# ").strip()
                continue
            if part.startswith(("### ", "#### ")):
                item = parse_card(part, cid, rel_file, archived=False)
                if item:
                    item["subcat"] = cur_subcat
                    info = img_map.get(item["id"])
                    if info and info.get("file") and (DOCS_DIR / info["file"]).is_file():
                        item["image"] = info["file"]
                        item["image_w"] = info.get("width")
                        item["image_h"] = info.get("height")
                        item["image_source"] = info.get("source")
                        if info.get("style"):
                            item["image_style"] = info["style"]
                        if info.get("bg"):
                            item["image_bg"] = info["bg"]
                    products.append(item)
        compact_by_cat[cid] = parse_compact_table(txt, cid, rel_file)

    if ARCHIVE_MD.exists():
        rel_arch = ARCHIVE_MD.relative_to(ROOT).as_posix()
        txt = ARCHIVE_MD.read_text(encoding="utf-8")
        parts = re.split(r"(?m)(?=^## |^### )", txt)
        group = ""
        for part in parts:
            if part.startswith("## "):
                h = part.splitlines()[0]
                group = "discontinued" if "停售" in h else "legacy"
                continue
            if part.startswith("### "):
                item = parse_card(part, "archive", rel_arch, archived=True, archive_group=group)
                if item:
                    info = img_map.get(item["id"])
                    if info and info.get("file") and (DOCS_DIR / info["file"]).is_file():
                        item["image"] = info["file"]
                        item["image_w"] = info.get("width")
                        item["image_h"] = info.get("height")
                        item["image_source"] = info.get("source")
                        if info.get("style"):
                            item["image_style"] = info["style"]
                        if info.get("bg"):
                            item["image_bg"] = info["bg"]
                    archived_products.append(item)

    # Sort all products and archived entries strictly by release_date DESC (newest first)
    products.sort(key=lambda p: (p.get("release_date") or "0000-00-00", p.get("verified_date") or ""), reverse=True)
    archived_products.sort(key=lambda p: (p.get("release_date") or "0000-00-00", p.get("verified_date") or ""), reverse=True)

    categories_out = []
    for cat in CATEGORIES_META:
        cid = cat["id"]
        cat_prods = [p for p in products if p["category"] == cid]
        cat_cmp = compact_by_cat.get(cid, [])
        categories_out.append(
            {
                **cat,
                "count": len(cat_prods),
                "compact_count": len(cat_cmp),
                "total_count": len(cat_prods) + len(cat_cmp),
                "docs_commercial": f"{REPO_BLOB}/awesome/commercial-products/by-category/{cid}.md",
                "docs_business": f"{REPO_BLOB}/solutions/by-category/{cid}/01-business.md",
                "docs_solution": f"{REPO_BLOB}/solutions/by-category/{cid}/02-solution.md",
                "docs_cost": f"{REPO_BLOB}/solutions/by-category/{cid}/03-cost.md",
                "app_url": f"app/#/c/{cid}",
            }
        )

    return {
        "schema": "bringup/products@0.1",
        "stats": {
            "categories": len(categories_out),
            "featured_products": len(products),
            "compact_products": sum(len(v) for v in compact_by_cat.values()),
            "active_total": len(products) + sum(len(v) for v in compact_by_cat.values()),
            "archived_total": len(archived_products),
            "with_images": sum(1 for p in products + archived_products if p.get("image")),
        },
        "categories": categories_out,
        "products": products,
        "compact": compact_by_cat,
        "archived": archived_products,
    }


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="Verify docs/data/products.json is up to date")
    args = parser.parse_args()

    payload = build_payload()
    rendered = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"

    if args.check:
        if not OUT_JSON.exists():
            print(f"MISSING {OUT_JSON}", file=sys.stderr)
            return 1
        current = OUT_JSON.read_text(encoding="utf-8")
        if current != rendered:
            print(f"STALE {OUT_JSON}: run python3 docs/tools/build_products.py", file=sys.stderr)
            return 1
        s = payload["stats"]
        print(
            f"products.json 校验通过（{s['featured_products']} 篇深度卡 + {s['compact_products']} 款速查对照 = "
            f"{s['active_total']} 款在售前沿 + {s['archived_total']} 款归档，含实拍图 {s['with_images']} 张）"
        )
        return 0

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(rendered, encoding="utf-8")
    s = payload["stats"]
    print(
        f"生成 {OUT_JSON.relative_to(ROOT)}：{s['featured_products']} 篇深度卡 + {s['compact_products']} 款速查对照 = "
        f"{s['active_total']} 款在售前沿 + {s['archived_total']} 款归档，含实拍图 {s['with_images']} 张"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
