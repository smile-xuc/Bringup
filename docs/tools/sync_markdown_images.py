#!/usr/bin/env python3
"""sync_markdown_images.py — 在 awesome/commercial-products/ 各产品标题下方同步嵌入本地实拍图。

让读者在 GitHub 直接浏览 Markdown 文档时即可直观看到每款硬件的外观形态；
图片路径指向仓内已本地化的 docs/assets/products/<id>.webp，零外链依赖，且与 build_products.py 完全兼容。

用法：
  python3 docs/tools/sync_markdown_images.py          # 写入/更新全部品类与归档文档中的产品图
  python3 docs/tools/sync_markdown_images.py --check  # 校验 Markdown 图片标签与 manifest 一致
"""
from __future__ import annotations

import argparse
import html
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from build_products import (  # noqa: E402
    ARCHIVE_MD,
    ARCHIVE_SOURCE_CAT,
    BY_CAT_DIR,
    CATEGORIES_META,
    DOCS_DIR,
    IMG_MANIFEST,
    make_slug,
    split_name_brand,
)

IMG_LINE_RE = re.compile(r'^<p><img src="\.\./\.\./(?:\.\./)?docs/assets/products/[^"]+"[^>]*></p>$')


def choose_width(info: dict) -> int:
    w = info.get("width") or 640
    h = info.get("height") or 400
    ratio = w / max(h, 1)
    if ratio >= 1.25:
        return 380
    if ratio >= 0.85:
        return 300
    return 240


def build_img_tag(rel_prefix: str, info: dict, name: str) -> str:
    rel_src = f"{rel_prefix}docs/{info['file']}"
    alt = html.escape(name, quote=True)
    width = choose_width(info)
    return f'<p><img src="{rel_src}" alt="{alt}" width="{width}"></p>'


def sync_markdown_file(md_path: pathlib.Path, cat_id: str, archived: bool, img_map: dict[str, dict]) -> tuple[str, int, int]:
    orig = md_path.read_text(encoding="utf-8")
    rel_prefix = "../../../"
    lines = orig.splitlines()

    # Locate every product card heading (### or #### whose section contains **上市状态**)
    heading_indices: list[int] = []
    for i, line in enumerate(lines):
        if line.startswith(("## ", "### ", "#### ")):
            heading_indices.append(i)
    heading_indices.append(len(lines))

    out_lines: list[str] = []
    cursor = 0
    embedded = 0
    total_cards = 0

    for idx in range(len(heading_indices) - 1):
        start = heading_indices[idx]
        end = heading_indices[idx + 1]
        if start > cursor:
            out_lines.extend(lines[cursor:start])
        section = lines[start:end]
        cursor = end

        head = section[0]
        body_text = "\n".join(section[1:])
        if not head.startswith(("### ", "#### ")) or "**上市状态**" not in body_text:
            out_lines.extend(section)
            continue

        total_cards += 1
        raw_heading = head.lstrip("# ").strip()
        name, _, _ = split_name_brand(raw_heading)
        effective_cat = cat_id
        if archived:
            effective_cat = "archive"
            for k, v in ARCHIVE_SOURCE_CAT.items():
                if raw_heading.startswith(k):
                    effective_cat = v
                    break
        slug = make_slug(effective_cat if not archived else f"archive-{effective_cat}", raw_heading)
        info = img_map.get(slug)
        has_img = bool(info and info.get("file") and (DOCS_DIR / info["file"]).is_file())

        # Strip any previously injected image line right beneath heading
        rest = section[1:]
        cleaned: list[str] = []
        skipped_img = False
        for ln in rest:
            if not skipped_img and IMG_LINE_RE.match(ln.strip()):
                skipped_img = True
                continue
            cleaned.append(ln)
        # Normalize leading blank lines before first bullet
        while cleaned and cleaned[0].strip() == "":
            cleaned.pop(0)

        out_lines.append(head)
        out_lines.append("")
        if has_img:
            out_lines.append(build_img_tag(rel_prefix, info, name))
            out_lines.append("")
            embedded += 1
        out_lines.extend(cleaned)

    if cursor < len(lines):
        out_lines.extend(lines[cursor:])

    new_text = "\n".join(out_lines)
    if orig.endswith("\n") and not new_text.endswith("\n"):
        new_text += "\n"
    return new_text, embedded, total_cards


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="仅校验是否与当前图片清单同步")
    args = ap.parse_args()

    img_map: dict[str, dict] = json.loads(IMG_MANIFEST.read_text(encoding="utf-8"))
    targets: list[tuple[pathlib.Path, str, bool]] = [
        (BY_CAT_DIR / f"{c['id']}.md", c["id"], False) for c in CATEGORIES_META
    ]
    if ARCHIVE_MD.exists():
        targets.append((ARCHIVE_MD, "archive", True))

    drifted: list[str] = []
    tot_emb = 0
    tot_cards = 0
    for md_path, cid, arch in targets:
        new_text, emb, cards = sync_markdown_file(md_path, cid, arch, img_map)
        tot_emb += emb
        tot_cards += cards
        old_text = md_path.read_text(encoding="utf-8")
        if new_text != old_text:
            drifted.append(md_path.relative_to(ROOT).as_posix())
            if not args.check:
                md_path.write_text(new_text, encoding="utf-8")
                print(f"已更新 {md_path.relative_to(ROOT).as_posix()}：{emb}/{cards} 张产品图")
        else:
            if not args.check:
                print(f"无变化 {md_path.relative_to(ROOT).as_posix()}：{emb}/{cards} 张产品图")

    if args.check:
        if drifted:
            print("以下 Markdown 文档产品图未同步，请运行 `python3 docs/tools/sync_markdown_images.py`：", file=sys.stderr)
            for f in drifted:
                print(f"  - {f}", file=sys.stderr)
            return 1
        print(f"Markdown 产品图校验通过：{tot_emb}/{tot_cards} 张产品卡已内嵌本地实拍图")
        return 0

    print(f"同步完成：共为 {tot_emb}/{tot_cards} 张产品卡内嵌 GitHub 本地实拍图")
    return 0


if __name__ == "__main__":
    sys.exit(main())
