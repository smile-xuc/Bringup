#!/usr/bin/env python3
"""Validate docs/data/ces-2027.json.

Usage:
  python3 docs/tools/validate_ces_2027.py
  python3 docs/tools/validate_ces_2027.py --check
  python3 docs/tools/validate_ces_2027.py --links
"""
from __future__ import annotations

import argparse
import json
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs"
DATA_PATH = DOCS / "data" / "ces-2027.json"
PRODUCTS_PATH = DOCS / "data" / "products.json"
PAGE_PATH = DOCS / "ces-2027.html"
JS_PATH = DOCS / "ces-2027.js"
CSS_PATH = DOCS / "ces-2027.css"

SCHEMA = "bringup/ces-2027@0.1"
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
ID_RE = re.compile(r"^[a-z0-9-]+$")
BOOTH_RE = re.compile(r"^\d{5}$")
UNKNOWN_BOOTH = "展位未公开"
STATUSES = {"new", "listed"}
ACCEPT_STATUS = {200, 204, 206, 429}
BROWSER_UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)

META_REQUIRED = (
    "title",
    "description",
    "location",
    "start_date",
    "end_date",
    "updated_at",
    "note",
)
PRODUCT_REQUIRED = (
    "id",
    "name",
    "company",
    "catalog_status",
    "venue",
    "booth",
    "theme",
    "category",
    "category_name",
    "price_note",
    "why_watch",
    "ask_on_site",
    "source_url",
    "source_label",
)


def is_date(value: object) -> bool:
    if not isinstance(value, str) or not DATE_RE.match(value):
        return False
    try:
        datetime.strptime(value, "%Y-%m-%d")
    except ValueError:
        return False
    return True


def is_https_url(value: object) -> bool:
    if not isinstance(value, str):
        return False
    parsed = urlparse(value)
    return parsed.scheme == "https" and bool(parsed.netloc)


def nonempty_str(value: object) -> bool:
    return isinstance(value, str) and bool(value.strip())


def load_json(path: Path) -> tuple[object | None, str | None]:
    try:
        return json.loads(path.read_text(encoding="utf-8")), None
    except FileNotFoundError:
        return None, f"missing data file: {path.relative_to(ROOT)}"
    except json.JSONDecodeError as exc:
        return None, f"JSON parse error in {path.relative_to(ROOT)}: {exc}"


def catalog_index(payload: dict) -> tuple[dict[str, dict], set[str], dict[str, dict]]:
    items: dict[str, dict] = {}
    archived: set[str] = set()
    categories: dict[str, dict] = {}
    for category in payload.get("categories") or []:
        if isinstance(category, dict) and isinstance(category.get("id"), str):
            categories[category["id"]] = category
    for item in payload.get("products") or []:
        if isinstance(item, dict) and isinstance(item.get("id"), str):
            items[item["id"]] = item
            if item.get("archived"):
                archived.add(item["id"])
    compact = payload.get("compact") or {}
    if isinstance(compact, dict):
        for group in compact.values():
            if not isinstance(group, list):
                continue
            for item in group:
                if isinstance(item, dict) and isinstance(item.get("id"), str):
                    items[item["id"]] = item
    for item in payload.get("archived") or []:
        if isinstance(item, dict) and isinstance(item.get("id"), str):
            archived.add(item["id"])
            items.setdefault(item["id"], item)
    return items, archived, categories


def category_names_match(category: dict, category_name: str) -> bool:
    name = category.get("name")
    num = category.get("num")
    allowed = {name}
    if isinstance(num, str) and isinstance(name, str):
        allowed.add(f"{num} {name}")
    return category_name in allowed


def collect_urls(payload: dict) -> list[tuple[str, str]]:
    found: list[tuple[str, str]] = []
    for index, item in enumerate(payload.get("products") or []):
        if not isinstance(item, dict):
            continue
        prefix = f"products[{item.get('id') or index}]"
        if isinstance(item.get("source_url"), str):
            found.append((f"{prefix}.source_url", item["source_url"]))
        extras = item.get("additional_sources") or []
        if isinstance(extras, list):
            for extra_index, extra in enumerate(extras):
                if isinstance(extra, dict) and isinstance(extra.get("url"), str):
                    found.append((f"{prefix}.additional_sources[{extra_index}]", extra["url"]))
    return found


