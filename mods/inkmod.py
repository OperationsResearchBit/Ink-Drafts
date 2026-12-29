#!/usr/bin/env python3
"""InkMod v1 sandbox CLI: validate, preview, and package declarative map packs."""
from __future__ import annotations

import argparse
import json
import sys
import zipfile
from pathlib import Path
from xml.sax.saxutils import escape

MAX_FILE_BYTES = 1_000_000
MAX_MAP_CELLS = 40_000


class ModError(Exception):
    pass


def read_json(path: Path):
    if path.stat().st_size > MAX_FILE_BYTES:
        raise ModError(f"{path}: file exceeds {MAX_FILE_BYTES} bytes")
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise ModError(f"{path}: invalid UTF-8 JSON: {exc}") from exc


def require(condition, message):
    if not condition:
        raise ModError(message)


def safe_map_path(root: Path, relative: str) -> Path:
    require(isinstance(relative, str) and relative, "map path must be a non-empty string")
    p = Path(relative)
    require(not p.is_absolute() and ".." not in p.parts, f"unsafe map path: {relative}")
    target = (root / p).resolve()
    base = root.resolve()
    require(target == base or base in target.parents, f"map path escapes pack: {relative}")
    require(target.is_file(), f"missing map file: {relative}")
    require(target.suffix.lower() == ".json", f"map must be JSON: {relative}")
    return target


def validate_pack(pack_dir: Path):
    root = pack_dir.resolve()
    manifest_path = root / "mod.json"
    require(manifest_path.is_file(), f"missing manifest: {manifest_path}")
    manifest = read_json(manifest_path)
    require(isinstance(manifest, dict), "mod.json must be an object")
    require(manifest.get("format") == "ink-map-pack", "format must be 'ink-map-pack'")
    require(manifest.get("formatVersion") == 1, "formatVersion must be 1")
    for key in ("id", "name", "author", "description"):
        require(isinstance(manifest.get(key), str) and manifest[key].strip(), f"manifest {key} is required")
    maps = manifest.get("maps")
    require(isinstance(maps, list) and maps, "manifest maps must be a non-empty array")
    loaded = []
    seen_map_ids = set()
    for rel in maps:
        path = safe_map_path(root, rel)
        data = read_json(path)
        validate_map(data, rel)
        require(data["id"] not in seen_map_ids, f"duplicate map id: {data['id']}")
        seen_map_ids.add(data["id"])
        loaded.append((rel, path, data))
    return manifest, loaded


def validate_map(data, label="map"):
    require(isinstance(data, dict), f"{label}: map must be an object")
    for key in ("id", "name"):
        require(isinstance(data.get(key), str) and data[key].strip(), f"{label}: {key} is required")
    width, height = data.get("width"), data.get("height")
    require(type(width) is int and type(height) is int, f"{label}: width and height must be integers")
    require(1 <= width <= 200 and 1 <= height <= 200, f"{label}: dimensions must be 1..200")
    require(width * height <= MAX_MAP_CELLS, f"{label}: map is too large")

    collections = {}
    all_ids = set()
    for key in ("terrain", "nodes", "actors", "objectives", "events"):
        value = data.get(key, [])
        require(isinstance(value, list), f"{label}: {key} must be an array")
        collections[key] = value
        local = set()
        for item in value:
            require(isinstance(item, dict), f"{label}: each {key} entry must be an object")
            ident = item.get("id")
            require(isinstance(ident, str) and ident.strip(), f"{label}: {key} entry needs an id")
            require(ident not in local, f"{label}: duplicate {key} id: {ident}")
            local.add(ident)
            require(ident not in all_ids, f"{label}: IDs must be globally unique: {ident}")
            all_ids.add(ident)

    node_ids = {n["id"] for n in collections["nodes"]}
    for item in collections["nodes"]:
        check_point(item, width, height, label)
    for item in collections["terrain"]:
        for key in ("x", "y", "w", "h"):
            require(type(item.get(key)) is int, f"{label}: terrain {item['id']} needs integer {key}")
        x, y, w, h = (item[k] for k in ("x", "y", "w", "h"))
        require(w > 0 and h > 0 and x >= 0 and y >= 0 and x + w <= width and y + h <= height,
                f"{label}: terrain {item['id']} is outside map bounds")
    for actor in collections["actors"]:
        require(actor.get("spawn") in node_ids, f"{label}: actor {actor['id']} has unknown spawn node")
        require(isinstance(actor.get("capabilities", []), list), f"{label}: actor capabilities must be an array")
        require(isinstance(actor.get("orders", []), list), f"{label}: actor orders must be an array")
    for objective in collections["objectives"]:
        require(objective.get("node") in node_ids, f"{label}: objective {objective['id']} has unknown node")
        require(isinstance(objective.get("complete_when"), str), f"{label}: objective {objective['id']} needs complete_when")
    for event in collections["events"]:
        require(isinstance(event.get("trigger"), str) and isinstance(event.get("effect"), dict),
                f"{label}: event {event['id']} needs trigger and effect")


