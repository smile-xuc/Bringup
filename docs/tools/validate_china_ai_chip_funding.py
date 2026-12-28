#!/usr/bin/env python3
"""Validate docs/data/china-ai-chip-funding.json.

Usage:
  python3 docs/tools/validate_china_ai_chip_funding.py
  python3 docs/tools/validate_china_ai_chip_funding.py --check
  python3 docs/tools/validate_china_ai_chip_funding.py --links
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
DATA_PATH = DOCS / "data" / "china-ai-chip-funding.json"
PAGE_PATH = DOCS / "china-ai-chip-funding.html"

SCHEMA = "bringup/china-ai-chip-funding@0.1"
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
ID_RE = re.compile(r"^[a-z0-9-]+$")
ROUTE_IDS = {"cim-3d", "edge", "cloud"}
EVENT_TYPES = {"funding", "ipo", "placement", "filing"}
CURRENCIES = {"人民币", "港元", "美元", ""}
ACCEPT_STATUS = {200, 204, 206, 429}
BROWSER_UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)

META_REQUIRED = ("title", "updated", "verifiedAt", "amountBasis")
ROUTE_REQUIRED = ("id", "name", "short", "desc")
COMPANY_REQUIRED = (
    "id", "name", "route", "positioning", "latest", "tech", "products",
    "progress", "meaning", "sources",
)
LATEST_REQUIRED = ("date", "eventType", "round", "amount", "currency", "investors", "status")
CANDIDATE_REQUIRED = ("name", "route", "summary", "url")
OBS_REQUIRED = ("title", "text", "sources")


def is_date(value: object) -> bool:
    if not isinstance(value, str) or not DATE_RE.match(value):
        return False
    try:
        datetime.strptime(value, "%Y-%m-%d")
    except ValueError:
        return False
    return True


def is_http_url(value: object) -> bool:
    if not isinstance(value, str) or not value.startswith("http"):
        return False
    parsed = urlparse(value)
    return parsed.scheme in {"http", "https"} and bool(parsed.netloc)


def missing_fields(record: dict, required: tuple[str, ...]) -> list[str]:
    return [key for key in required if key not in record]


def collect_urls(payload: dict) -> list[tuple[str, str]]:
    found: list[tuple[str, str]] = []

    def add_sources(label: str, sources: object) -> None:
        if not isinstance(sources, list):
            return
        for index, source in enumerate(sources):
            if isinstance(source, dict) and isinstance(source.get("url"), str):
                found.append((f"{label}.sources[{index}]", source["url"]))

    for index, item in enumerate(payload.get("observations") or []):
        if isinstance(item, dict):
            add_sources(f"observations[{index}]", item.get("sources"))
    for index, item in enumerate(payload.get("companies") or []):
        if isinstance(item, dict):
            name = item.get("id") or index
            add_sources(f"companies[{name}]", item.get("sources"))
    for index, item in enumerate(payload.get("candidates") or []):
        if isinstance(item, dict) and isinstance(item.get("url"), str):
            found.append((f"candidates[{index}]", item["url"]))
    return found


def validate_sources(prefix: str, sources: object, errors: list[str]) -> None:
    if not isinstance(sources, list) or not sources:
        errors.append(f"{prefix}.sources must be a non-empty list")
        return
    for index, source in enumerate(sources):
        label = f"{prefix}.sources[{index}]"
        if not isinstance(source, dict):
            errors.append(f"{label} must be an object")
            continue
        if not isinstance(source.get("label"), str) or not source.get("label"):
            errors.append(f"{label}.label must be a non-empty string")
        if not is_http_url(source.get("url")):
            errors.append(f"{label}.url must start with http, got {source.get('url')!r}")
        published = source.get("publishedAt")
        if published not in (None, "") and not is_date(published):
            errors.append(f"{label}.publishedAt must be YYYY-MM-DD, got {published!r}")


def validate_payload(payload: object) -> list[str]:
    errors: list[str] = []
    if not isinstance(payload, dict):
        return ["JSON root must be an object"]

    for key in ("schema", "meta", "routes", "intro", "observations", "companies"):
        if key not in payload:
            errors.append(f"missing top-level field: {key}")
    if errors:
        return errors

    if payload.get("schema") != SCHEMA:
        errors.append(f'schema must be "{SCHEMA}", got {payload.get("schema")!r}')

    meta = payload.get("meta")
    routes = payload.get("routes")
    intro = payload.get("intro")
    observations = payload.get("observations")
    companies = payload.get("companies")
    candidates = payload.get("candidates", [])

    if not isinstance(meta, dict):
        errors.append("meta must be an object")
        meta = {}
    if not isinstance(routes, list):
        errors.append("routes must be an array")
        routes = []
    if not isinstance(intro, dict):
        errors.append("intro must be an object")
        intro = {}
    if not isinstance(observations, list):
        errors.append("observations must be an array")
        observations = []
    if not isinstance(companies, list):
        errors.append("companies must be an array")
        companies = []
    if candidates is None:
        candidates = []
    if not isinstance(candidates, list):
        errors.append("candidates must be an array")
        candidates = []

    missing_meta = missing_fields(meta, META_REQUIRED)
    if missing_meta:
        errors.append(f"meta missing fields: {', '.join(missing_meta)}")
    for field in ("updated", "verifiedAt"):
        if field in meta and not is_date(meta.get(field)):
            errors.append(f"meta.{field} must be a valid YYYY-MM-DD date, got {meta.get(field)!r}")
    if "companyCount" in meta and meta.get("companyCount") != len(companies):
        errors.append(
            f"meta.companyCount is {meta.get('companyCount')!r}, expected {len(companies)}"
        )
    if not isinstance(meta.get("amountBasis"), str) or not meta.get("amountBasis"):
        errors.append("meta.amountBasis must be a non-empty string")

    if not isinstance(intro.get("lead"), str) or not intro.get("lead"):
        errors.append("intro.lead must be a non-empty string")
    if not isinstance(intro.get("body"), str) or not intro.get("body"):
        errors.append("intro.body must be a non-empty string")

    route_ids: set[str] = set()
    for index, item in enumerate(routes):
        prefix = f"routes[{index}]"
        if not isinstance(item, dict):
            errors.append(f"{prefix} must be an object")
            continue
        missing = missing_fields(item, ROUTE_REQUIRED)
        if missing:
            errors.append(f"{prefix} missing fields: {', '.join(missing)}")
        route_id = item.get("id")
        if route_id not in ROUTE_IDS:
            errors.append(f"{prefix}.id must be one of {sorted(ROUTE_IDS)}, got {route_id!r}")
        elif route_id in route_ids:
            errors.append(f"duplicate route id: {route_id}")
        else:
            route_ids.add(route_id)

    for index, item in enumerate(observations):
        prefix = f"observations[{index}]"
        if not isinstance(item, dict):
            errors.append(f"{prefix} must be an object")
            continue
        missing = missing_fields(item, OBS_REQUIRED)
        if missing:
            errors.append(f"{prefix} missing fields: {', '.join(missing)}")
        validate_sources(prefix, item.get("sources"), errors)

    company_ids: set[str] = set()
    for index, item in enumerate(companies):
        prefix = f"companies[{index}]"
        if not isinstance(item, dict):
            errors.append(f"{prefix} must be an object")
            continue
        missing = missing_fields(item, COMPANY_REQUIRED)
        if missing:
            errors.append(f"{prefix} missing fields: {', '.join(missing)}")
        company_id = item.get("id")
        if not isinstance(company_id, str) or not ID_RE.match(company_id):
            errors.append(f"{prefix}.id must match ^[a-z0-9-]+$, got {company_id!r}")
        elif company_id in company_ids:
            errors.append(f"duplicate company id: {company_id}")
        else:
            company_ids.add(company_id)
            prefix = f"companies[{company_id}]"

        route = item.get("route")
        if route not in route_ids:
            errors.append(f"{prefix}.route {route!r} is not in routes")

        latest = item.get("latest")
        if not isinstance(latest, dict):
            errors.append(f"{prefix}.latest must be an object")
        else:
            missing_latest = missing_fields(latest, LATEST_REQUIRED)
            if missing_latest:
                errors.append(f"{prefix}.latest missing fields: {', '.join(missing_latest)}")
            if not is_date(latest.get("date")):
                errors.append(f"{prefix}.latest.date must be YYYY-MM-DD, got {latest.get('date')!r}")
            if latest.get("eventType") not in EVENT_TYPES:
                errors.append(
                    f"{prefix}.latest.eventType must be one of {sorted(EVENT_TYPES)}, "
                    f"got {latest.get('eventType')!r}"
                )
            if not isinstance(latest.get("amount"), str):
                errors.append(f"{prefix}.latest.amount must be a string keeping the original wording")
            elif not latest.get("amount"):
                errors.append(f"{prefix}.latest.amount must be a non-empty string")
            if latest.get("currency") not in CURRENCIES:
                errors.append(
                    f"{prefix}.latest.currency must be one of {sorted(CURRENCIES)!r}, "
                    f"got {latest.get('currency')!r}"
                )
            investors = latest.get("investors")
            if not isinstance(investors, list) or any(not isinstance(x, str) for x in investors):
                errors.append(f"{prefix}.latest.investors must be an array of strings")

        history = item.get("history", [])
        if history is None:
            history = []
        if not isinstance(history, list):
            errors.append(f"{prefix}.history must be an array")
        else:
            for h_index, event in enumerate(history):
                if not isinstance(event, dict) or not event.get("date") or not event.get("event"):
                    errors.append(f"{prefix}.history[{h_index}] must include date and event")

        validate_sources(prefix, item.get("sources"), errors)

    for index, item in enumerate(candidates):
        prefix = f"candidates[{index}]"
        if not isinstance(item, dict):
            errors.append(f"{prefix} must be an object")
            continue
        missing = missing_fields(item, CANDIDATE_REQUIRED)
        if missing:
            errors.append(f"{prefix} missing fields: {', '.join(missing)}")
        if item.get("route") not in route_ids:
            errors.append(f"{prefix}.route {item.get('route')!r} is not in routes")
        if not is_http_url(item.get("url")):
            errors.append(f"{prefix}.url must start with http, got {item.get('url')!r}")

    return errors


def validate_page() -> list[str]:
    errors: list[str] = []
    if not PAGE_PATH.is_file():
        return [f"missing page: {PAGE_PATH.relative_to(ROOT)}"]
    html = PAGE_PATH.read_text(encoding="utf-8")
    if "data/china-ai-chip-funding.json" not in html:
        errors.append("docs/china-ai-chip-funding.html does not load data/china-ai-chip-funding.json")
    js_path = DOCS / "china-ai-chip-funding.js"
    if not js_path.is_file():
        errors.append("missing docs/china-ai-chip-funding.js")
    else:
        js = js_path.read_text(encoding="utf-8")
        if "data/china-ai-chip-funding.json" not in js:
            errors.append("docs/china-ai-chip-funding.js does not fetch data/china-ai-chip-funding.json")
    css_path = DOCS / "china-ai-chip-funding.css"
    if not css_path.is_file():
        errors.append("missing docs/china-ai-chip-funding.css")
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
    parser = argparse.ArgumentParser(description="Validate China AI chip funding JSON")
    parser.add_argument("--check", action="store_true", help="validate JSON structure and page wiring")
    parser.add_argument("--links", action="store_true", help="request every source URL in the JSON")
    args = parser.parse_args()

    errors: list[str] = []
    payload = None
    if not DATA_PATH.is_file():
        errors.append(f"missing data file: {DATA_PATH.relative_to(ROOT)}")
    else:
        try:
            payload = json.loads(DATA_PATH.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            errors.append(f"JSON parse error: {exc}")

    if payload is not None:
        errors.extend(validate_payload(payload))
    errors.extend(validate_page())

    if args.links and isinstance(payload, dict) and not errors:
        errors.extend(check_links(payload))

    if errors:
        for error in errors:
            print(f"ERROR: {error}", file=sys.stderr)
        return 1

    assert isinstance(payload, dict)
    print(
        "china-ai-chip-funding.json 校验通过"
        f"（{len(payload['companies'])} 家公司 · "
        f"{len(payload.get('candidates') or [])} 家候选）"
    )
    if args.links:
        print("来源链接检查通过")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
