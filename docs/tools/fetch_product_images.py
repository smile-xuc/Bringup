#!/usr/bin/env python3
"""fetch_product_images.py — 从各商业产品官方公开页提取产品主图并压缩为本地 WebP 缩略图。

仅作行业研究与产品识别参考；所有图片来源 URL 写入 docs/data/products-images.json 备查。
运行完毕后请执行 `python3 docs/tools/build_products.py` 同步写入 docs/data/products.json。
"""
from __future__ import annotations

import argparse
import concurrent.futures
import io
import json
import pathlib
import re
import ssl
import urllib.parse
import urllib.request
from datetime import date

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
DOCS_DIR = ROOT / "docs"
PRODUCTS_JSON = DOCS_DIR / "data" / "products.json"
OUT_DIR = DOCS_DIR / "assets" / "products"
MANIFEST_JSON = DOCS_DIR / "data" / "products-images.json"

UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
)
SSL_CTX = ssl.create_default_context()


def http_get(url: str, timeout: float = 10.0, accept: str = "*/*", max_bytes: int = 12_000_000) -> tuple[bytes, str]:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": UA,
            "Accept": accept,
            "Accept-Language": "en-US,en;q=0.9,zh-CN;q=0.8",
        },
    )
    with urllib.request.urlopen(req, timeout=timeout, context=SSL_CTX) as resp:
        ctype = resp.headers.get("Content-Type", "")
        data = resp.read(max_bytes)
        return data, ctype


def normalize_url(base: str, raw: str) -> str:
    raw = raw.strip().replace("&amp;", "&")
    if raw.startswith("//"):
        return "https:" + raw
    return urllib.parse.urljoin(base, raw)


def extract_image_candidates(page_url: str, html: str) -> list[str]:
    cands: list[str] = []

    # 1. JSON-LD Product image
    for m in re.finditer(r'<script[^>]+type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', html, re.S | re.I):
        try:
            blob = json.loads(m.group(1).strip())
        except Exception:
            continue
        objs = blob if isinstance(blob, list) else [blob]
        expanded = []
        for o in objs:
            if isinstance(o, dict):
                expanded.append(o)
                if isinstance(o.get("@graph"), list):
                    expanded.extend(x for x in o["@graph"] if isinstance(x, dict))
        for o in expanded:
            t = str(o.get("@type", ""))
            if "Product" in t or "Offer" in t:
                img = o.get("image")
                if isinstance(img, str):
                    cands.append(normalize_url(page_url, img))
                elif isinstance(img, list):
                    for it in img[:3]:
                        if isinstance(it, str):
                            cands.append(normalize_url(page_url, it))
                        elif isinstance(it, dict) and isinstance(it.get("url"), str):
                            cands.append(normalize_url(page_url, it["url"]))
                elif isinstance(img, dict) and isinstance(img.get("url"), str):
                    cands.append(normalize_url(page_url, img["url"]))

    # 2. og:image / twitter:image
    meta_patterns = [
        r'<meta[^>]+(?:property|name)=["\']og:image(?::secure_url)?["\'][^>]+content=["\']([^"\']+)["\']',
        r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\']og:image(?::secure_url)?["\']',
        r'<meta[^>]+(?:property|name)=["\']twitter:image(?::src)?["\'][^>]+content=["\']([^"\']+)["\']',
        r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\']twitter:image(?::src)?["\']',
    ]
    for pat in meta_patterns:
        for m in re.finditer(pat, html, re.I):
            cands.append(normalize_url(page_url, m.group(1)))

    # Dedupe & filter bad URLs
    out = []
    seen = set()
    for u in cands:
        if not u.startswith(("http://", "https://")):
            continue
        low = u.lower()
        if any(bad in low for bad in (".svg", ".ico", "favicon", "sprite", "pixel", "1x1", "avatar", "logo", "opengraph-400x400", "brand_b_", "banniere_logo")):
            continue
        if u not in seen:
            seen.add(u)
            out.append(u)
    return out


def try_shopify_json(url: str) -> list[str]:
    if "/products/" not in url:
        return []
    parsed = urllib.parse.urlsplit(url)
    base_path = parsed.path.rstrip("/")
    if base_path.endswith(".js") or base_path.endswith(".json"):
        return []
    js_url = urllib.parse.urlunsplit((parsed.scheme, parsed.netloc, base_path + ".js", "", ""))
    try:
        raw, _ = http_get(js_url, timeout=7.0, accept="application/json")
        data = json.loads(raw.decode("utf-8", errors="ignore"))
        out = []
        if isinstance(data.get("featured_image"), str):
            out.append(normalize_url(url, data["featured_image"]))
        if isinstance(data.get("images"), list):
            for u in data["images"][:2]:
                if isinstance(u, str):
                    out.append(normalize_url(url, u))
        return out
    except Exception:
        return []