def check_point(item, width, height, label):
    for key in ("x", "y"):
        require(type(item.get(key)) is int, f"{label}: node {item['id']} needs integer {key}")
    require(0 <= item["x"] < width and 0 <= item["y"] < height,
            f"{label}: node {item['id']} is outside map bounds")


def preview(pack_dir: Path, loaded, output: Path):
    _, _, data = loaded[0]
    cell = 32
    width, height = data["width"] * cell, data["height"] * cell
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">',
             '<rect width="100%" height="100%" fill="#eee9dc"/>']
    for t in data.get("terrain", []):
        colors = {"road": "#b9b5ac", "building": "#777b82", "water": "#8bb9cf",
                  "park": "#9fbd91", "hazard": "#d99b72", "shop": "#c6a6c9",
                  "service": "#d5bd7b", "parking": "#aaa9a4"}
        fill = colors.get(t.get("kind"), "#c8c8c8")
        parts.append(f'<rect x="{t["x"]*cell}" y="{t["y"]*cell}" width="{t["w"]*cell}" height="{t["h"]*cell}" fill="{fill}" stroke="#fff" stroke-width="2"/>')
    for n in data.get("nodes", []):
        cx, cy = n["x"]*cell + cell/2, n["y"]*cell + cell/2
        parts.append(f'<circle cx="{cx:g}" cy="{cy:g}" r="7" fill="#fff" stroke="#222" stroke-width="2"/>')
        parts.append(f'<text x="{cx+9:g}" y="{cy+4:g}" font-family="sans-serif" font-size="10" fill="#222">{escape(n["id"])}</text>')
    parts.append(f'<text x="8" y="16" font-family="sans-serif" font-size="12" font-weight="bold" fill="#222">{escape(data["name"])}</text></svg>')
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text("\n".join(parts), encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(prog="inkmod", description="Validate, preview, and package InkMod v1 map packs.")
    sub = parser.add_subparsers(dest="command", required=True)
    for command in ("validate", "preview", "pack"):
        p = sub.add_parser(command)
        p.add_argument("pack", type=Path)
        if command in ("preview", "pack"):
            p.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    try:
        manifest, loaded = validate_pack(args.pack)
        if args.command == "validate":
            print(f"OK: {manifest['name']} — {len(loaded)} map(s) valid")
        elif args.command == "preview":
            preview(args.pack, loaded, args.out)
            print(f"Preview written: {args.out}")
        else:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            with zipfile.ZipFile(args.out, "w", compression=zipfile.ZIP_DEFLATED) as archive:
                archive.write(args.pack / "mod.json", "mod.json")
                for rel, path, _ in loaded:
                    archive.write(path, rel)
            print(f"Pack written: {args.out}")
    except (ModError, OSError, KeyError) as exc:
        print(f"inkmod: error: {exc}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
