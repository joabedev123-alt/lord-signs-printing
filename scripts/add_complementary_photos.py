from __future__ import annotations

import json
import re
from pathlib import Path

from PIL import Image

ROOT = Path(r"d:\Patricia - grafica")
SRC = ROOT / "public" / "passta fotos completas" / "fotos web" / "Produtos e servicos"
OUT = ROOT / "public" / "images" / "services"
SERVICES_TS = ROOT / "src" / "content" / "services.ts"
MAX_EDGE = 1600
JPEG_QUALITY = 82

# Complementary photos not yet covered (or better named) from passta fotos completas
MAPPING: dict[str, list[tuple[str, str, str, str]]] = {
    "printing": [
        ("Close-up trio of business cards.png", "printing-gallery-11.jpg", "Trio of custom business cards", "Business cards"),
        ("Onsite Construction Corp Business Cards.png", "printing-gallery-12.jpg", "Onsite Construction Corp business cards", "Construction business cards"),
        ("Smart Trimmer LLC cards on neutral desk.png", "printing-gallery-13.jpg", "Smart Trimmer LLC business cards", "Service brand cards"),
        ("Luminous Black-Gold Beauty Salon Cards.png", "printing-gallery-14.jpg", "Black and gold beauty salon cards", "Premium card finishes"),
        ("Gary F. Gardner presentation folders.png", "printing-gallery-15.jpg", "Gary F. Gardner presentation folders", "Presentation folders"),
        ("Gold 12th Annual Gala Invitations.png", "printing-gallery-16.jpg", "Gold gala invitations", "Invitations"),
        ("Softbox-lit layered print pads.png", "printing-gallery-17.jpg", "Layered custom print pads", "Custom pads"),
        ("Professionally lit INOAR print sample.png", "printing-gallery-18.jpg", "INOAR promotional print sample", "Postcards and promos"),
        ("Soft natural light refinement.png", "printing-gallery-19.jpg", "Door hanger print sample", "Door hangers"),
        ("Print portfolio with crisp paper detail-2.png", "printing-gallery-20.jpg", "Stickers and labels portfolio", "Stickers and labels"),
        ("Navy foil stationery on a microcement desk.png", "printing-gallery-21.jpg", "Navy foil stationery set", "Foil stationery"),
    ],
    "signs": [
        ("Infinity Auto Collision storefront.png", "signs-gallery-9.jpg", "Infinity Auto Collision storefront sign", "Storefront signs"),
        ("CCP Church Newark multilingual welcome façade.png", "signs-gallery-10.jpg", "Multilingual church facade graphics", "Facade graphics"),
        ("lord front 2.png", "signs-gallery-11.jpg", "Lord Printing storefront window graphics", "Window graphics"),
        ("Lord Front.JPEG", "signs-gallery-12.jpg", "Lord Printing shop front signage", "Shop signs"),
        ("IMG_7821.JPEG", "signs-gallery-13.jpg", "Custom vinyl banner", "Banners"),
        ("IMG_0888.JPEG", "signs-gallery-14.jpg", "Retractable banner stand", "Retractable banners"),
        ("IMG_5231.JPEG", "signs-gallery-15.jpg", "Custom yard signs", "Yard signs"),
        ("IMG_2296.JPEG", "signs-gallery-16.jpg", "Aluminum signage", "Aluminum signs"),
    ],
    "custom-apparel": [
        ("IMG_9969.JPEG", "apparel-gallery-6.jpg", "Custom embroidered hats", "Caps and hats"),
        ("IMG_1562.JPEG", "apparel-gallery-7.jpg", "Custom printed t-shirts", "Custom t-shirts"),
        ("IMG_1687.JPEG", "apparel-gallery-8.jpg", "Branded staff uniforms", "Uniforms"),
        ("IMG_1711.JPEG", "apparel-gallery-9.jpg", "Team apparel with embroidery", "Embroidered apparel"),
        ("IMG_2071.JPEG", "apparel-gallery-10.jpg", "Custom uniform shirts", "Uniforms"),
        ("IMG_3120.JPEG", "apparel-gallery-11.jpg", "Custom embroidery detail", "Embroidery"),
        ("IMG-9236.jpg", "apparel-gallery-12.jpg", "Branded shopping bags", "Bags"),
        ("7C55003F-4E26-410F-84A1-3232F6CB4D88.jpg", "apparel-gallery-13.jpg", "Uniform apparel sample", "Uniforms"),
    ],
    "vehicle-graphics": [
        ("IMG_2907.JPEG", "vehicle-gallery-6.jpg", "Commercial van vehicle graphics", "Vehicle graphics"),
        ("IMG_3796.JPEG", "vehicle-gallery-7.jpg", "Branded truck vehicle signs", "Truck branding"),
        ("IMG_4334.JPEG", "vehicle-gallery-8.jpg", "Box truck lettering", "Fleet lettering"),
        ("IMG_7421.JPEG", "vehicle-gallery-9.jpg", "Pickup truck door signs", "Truck door signs"),
        ("WhatsApp Image 2026-11-03 at 3.33.32 PM (5).jpeg", "vehicle-gallery-10.jpg", "Truck door and magnet signs", "Magnet and truck door signs"),
        ("WhatsApp Image 2026-06-22 at 5.40.02 PM.jpeg", "vehicle-gallery-11.jpg", "Vehicle sign sample", "Vehicle signs"),
    ],
    "fast-copy-print": [
        ("FFB31C51-354D-4C2F-A778-581ACFB3D629.jpg", "fast-copy-gallery-6.jpg", "Printed menu board", "Menu boards"),
        ("IMG_1306.JPEG", "fast-copy-gallery-7.jpg", "Custom menu board printing", "Menu boards"),
        ("IMG_2292.JPEG", "fast-copy-gallery-8.jpg", "Menu board production sample", "Menu boards"),
        ("016C4620-50A9-417E-BC46-3BA2B36ED80E.jpg", "fast-copy-gallery-9.jpg", "Printed invoices and forms", "Invoices and forms"),
        ("Softbox-lit layered print pads.png", "fast-copy-gallery-10.jpg", "Custom note pads and finishing", "Note pads"),
    ],
    "graphic-design": [
        ("Navy foil stationery on a microcement desk.png", "design-gallery-5.jpg", "Navy foil stationery design", "Stationery design"),
        ("Gold 12th Annual Gala Invitations.png", "design-gallery-6.jpg", "Gala invitation design", "Invitation design"),
        ("Gary F. Gardner presentation folders.png", "design-gallery-7.jpg", "Presentation folder design", "Folder design"),
        ("Close-up trio of business cards.png", "design-gallery-8.jpg", "Business card layout design", "Card design"),
    ],
}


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
    img.save(dest, "JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)
    return img.size


def fmt_item(item: dict) -> str:
    return (
        "      {\n"
        f'        src: "{item["src"]}",\n'
        f'        alt: "{item["alt"]}",\n'
        f'        width: {item["width"]},\n'
        f'        height: {item["height"]},\n'
        f'        caption: "{item["caption"]}",\n'
        "      },"
    )


def append_gallery_items(block: str, new_items: list[dict]) -> str:
    marker = "galleryImages:"
    idx = block.find(marker)
    if idx < 0:
        raise ValueError("galleryImages missing")
    bracket = block.find("[", idx)
    depth = 0
    end = None
    for i in range(bracket, len(block)):
        if block[i] == "[":
            depth += 1
        elif block[i] == "]":
            depth -= 1
            if depth == 0:
                end = i
                break
    if end is None:
        raise ValueError("unbalanced gallery")

    insertion = "\n".join(fmt_item(item) for item in new_items)
    # insert before closing ]
    return block[:end] + "\n" + insertion + "\n    " + block[end:]


def main() -> None:
    added: dict[str, list[dict]] = {}
    for service, items in MAPPING.items():
        added[service] = []
        for src_name, dest_name, alt, caption in items:
            src = SRC / src_name
            if not src.exists():
                print("MISSING", src_name)
                continue
            dest = OUT / service / dest_name
            if dest.exists():
                # still register if we need to ensure ts includes it
                w, h = Image.open(dest).size
            else:
                w, h = optimize(src, dest)
            added[service].append(
                {
                    "src": f"/images/services/{service}/{dest_name}",
                    "alt": alt,
                    "width": w,
                    "height": h,
                    "caption": caption,
                }
            )
            print(f"{service}/{dest_name}: {w}x{h}")

    text = SERVICES_TS.read_text(encoding="utf-8")
    for slug, items in added.items():
        if not items:
            continue
        # skip items already referenced
        items = [i for i in items if i["src"] not in text]
        if not items:
            print(f"{slug}: already in services.ts")
            continue
        slug_marker = f'slug: "{slug}",'
        start = text.find(slug_marker)
        if start < 0:
            raise SystemExit(f"slug not found: {slug}")
        next_slug = text.find('\n    slug: "', start + len(slug_marker))
        end = next_slug if next_slug > 0 else text.find("\n];", start)
        block = text[start:end]
        block = append_gallery_items(block, items)
        text = text[:start] + block + text[end:]
        print(f"appended {len(items)} images to {slug}")

    SERVICES_TS.write_text(text, encoding="utf-8")
    (OUT / "_complementary_manifest.json").write_text(
        json.dumps(added, indent=2), encoding="utf-8"
    )
    print("done")


if __name__ == "__main__":
    main()
