from __future__ import annotations

import hashlib
import json
import re
from pathlib import Path

from PIL import Image

ROOT = Path(r"d:\Patricia - grafica")
SRC = ROOT / "public" / "passta fotos completas" / "fotos web"
OUT = ROOT / "public" / "images"
MAX_EDGE = 1600
JPEG_QUALITY = 82

IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".jfif", ".webp"}


def optimize(src: Path, dest: Path) -> tuple[int, int]:
    img = Image.open(src)
    if img.mode in ("RGBA", "P", "LA"):
        if img.mode == "P":
            img = img.convert("RGBA")
        bg = Image.new("RGB", img.size, (255, 255, 255))
        alpha = img.split()[-1] if img.mode in ("RGBA", "LA") else None
        bg.paste(img, mask=alpha)
        img = bg
    else:
        img = img.convert("RGB")

    width, height = img.size
    scale = min(1.0, MAX_EDGE / max(width, height))
    if scale < 1.0:
        img = img.resize(
            (int(width * scale), int(height * scale)),
            Image.Resampling.LANCZOS,
        )

    dest.parent.mkdir(parents=True, exist_ok=True)
    img.save(
        dest,
        "JPEG",
        quality=JPEG_QUALITY,
        optimize=True,
        progressive=True,
    )
    return img.size


def clear_optimized() -> None:
    for sub in ("services", "portfolio"):
        folder = OUT / sub
        if not folder.exists():
            continue
        for file in folder.rglob("*"):
            if file.is_file() and file.suffix.lower() in {
                ".jpg",
                ".jpeg",
                ".png",
                ".webp",
            }:
                file.unlink()


def guess_service(name: str) -> str:
    n = name.lower()
    if any(k in n for k in ("vehicle", "van", "truck", "front")):
        return "vehicle-graphics"
    if any(k in n for k in ("beanie", "merchandise", "uniform", "cap", "apparel")):
        return "custom-apparel"
    if any(
        k in n
        for k in (
            "sign",
            "wall",
            "storefront",
            "church",
            "facade",
            "façade",
            "infinity",
            "whatsapp image 2026-12-04",
        )
    ):
        return "signs"
    if any(
        k in n
        for k in (
            "portfolio",
            "stationery",
            "foil",
            "design",
            "inoar",
        )
    ):
        return "graphic-design"
    if any(k in n for k in ("fast", "finishing", "minimalist")):
        return "fast-copy-print"
    return "printing"


