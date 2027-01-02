#!/usr/bin/env python3
"""Validate docs/data/articles.json against repo files and generate docs/feed.xml.

Usage:
  python3 docs/tools/build_articles.py          # validate & write docs/feed.xml
  python3 docs/tools/build_articles.py --check  # validate & verify docs/feed.xml is up to date (CI)
"""
from __future__ import annotations

import argparse
import datetime as dt
import email.utils
import json
import re
import sys
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs"
DATA_PATH = DOCS / "data" / "articles.json"
FEED_PATH = DOCS / "feed.xml"

DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
HTML_TIME_RE = re.compile(r'<time[^>]*class="updated"[^>]*datetime="(\d{4}-\d{2}-\d{2})"')
MD_DATE_RE = re.compile(r"更新于 (\d{4}-\d{2}-\d{2})")


def rfc2822_date(iso_date: str) -> str:
    d = dt.date.fromisoformat(iso_date)
    stamp = dt.datetime(d.year, d.month, d.day, 12, 0, 0, tzinfo=dt.timezone(dt.timedelta(hours=8)))
    return email.utils.format_datetime(stamp)


def validate(payload: dict) -> list[str]:
    errors: list[str] = []
    site = payload.get("site") or {}
    for key in ("title", "description", "url", "feedUrl"):
        if not site.get(key):
            errors.append(f"site.{key} missing")

    cats = payload.get("categories") or []
    cat_ids = {c["id"]: c["name"] for c in cats if isinstance(c, dict) and c.get("id") and c.get("name")}
    if not cat_ids:
        errors.append("categories must be non-empty")

    articles = payload.get("articles") or []
    if not articles:
        errors.append("articles must be non-empty")

    seen_ids: set[str] = set()
    seen_hrefs: set[str] = set()
    featured_count = 0

    for idx, item in enumerate(articles):
        label = item.get("id") or f"index {idx}"
        for req in ("id", "title", "kicker", "summary", "href", "category", "level", "format", "date", "readMinutes", "order", "tags"):
            if item.get(req) in (None, "", []):
                errors.append(f"[{label}] missing required field: {req}")

        aid = item.get("id", "")
        href = item.get("href", "")
        if aid in seen_ids:
            errors.append(f"[{label}] duplicate id")
        seen_ids.add(aid)
        if href in seen_hrefs:
            errors.append(f"[{label}] duplicate href: {href}")
        seen_hrefs.add(href)

        if item.get("category") not in cat_ids:
            errors.append(f"[{label}] unknown category: {item.get('category')}")
        if item.get("level") not in ("beginner", "advanced"):
            errors.append(f"[{label}] invalid level: {item.get('level')}")
        if item.get("format") not in ("article", "interactive", "primer"):
            errors.append(f"[{label}] invalid format: {item.get('format')}")
        if item.get("featured"):
            featured_count += 1

        date_str = str(item.get("date", ""))
        if not DATE_RE.match(date_str):
            errors.append(f"[{label}] invalid ISO date: {date_str}")
        else:
            try:
                dt.date.fromisoformat(date_str)
            except ValueError:
                errors.append(f"[{label}] impossible calendar date: {date_str}")

        if not isinstance(item.get("readMinutes"), int) or item["readMinutes"] <= 0:
            errors.append(f"[{label}] readMinutes must be positive integer")

        # Cross-check local HTML or Markdown source file & date
        if href.startswith("http://") or href.startswith("https://"):
            src = item.get("source")
            if src:
                src_path = ROOT / src
                if not src_path.is_file():
                    errors.append(f"[{label}] source file not found: {src}")
                else:
                    text = src_path.read_text(encoding="utf-8")
                    hero = text.split("<!-- HERO:END -->")[0]
                    m = MD_DATE_RE.search(hero)
                    if not m:
                        errors.append(f"[{label}] missing '更新于 YYYY-MM-DD' in {src}")
                    elif m.group(1) != date_str:
                        errors.append(f"[{label}] date mismatch: articles.json={date_str} vs {src}={m.group(1)}")
        else:
            html_path = DOCS / href
            if not html_path.is_file():
                errors.append(f"[{label}] local HTML file not found: docs/{href}")
            else:
                html = html_path.read_text(encoding="utf-8")
                m = HTML_TIME_RE.search(html)
                if not m:
                    errors.append(f"[{label}] missing <time class=\"updated\" datetime=\"...\"> in docs/{href}")
                elif m.group(1) != date_str:
                    errors.append(f"[{label}] date mismatch: articles.json={date_str} vs docs/{href}={m.group(1)}")

    if featured_count > 1:
        errors.append(f"at most 1 featured article allowed, got {featured_count}")

    # Ensure every published long-form reading HTML in docs/ is indexed in articles.json
    non_article_htmls = {"index.html", "products.html", "open-source.html", "edge-inference.html", "articles.html", "china-ai-chip-funding.html", "ces-2027.html"}
    indexed_local = {a["href"] for a in articles if not a["href"].startswith(("http://", "https://"))}
    for html_file in sorted(DOCS.glob("*.html")):
        if html_file.name in non_article_htmls:
            continue
        if html_file.name not in indexed_local:
            errors.append(f"unindexed HTML article in docs/: {html_file.name} (add it to docs/data/articles.json)")

    return errors