def validate_enum_list(label: str, items: object, errors: list[str]) -> dict[str, str]:
    mapping: dict[str, str] = {}
    names: set[str] = set()
    if not isinstance(items, list) or not items:
        errors.append(f"{label} must be a non-empty array")
        return mapping
    for index, item in enumerate(items):
        prefix = f"{label}[{index}]"
        if not isinstance(item, dict):
            errors.append(f"{prefix} must be an object")
            continue
        item_id = item.get("id")
        name = item.get("name")
        if not nonempty_str(item_id) or not ID_RE.match(str(item_id)):
            errors.append(f"{prefix}.id must match ^[a-z0-9-]+$, got {item_id!r}")
            continue
        if item_id in mapping:
            errors.append(f"duplicate {label} id: {item_id}")
        if not nonempty_str(name):
            errors.append(f"{prefix}.name must be a non-empty string")
            continue
        if name in names:
            errors.append(f"duplicate {label} name: {name}")
        names.add(name)
        mapping[item_id] = name
    return mapping


def validate_payload(payload: object, products_payload: object) -> list[str]:
    errors: list[str] = []
    if not isinstance(payload, dict):
        return ["JSON root must be an object"]

    for key in ("schema", "meta", "themes", "venues", "products"):
        if key not in payload:
            errors.append(f"missing top-level field: {key}")
    if errors:
        return errors

    if payload.get("schema") != SCHEMA:
        errors.append(f'schema must be "{SCHEMA}", got {payload.get("schema")!r}')

    meta = payload.get("meta")
    if not isinstance(meta, dict):
        errors.append("meta must be an object")
        meta = {}
    missing_meta = [key for key in META_REQUIRED if key not in meta]
    if missing_meta:
        errors.append(f"meta missing fields: {', '.join(missing_meta)}")
    for field in META_REQUIRED:
        if field in meta and field not in {"start_date", "end_date", "updated_at"}:
            if not nonempty_str(meta.get(field)):
                errors.append(f"meta.{field} must be a non-empty string")
    for field in ("start_date", "end_date", "updated_at"):
        if field in meta and not is_date(meta.get(field)):
            errors.append(f"meta.{field} must be a valid YYYY-MM-DD date, got {meta.get(field)!r}")
    if is_date(meta.get("start_date")) and is_date(meta.get("end_date")):
        if meta["start_date"] > meta["end_date"]:
            errors.append("meta.start_date must not be later than meta.end_date")

    themes = validate_enum_list("themes", payload.get("themes"), errors)
    venues = validate_enum_list("venues", payload.get("venues"), errors)
    theme_names = set(themes.values())
    venue_names = set(venues.values())

    products = payload.get("products")
    if not isinstance(products, list) or not products:
        errors.append("products must be a non-empty array")
        return errors

    catalog_items: dict[str, dict] = {}
    archived_ids: set[str] = set()
    categories: dict[str, dict] = {}
    if isinstance(products_payload, dict):
        catalog_items, archived_ids, categories = catalog_index(products_payload)
    else:
        errors.append("docs/data/products.json must be an object")

    seen_ids: set[str] = set()
    seen_names: set[str] = set()
    statuses: set[str] = set()

    for index, item in enumerate(products):
        prefix = f"products[{index}]"
        if not isinstance(item, dict):
            errors.append(f"{prefix} must be an object")
            continue
        missing = [key for key in PRODUCT_REQUIRED if key not in item]
        if missing:
            errors.append(f"{prefix} missing fields: {', '.join(missing)}")
        for field in PRODUCT_REQUIRED:
            if field in item and not nonempty_str(item.get(field)):
                errors.append(f"{prefix}.{field} must be a non-empty string")

        product_id = item.get("id")
        if isinstance(product_id, str) and ID_RE.match(product_id):
            if product_id in seen_ids:
                errors.append(f"duplicate product id: {product_id}")
            else:
                seen_ids.add(product_id)
                prefix = f"products[{product_id}]"
        elif "id" in item:
            errors.append(f"{prefix}.id must match ^[a-z0-9-]+$, got {product_id!r}")

        name = item.get("name")
        if nonempty_str(name):
            if name in seen_names:
                errors.append(f"duplicate product name: {name}")
            else:
                seen_names.add(name)

        status = item.get("catalog_status")
        if status not in STATUSES:
            errors.append(f"{prefix}.catalog_status must be new or listed, got {status!r}")
        else:
            statuses.add(status)

        theme = item.get("theme")
        if nonempty_str(theme) and theme not in theme_names:
            errors.append(f"{prefix}.theme {theme!r} is not in themes")
        venue = item.get("venue")
        if nonempty_str(venue) and venue not in venue_names:
            errors.append(f"{prefix}.venue {venue!r} is not in venues")

        booth = item.get("booth")
        if nonempty_str(booth) and booth != UNKNOWN_BOOTH and not BOOTH_RE.match(booth):
            errors.append(f"{prefix}.booth must be a 5-digit string or {UNKNOWN_BOOTH}, got {booth!r}")
        if venue == UNKNOWN_BOOTH and booth != UNKNOWN_BOOTH:
            errors.append(f"{prefix}: venue is {UNKNOWN_BOOTH} so booth must also be {UNKNOWN_BOOTH}")
        if booth == UNKNOWN_BOOTH and venue != UNKNOWN_BOOTH:
            errors.append(f"{prefix}: booth is {UNKNOWN_BOOTH} so venue must also be {UNKNOWN_BOOTH}")

        ask = item.get("ask_on_site")
        if nonempty_str(ask) and not ask.endswith("？"):
            errors.append(f"{prefix}.ask_on_site must end with a Chinese question mark")

        category_id = item.get("category")
        category_name = item.get("category_name")
        category = categories.get(category_id) if isinstance(category_id, str) else None
        if category_id and category is None:
            errors.append(f"{prefix}.category {category_id!r} is not in products.json")
        elif category and nonempty_str(category_name) and not category_names_match(category, category_name):
            errors.append(
                f"{prefix}.category_name {category_name!r} does not match products.json "
                f"({category.get('name')!r})"
            )

        if not is_https_url(item.get("source_url")):
            errors.append(f"{prefix}.source_url must be an HTTPS URL with a hostname, got {item.get('source_url')!r}")

        extras = item.get("additional_sources", [])
        if extras is None:
            extras = []
        if extras != [] and not isinstance(extras, list):
            errors.append(f"{prefix}.additional_sources must be an array")
        elif isinstance(extras, list):
            for extra_index, extra in enumerate(extras):
                extra_prefix = f"{prefix}.additional_sources[{extra_index}]"
                if not isinstance(extra, dict):
                    errors.append(f"{extra_prefix} must be an object")
                    continue
                if not nonempty_str(extra.get("label")):
                    errors.append(f"{extra_prefix}.label must be a non-empty string")
                if not is_https_url(extra.get("url")):
                    errors.append(f"{extra_prefix}.url must be an HTTPS URL with a hostname")

        catalog_id = item.get("product_id")
        if status == "listed":
            if not nonempty_str(catalog_id):
                errors.append(f"{prefix}.product_id is required for listed products")
            elif catalog_id not in catalog_items:
                errors.append(f"{prefix}.product_id {catalog_id!r} is not in products.json")
            else:
                catalog_item = catalog_items[catalog_id]
                if catalog_id in archived_ids or catalog_item.get("archived"):
                    errors.append(f"{prefix}.product_id {catalog_id!r} points to an archived product")
                if category_id and catalog_item.get("category") not in (None, category_id):
                    errors.append(
                        f"{prefix}.product_id {catalog_id!r} category is "
                        f"{catalog_item.get('category')!r}, expected {category_id!r}"
                    )
        elif status == "new":
            if catalog_id in (None, ""):
                pass
            elif not nonempty_str(catalog_id):
                errors.append(f"{prefix}.product_id must be null or a non-empty string")
            elif catalog_id not in catalog_items:
                errors.append(f"{prefix}.product_id {catalog_id!r} is not in products.json")
            else:
                catalog_item = catalog_items[catalog_id]
                if catalog_id in archived_ids or catalog_item.get("archived"):
                    errors.append(f"{prefix}.product_id {catalog_id!r} points to an archived product")
                if category_id and catalog_item.get("category") not in (None, category_id):
                    errors.append(
                        f"{prefix}.product_id {catalog_id!r} category is "
                        f"{catalog_item.get('category')!r}, expected {category_id!r}"
                    )

    if statuses and statuses != STATUSES:
        missing_status = ", ".join(sorted(STATUSES - statuses))
        errors.append(f"products must include both catalog_status values; missing {missing_status}")

    return errors


