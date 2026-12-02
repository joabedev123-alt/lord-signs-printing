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
 * Real completed projects from client media folders.
 * Optimized copies live under `public/images/portfolio/`.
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
    id: "business-cards-church",
    serviceSlug: "printing",
    featured: true,
    image: {
      src: "/images/portfolio/bc-01.jpg",
      width: 944,
      height: 708,
    },
    content: {
      en: {
        title: "Custom Business Cards",
        alt: "Custom printed business cards with textured and smooth finishes",
        caption: "Business cards with custom layouts and finishes",
      },
      es: {
        title: "Tarjetas de Presentación",
        alt: "Tarjetas de presentación personalizadas con acabados texturizados",
        caption: "Tarjetas con layouts y acabados personalizados",
      },
    },
  },
  {
    id: "business-cards-truck-repair",
    serviceSlug: "printing",
    featured: true,
    image: {
      src: "/images/portfolio/bc-02.jpg",
      width: 1400,
      height: 1399,
    },
    content: {
      en: {
        title: "Service Brand Business Cards",
        alt: "Matte black and white business cards for Alex Truck Repair",
        caption: "Premium business cards for service brands",
      },
      es: {
        title: "Tarjetas para Marcas de Servicio",
        alt: "Tarjetas mate negras y blancas para Alex Truck Repair",
        caption: "Tarjetas premium para marcas de servicio",
      },
    },
  },
  {
    id: "cafe-menu-flyers",
    serviceSlug: "fast-copy-print",
    featured: false,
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
    featured: false,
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
    id: "roofing-promo-flyer",
    serviceSlug: "graphic-design",
    featured: false,
    image: {
      src: "/images/portfolio/work-02.jpg",
      width: 1400,
      height: 788,
    },
    content: {
      en: {
        title: "Construction Promo Flyer",
        alt: "Build Quality Construction promotional flyer with coupons",
        caption: "Designed and printed promotional flyer with offers",
      },
      es: {
        title: "Flyer Promocional de Construcción",
        alt: "Flyer promocional de Build Quality Construction con cupones",
        caption: "Flyer promocional diseñado e impreso con ofertas",
      },
    },
  },
  {
    id: "mixed-print-collage",
    serviceSlug: "fast-copy-print",
    featured: false,
    image: {
      src: "/images/portfolio/work-09.jpg",
      width: 1400,
      height: 1369,
    },
    content: {
      en: {
        title: "Menus, Flyers & Cards",
        alt: "Assorted printed menus, flyers, and promotional cards",
        caption: "Everyday print jobs for local shops and events",
      },
      es: {
        title: "Menús, Flyers y Tarjetas",
        alt: "Menús, flyers y tarjetas promocionales impresos",
        caption: "Trabajos diarios de impresión para negocios y eventos",
      },
    },
  },
  {
    id: "vehicle-home-improvement",
    serviceSlug: "vehicle-graphics",
    featured: true,
    image: {
      src: "/images/portfolio/vehicle-01.jpg",
      width: 1400,
      height: 1050,
    },
    content: {
      en: {
        title: "Construction Van Lettering",
        alt: "White Ford Transit van with JC Home Improvement vehicle graphics",
        caption: "Commercial van lettering for a construction company",
      },
      es: {
        title: "Rotulación de Van de Construcción",
        alt: "Van Ford Transit blanca con gráficos de JC Home Improvement",
        caption: "Rotulación comercial para empresa de construcción",
      },
    },
  },
  {
    id: "vehicle-plumbing",
    serviceSlug: "vehicle-graphics",
    featured: true,
    image: {
      src: "/images/portfolio/vehicle-02.jpg",
      width: 1080,
      height: 1080,
    },
    content: {
      en: {
        title: "Plumbing Van Graphics",
        alt: "Excellence Plumbing & Heating van with custom vinyl graphics",
        caption: "Full-color vehicle graphics for a plumbing & heating brand",
      },
      es: {
        title: "Gráficos para Van de Plomería",
        alt: "Van de Excellence Plumbing & Heating con gráficos de vinilo",
        caption: "Gráficos vehiculares a todo color para marca de plomería",
      },
    },
  },
  {
    id: "vehicle-service-fleet",
    serviceSlug: "vehicle-graphics",
    featured: false,
    image: {
      src: "/images/portfolio/vehicle-03.jpg",
      width: 1400,
      height: 787,
    },
    content: {
      en: {
        title: "Service Vehicle Branding",
        alt: "Commercial service vehicle with custom lettering",
        caption: "Vehicle branding for local service fleets",
      },
      es: {
        title: "Branding de Vehículo de Servicio",
        alt: "Vehículo comercial de servicio con lettering personalizado",
        caption: "Branding vehicular para flotas de servicio locales",
      },
    },
  },
  {
    id: "vehicle-fleet-side",
    serviceSlug: "vehicle-graphics",
    featured: false,
    image: {
      src: "/images/portfolio/vehicle-04.jpg",
      width: 1400,
      height: 788,
    },
    content: {
      en: {
        title: "Fleet Side Graphics",
        alt: "Side panel vehicle graphics on a branded work van",
        caption: "Side-panel graphics for mobile advertising",
      },
      es: {
        title: "Gráficos Laterales de Flota",
        alt: "Gráficos laterales en una van de trabajo rotulada",
        caption: "Gráficos laterales para publicidad móvil",
      },
    },
  },
  {
    id: "business-cards-set-3",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/bc-03.jpg",
      width: 1400,
      height: 1399,
    },
    content: {
      en: {
        title: "Color Business Card Set",
        alt: "Colorful custom business cards from recent print jobs",
        caption: "Additional business card finishes and layouts",
      },
      es: {
        title: "Set de Tarjetas a Color",
        alt: "Tarjetas de presentación a color de trabajos recientes",
        caption: "Más acabados y layouts de tarjetas",
      },
    },
  },
  {
    id: "business-cards-set-4",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/bc-04.jpg",
      width: 1400,
      height: 1399,
    },
    content: {
      en: {
        title: "Premium Card Finishes",
        alt: "Premium business card printing samples",
        caption: "Clean typography and production-ready card designs",
      },
      es: {
        title: "Acabados Premium de Tarjetas",
        alt: "Muestras premium de impresión de tarjetas",
        caption: "Tipografía limpia y diseños listos para producción",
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
  {
    id: "extra-flyer-stack",
    serviceSlug: "fast-copy-print",
    featured: false,
    image: {
      src: "/images/portfolio/flyer-extra-01.jpg",
      width: 1400,
      height: 1867,
    },
    content: {
      en: {
        title: "High-Volume Flyer Stacks",
        alt: "Tall stacks of freshly printed flyers ready for pickup",
        caption: "Fast turnaround copy and flyer batches",
      },
      es: {
        title: "Pilas de Flyers en Alto Volumen",
        alt: "Pilas altas de flyers recién impresos listos para retiro",
        caption: "Lotes rápidos de copia e impresión de flyers",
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
