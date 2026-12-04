import type { Locale } from "@/config/site";
import type { MediaAsset, ServiceSlug } from "@/content/services";

export interface HomeServiceCard {
  id: string;
  serviceSlug: ServiceSlug;
  image: MediaAsset;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
}

/**
 * Home "Our Services" showcase — titles/images only.
 * Full product lists live on each service detail page.
 */
export const HOME_SERVICE_CARDS: HomeServiceCard[] = [
  {
    id: "marketing-products",
    serviceSlug: "printing",
    image: {
      src: "/images/services/title-cards/marketing-products.jpg",
      alt: "Marketing Products with wide-format printer, business cards, flyers, folders, and print materials",
      width: 1558,
      height: 1009,
    },
    title: {
      en: "Marketing Material",
      es: "Material de Marketing",
    },
    description: {
      en: "Marketing materials that make a strong first impression—business cards, flyers, magnets, folders, and more.",
      es: "Materiales de marketing que causan una gran primera impresión: tarjetas, flyers, imanes, carpetas y más.",
    },
  },
  {
    id: "fast-printing-finishing",
    serviceSlug: "fast-copy-print",
    image: {
      src: "/images/services/title-cards/fast-printing-finishing.jpg",
      alt: "Fast Printing & Finishing showcase with plans, copies, binding, and laminating",
      width: 1492,
      height: 1054,
    },
    title: {
      en: "Fast Printing & Finishing",
      es: "Impresión y Acabado Rápido",
    },
    description: {
      en: "Quick copy and print services for plans, documents, club flyers, binding, lamination, and everyday finishing.",
      es: "Servicios rápidos de copia e impresión para planos, documentos, flyers, encuadernación, plastificación y acabados.",
    },
  },
  {
    id: "large-format-signs",
    serviceSlug: "signs",
    image: {
      src: "/images/services/title-cards/large-format-signs.jpg",
      alt: "Large Format & Signs showcase with banners, flags, sidewalk signs, and rigid signs",
      width: 1557,
      height: 1010,
    },
    title: {
      en: "Large Graphics",
      es: "Gráficos Grandes",
    },
    description: {
      en: "Large graphics that get you noticed—banners, wall graphics, yard signs, flags, rigid signs, and more.",
      es: "Gráficos grandes para destacar: banners, wall graphics, yard signs, banderas, letreros rígidos y más.",
    },
  },
  {
    id: "custom-apparel",
    serviceSlug: "custom-apparel",
    image: {
      src: "/images/services/title-cards/custom-apparel.jpg",
      alt: "Custom Apparel showcase with uniforms, caps, hoodies, and branded shirts",
      width: 1492,
      height: 1054,
    },
    title: {
      en: "Custom Branded Apparel",
      es: "Ropa Personalizada",
    },
    description: {
      en: "Put your brand on custom apparel for your business, team, or next event.",
      es: "Pon tu marca en ropa personalizada para tu negocio, equipo o próximo evento.",
    },
  },
  {
    id: "vehicle-signs",
    serviceSlug: "vehicle-graphics",
    image: {
      src: "/images/services/title-cards/vehicle-signs.jpg",
      alt: "Vehicle Signs showcase with five branded commercial vehicles",
      width: 1493,
      height: 1054,
    },
    title: {
      en: "Custom Vehicle Graphics",
      es: "Rotulación Vehicular",
    },
    description: {
      en: "Take your brand on the road with vehicle graphics, magnet signs, and truck door signs.",
      es: "Lleva tu marca a todas partes con rotulación vehicular, magnet signs y truck door signs.",
    },
  },
  {
    id: "advertising-products",
    serviceSlug: "custom-apparel",
    image: {
      src: "/images/services/title-cards/advertising-products.jpg",
      alt: "Advertising Products showcase with branded bags, mugs, pens, and promo items",
      width: 1492,
      height: 1054,
    },
    title: {
      en: "Promotional",
      es: "Promocionales",
    },
    description: {
      en: "Promo products that put your brand in their hands—bags, mugs, pens, and giveaways.",
      es: "Productos promocionales que ponen tu marca en sus manos: bolsas, tazas, bolígrafos y regalos.",
    },
  },
];
