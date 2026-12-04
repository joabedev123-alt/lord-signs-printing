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

/** Optimized project photos from `passta fotos completas`. */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "work-01",
    serviceSlug: "printing",
    featured: true,
    image: {
      src: "/images/portfolio/work-01.jpg",
      width: 1440,
      height: 1440,
    },
    content: {
      en: {
        title: "Recent Project 01",
        alt: "Recent Project 01 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Proyecto Reciente 01",
        alt: "Proyecto Reciente 01 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-02",
    serviceSlug: "printing",
    featured: true,
    image: {
      src: "/images/portfolio/work-02.jpg",
      width: 1024,
      height: 768,
    },
    content: {
      en: {
        title: "Recent Project 02",
        alt: "Recent Project 02 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Proyecto Reciente 02",
        alt: "Proyecto Reciente 02 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-03",
    serviceSlug: "printing",
    featured: true,
    image: {
      src: "/images/portfolio/work-03.jpg",
      width: 1440,
      height: 1083,
    },
    content: {
      en: {
        title: "Recent Project 03",
        alt: "Recent Project 03 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Proyecto Reciente 03",
        alt: "Proyecto Reciente 03 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-04",
    serviceSlug: "printing",
    featured: true,
    image: {
      src: "/images/portfolio/work-04.jpg",
      width: 1440,
      height: 1439,
    },
    content: {
      en: {
        title: "Recent Project 04",
        alt: "Recent Project 04 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Proyecto Reciente 04",
        alt: "Proyecto Reciente 04 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-05",
    serviceSlug: "printing",
    featured: true,
    image: {
      src: "/images/portfolio/work-05.jpg",
      width: 1600,
      height: 900,
    },
    content: {
      en: {
        title: "Recent Project 05",
        alt: "Recent Project 05 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Proyecto Reciente 05",
        alt: "Proyecto Reciente 05 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-06",
    serviceSlug: "printing",
    featured: true,
    image: {
      src: "/images/portfolio/work-06.jpg",
      width: 1200,
      height: 1600,
    },
    content: {
      en: {
        title: "Recent Project 06",
        alt: "Recent Project 06 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Proyecto Reciente 06",
        alt: "Proyecto Reciente 06 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-07",
    serviceSlug: "printing",
    featured: true,
    image: {
      src: "/images/portfolio/work-07.jpg",
      width: 960,
      height: 960,
    },
    content: {
      en: {
        title: "Recent Project 07",
        alt: "Recent Project 07 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Proyecto Reciente 07",
        alt: "Proyecto Reciente 07 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-08",
    serviceSlug: "printing",
    featured: true,
    image: {
      src: "/images/portfolio/work-08.jpg",
      width: 1268,
      height: 1240,
    },
    content: {
      en: {
        title: "Assorted Business Flyers",
        alt: "Assorted printed flyers arranged on a tabletop",
        caption: "Marketing and print production",
      },
      es: {
        title: "Flyers Comerciales Variados",
        alt: "Flyers impresos variados sobre una mesa",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-09",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-09.jpg",
      width: 1600,
      height: 1200,
    },
    content: {
      en: {
        title: "Recent Project 09",
        alt: "Recent Project 09 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Proyecto Reciente 09",
        alt: "Proyecto Reciente 09 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-10",
    serviceSlug: "signs",
    featured: false,
    image: {
      src: "/images/portfolio/work-10.jpg",
      width: 1448,
      height: 1086,
    },
    content: {
      en: {
        title: "Multilingual Facade Graphics",
        alt: "Multilingual welcome facade graphics for CCP Church Newark",
        caption: "Large graphics and custom signs",
      },
      es: {
        title: "Gr\u00e1ficos de Fachada Multiling\u00fce",
        alt: "Gr\u00e1ficos de fachada de bienvenida multiling\u00fce para CCP Church Newark",
        caption: "Gr\u00e1ficos grandes y letreros",
      },
    },
  },
  {
    id: "work-11",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-11.jpg",
      width: 1448,
      height: 1086,
    },
    content: {
      en: {
        title: "Premium Business Cards",
        alt: "Close-up of custom printed business card sets",
        caption: "Marketing and print production",
      },
      es: {
        title: "Tarjetas Premium",
        alt: "Primer plano de sets de tarjetas personalizadas",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-12",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-12.jpg",
      width: 1283,
      height: 1600,
    },
    content: {
      en: {
        title: "Recent Project 12",
        alt: "Recent Project 12 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Proyecto Reciente 12",
        alt: "Proyecto Reciente 12 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-13",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-13.jpg",
      width: 1448,
      height: 1086,
    },
    content: {
      en: {
        title: "Presentation Folders",
        alt: "Custom presentation folders for Gary F. Gardner",
        caption: "Marketing and print production",
      },
      es: {
        title: "Carpetas de Presentaci\u00f3n",
        alt: "Carpetas de presentaci\u00f3n personalizadas para Gary F. Gardner",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-14",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-14.jpg",
      width: 1448,
      height: 1086,
    },
    content: {
      en: {
        title: "Gala Invitations",
        alt: "Gold foil gala invitation printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Invitaciones de Gala",
        alt: "Impresi\u00f3n de invitaciones de gala con foil dorado",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-15",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-15.jpg",
      width: 1200,
      height: 1600,
    },
    content: {
      en: {
        title: "Print Project 15",
        alt: "Print Project 15 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Print Project 15",
        alt: "Print Project 15 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-16",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-16.jpg",
      width: 1200,
      height: 1600,
    },
    content: {
      en: {
        title: "Print Project 16",
        alt: "Print Project 16 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Print Project 16",
        alt: "Print Project 16 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-17",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-17.jpg",
      width: 1200,
      height: 1600,
    },
    content: {
      en: {
        title: "Print Project 17",
        alt: "Print Project 17 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Print Project 17",
        alt: "Print Project 17 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-18",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-18.jpg",
      width: 1600,
      height: 1200,
    },
    content: {
      en: {
        title: "Print Project 18",
        alt: "Print Project 18 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Print Project 18",
        alt: "Print Project 18 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-19",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-19.jpg",
      width: 1600,
      height: 1200,
    },
    content: {
      en: {
        title: "Print Project 19",
        alt: "Print Project 19 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Print Project 19",
        alt: "Print Project 19 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-20",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-20.jpg",
      width: 1600,
      height: 1200,
    },
    content: {
      en: {
        title: "Print Project 20",
        alt: "Print Project 20 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Print Project 20",
        alt: "Print Project 20 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-21",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-21.jpg",
      width: 1200,
      height: 1600,
    },
    content: {
      en: {
        title: "Print Project 21",
        alt: "Print Project 21 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Print Project 21",
        alt: "Print Project 21 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-22",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-22.jpg",
      width: 1600,
      height: 1200,
    },
    content: {
      en: {
        title: "Print Project 22",
        alt: "Print Project 22 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Print Project 22",
        alt: "Print Project 22 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-23",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-23.jpg",
      width: 1600,
      height: 1200,
    },
    content: {
      en: {
        title: "Print Project 23",
        alt: "Print Project 23 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Print Project 23",
        alt: "Print Project 23 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-24",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-24.jpg",
      width: 320,
      height: 240,
    },
    content: {
      en: {
        title: "Print Project 24",
        alt: "Print Project 24 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Print Project 24",
        alt: "Print Project 24 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-25",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-25.jpg",
      width: 640,
      height: 480,
    },
    content: {
      en: {
        title: "Print Project 25",
        alt: "Print Project 25 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Print Project 25",
        alt: "Print Project 25 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-26",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-26.jpg",
      width: 640,
      height: 480,
    },
    content: {
      en: {
        title: "Print Project 26",
        alt: "Print Project 26 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Print Project 26",
        alt: "Print Project 26 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-27",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-27.jpg",
      width: 1600,
      height: 1200,
    },
    content: {
      en: {
        title: "Print Project 27",
        alt: "Print Project 27 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Print Project 27",
        alt: "Print Project 27 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
      },
    },
  },
  {
    id: "work-28",
    serviceSlug: "printing",
    featured: false,
    image: {
      src: "/images/portfolio/work-28.jpg",
      width: 1600,
      height: 1200,
    },
    content: {
      en: {
        title: "Print Project 28",
        alt: "Print Project 28 produced by Lord Signs & Printing",
        caption: "Marketing and print production",
      },
      es: {
        title: "Print Project 28",
        alt: "Print Project 28 producido por Lord Signs & Printing",
        caption: "Producci\u00f3n de impresi\u00f3n y marketing",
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
