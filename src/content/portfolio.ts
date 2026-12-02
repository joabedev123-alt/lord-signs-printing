import type { Locale } from "@/config/site";
import type { ServiceSlug } from "@/content/services";

export interface PortfolioItem {
  id: string;
  serviceSlug: ServiceSlug;
  image: {
    src: string;
    width: number;
    height: number;
  };
  featured?: boolean;
  content: Record<
    Locale,
    {
      title: string;
      alt: string;
      caption?: string;
    }
  >;
}

/**
 * Real completed projects.
 * Add more photos under `public/images/portfolio/` and register them here.
 *
 * When items are added:
 * - "Our Work" automatically appears in the header and footer navigation.
 * - Up to 4 featured items appear on the Home page with a "View Our Work" link.
 * - `/portfolio` displays the full filterable gallery and is included in `sitemap.xml`.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "flyers-local-businesses",
    serviceSlug: "fast-copy-print",
    featured: true,
    image: {
      src: "/images/portfolio/work-01.jpg",
      width: 1400,
      height: 788,
    },
    content: {
      en: {
        title: "Business Flyers",
        alt: "Printed flyers for café, accounting, and business loan clients",
        caption: "Full-color flyers for local Newark-area businesses",
      },
      es: {
        title: "Flyers Comerciales",
        alt: "Flyers impresos para café, contabilidad y préstamos comerciales",
        caption: "Flyers a todo color para negocios locales del área de Newark",
      },
    },
  },
  {
    id: "restaurant-flyers-picnic",
    serviceSlug: "printing",
    featured: true,
    image: {
      src: "/images/portfolio/work-03.jpg",
      width: 1400,
      height: 1400,
    },
    content: {
      en: {
        title: "Restaurant Flyer Printing",
        alt: "Stack of Picnic Portuguese BBQ & Grill flyers",
        caption: "High-volume restaurant flyer printing",
      },
      es: {
        title: "Impresión de Flyers para Restaurante",
        alt: "Pila de flyers de Picnic Portuguese BBQ & Grill",
        caption: "Impresión de flyers de restaurante en alto volumen",
      },
    },
  },
  {
    id: "cafe-menu-flyers",
    serviceSlug: "fast-copy-print",
    featured: true,
    image: {
      src: "/images/portfolio/work-07.jpg",
      width: 1400,
      height: 1867,
    },
    content: {
      en: {
        title: "Café Menu Flyers",
        alt: "Stacks of Café no Ponto Adams menu flyers",
        caption: "Menu flyers with delivery details for a local café",
      },
      es: {
        title: "Flyers de Menú de Café",
        alt: "Pilas de flyers de menú de Café no Ponto Adams",
        caption: "Flyers de menú con detalles de entrega para un café local",
      },
    },
  },
  {
    id: "sports-program-flyers",
    serviceSlug: "printing",
    featured: true,
    image: {
      src: "/images/portfolio/work-08.jpg",
      width: 1400,
      height: 1050,
    },
    content: {
      en: {
        title: "Sports Program Flyers",
        alt: "Shrink-wrapped stacks of Brazilian soccer program flyers",
        caption: "Bulk-printed promotional flyers for a youth soccer program",
      },
      es: {
        title: "Flyers de Programa Deportivo",
        alt: "Pilas de flyers de programa de fútbol brasileño",
        caption: "Flyers promocionales impresos en volumen para un programa juvenil",
      },
    },
  },
  {
    id: "branded-promo-pack",
    serviceSlug: "custom-apparel",
    featured: false,
    image: {
      src: "/images/portfolio/work-bag.jpg",
      width: 960,
      height: 644,
    },
    content: {
      en: {
        title: "Branded Promo Pack",
        alt: "Lord Signs & Printing branded pouch, business cards, and social media tags",
        caption: "Custom promotional materials for the shop brand",
      },
      es: {
        title: "Kit Promocional de Marca",
        alt: "Estuche, tarjetas y tags de redes sociales de Lord Signs & Printing",
        caption: "Materiales promocionales personalizados de la marca",
      },
    },
  },
];

export function hasPortfolioItems(): boolean {
  return PORTFOLIO_ITEMS.length > 0;
}

export function getFeaturedPortfolioItems(limit = 4): PortfolioItem[] {
  const featured = PORTFOLIO_ITEMS.filter((item) => item.featured);
  const source = featured.length > 0 ? featured : PORTFOLIO_ITEMS;
  return source.slice(0, limit);
}

export function getPortfolioItemsByService(slug: ServiceSlug): PortfolioItem[] {
  return PORTFOLIO_ITEMS.filter((item) => item.serviceSlug === slug);
}