def download_and_save_webp(img_url: str, dest: pathlib.Path) -> tuple[int, int] | None:
    try:
        raw, ctype = http_get(img_url, timeout=10.0, accept="image/webp,image/png,image/jpeg,*/*")
        if "svg" in ctype.lower() or "html" in ctype.lower():
            return None
        im = Image.open(io.BytesIO(raw))
        w, h = im.size
        if w < 180 or h < 120:
            return None
        ratio = max(w / h, h / w)
        if ratio > 3.2:
            return None
        if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
            rgba = im.convert("RGBA")
            bg = Image.new("RGB", rgba.size, (250, 250, 248))
            bg.paste(rgba, mask=rgba.split()[3])
            im = bg
        else:
            im = im.convert("RGB")
        im.thumbnail((640, 480), Image.Resampling.LANCZOS)
        dest.parent.mkdir(parents=True, exist_ok=True)
        im.save(dest, format="WEBP", quality=78, method=5)
        return im.size
    except Exception:
        return None


def fetch_one(item: dict, force: bool = False) -> tuple[str, dict | None, str]:
    pid = item["id"]
    dest = OUT_DIR / f"{pid}.webp"
    if not force and dest.is_file() and dest.stat().st_size > 1500:
        try:
            with Image.open(dest) as im:
                w, h = im.size
            return pid, {"file": f"assets/products/{pid}.webp", "width": w, "height": h, "cached": True}, "cached"
        except Exception:
            pass

    urls_to_try = []
    if item.get("official_url"):
        urls_to_try.append(item["official_url"])
    for src in item.get("sources", []):
        u = src.get("url", "")
        if u and u not in urls_to_try and not any(skip in u for skip in ("youtu.be", "youtube.com", "mp.weixin.qq.com", ".pdf", ".js")):
            urls_to_try.append(u)

    candidates: list[str] = []
    for page_url in urls_to_try[:2]:
        candidates.extend(try_shopify_json(page_url))
        try:
            raw, ctype = http_get(page_url, timeout=9.0, accept="text/html,application/xhtml+xml,*/*", max_bytes=1_500_000)
            if "html" in ctype.lower() or raw[:300].lstrip().startswith(b"<"):
                html = raw.decode("utf-8", errors="ignore")
                candidates.extend(extract_image_candidates(page_url, html))
        except Exception:
            continue
        if candidates:
            break

    for img_url in candidates[:5]:
        dims = download_and_save_webp(img_url, dest)
        if dims:
            return pid, {
                "file": f"assets/products/{pid}.webp",
                "source": img_url,
                "width": dims[0],
                "height": dims[1],
                "fetched_at": str(date.today()),
            }, f"ok ({dims[0]}x{dims[1]})"

    return pid, None, "miss"


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--workers", type=int, default=14)
    args = parser.parse_args()

    data = json.loads(PRODUCTS_JSON.read_text(encoding="utf-8"))
    items = data["products"] + data["archived"]
    existing = json.loads(MANIFEST_JSON.read_text(encoding="utf-8")) if MANIFEST_JSON.exists() else {}

    ok_count = 0
    miss_count = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
        futs = [pool.submit(fetch_one, it, args.force) for it in items]
        for fut in concurrent.futures.as_completed(futs):
            pid, meta, status = fut.result()
            if meta:
                if meta.pop("cached", False) and pid in existing:
                    existing[pid].update(meta)
                else:
                    existing[pid] = meta
                ok_count += 1
            else:
                miss_count += 1

    # Prune stale manifest keys
    valid_ids = {it["id"] for it in items}
    cleaned = {k: existing[k] for k in sorted(existing) if k in valid_ids and (DOCS_DIR / existing[k]["file"]).is_file()}
    MANIFEST_JSON.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST_JSON.write_text(json.dumps(cleaned, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    total_kb = sum((DOCS_DIR / v["file"]).stat().st_size for v in cleaned.values()) // 1024
    print(f"Done: {ok_count}/{len(items)} images ready ({miss_count} misses), total size {total_kb} KB")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
