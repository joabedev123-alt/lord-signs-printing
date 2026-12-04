from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(r"d:\Patricia - grafica")
manifest = json.loads((ROOT / "scripts" / "image-manifest.json").read_text(encoding="utf-8"))

TITLE_MAP = {
    "Assorted printed flyers on tabletop.png": (
        "Assorted Business Flyers",
        "Flyers Comerciales Variados",
        "Assorted printed flyers arranged on a tabletop",
        "Flyers impresos variados sobre una mesa",
    ),
    "CCP Church Newark multilingual welcome façade.png": (
        "Multilingual Facade Graphics",
        "Gráficos de Fachada Multilingüe",
        "Multilingual welcome facade graphics for CCP Church Newark",
        "Gráficos de fachada de bienvenida multilingüe para CCP Church Newark",
    ),
    "Close-up trio of business cards.png": (
        "Premium Business Cards",
        "Tarjetas Premium",
        "Close-up of custom printed business card sets",
        "Primer plano de sets de tarjetas personalizadas",
    ),
    "Gary F. Gardner presentation folders.png": (
        "Presentation Folders",
        "Carpetas de Presentación",
        "Custom presentation folders for Gary F. Gardner",
        "Carpetas de presentación personalizadas para Gary F. Gardner",
    ),
    "Gold 12th Annual Gala Invitations.png": (
        "Gala Invitations",
        "Invitaciones de Gala",
        "Gold foil gala invitation printing",
        "Impresión de invitaciones de gala con foil dorado",
    ),
    "Infinity Auto Collision storefront.png": (
        "Storefront Channel Letters",
        "Letras de Fachada",
        "Infinity Auto Collision storefront channel letter signage",
        "Letras canal de fachada para Infinity Auto Collision",
    ),
    "Luminous Black-Gold Beauty Salon Cards.png": (
        "Beauty Salon Business Cards",
        "Tarjetas para Salón de Belleza",
        "Black and gold beauty salon business cards",
        "Tarjetas negras y doradas para salón de belleza",
    ),
    "Navy foil stationery on a microcement desk.png": (
        "Foil Stationery Set",
        "Papelería con Foil",
        "Navy foil stationery set on a microcement desk",
        "Set de papelería navy con foil sobre escritorio",
    ),
    "Onsite Construction Corp Business Cards.png": (
        "Construction Business Cards",
        "Tarjetas para Construcción",
        "Business cards for Onsite Construction Corp",
        "Tarjetas para Onsite Construction Corp",
    ),
    "Print portfolio with crisp paper detail-2.png": (
        "Print Portfolio Detail",
        "Detalle de Portafolio Impreso",
        "Crisp print portfolio paper detail",
        "Detalle de papel en portafolio impreso",
    ),
    "Print portfolio with crisp paper textures-5.png": (
        "Textured Print Portfolio",
        "Portafolio con Texturas",
        "Print portfolio with crisp paper textures",
        "Portafolio impreso con texturas nítidas",
    ),
    "Professionally lit INOAR print sample.png": (
        "Brand Print Sample",
        "Muestra de Impresión de Marca",
        "Professionally lit INOAR print sample",
        "Muestra de impresión INOAR con iluminación profesional",
    ),
    "Refined print portfolio photograph-3.png": (
        "Refined Print Layouts",
        "Layouts Impresos Refinados",
        "Refined print portfolio photograph",
        "Fotografía refinada de portafolio impreso",
    ),
    "Smart Trimmer LLC cards on neutral desk.png": (
        "Service Brand Cards",
        "Tarjetas de Marca de Servicio",
        "Smart Trimmer LLC cards on a neutral desk",
        "Tarjetas de Smart Trimmer LLC sobre escritorio neutro",
    ),
    "Soft natural light refinement.png": (
        "Natural Light Print Set",
        "Set Impreso con Luz Natural",
        "Print samples photographed in soft natural light",
        "Muestras impresas fotografiadas con luz natural suave",
    ),
    "Softbox-lit layered print pads.png": (
        "Custom Form Pads",
        "Blocks de Formularios",
        "Softbox-lit layered custom print pads",
        "Blocks de formularios personalizados con iluminación softbox",
    ),
    "Softly lit print portfolio photograph-4.png": (
        "Soft Lit Portfolio",
        "Portafolio con Luz Suave",
        "Softly lit print portfolio photograph",
        "Fotografía de portafolio impreso con luz suave",
    ),
    "WhatsApp Image 2026-12-04 at 10.46.47 AM.jpeg": (
        "Cafe Wall Graphics",
        "Gráficos de Pared para Café",
        "Custom cafe wall graphics and interior branding",
        "Gráficos de pared y branding interior para café",
    ),
    "WhatsApp Image 2026-12-04 at 10.46.46 AM.jpeg": (
        "Interior Wall Lettering",
        "Lettering Interior de Pared",
        "Interior wall lettering and vinyl graphics",
        "Lettering interior y gráficos de vinilo en pared",
    ),
    "lord front 2.png": (
        "Lord Printing Storefront",
        "Fachada Lord Printing",
        "Lord Printing Newark storefront window graphics and signs",
        "Fachada de Lord Printing en Newark con gráficos de ventana",
    ),
    "Lord Front.JPEG": (
        "Shop Front Branding",
        "Branding de Fachada",
        "Lord Printing shop front branding",
        "Branding de fachada de Lord Printing",
    ),
    "FOTO INICAL.png": (
        "Custom Printing Showcase",
        "Vitrina de Impresión Personalizada",
        "Custom printing product showcase for business branding",
        "Vitrina de productos de impresión personalizada",
    ),
    "Vehicle Signs_ Five-Brand Showcase.png": (
        "Vehicle Signs Showcase",
        "Vitrina de Rotulación Vehicular",
        "Five-brand vehicle signs showcase",
        "Vitrina de rotulación vehicular con cinco marcas",
    ),
    "Five branded vehicles, dark studio backdrop.png": (
        "Fleet Vehicle Graphics",
        "Gráficos para Flota",
        "Five branded commercial vehicles with custom graphics",
        "Cinco vehículos comerciales con gráficos personalizados",
    ),
    "Three branded beanies on a flyer.png": (
        "Uniforms & Branded Apparel",
        "Uniformes y Ropa con Marca",
        "Custom uniforms, caps, and branded apparel showcase",
        "Vitrina de uniformes, gorras y ropa personalizada",
    ),
    "Lord Printing merchandise showcase.png": (
        "Promotional Products",
        "Productos Promocionales",
        "Branded bags, mugs, bottles, pens, and mouse pads",
        "Bolsas, tazas, botellas, bolígrafos y mouse pads con marca",
    ),
    "Infinity Auto Collision Wall Signage (1).png": (
        "Large Format Signs",
        "Letreros de Gran Formato",
        "Banners, flags, sidewalk signs, and rigid sign showcase",
        "Vitrina de banners, banderas, letreros de acera y rígidos",
    ),
    "Fast printing and finishing showcase.png": (
        "Fast Printing & Finishing",
        "Impresión y Acabados Rápidos",
        "Fast printing, copies, binding, and laminating showcase",
        "Vitrina de impresión rápida, copias, encuadernación y plastificado",
    ),
    "Print Shop Showcase on Oak Table.png": (
        "Marketing Materials Showcase",
        "Vitrina de Materiales de Marketing",
        "Business cards, folders, stickers, magnets, and flyers on oak table",
        "Tarjetas, carpetas, stickers, imanes y flyers sobre mesa de roble",
    ),
    "Bright Minimalist Print Studio Showcase (1).png": (
        "Print Studio Catalog",
        "Catálogo del Estudio de Impresión",
        "Bright minimalist print studio product showcase",
        "Vitrina minimalista brillante de productos de impresión",
    ),
    "notaria ecuador.jfif": (
        "Document & Notary Printing",
        "Impresión de Documentos",
        "Printed notary and document materials",
        "Materiales impresos para notaría y documentos",
    ),
}