def build_rss(payload: dict) -> str:
    site = payload["site"]
    cat_names = {c["id"]: c["name"] for c in payload["categories"]}
    base_url = site["url"].rstrip("/") + "/"
    feed_url = site["feedUrl"]

    ordered = sorted(
        payload["articles"],
        key=lambda a: (a["date"], 1 if a.get("featured") else 0, -a["order"]),
        reverse=True,
    )
    latest_date = ordered[0]["date"]

    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
        "  <channel>",
        f"    <title>{escape(site['title'])}</title>",
        f"    <link>{escape(base_url + 'articles.html')}</link>",
        f"    <description>{escape(site['description'])}</description>",
        "    <language>zh-CN</language>",
        f"    <lastBuildDate>{rfc2822_date(latest_date)}</lastBuildDate>",
        f'    <atom:link href="{escape(feed_url)}" rel="self" type="application/rss+xml"/>',
    ]

    for a in ordered:
        link = a["href"] if a["href"].startswith(("http://", "https://")) else base_url + a["href"]
        cat_label = cat_names.get(a["category"], a["category"])
        level_label = "入门" if a["level"] == "beginner" else "进阶"
        desc = f"[{cat_label} · {level_label} · 约 {a['readMinutes']} 分钟] {a['summary']}"
        lines.extend([
            "    <item>",
            f"      <title>{escape(a['title'])}</title>",
            f"      <link>{escape(link)}</link>",
            f'      <guid isPermaLink="true">{escape(link)}</guid>',
            f"      <pubDate>{rfc2822_date(a['date'])}</pubDate>",
            f"      <category>{escape(cat_label)}</category>",
            f"      <description>{escape(desc)}</description>",
            "    </item>",
        ])

    lines.extend(["  </channel>", "</rss>", ""])
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="validate metadata and verify docs/feed.xml is current")
    args = parser.parse_args()

    payload = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    errors = validate(payload)
    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1

    rss = build_rss(payload)
    if args.check:
        if not FEED_PATH.is_file():
            print("ERROR: docs/feed.xml missing; run python3 docs/tools/build_articles.py", file=sys.stderr)
            return 1
        current = FEED_PATH.read_text(encoding="utf-8")
        if current != rss:
            print("ERROR: docs/feed.xml is out of sync with docs/data/articles.json; run python3 docs/tools/build_articles.py", file=sys.stderr)
            return 1
        local_count = sum(1 for a in payload["articles"] if not a["href"].startswith("http"))
        primer_count = len(payload["articles"]) - local_count
        print(f"articles.json 与 feed.xml 校验通过（{len(payload['articles'])} 篇：{local_count} 篇站内长文 + {primer_count} 篇团队通识）")
        return 0

    FEED_PATH.write_text(rss, encoding="utf-8")
    print(f"已生成 {FEED_PATH.relative_to(ROOT)}（共 {len(payload['articles'])} 篇文章）")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