def main() -> None:
    clear_optimized()

    titles = SRC / "Fotos Titulos"
    products = SRC / "Produtos e servicos"

    assign = {
        "brand/hero-showcase.jpg": titles / "FOTO INICAL.png",
        "brand/lord-signs-flyer.jpg": titles / "FOTO INICAL.png",
        "services/printing/printing-card.jpg": products
        / "Close-up trio of business cards.png",
        "services/printing/printing-hero.jpg": titles
        / "Print Shop Showcase on Oak Table.png",
        "services/printing/printing-gallery-1.jpg": products
        / "Onsite Construction Corp Business Cards.png",
        "services/printing/printing-gallery-2.jpg": products
        / "Smart Trimmer LLC cards on neutral desk.png",
        "services/printing/printing-gallery-3.jpg": products
        / "Luminous Black-Gold Beauty Salon Cards.png",
        "services/printing/printing-gallery-4.jpg": products
        / "Assorted printed flyers on tabletop.png",
        "services/printing/printing-gallery-5.jpg": products
        / "Gary F. Gardner presentation folders.png",
        "services/printing/printing-gallery-6.jpg": products
        / "Gold 12th Annual Gala Invitations.png",
        "services/printing/printing-gallery-7.jpg": products
        / "Softbox-lit layered print pads.png",
        "services/fast-copy-print/fast-copy-card.jpg": titles
        / "Fast printing and finishing showcase.png",
        "services/fast-copy-print/fast-copy-hero.jpg": titles
        / "Fast printing and finishing showcase.png",
        "services/fast-copy-print/fast-copy-gallery-1.jpg": titles
        / "Bright Minimalist Print Studio Showcase (1).png",
        "services/fast-copy-print/fast-copy-gallery-2.jpg": products
        / "Assorted printed flyers on tabletop.png",
        "services/fast-copy-print/fast-copy-gallery-3.jpg": products
        / "Soft natural light refinement.png",
        "services/fast-copy-print/fast-copy-gallery-4.jpg": products
        / "Professionally lit INOAR print sample.png",
        "services/signs/signs-card.jpg": titles
        / "Infinity Auto Collision Wall Signage (1).png",
        "services/signs/signs-hero.jpg": titles
        / "Infinity Auto Collision Wall Signage (1).png",
        "services/signs/signs-gallery-1.jpg": products
        / "Infinity Auto Collision storefront.png",
        "services/signs/signs-gallery-2.jpg": products
        / "CCP Church Newark multilingual welcome façade.png",
        "services/signs/signs-gallery-3.jpg": products
        / "WhatsApp Image 2026-12-04 at 10.46.47 AM.jpeg",
        "services/signs/signs-gallery-4.jpg": products
        / "WhatsApp Image 2026-12-04 at 10.46.46 AM.jpeg",
        "services/signs/signs-gallery-5.jpg": products / "lord front 2.png",
        "services/custom-apparel/apparel-card.jpg": titles
        / "Three branded beanies on a flyer.png",
        "services/custom-apparel/apparel-hero.jpg": titles
        / "Three branded beanies on a flyer.png",
        "services/custom-apparel/apparel-gallery-1.jpg": titles
        / "Lord Printing merchandise showcase.png",
        "services/custom-apparel/apparel-gallery-2.jpg": titles
        / "Three branded beanies on a flyer.png",
        "services/custom-apparel/apparel-gallery-3.jpg": titles
        / "Lord Printing merchandise showcase.png",
        "services/vehicle-graphics/vehicle-card.jpg": titles
        / "Vehicle Signs_ Five-Brand Showcase.png",
        "services/vehicle-graphics/vehicle-hero.jpg": titles
        / "Vehicle Signs_ Five-Brand Showcase.png",
        "services/vehicle-graphics/vehicle-gallery-1.jpg": titles
        / "Five branded vehicles, dark studio backdrop.png",
        "services/vehicle-graphics/vehicle-gallery-2.jpg": titles
        / "Vehicle Signs_ Five-Brand Showcase.png",
        "services/vehicle-graphics/vehicle-gallery-3.jpg": products
        / "Lord Front.JPEG",
        "services/vehicle-graphics/vehicle-gallery-4.jpg": products
        / "lord front 2.png",
        "services/graphic-design/design-card.jpg": products
        / "Navy foil stationery on a microcement desk.png",
        "services/graphic-design/design-hero.jpg": products
        / "Print portfolio with crisp paper textures-5.png",
        "services/graphic-design/design-gallery-1.jpg": products
        / "Print portfolio with crisp paper detail-2.png",
        "services/graphic-design/design-gallery-2.jpg": products
        / "Refined print portfolio photograph-3.png",
        "services/graphic-design/design-gallery-3.jpg": products
        / "Softly lit print portfolio photograph-4.png",
        "services/graphic-design/design-gallery-4.jpg": products
        / "Soft natural light refinement.png",
    }

    manifest: dict = {"services": {}, "portfolio": [], "brand": {}, "missing": []}

    for rel, src in assign.items():
        if not src.exists():
            manifest["missing"].append(str(src))
            continue
        dest = OUT / rel
        size = optimize(src, dest)
        if rel.startswith("brand/"):
            manifest["brand"][rel] = {
                "src": f"/images/{rel}",
                "width": size[0],
                "height": size[1],
                "from": src.name,
            }
        else:
            service = rel.split("/")[1]
            manifest["services"].setdefault(service, []).append(
                {
                    "src": f"/images/{rel}",
                    "width": size[0],
                    "height": size[1],
                    "file": Path(rel).name,
                    "from": src.name,
                }
            )

    # Remove old flyer png if present; site will use jpg
    old_flyer = OUT / "brand" / "lord-signs-flyer.png"
    if old_flyer.exists():
        old_flyer.unlink()

    seen_hash: set[str] = set()
    candidates: list[Path] = []
    for folder in (products, titles):
        for file in sorted(folder.iterdir()):
            if file.suffix.lower() not in IMAGE_EXTS:
                continue
            digest = hashlib.md5(
                file.read_bytes()[:65536] + str(file.stat().st_size).encode()
            ).hexdigest()
            if digest in seen_hash:
                continue
            seen_hash.add(digest)
            candidates.append(file)

    for index, file in enumerate(candidates[:28], start=1):
        name = f"work-{index:02d}.jpg"
        dest = OUT / "portfolio" / name
        size = optimize(file, dest)
        title = re.sub(r"[_\-]+", " ", Path(file).stem)
        title = re.sub(r"\s+", " ", title).strip()
        if title.lower().startswith("whatsapp image"):
            title = f"Project Photo {index:02d}"
        if title.lower().startswith("img"):
            title = f"Print Project {index:02d}"
        manifest["portfolio"].append(
            {
                "id": f"work-{index:02d}",
                "file": name,
                "src": f"/images/portfolio/{name}",
                "width": size[0],
                "height": size[1],
                "serviceSlug": guess_service(file.name),
                "from": file.name,
                "title": title[:70],
                "featured": index <= 8,
            }
        )

    out_json = ROOT / "scripts" / "image-manifest.json"
    out_json.write_text(json.dumps(manifest, indent=2), encoding="utf-8")

    service_count = sum(len(v) for v in manifest["services"].values())
    total_bytes = 0
    for path in list((OUT / "services").rglob("*.jpg")) + list(
        (OUT / "portfolio").rglob("*.jpg")
    ):
        total_bytes += path.stat().st_size
    for brand_file in (OUT / "brand").glob("*.jpg"):
        if brand_file.name.startswith(("hero", "lord-signs")):
            total_bytes += brand_file.stat().st_size

    print(f"missing={len(manifest['missing'])}")
    for item in manifest["missing"]:
        print(f" MISSING {item}")
    print(f"service_images={service_count}")
    print(f"portfolio={len(manifest['portfolio'])}")
    print(f"brand={list(manifest['brand'].keys())}")
    print(f"total_mb={total_bytes / 1e6:.1f}")


if __name__ == "__main__":
    main()