SERVICE_CAPTION = {
    "printing": ("Marketing and print production", "Producción de impresión y marketing"),
    "fast-copy-print": ("Fast copy and finishing", "Copia rápida y acabados"),
    "signs": ("Large graphics and custom signs", "Gráficos grandes y letreros"),
    "custom-apparel": ("Apparel and promotional products", "Ropa y productos promocionales"),
    "vehicle-graphics": ("Vehicle graphics and truck signs", "Rotulación vehicular y letreros"),
    "graphic-design": ("Design and print-ready artwork", "Diseño y arte listo para imprimir"),
}


def clean_title(raw: str) -> str:
    if re.fullmatch(r"[0-9A-Fa-f\-]{20,}", raw.replace(" ", "")):
        return "Recent Project"
    if raw.lower().startswith("img"):
        return "Shop Project Photo"
    if raw.lower().startswith("whatsapp"):
        return "Installed Project Photo"
    return raw


lines = [
    'import type { Locale } from "@/config/site";',
    'import type { ServiceSlug } from "@/content/services";',
    "",
    "export interface PortfolioItem {",
    "  id: string;",
    "  serviceSlug: ServiceSlug;",
    "  image: {",
    "    src: string;",
    "    width: number;",
    "    height: number;",
    "  };",
    "  featured?: boolean;",
    "  content: Record<",
    "    Locale,",
    "    {",
    "      title: string;",
    "      alt: string;",
    "      caption?: string;",
    "    }",
    "  >;",
    "}",
    "",
    "/** Optimized project photos from `passta fotos completas`. */",
    "export const PORTFOLIO_ITEMS: PortfolioItem[] = [",
]

