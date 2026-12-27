#!/usr/bin/env python3
"""Validate docs/data/edge-inference.json and the edge-inference page split.

Usage:
  python3 docs/tools/validate_edge_inference.py
  python3 docs/tools/validate_edge_inference.py --check
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import datetime
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs"
DATA_PATH = DOCS / "data" / "edge-inference.json"
PAGE_PATH = DOCS / "edge-inference.html"

SCHEMA = "bringup/edge-inference@0.1"
PRICE_BASIS = "公开市场价格参考"
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")

MODEL_REQUIRED = (
    "id", "name", "short", "released", "tier", "tierLabel", "arch", "isMoE", "core",
    "layers", "hidden", "totalB", "activeB", "quant", "weightGiB", "activeGB",
    "mlxActiveGB", "kvFp16Bytes", "kvQ8Bytes", "kvQ4Bytes", "fixedStateMiB",
    "kvReadCap", "url", "note", "cloudLiveOr", "cloudOrLowIn", "cloudOrLowOut",
    "cloudOrLowCache", "cloudOrStdIn", "cloudOrStdOut", "cloudOrStdCache",
    "cloudCnOffIn", "cloudCnOffOut", "cloudCnOffCache", "cloudOrLowLabel",
    "cloudOrStdLabel", "cloudCnOffLabel", "cloudProvider", "cloudUrl",
    "cloud_price_type", "cloud_price_basis", "cloud_verified_at",
)
HW_REQUIRED = (
    "id", "name", "fullName", "vendor", "cat", "device", "ram", "ramText",
    "usableGiB", "bw", "bwText", "int8Tops", "int8Short", "int8Text", "int8Detail",
    "effGemmTF", "ggufGemmTF", "moePpFactor", "mbuDense", "mbuMoE", "ggufMbuScale",
    "dispMs", "denseDispFactor", "useMlxAct", "tdpW", "llmWallW", "tdpText",
    "powerDetail", "linkGBs", "linkRawGBs", "linkShort", "linkText", "linkDetail",
    "canCluster", "price", "priceText", "priceDetail", "sources", "stage", "route",
    "stageTag", "priceEst", "isDiscreteGpu", "price_type", "price_basis", "verified_at",
)
BENCH_REQUIRED = (
    "h", "m", "pp", "tg", "stack", "spec", "prio", "ctx", "label", "note", "url",
    "data_type", "verified_at",
)
CLOUD_PRICE_FIELDS = (
    "cloudOrLowIn", "cloudOrLowOut", "cloudOrLowCache",
    "cloudOrStdIn", "cloudOrStdOut", "cloudOrStdCache",
    "cloudCnOffIn", "cloudCnOffOut", "cloudCnOffCache",
)
DATA_TYPES = {"measured", "estimated"}
STAGES = {"prod", "next"}


def is_date(value: object) -> bool:
    if not isinstance(value, str) or not DATE_RE.match(value):
        return False
    try:
        datetime.strptime(value, "%Y-%m-%d")
    except ValueError:
        return False
    return True


def is_number(value: object) -> bool:
    return isinstance(value, (int, float)) and not isinstance(value, bool)


def is_https_url(value: object) -> bool:
    if not isinstance(value, str) or not value.startswith("https://"):
        return False
    parsed = urlparse(value)
    return parsed.scheme == "https" and bool(parsed.netloc)


def missing_fields(record: dict, required: tuple[str, ...]) -> list[str]:
    return [key for key in required if key not in record]


def validate_payload(payload: object) -> list[str]:
    errors: list[str] = []
    if not isinstance(payload, dict):
        return ["JSON root must be an object"]

    for key in ("schema", "meta", "models", "hw", "benchmarks"):
        if key not in payload:
            errors.append(f"missing top-level field: {key}")
    if errors:
        return errors

    if payload.get("schema") != SCHEMA:
        errors.append(f'schema must be "{SCHEMA}", got {payload.get("schema")!r}')

    meta = payload.get("meta")
    models = payload.get("models")
    hw = payload.get("hw")
    benchmarks = payload.get("benchmarks")
    if not isinstance(meta, dict):
        errors.append("meta must be an object")
        meta = {}
    if not isinstance(models, list):
        errors.append("models must be an array")
        models = []
    if not isinstance(hw, list):
        errors.append("hw must be an array")
        hw = []
    if not isinstance(benchmarks, list):
        errors.append("benchmarks must be an array")
        benchmarks = []

    if meta.get("mode") != "public":
        errors.append(f'meta.mode must be "public", got {meta.get("mode")!r}')
    if meta.get("priceBasis") != PRICE_BASIS:
        errors.append(f'meta.priceBasis must be "{PRICE_BASIS}", got {meta.get("priceBasis")!r}')

    for field in ("priceDate", "verified_at"):
        if not is_date(meta.get(field)):
            errors.append(f"meta.{field} must be a valid YYYY-MM-DD date, got {meta.get(field)!r}")

    next_count = sum(1 for item in hw if isinstance(item, dict) and item.get("stage") == "next")
    expected_counts = {
        "hwCount": len(hw),
        "nextCount": next_count,
        "modelCount": len(models),
        "benchmarkCount": len(benchmarks),
    }
    for field, actual in expected_counts.items():
        value = meta.get(field)
        if value != actual:
            errors.append(f"meta.{field} is {value!r}, expected {actual}")

    hw_ids: set[str] = set()
    for index, item in enumerate(hw):
        prefix = f"hw[{index}]"
        if not isinstance(item, dict):
            errors.append(f"{prefix} must be an object")
            continue
        missing = missing_fields(item, HW_REQUIRED)
        if missing:
            errors.append(f"{prefix} missing fields: {', '.join(missing)}")
        hw_id = item.get("id")
        if not isinstance(hw_id, str) or not hw_id:
            errors.append(f"{prefix}.id must be a non-empty string")
        elif hw_id in hw_ids:
            errors.append(f"duplicate hw id: {hw_id}")
        else:
            hw_ids.add(hw_id)
            prefix = f"hw[{hw_id}]"

        stage = item.get("stage")
        if stage not in STAGES:
            errors.append(f'{prefix}.stage must be "prod" or "next", got {stage!r}')

        price_est = item.get("priceEst")
        price_type = item.get("price_type")
        if price_type not in DATA_TYPES:
            errors.append(f'{prefix}.price_type must be "measured" or "estimated", got {price_type!r}')
        elif price_est is True and price_type != "estimated":
            errors.append(f"{prefix}.price_type must be estimated when priceEst is true")
        elif price_est is False and price_type != "measured":
            errors.append(f"{prefix}.price_type must be measured when priceEst is false")
        elif price_est not in (True, False):
            errors.append(f"{prefix}.priceEst must be true or false, got {price_est!r}")

        if item.get("price_basis") != PRICE_BASIS:
            errors.append(f'{prefix}.price_basis must be "{PRICE_BASIS}", got {item.get("price_basis")!r}')
        if not is_date(item.get("verified_at")):
            errors.append(f"{prefix}.verified_at must be a valid YYYY-MM-DD date, got {item.get('verified_at')!r}")

        sources = item.get("sources")
        if not isinstance(sources, list) or not sources:
            errors.append(f"{prefix}.sources must be a non-empty list")
        else:
            for s_index, source in enumerate(sources):
                if (
                    not isinstance(source, list)
                    or len(source) != 2
                    or not isinstance(source[0], str)
                    or not source[0]
                    or not is_https_url(source[1])
                ):
                    errors.append(
                        f"{prefix}.sources[{s_index}] must be [title, https://...] , got {source!r}"
                    )

    model_ids: set[str] = set()
    for index, item in enumerate(models):
        prefix = f"models[{index}]"
        if not isinstance(item, dict):
            errors.append(f"{prefix} must be an object")
            continue
        missing = missing_fields(item, MODEL_REQUIRED)
        if missing:
            errors.append(f"{prefix} missing fields: {', '.join(missing)}")
        model_id = item.get("id")
        if not isinstance(model_id, str) or not model_id:
            errors.append(f"{prefix}.id must be a non-empty string")
        elif model_id in model_ids:
            errors.append(f"duplicate model id: {model_id}")
        else:
            model_ids.add(model_id)
            prefix = f"models[{model_id}]"

        if not is_https_url(item.get("url")):
            errors.append(f"{prefix}.url must be a valid https:// URL, got {item.get('url')!r}")
        if not is_https_url(item.get("cloudUrl")):
            errors.append(f"{prefix}.cloudUrl must be a valid https:// URL, got {item.get('cloudUrl')!r}")

        live = item.get("cloudLiveOr")
        price_type = item.get("cloud_price_type")
        if price_type not in DATA_TYPES:
            errors.append(
                f'{prefix}.cloud_price_type must be "measured" or "estimated", got {price_type!r}'
            )
        elif live is True and price_type != "measured":
            errors.append(f"{prefix}.cloud_price_type must be measured when cloudLiveOr is true")
        elif live is False and price_type != "estimated":
            errors.append(f"{prefix}.cloud_price_type must be estimated when cloudLiveOr is false")
        elif live not in (True, False):
            errors.append(f"{prefix}.cloudLiveOr must be true or false, got {live!r}")

        if item.get("cloud_price_basis") != PRICE_BASIS:
            errors.append(
                f'{prefix}.cloud_price_basis must be "{PRICE_BASIS}", got {item.get("cloud_price_basis")!r}'
            )
        if not is_date(item.get("cloud_verified_at")):
            errors.append(
                f"{prefix}.cloud_verified_at must be a valid YYYY-MM-DD date, got {item.get('cloud_verified_at')!r}"
            )

        for field in CLOUD_PRICE_FIELDS:
            value = item.get(field)
            if not is_number(value) or value < 0:
                errors.append(f"{prefix}.{field} must be a number >= 0, got {value!r}")

    for index, item in enumerate(benchmarks):
        prefix = f"benchmarks[{index}]"
        if not isinstance(item, dict):
            errors.append(f"{prefix} must be an object")
            continue
        missing = missing_fields(item, BENCH_REQUIRED)
        if missing:
            errors.append(f"{prefix} missing fields: {', '.join(missing)}")

        hw_id = item.get("h")
        model_id = item.get("m")
        prefix = f"benchmarks[{index}:{hw_id}/{model_id}]"
        if hw_id not in hw_ids:
            errors.append(f"{prefix}.h {hw_id!r} is not in hw")
        if model_id not in model_ids:
            errors.append(f"{prefix}.m {model_id!r} is not in models")

        data_type = item.get("data_type")
        if data_type not in DATA_TYPES:
            errors.append(f'{prefix}.data_type must be "measured" or "estimated", got {data_type!r}')
        if not is_date(item.get("verified_at")):
            errors.append(f"{prefix}.verified_at must be a valid YYYY-MM-DD date, got {item.get('verified_at')!r}")
        if not is_https_url(item.get("url")):
            errors.append(f"{prefix}.url must be a valid https:// URL, got {item.get('url')!r}")

        tg = item.get("tg")
        if not is_number(tg) or tg <= 0:
            errors.append(f"{prefix}.tg must be a positive number, got {tg!r}")
        pp = item.get("pp")
        if pp is not None and (not is_number(pp) or pp <= 0):
            errors.append(f"{prefix}.pp must be null or a positive number, got {pp!r}")
        spec = item.get("spec")
        if spec not in (True, False, None):
            errors.append(f"{prefix}.spec must be true, false, or null, got {spec!r}")

    return errors


def validate_page() -> list[str]:
    errors: list[str] = []
    if not PAGE_PATH.is_file():
        return [f"missing page: {PAGE_PATH.relative_to(ROOT)}"]
    html = PAGE_PATH.read_text(encoding="utf-8")
    if 'id="appPayload"' in html:
        errors.append('docs/edge-inference.html still contains id="appPayload"')
    if "data/edge-inference.json" not in html:
        errors.append("docs/edge-inference.html does not load data/edge-inference.json")
    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate edge-inference JSON and page split")
    parser.add_argument("--check", action="store_true", help="validate JSON and page consistency")
    parser.parse_args()

    errors: list[str] = []
    if not DATA_PATH.is_file():
        errors.append(f"missing data file: {DATA_PATH.relative_to(ROOT)}")
        payload = None
    else:
        try:
            payload = json.loads(DATA_PATH.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            errors.append(f"JSON parse error: {exc}")
            payload = None

    if payload is not None:
        errors.extend(validate_payload(payload))
    errors.extend(validate_page())

    if errors:
        for error in errors:
            print(f"ERROR: {error}", file=sys.stderr)
        return 1

    assert isinstance(payload, dict)
    print(
        "edge-inference.json 校验通过"
        f"（{payload['meta']['modelCount']} 个模型 · "
        f"{payload['meta']['hwCount']} 个硬件 · "
        f"{payload['meta']['benchmarkCount']} 条基准）"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
