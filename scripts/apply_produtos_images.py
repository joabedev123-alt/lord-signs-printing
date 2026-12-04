from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(r"d:\Patricia - grafica")
SERVICES_TS = ROOT / "src" / "content" / "services.ts"
MANIFEST = ROOT / "public" / "images" / "services" / "_produtos_manifest.json"

SERVICE_ORDER = [
    "printing",
    "fast-copy-print",
    "signs",
    "custom-apparel",
    "vehicle-graphics",
    "graphic-design",
]


def fmt_gallery(items: list[dict]) -> str:
    lines = ["    galleryImages: ["]
    for item in items:
        lines.extend(
            [
                "      {",
                f'        src: "{item["src"]}",',
                f'        alt: "{item["alt"]}",',
                f'        width: {item["width"]},',
                f'        height: {item["height"]},',
                f'        caption: "{item["caption"]}",',
                "      },",
            ]
        )
    lines.append("    ],")
    return "\n".join(lines)


def fmt_hero(item: dict) -> str:
    return (
        "heroImage: {\n"
        f'  src: "{item["src"]}",\n'
        f'  alt: "{item["alt"]}",\n'
        f"  width: {item['width']},\n"
        f"  height: {item['height']},\n"
        "},"
    )


def find_object_span(text: str, start_idx: int) -> tuple[int, int]:
    """Return [start, end) for a {...} object beginning at start_idx ('{')."""
    if text[start_idx] != "{":
        raise ValueError("expected '{'")
    depth = 0
    for i in range(start_idx, len(text)):
        ch = text[i]
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return start_idx, i + 1
    raise ValueError("unbalanced braces")


def replace_key_object(block: str, key: str, replacement: str) -> str:
    marker = f"{key}:"
    idx = block.find(marker)
    if idx < 0:
        raise ValueError(f"missing key {key}")
    brace = block.find("{", idx)
    if brace < 0:
        raise ValueError(f"missing object for {key}")
    start, end = find_object_span(block, brace)
    # include trailing comma if present
    if end < len(block) and block[end] == ",":
        end += 1
    return block[:idx] + replacement + block[end:]


def replace_gallery(block: str, replacement: str) -> str:
    marker = "galleryImages:"
    idx = block.find(marker)
    if idx < 0:
        raise ValueError("missing galleryImages")
    bracket = block.find("[", idx)
    if bracket < 0:
        raise ValueError("missing gallery array")
    depth = 0
    end = None
    for i in range(bracket, len(block)):
        ch = block[i]
        if ch == "[":
            depth += 1
        elif ch == "]":
            depth -= 1
            if depth == 0:
                end = i + 1
                break
    if end is None:
        raise ValueError("unbalanced gallery array")
    if end < len(block) and block[end] == ",":
        end += 1
    return block[:idx] + replacement + block[end:]


def main() -> None:
    # regenerate manifest if missing
    if not MANIFEST.exists():
        raise SystemExit("manifest missing; re-run optimize first")

    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    text = SERVICES_TS.read_text(encoding="utf-8")

    for slug in SERVICE_ORDER:
        slug_marker = f'slug: "{slug}",'
        start = text.find(slug_marker)
        if start < 0:
            raise SystemExit(f"slug not found: {slug}")
        # service object starts at previous '{' before slug — find content boundary by next slug or end of array
        # Use from slug to next 'slug: "' or '];'
        next_slug = text.find('\n    slug: "', start + len(slug_marker))
        end = next_slug if next_slug > 0 else text.find("\n];", start)
        if end < 0:
            raise SystemExit(f"cannot find end for {slug}")
        block = text[start:end]
        items = manifest[slug]
        hero = next(i for i in items if i["kind"] == "hero")
        galleries = [i for i in items if i["kind"] == "gallery"]

        block = replace_key_object(block, "heroImage", fmt_hero(hero))
        block = replace_gallery(block, fmt_gallery(galleries))

        # for graphic-design also replace cardImage with hero product photo
        if slug == "graphic-design":
            block = replace_key_object(
                block,
                "cardImage",
                "cardImage: {\n"
                f'  src: "{hero["src"]}",\n'
                f'  alt: "{hero["alt"]}",\n'
                f"  width: {hero['width']},\n"
                f"  height: {hero['height']},\n"
                "},",
            )

        text = text[:start] + block + text[end:]
        print(f"updated {slug}: hero + {len(galleries)} gallery images")

    SERVICES_TS.write_text(text, encoding="utf-8")
    print("done")


if __name__ == "__main__":
    main()