for item in manifest["portfolio"]:
    src_name = item["from"]
    mapped = TITLE_MAP.get(src_name)
    if mapped:
        en_title, es_title, en_alt, es_alt = mapped
    else:
        base = clean_title(item["title"])
        en_title = base if base != "Recent Project" else f"Recent Project {item['id'][-2:]}"
        es_title = (
            f"Proyecto Reciente {item['id'][-2:]}"
            if base in {"Recent Project", "Shop Project Photo", "Installed Project Photo"}
            else base
        )
        en_alt = f"{en_title} produced by Lord Signs & Printing"
        es_alt = f"{es_title} producido por Lord Signs & Printing"

    slug = item["serviceSlug"]
    en_cap, es_cap = SERVICE_CAPTION[slug]
    featured = "true" if item["featured"] else "false"

    lines.append("  {")
    lines.append(f'    id: "{item["id"]}",')
    lines.append(f'    serviceSlug: "{slug}",')
    lines.append(f"    featured: {featured},")
    lines.append("    image: {")
    lines.append(f'      src: "{item["src"]}",')
    lines.append(f"      width: {item['width']},")
    lines.append(f"      height: {item['height']},")
    lines.append("    },")
    lines.append("    content: {")
    lines.append("      en: {")
    lines.append(f'        title: {json.dumps(en_title)},')
    lines.append(f'        alt: {json.dumps(en_alt)},')
    lines.append(f'        caption: {json.dumps(en_cap)},')
    lines.append("      },")
    lines.append("      es: {")
    lines.append(f'        title: {json.dumps(es_title)},')
    lines.append(f'        alt: {json.dumps(es_alt)},')
    lines.append(f'        caption: {json.dumps(es_cap)},')
    lines.append("      },")
    lines.append("    },")
    lines.append("  },")

lines.extend(
    [
        "];",
        "",
        "export function hasPortfolioItems(): boolean {",
        "  return PORTFOLIO_ITEMS.length > 0;",
        "}",
        "",
        "export function getFeaturedPortfolioItems(limit = 4): PortfolioItem[] {",
        "  const featured = PORTFOLIO_ITEMS.filter((item) => item.featured);",
        "  const source = featured.length > 0 ? featured : PORTFOLIO_ITEMS;",
        "  return source.slice(0, limit);",
        "}",
        "",
        "export function getPortfolioItemsByService(slug: ServiceSlug): PortfolioItem[] {",
        "  return PORTFOLIO_ITEMS.filter((item) => item.serviceSlug === slug);",
        "}",
        "",
    ]
)

(ROOT / "src" / "content" / "portfolio.ts").write_text("\n".join(lines), encoding="utf-8")
print(f"wrote {len(manifest['portfolio'])} portfolio items")