def validate_page() -> list[str]:
    errors: list[str] = []
    if not PAGE_PATH.is_file():
        return [f"missing page: {PAGE_PATH.relative_to(ROOT)}"]
    html = PAGE_PATH.read_text(encoding="utf-8")
    if "ces-2027.css" not in html:
        errors.append("docs/ces-2027.html does not reference ces-2027.css")
    if "ces-2027.js" not in html:
        errors.append("docs/ces-2027.html does not reference ces-2027.js")
    if 'href="index.html#ces-2027"' not in html:
        errors.append("docs/ces-2027.html is missing the back link to the homepage CES entry")
    if not CSS_PATH.is_file():
        errors.append("missing docs/ces-2027.css")
    if not JS_PATH.is_file():
        errors.append("missing docs/ces-2027.js")
    else:
        js = JS_PATH.read_text(encoding="utf-8")
        if "data/ces-2027.json" not in js:
            errors.append("docs/ces-2027.js does not fetch data/ces-2027.json")
    return errors


def check_url(url: str) -> tuple[bool, str]:
    request = urllib.request.Request(
        url,
        method="GET",
        headers={
            "User-Agent": BROWSER_UA,
            "Accept": "text/html,application/xhtml+xml,application/pdf;q=0.9,*/*;q=0.8",
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            status = getattr(response, "status", None) or response.getcode()
            if status in ACCEPT_STATUS:
                return True, str(status)
            return False, f"HTTP {status}"
    except urllib.error.HTTPError as exc:
        if exc.code in ACCEPT_STATUS:
            return True, str(exc.code)
        return False, f"HTTP {exc.code}"
    except Exception as exc:  # noqa: BLE001 - report any network failure
        return False, str(exc)


def check_links(payload: dict) -> list[str]:
    errors: list[str] = []
    seen: set[str] = set()
    for label, url in collect_urls(payload):
        if url in seen:
            continue
        seen.add(url)
        ok, detail = check_url(url)
        if ok:
            print(f"OK  {detail}  {url}")
        else:
            errors.append(f"{label}: {url} -> {detail}")
            print(f"ERR {detail}  {url}", file=sys.stderr)
    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate CES 2027 JSON")
    parser.add_argument("--check", action="store_true", help="validate JSON structure and page wiring")
    parser.add_argument("--links", action="store_true", help="request every source URL in the JSON")
    args = parser.parse_args()

    errors: list[str] = []
    payload, data_error = load_json(DATA_PATH)
    if data_error:
        errors.append(data_error)
    products_payload, products_error = load_json(PRODUCTS_PATH)
    if products_error:
        errors.append(products_error)

    if payload is not None:
        errors.extend(validate_payload(payload, products_payload))
    errors.extend(validate_page())

    if args.links and isinstance(payload, dict) and not errors:
        errors.extend(check_links(payload))

    if errors:
        for error in errors:
            print(f"ERROR: {error}", file=sys.stderr)
        return 1

    assert isinstance(payload, dict)
    products = payload.get("products") or []
    new_count = sum(1 for item in products if isinstance(item, dict) and item.get("catalog_status") == "new")
    listed_count = sum(1 for item in products if isinstance(item, dict) and item.get("catalog_status") == "listed")
    print(
        "ces-2027.json 校验通过"
        f"（{len(products)} 款 · {new_count} 款 CES 新收录 · {listed_count} 款真机图鉴已收录）"
    )
    if args.links:
        print("来源链接检查通过")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
