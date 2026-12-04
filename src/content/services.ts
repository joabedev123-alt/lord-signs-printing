import type { Locale } from "@/config/site";

export const SERVICE_SLUGS = [
  "printing",
  "fast-copy-print",
  "signs",
  "custom-apparel",
  "promotional",
  "vehicle-graphics",
  "graphic-design",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ServiceLocaleContent {
  name: string;
  /** Title shown on home service cards (from Fotos Titulos). Falls back to name. */
  cardTitle?: string;
  shortDescription: string;
  pageHeadline: string;
  intro: string;
  editorialTag: string;
  editorialHighlights: string[];
  featuredHighlights?: string[];
  productLines?: string[];
  quoteChecklist: string[];
  quoteNote: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
  seoTitle: string;
  seoDescription: string;
}

export interface ServiceDefinition {
  slug: ServiceSlug;
  icon: string;
  accentColor: "blue" | "pink" | "lime" | "yellow";
  relatedSlugs: ServiceSlug[];
  cardImage?: MediaAsset;
  heroImage?: MediaAsset;
  galleryImages?: MediaAsset[];
  content: Record<Locale, ServiceLocaleContent>;
}

export const SERVICES: ServiceDefinition[] = [
  {
    slug: "printing",
    icon: "bi-printer",
    accentColor: "blue",
    relatedSlugs: ["fast-copy-print", "graphic-design", "signs"],
cardImage: {
  src: "/images/services/title-cards/marketing-products.jpg",
  alt: "Marketing Products with wide-format printer, business cards, flyers, folders, and print materials",
  width: 1558,
  height: 1009,
},
heroImage: {
  src: "/images/services/printing/printing-hero.jpg",
  alt: "Marketing print products including business cards",
  width: 1448,
  height: 1086,
},
        galleryImages: [
      {
        src: "/images/services/printing/printing-gallery-1.jpg",
        alt: "Full color business cards",
        width: 1448,
        height: 1086,
        caption: "Business cards",
      },
      {
        src: "/images/services/printing/printing-gallery-2.jpg",
        alt: "Raised business cards",
        width: 1448,
        height: 1086,
        caption: "Raised card finishes",
      },
      {
        src: "/images/services/printing/printing-gallery-3.jpg",
        alt: "Foil business cards",
        width: 1448,
        height: 1086,
        caption: "Foil business cards",
      },
      {
        src: "/images/services/printing/printing-gallery-4.jpg",
        alt: "Custom printed magnets",
        width: 1440,
        height: 1439,
        caption: "Magnets",
      },
      {
        src: "/images/services/printing/printing-gallery-5.jpg",
        alt: "Custom postcards",
        width: 1448,
        height: 1086,
        caption: "Postcards",
      },
      {
        src: "/images/services/printing/printing-gallery-6.jpg",
        alt: "Custom door hangers",
        width: 1448,
        height: 1086,
        caption: "Door hangers",
      },
      {
        src: "/images/services/printing/printing-gallery-7.jpg",
        alt: "Presentation folders",
        width: 1448,
        height: 1086,
        caption: "Presentation folders",
      },
      {
        src: "/images/services/printing/printing-gallery-8.jpg",
        alt: "Assorted printed flyers",
        width: 1268,
        height: 1240,
        caption: "Flyers",
      },
      {
        src: "/images/services/printing/printing-gallery-9.jpg",
        alt: "Custom stickers and labels",
        width: 1448,
        height: 1086,
        caption: "Stickers and labels",
      },
      {
        src: "/images/services/printing/printing-gallery-10.jpg",
        alt: "Trifold menu printing",
        width: 1448,
        height: 1086,
        caption: "Menus",
      },
    
      {
        src: "/images/services/printing/printing-gallery-11.jpg",
        alt: "Trio of custom business cards",
        width: 1448,
        height: 1086,
        caption: "Business cards",
      },
      {
        src: "/images/services/printing/printing-gallery-12.jpg",
        alt: "Onsite Construction Corp business cards",
        width: 1448,
        height: 1086,
        caption: "Construction business cards",
      },
      {
        src: "/images/services/printing/printing-gallery-13.jpg",
        alt: "Smart Trimmer LLC business cards",
        width: 1448,
        height: 1086,
        caption: "Service brand cards",
      },
      {
        src: "/images/services/printing/printing-gallery-14.jpg",
        alt: "Black and gold beauty salon cards",
        width: 1448,
        height: 1086,
        caption: "Premium card finishes",
      },
      {
        src: "/images/services/printing/printing-gallery-15.jpg",
        alt: "Gary F. Gardner presentation folders",
        width: 1448,
        height: 1086,
        caption: "Presentation folders",
      },
      {
        src: "/images/services/printing/printing-gallery-16.jpg",
        alt: "Gold gala invitations",
        width: 1448,
        height: 1086,
        caption: "Invitations",
      },
      {
        src: "/images/services/printing/printing-gallery-17.jpg",
        alt: "Layered custom print pads",
        width: 1086,
        height: 1448,
        caption: "Custom pads",
      },
      {
        src: "/images/services/printing/printing-gallery-18.jpg",
        alt: "INOAR promotional print sample",
        width: 1448,
        height: 1086,
        caption: "Postcards and promos",
      },
      {
        src: "/images/services/printing/printing-gallery-19.jpg",
        alt: "Door hanger print sample",
        width: 1448,
        height: 1086,
        caption: "Door hangers",
      },
      {
        src: "/images/services/printing/printing-gallery-20.jpg",
        alt: "Stickers and labels portfolio",
        width: 1448,
        height: 1086,
        caption: "Stickers and labels",
      },
      {
        src: "/images/services/printing/printing-gallery-21.jpg",
        alt: "Navy foil stationery set",
        width: 1448,
        height: 1086,
        caption: "Foil stationery",
      },
    ],
    content: {
      en: {
        name: "Marketing Material",
        shortDescription:
          "Business cards, labels, stickers, postcards, door hangers, folders, flyers, menus, posters, magnets, and more.",
        pageHeadline: "Marketing Material in Newark, NJ",
        intro:
          "Make a strong first impression with professionally printed marketing materials for your business, event, or promotion. Tell us what you need printed and our team will help you move forward with a clear quote.",
        editorialTag: "Marketing Material",
        editorialHighlights: [
          "Business cards, flyers & posters",
          "Custom labels, stickers & magnets",
          "Folders, menus & door hangers",
        ],
        productLines: [
          "Business Cards",
          "Custom Labels and Stickers",
          "Postcards",
          "Door Hangers",
          "Table Tents",
          "Presentation Folders",
          "Flyers",
          "Menus",
          "Printed Posters",
          "Magnets",
          "And more",
        ],
        quoteChecklist: [
          "Type of printed piece you need",
          "Estimated quantity",
          "Approximate size or dimensions",
          "Desired deadline or target date",
          "Whether you already have print-ready artwork or need design support",
        ],
        quoteNote:
          "Already have artwork ready? Mention it in your message so we can review the details with you.",
        ctaTitle: "Ready to Price Your Print Project?",
        ctaDescription:
          "Send us your print specifications and we’ll continue the conversation directly on WhatsApp.",
        ctaButton: "Request a Printing Quote",
        seoTitle: "Marketing Material Printing in Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Business cards, flyers, magnets, folders, stickers, and more. Professional marketing material printing in Newark, NJ.",
      },
      es: {
        name: "Material de Marketing",
        shortDescription:
          "Tarjetas, etiquetas, stickers, postales, door hangers, carpetas, flyers, menús, pósteres, imanes y más.",
        pageHeadline: "Material de Marketing en Newark, NJ",
        intro:
          "Causa una gran primera impresión con materiales de marketing impresos profesionalmente para tu negocio, evento o promoción. Cuéntanos qué necesitas imprimir y te ayudamos con una cotización clara.",
        editorialTag: "Material de Marketing",
        editorialHighlights: [
          "Tarjetas, flyers y pósteres",
          "Etiquetas, stickers e imanes",
          "Carpetas, menús y door hangers",
        ],
        productLines: [
          "Tarjetas de presentación",
          "Etiquetas y stickers personalizados",
          "Postales",
          "Door hangers",
          "Table tents",
          "Carpetas de presentación",
          "Flyers",
          "Menús",
          "Pósteres impresos",
          "Imanes",
          "Y más",
        ],
        quoteChecklist: [
          "Tipo de material impreso que necesitas",
          "Cantidad aproximada",
          "Tamaño o dimensiones aproximadas",
          "Fecha deseada de entrega",
          "Si ya cuentas con el arte listo o necesitas apoyo de diseño",
        ],
        quoteNote:
          "¿Ya tienes tu arte listo? Menciónalo en tu mensaje para agilizar tu cotización.",
        ctaTitle: "¿Listo para cotizar tu proyecto de impresión?",
        ctaDescription:
          "Envíanos los detalles de tu proyecto y continuamos la conversación por WhatsApp.",
        ctaButton: "Solicitar Cotización de Impresión",
        seoTitle: "Impresión de Marketing en Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Tarjetas, flyers, imanes, carpetas, stickers y más. Impresión profesional de materiales de marketing en Newark, NJ.",
      },
    },
  },
  {
    slug: "fast-copy-print",
    icon: "bi-files",
    accentColor: "yellow",
    relatedSlugs: ["printing", "graphic-design"],
cardImage: {
  src: "/images/services/title-cards/fast-printing-finishing.jpg",
  alt: "Fast Printing & Finishing showcase with plans, copies, binding, and laminating",
  width: 1492,
  height: 1054,
},
heroImage: {
  src: "/images/services/fast-copy-print/fast-copy-hero.jpg",
  alt: "Event tickets and fast print finishing",
  width: 1465,
  height: 1073,
},
    galleryImages: [
      {
        src: "/images/services/fast-copy-print/fast-copy-gallery-1.jpg",
        alt: "Printed menu board",
        width: 1283,
        height: 1600,
        caption: "Menu boards",
      },
      {
        src: "/images/services/fast-copy-print/fast-copy-gallery-2.jpg",
        alt: "Custom menu board print",
        width: 1200,
        height: 1600,
        caption: "Menu board printing",
      },
      {
        src: "/images/services/fast-copy-print/fast-copy-gallery-3.jpg",
        alt: "Printed invoices and forms",
        width: 1440,
        height: 1440,
        caption: "Invoices and forms",
      },
      {
        src: "/images/services/fast-copy-print/fast-copy-gallery-4.jpg",
        alt: "Custom note pads",
        width: 1086,
        height: 1448,
        caption: "Note pads",
      },
      {
        src: "/images/services/fast-copy-print/fast-copy-gallery-5.jpg",
        alt: "Printed brochure",
        width: 1451,
        height: 1084,
        caption: "Brochures",
      },
      {
        src: "/images/services/fast-copy-print/fast-copy-gallery-6.jpg",
        alt: "Printed menu board",
        width: 1283,
        height: 1600,
        caption: "Menu boards",
      },
      {
        src: "/images/services/fast-copy-print/fast-copy-gallery-7.jpg",
        alt: "Custom menu board printing",
        width: 1200,
        height: 1600,
        caption: "Menu boards",
      },
      {
        src: "/images/services/fast-copy-print/fast-copy-gallery-8.jpg",
        alt: "Menu board production sample",
        width: 1600,
        height: 1200,
        caption: "Menu boards",
      },
      {
        src: "/images/services/fast-copy-print/fast-copy-gallery-9.jpg",
        alt: "Printed invoices and forms",
        width: 1440,
        height: 1440,
        caption: "Invoices and forms",
      },
      {
        src: "/images/services/fast-copy-print/fast-copy-gallery-10.jpg",
        alt: "Custom note pads and finishing",
        width: 1086,
        height: 1448,
        caption: "Note pads",
      },
      {
        src: "/images/services/fast-copy-print/fast-copy-gallery-11.jpg",
        alt: "Branded uniform combo for fast printing and apparel showcase",
        width: 1319,
        height: 1192,
        caption: "Uniform combo",
      },
    ],
    content: {
      en: {
        name: "Fast Copy & Print",
        cardTitle: "Fast Printing & Finishing",
        shortDescription:
          "Quick copy and print services for plans, documents, club flyers, binding, lamination, and everyday finishing.",
        pageHeadline: "Fast Copy & Print Services in Newark, NJ",
        intro:
          "Need copies or finishing services today? We handle architectural plan printing, document copies, color and black & white jobs, scanning, faxing, club flyers, binding, laminating, and 11x17 posters with clear turnaround options.",
        editorialTag: "Copy & Finishing",
        editorialHighlights: [
          "Architectural plan printing",
          "Binding & laminating",
          "Color and black & white copies",
        ],
        productLines: [
          "Architectural Plan Printing",
          "Copies & Document Printing",
          "Color and Black & White",
          "Scanning & Faxing",
          "Club Flyers — Color or B&W",
          "Binding & Laminating",
          "11 x 17 in. Posters",
        ],
        quoteChecklist: [
          "Type of document or finishing service you need",
          "Quantity and page count",
          "Approximate size or format (letter, tabloid, plan size, etc.)",
          "Whether you need lamination, binding, or both",
          "Desired pickup or delivery date",
        ],
        quoteNote:
          "Bring your files ready or visit our shop with physical originals. Mention rush needs so we can confirm availability.",
        ctaTitle: "Need Copies or Finishing Done Fast?",
        ctaDescription:
          "Tell us what you need printed, copied, laminated, or bound and continue your quote on WhatsApp.",
        ctaButton: "Request a Fast Copy Quote",
        seoTitle: "Fast Copy & Print in Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Fast copy and print in Newark, NJ for plans, documents, binding, laminating, and posters. Request a quote from Lord Signs & Printing.",
      },
      es: {
        name: "Copia e Impresión Rápida",
        cardTitle: "Impresión y Acabado Rápido",
        shortDescription:
          "Servicios rápidos de copia e impresión para planos, documentos, flyers, encuadernación, plastificación y acabados.",
        pageHeadline: "Copia e Impresión Rápida en Newark, NJ",
        intro:
          "¿Necesitas copias o acabados hoy? Realizamos impresión de planos, copias de documentos, trabajos a color y blanco y negro, escaneo, fax, flyers, encuadernación, plastificación y pósteres 11x17 con opciones claras de entrega.",
        editorialTag: "Copia y Acabados",
        editorialHighlights: [
          "Impresión de planos de arquitectura",
          "Encuadernación y plastificación",
          "Copias a color y blanco y negro",
        ],
        productLines: [
          "Impresión de planos de arquitectura",
          "Copias e impresión de documentos",
          "Color y blanco y negro",
          "Escaneo y fax",
          "Club flyers — color o B/N",
          "Encuadernación y plastificación",
          "Pósteres 11 x 17 in.",
        ],
        quoteChecklist: [
          "Tipo de documento o servicio de acabado que necesitas",
          "Cantidad y número de páginas",
          "Tamaño o formato aproximado",
          "Si necesitas plastificación, encuadernación o ambas",
          "Fecha deseada de retiro o entrega",
        ],
        quoteNote:
          "Puedes traer tus archivos listos o visitarnos con originales físicos. Indica si es urgente para confirmar disponibilidad.",
        ctaTitle: "¿Necesitas copias o acabados rápidos?",
        ctaDescription:
          "Cuéntanos qué necesitas copiar, imprimir, plastificar o encuadernar y continúa tu cotización por WhatsApp.",
        ctaButton: "Solicitar Cotización de Copia Rápida",
        seoTitle: "Copia e Impresión Rápida en Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Copia e impresión rápida en Newark, NJ para planos, documentos, encuadernación, plastificación y pósteres. Cotiza con Lord Signs & Printing.",
      },
    },
  },
  {
    slug: "signs",
    icon: "bi-signpost",
    accentColor: "lime",
    relatedSlugs: ["vehicle-graphics", "graphic-design"],
cardImage: {
  src: "/images/services/title-cards/large-format-signs.jpg",
  alt: "Large Format & Signs showcase with banners, flags, sidewalk signs, and rigid signs",
  width: 1557,
  height: 1010,
},
heroImage: {
  src: "/images/services/signs/signs-hero.jpg",
  alt: "3D letters and large format signs",
  width: 1448,
  height: 1086,
},
        galleryImages: [
      {
        src: "/images/services/signs/signs-gallery-1.jpg",
        alt: "Custom vinyl banner",
        width: 1600,
        height: 1200,
        caption: "Banners",
      },
      {
        src: "/images/services/signs/signs-gallery-2.jpg",
        alt: "Retractable banner stand",
        width: 1200,
        height: 1600,
        caption: "Retractable banners",
      },
      {
        src: "/images/services/signs/signs-gallery-3.jpg",
        alt: "Custom yard signs",
        width: 1600,
        height: 1200,
        caption: "Yard signs",
      },
      {
        src: "/images/services/signs/signs-gallery-4.jpg",
        alt: "Sidewalk A-frame sign",
        width: 1200,
        height: 1600,
        caption: "Sidewalk signs",
      },
      {
        src: "/images/services/signs/signs-gallery-5.jpg",
        alt: "Aluminum signage",
        width: 1600,
        height: 1200,
        caption: "Aluminum signs",
      },
      {
        src: "/images/services/signs/signs-gallery-6.jpg",
        alt: "Channel letters storefront sign",
        width: 1427,
        height: 1102,
        caption: "Channel letters",
      },
      {
        src: "/images/services/signs/signs-gallery-7.jpg",
        alt: "Wall adhesive graphics",
        width: 1600,
        height: 1200,
        caption: "Wall graphics",
      },
      {
        src: "/images/services/signs/signs-gallery-8.jpg",
        alt: "Window graphics",
        width: 1024,
        height: 768,
        caption: "Window graphics",
      },
    
      {
        src: "/images/services/signs/signs-gallery-9.jpg",
        alt: "Infinity Auto Collision storefront sign",
        width: 1427,
        height: 1102,
        caption: "Storefront signs",
      },
      {
        src: "/images/services/signs/signs-gallery-10.jpg",
        alt: "Multilingual church facade graphics",
        width: 1448,
        height: 1086,
        caption: "Facade graphics",
      },
      {
        src: "/images/services/signs/signs-gallery-11.jpg",
        alt: "Lord Printing storefront window graphics",
        width: 1198,
        height: 1600,
        caption: "Window graphics",
      },
      {
        src: "/images/services/signs/signs-gallery-12.jpg",
        alt: "Lord Printing shop front signage",
        width: 1200,
        height: 1600,
        caption: "Shop signs",
      },
      {
        src: "/images/services/signs/signs-gallery-13.jpg",
        alt: "Custom vinyl banner",
        width: 1600,
        height: 1200,
        caption: "Banners",
      },
      {
        src: "/images/services/signs/signs-gallery-14.jpg",
        alt: "Retractable banner stand",
        width: 1200,
        height: 1600,
        caption: "Retractable banners",
      },
      {
        src: "/images/services/signs/signs-gallery-15.jpg",
        alt: "Custom yard signs",
        width: 1600,
        height: 1200,
        caption: "Yard signs",
      },
      {
        src: "/images/services/signs/signs-gallery-16.jpg",
        alt: "Aluminum signage",
        width: 1600,
        height: 1200,
        caption: "Aluminum signs",
      },
    ],
    content: {
      en: {
        name: "Large Graphics",
        shortDescription:
          "Banners, backdrops, aluminum signs, floor graphics, wall graphics, yard signs, window graphics, sidewalk signs, flags, rigid signs, and more.",
        pageHeadline: "Large Graphics in Newark, NJ",
        intro:
          "Get noticed with custom signs and large graphics that help customers find your business and see your message. Share where your sign will be used and the approximate size so we can prepare your quote.",
        editorialTag: "Large Graphics",
        editorialHighlights: [
          "Banners, backdrops & flags",
          "Wall, window & floor graphics",
          "Yard, sidewalk & rigid signs",
        ],
        productLines: [
          "Banners",
          "Backdrops",
          "Aluminum Signs",
          "Floor Graphics",
          "Wall Graphics",
          "Yard Signs",
          "Window Graphics",
          "Sidewalk Signs",
          "Flags",
          "Rigid Signs",
          "And More",
        ],
        quoteChecklist: [
          "Purpose of the sign and message you want to display",
          "Where the sign will be placed (indoor, outdoor, storefront, or event)",
          "Approximate dimensions",
          "Number of signs needed",
        ],
        quoteNote:
          "If you already have a logo or layout in mind, let us know in your project details.",
        ctaTitle: "Planning a New Sign for Your Business?",
        ctaDescription:
          "Share your location, dimensions, and goals to get started on a custom sign quote.",
        ctaButton: "Request a Signs Quote",
        seoTitle: "Large Graphics & Custom Signs in Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Banners, wall graphics, yard signs, flags, rigid signs, and more. Custom large graphics in Newark, NJ.",
      },
      es: {
        name: "Gráficos Grandes",
        shortDescription:
          "Banners, backdrops, letreros de aluminio, floor graphics, wall graphics, yard signs, window graphics, sidewalk signs, banderas, letreros rígidos y más.",
        pageHeadline: "Gráficos Grandes en Newark, NJ",
        intro:
          "Destaca tu negocio con letreros y gráficos grandes que ayudan a los clientes a encontrarte y ver tu mensaje. Compártenos dónde se usará y las medidas aproximadas para cotizar tu proyecto.",
        editorialTag: "Gráficos Grandes",
        editorialHighlights: [
          "Banners, backdrops y banderas",
          "Gráficos de pared, ventana y piso",
          "Yard, sidewalk y letreros rígidos",
        ],
        productLines: [
          "Banners",
          "Backdrops",
          "Letreros de aluminio",
          "Floor graphics",
          "Wall graphics",
          "Yard signs",
          "Window graphics",
          "Sidewalk signs",
          "Banderas",
          "Letreros rígidos",
          "Y más",
        ],
        quoteChecklist: [
          "Propósito del letrero y mensaje principal",
          "Lugar de uso (interior, exterior, fachada o evento)",
          "Dimensiones aproximadas",
          "Cantidad de letreros necesarios",
        ],
        quoteNote:
          "Si ya tienes un logotipo o referencia visual, menciónalo en los detalles de tu solicitud.",
        ctaTitle: "¿Necesitas un nuevo letrero para tu negocio?",
        ctaDescription:
          "Compártenos dónde lo instalarás y sus dimensiones aproximadas para cotizarlo por WhatsApp.",
        ctaButton: "Solicitar Cotización de Letreros",
        seoTitle: "Gráficos Grandes y Letreros en Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Banners, wall graphics, yard signs, banderas, letreros rígidos y más. Gráficos grandes personalizados en Newark, NJ.",
      },
    },
  },
  {
    slug: "custom-apparel",
    icon: "bi-tag",
    accentColor: "pink",
    relatedSlugs: ["promotional", "graphic-design", "printing"],
cardImage: {
  src: "/images/services/title-cards/custom-apparel.jpg",
  alt: "Custom Apparel showcase with uniforms, caps, hoodies, and branded shirts",
  width: 1492,
  height: 1054,
},
heroImage: {
  src: "/images/services/custom-apparel/apparel-hero.jpg",
  alt: "Custom branded apparel and uniforms",
  width: 960,
  height: 960,
},
        galleryImages: [
      {
        src: "/images/services/custom-apparel/apparel-gallery-1.jpg",
        alt: "Custom printed t-shirts",
        width: 1600,
        height: 1200,
        caption: "Custom t-shirts",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-2.jpg",
        alt: "Branded staff uniforms",
        width: 1600,
        height: 1200,
        caption: "Uniforms",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-3.jpg",
        alt: "Custom embroidered hats",
        width: 1600,
        height: 1200,
        caption: "Caps and hats",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-4.jpg",
        alt: "Custom embroidery detail",
        width: 1600,
        height: 1200,
        caption: "Embroidery",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-5.jpg",
        alt: "Branded shopping bags",
        width: 1200,
        height: 1600,
        caption: "Bags",
      },
    
      {
        src: "/images/services/custom-apparel/apparel-gallery-6.jpg",
        alt: "Custom embroidered hats",
        width: 1600,
        height: 1200,
        caption: "Caps and hats",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-7.jpg",
        alt: "Custom printed t-shirts",
        width: 1600,
        height: 1200,
        caption: "Custom t-shirts",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-8.jpg",
        alt: "Branded staff uniforms",
        width: 1600,
        height: 1200,
        caption: "Uniforms",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-9.jpg",
        alt: "Team apparel with embroidery",
        width: 1600,
        height: 1200,
        caption: "Embroidered apparel",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-10.jpg",
        alt: "Custom uniform shirts",
        width: 1200,
        height: 1600,
        caption: "Uniforms",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-11.jpg",
        alt: "Custom embroidery detail",
        width: 1600,
        height: 1200,
        caption: "Embroidery",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-12.jpg",
        alt: "Branded shopping bags",
        width: 1200,
        height: 1600,
        caption: "Bags",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-13.jpg",
        alt: "Uniform apparel sample",
        width: 960,
        height: 960,
        caption: "Uniforms",
      },
    ],
    content: {
      en: {
        name: "Custom Branded Apparel",
        shortDescription:
          "Put your brand on custom apparel for your business, team, or next event with DTF, silk screen, and embroidery.",
        pageHeadline: "Custom Branded Apparel in Newark, NJ",
        intro:
          "Put your brand on custom apparel for your business, team, or next event. We offer DTF printing, silk screen printing, and embroidery for everything from staff uniforms to event shirts. Share your garment type, quantity, and sizes to request a quote.",
        editorialTag: "Custom Apparel",
        editorialHighlights: [
          "DTF printing",
          "Silk screen printing",
          "Embroidery for uniforms and event shirts",
        ],
        productLines: [
          "Bags",
          "Promotional Giveaways",
          "Uniforms",
          "Caps",
          "Pens",
          "Mugs",
          "Stainless Steel Bottles",
          "Mouse Pads",
          "And More",
        ],
        quoteChecklist: [
          "Type of garment or apparel item",
          "Total quantity needed",
          "Size breakdown (or approximate size range)",
          "Preferred decoration method (DTF, silk screen, or embroidery)",
          "Whether you have a logo or artwork ready to use",
        ],
        quoteNote:
          "Need help preparing your logo or graphic for apparel? Let us know and we can pair it with graphic design.",
        ctaTitle: "Outfitting Your Team or Event?",
        ctaDescription:
          "Send us your garment type, quantities, and sizes so we can prepare your quote.",
        ctaButton: "Request an Apparel Quote",
        seoTitle: "Custom Branded Apparel in Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "DTF, silk screen, and embroidery for uniforms, event shirts, caps, and promotional products in Newark, NJ.",
      },
      es: {
        name: "Ropa Personalizada",
        shortDescription:
          "Pon tu marca en ropa personalizada con DTF, serigrafía y bordado para tu negocio, equipo o evento.",
        pageHeadline: "Ropa Personalizada en Newark, NJ",
        intro:
          "Pon tu marca en ropa personalizada para tu negocio, equipo o próximo evento. Ofrecemos impresión DTF, serigrafía y bordado para uniformes, camisetas de eventos y más. Compártenos el tipo de prenda, cantidad y tallas para cotizar.",
        editorialTag: "Ropa Personalizada",
        editorialHighlights: [
          "Impresión DTF",
          "Serigrafía",
          "Bordado para uniformes y camisetas",
        ],
        productLines: [
          "Bolsas",
          "Regalos promocionales",
          "Uniformes",
          "Gorras",
          "Bolígrafos",
          "Tazas",
          "Botellas de acero inoxidable",
          "Mouse pads",
          "Y más",
        ],
        quoteChecklist: [
          "Tipo de prenda que deseas personalizar",
          "Cantidad total necesaria",
          "Tallas requeridas",
          "Método preferido (DTF, serigrafía o bordado)",
          "Disponibilidad de logotipo o arte listo",
        ],
        quoteNote:
          "Si necesitas ayuda para preparar tu logo o diseño para prendas, indícalo en tu solicitud.",
        ctaTitle: "¿Buscas prendas personalizadas para tu equipo o evento?",
        ctaDescription:
          "Envíanos los detalles de prendas, cantidades y tallas y continuamos por WhatsApp.",
        ctaButton: "Solicitar Cotización de Ropa",
        seoTitle: "Ropa Personalizada en Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "DTF, serigrafía y bordado para uniformes, camisetas, gorras y productos promocionales en Newark, NJ.",
      },
    },
  },
  {
    slug: "vehicle-graphics",
    icon: "bi-truck",
    accentColor: "yellow",
    relatedSlugs: ["signs", "graphic-design"],
cardImage: {
  src: "/images/services/title-cards/vehicle-signs.jpg",
  alt: "Vehicle Signs showcase with five branded commercial vehicles",
  width: 1493,
  height: 1054,
},
heroImage: {
  src: "/images/services/vehicle-graphics/vehicle-hero.jpg",
  alt: "Custom vehicle graphics showcase",
  width: 1600,
  height: 1200,
},
        galleryImages: [
      {
        src: "/images/services/vehicle-graphics/vehicle-gallery-1.jpg",
        alt: "Commercial van vehicle graphics",
        width: 1600,
        height: 1200,
        caption: "Vehicle graphics",
      },
      {
        src: "/images/services/vehicle-graphics/vehicle-gallery-2.jpg",
        alt: "Branded truck vehicle signs",
        width: 1600,
        height: 1200,
        caption: "Truck branding",
      },
      {
        src: "/images/services/vehicle-graphics/vehicle-gallery-3.jpg",
        alt: "Box truck vehicle lettering",
        width: 1600,
        height: 1200,
        caption: "Fleet lettering",
      },
      {
        src: "/images/services/vehicle-graphics/vehicle-gallery-4.jpg",
        alt: "Pickup truck door signs",
        width: 1600,
        height: 1200,
        caption: "Truck door signs",
      },
      {
        src: "/images/services/vehicle-graphics/vehicle-gallery-5.jpg",
        alt: "Magnet and truck door signs",
        width: 1600,
        height: 1200,
        caption: "Magnet and truck door signs",
      },
    
      {
        src: "/images/services/vehicle-graphics/vehicle-gallery-6.jpg",
        alt: "Commercial van vehicle graphics",
        width: 1600,
        height: 1200,
        caption: "Vehicle graphics",
      },
      {
        src: "/images/services/vehicle-graphics/vehicle-gallery-7.jpg",
        alt: "Branded truck vehicle signs",
        width: 1600,
        height: 1200,
        caption: "Truck branding",
      },
      {
        src: "/images/services/vehicle-graphics/vehicle-gallery-8.jpg",
        alt: "Box truck lettering",
        width: 1600,
        height: 1200,
        caption: "Fleet lettering",
      },
      {
        src: "/images/services/vehicle-graphics/vehicle-gallery-9.jpg",
        alt: "Pickup truck door signs",
        width: 1600,
        height: 1200,
        caption: "Truck door signs",
      },
      {
        src: "/images/services/vehicle-graphics/vehicle-gallery-10.jpg",
        alt: "Truck door and magnet signs",
        width: 1600,
        height: 1200,
        caption: "Magnet and truck door signs",
      },
      {
        src: "/images/services/vehicle-graphics/vehicle-gallery-11.jpg",
        alt: "Vehicle sign sample",
        width: 1600,
        height: 1200,
        caption: "Vehicle signs",
      },
    ],
    content: {
      en: {
        name: "Custom Vehicle Graphics",
        shortDescription:
          "Custom vehicle graphics in Newark, NJ—with specialty focus on Magnet Signs and Truck Door Signs.",
        pageHeadline: "Custom Vehicle Graphics in Newark, NJ",
        intro:
          "Take your brand on the road with custom graphics for your vehicle. Whether you need full vehicle branding, magnet signs, or truck door signs, share your vehicle details and coverage goals to start your quote.",
        editorialTag: "Vehicle Graphics",
        editorialHighlights: [
          "Commercial vans, trucks & cars",
          "Magnet Signs for flexible branding",
          "Truck Door Signs with high impact",
        ],
        featuredHighlights: ["Magnet Signs", "Truck Door Signs"],
        productLines: [
          "Vehicle Graphics",
          "Magnet Signs",
          "Truck Door Signs",
          "Partial & full vehicle branding",
          "Fleet lettering",
        ],
        quoteChecklist: [
          "Vehicle year, make, and model",
          "Area of the vehicle you want to customize",
          "Whether you need magnet signs, truck door signs, or full graphics",
          "Goal of the project (logo, contact info, promotional messaging, or full branding)",
        ],
        quoteNote:
          "Have an existing company logo or brand colors? Mention them in your quote request.",
        ctaTitle: "Put Your Brand in Motion",
        ctaDescription:
          "Tell us about your vehicle and what you want to display—magnet signs, truck door signs, or full graphics.",
        ctaButton: "Request a Vehicle Graphics Quote",
        seoTitle: "Vehicle Graphics, Magnet Signs & Truck Door Signs in Newark, NJ",
        seoDescription:
          "Custom vehicle graphics in Newark, NJ with specialty focus on magnet signs and truck door signs. Request a quote from Lord Signs & Printing.",
      },
      es: {
        name: "Rotulación Vehicular",
        shortDescription:
          "Rotulación vehicular en Newark, NJ—con destaque en Magnet Signs y Truck Door Signs.",
        pageHeadline: "Rotulación Vehicular en Newark, NJ",
        intro:
          "Lleva tu marca a todas partes con gráficos personalizados para tu vehículo. Ya sea branding completo, magnet signs o truck door signs, compártenos los datos del vehículo y el área que deseas personalizar.",
        editorialTag: "Rotulación Vehicular",
        editorialHighlights: [
          "Vans, camionetas y autos comerciales",
          "Magnet Signs para branding flexible",
          "Truck Door Signs de alto impacto",
        ],
        featuredHighlights: ["Magnet Signs", "Truck Door Signs"],
        productLines: [
          "Rotulación vehicular",
          "Magnet Signs",
          "Truck Door Signs",
          "Branding parcial o completo",
          "Lettering para flotas",
        ],
        quoteChecklist: [
          "Año, marca y modelo del vehículo",
          "Área del vehículo que deseas personalizar",
          "Si necesitas magnet signs, truck door signs o gráficos completos",
          "Objetivo del proyecto (logo, datos de contacto o imagen comercial)",
        ],
        quoteNote:
          "Si ya cuentas con tu logotipo o colores de marca, menciónalo al solicitar tu cotización.",
        ctaTitle: "Pon tu marca en movimiento",
        ctaDescription:
          "Envíanos los datos de tu vehículo y si buscas magnet signs, truck door signs o rotulación completa.",
        ctaButton: "Solicitar Cotización Vehicular",
        seoTitle: "Rotulación Vehicular, Magnet Signs y Truck Door Signs en Newark, NJ",
        seoDescription:
          "Rotulación vehicular en Newark, NJ con enfoque en magnet signs y truck door signs. Cotiza con Lord Signs & Printing.",
      },
    },
  },
  {
    slug: "promotional",
    icon: "bi-gift",
    accentColor: "pink",
    relatedSlugs: ["custom-apparel", "printing", "graphic-design"],
    cardImage: {
      src: "/images/services/title-cards/advertising-products.jpg",
      alt: "Advertising Products showcase with branded bags, mugs, pens, and promo items",
      width: 1492,
      height: 1054,
    },
    heroImage: {
      src: "/images/services/title-cards/advertising-products.jpg",
      alt: "Advertising Products showcase with branded bags, mugs, pens, and promo items",
      width: 1492,
      height: 1054,
    },
    galleryImages: [
      {
        src: "/images/services/custom-apparel/apparel-gallery-5.jpg",
        alt: "Branded shopping bags",
        width: 1200,
        height: 1600,
        caption: "Bags",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-12.jpg",
        alt: "Branded shopping bags and giveaways",
        width: 1200,
        height: 1600,
        caption: "Promotional giveaways",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-3.jpg",
        alt: "Custom embroidered hats",
        width: 1600,
        height: 1200,
        caption: "Caps",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-2.jpg",
        alt: "Branded staff uniforms",
        width: 1600,
        height: 1200,
        caption: "Uniforms",
      },
      {
        src: "/images/services/custom-apparel/apparel-gallery-6.jpg",
        alt: "Custom embroidered hats and promo wear",
        width: 1600,
        height: 1200,
        caption: "Caps and hats",
      },
    ],
    content: {
      en: {
        name: "Promotional",
        shortDescription:
          "Promo products that put your brand in their hands—bags, mugs, pens, and giveaways.",
        pageHeadline: "Promotional Products in Newark, NJ",
        intro:
          "Promo products that put your brand in their hands. From bags and giveaways to caps, pens, mugs, and more, we help you create branded items for businesses, teams, and events.",
        editorialTag: "Advertising Products",
        editorialHighlights: [
          "Bags and promotional giveaways",
          "Caps, uniforms, pens and mugs",
          "Brand-ready items for events and teams",
        ],
        productLines: [
          "Bags",
          "Promotional Giveaways",
          "Uniforms",
          "Caps",
          "Pens",
          "Mugs",
          "Stainless Steel Bottles",
          "Mouse Pads",
          "And More",
        ],
        quoteChecklist: [
          "Type of promotional product you need",
          "Estimated quantity",
          "Preferred colors or branding details",
          "Whether you already have a logo ready",
          "Desired deadline or event date",
        ],
        quoteNote:
          "Planning apparel and promo products together? Mention both so we can quote everything in one request.",
        ctaTitle: "Ready to Brand Your Promo Products?",
        ctaDescription:
          "Tell us what items you need and we’ll continue your quote on WhatsApp or email.",
        ctaButton: "Request a Promotional Quote",
        seoTitle: "Promotional Products in Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Branded promotional products in Newark, NJ—bags, mugs, pens, caps, giveaways, and more from Lord Signs & Printing.",
      },
      es: {
        name: "Promocionales",
        shortDescription:
          "Productos promocionales que ponen tu marca en sus manos: bolsas, tazas, bolígrafos y regalos.",
        pageHeadline: "Productos Promocionales en Newark, NJ",
        intro:
          "Productos promocionales que ponen tu marca en sus manos. Desde bolsas y regalos hasta gorras, bolígrafos, tazas y más para negocios, equipos y eventos.",
        editorialTag: "Productos Publicitarios",
        editorialHighlights: [
          "Bolsas y regalos promocionales",
          "Gorras, uniformes, bolígrafos y tazas",
          "Artículos con marca para eventos y equipos",
        ],
        productLines: [
          "Bolsas",
          "Regalos promocionales",
          "Uniformes",
          "Gorras",
          "Bolígrafos",
          "Tazas",
          "Botellas de acero inoxidable",
          "Mouse pads",
          "Y más",
        ],
        quoteChecklist: [
          "Tipo de producto promocional que necesitas",
          "Cantidad aproximada",
          "Colores o detalles de marca preferidos",
          "Si ya tienes logo listo",
          "Fecha deseada o fecha del evento",
        ],
        quoteNote:
          "¿También necesitas ropa personalizada? Menciónalo para cotizar todo junto.",
        ctaTitle: "¿Listo para personalizar tus productos promocionales?",
        ctaDescription:
          "Cuéntanos qué artículos necesitas y continuamos tu cotización por WhatsApp o correo.",
        ctaButton: "Solicitar Cotización de Promocionales",
        seoTitle: "Productos Promocionales en Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Productos promocionales personalizados en Newark, NJ: bolsas, tazas, bolígrafos, gorras, regalos y más con Lord Signs & Printing.",
      },
    },
  },
  {
    slug: "graphic-design",
    icon: "bi-vector-pen",
    accentColor: "blue",
    relatedSlugs: ["printing", "fast-copy-print", "signs", "custom-apparel", "promotional"],
cardImage: {
  src: "/images/services/graphic-design/design-hero.jpg",
  alt: "Graphic design for print-ready cards",
  width: 1448,
  height: 1086,
},
heroImage: {
  src: "/images/services/graphic-design/design-hero.jpg",
  alt: "Graphic design for print-ready cards",
  width: 1448,
  height: 1086,
},
        galleryImages: [
      {
        src: "/images/services/graphic-design/design-gallery-1.jpg",
        alt: "Brochure design and print layout",
        width: 1451,
        height: 1084,
        caption: "Brochure design",
      },
      {
        src: "/images/services/graphic-design/design-gallery-2.jpg",
        alt: "Custom invitation design",
        width: 1448,
        height: 1086,
        caption: "Invitation design",
      },
      {
        src: "/images/services/graphic-design/design-gallery-3.jpg",
        alt: "Premium foil card design",
        width: 1448,
        height: 1086,
        caption: "Card design",
      },
      {
        src: "/images/services/graphic-design/design-gallery-4.jpg",
        alt: "Presentation folder layout",
        width: 1448,
        height: 1086,
        caption: "Folder design",
      },
    
      {
        src: "/images/services/graphic-design/design-gallery-5.jpg",
        alt: "Navy foil stationery design",
        width: 1448,
        height: 1086,
        caption: "Stationery design",
      },
      {
        src: "/images/services/graphic-design/design-gallery-6.jpg",
        alt: "Gala invitation design",
        width: 1448,
        height: 1086,
        caption: "Invitation design",
      },
      {
        src: "/images/services/graphic-design/design-gallery-7.jpg",
        alt: "Presentation folder design",
        width: 1448,
        height: 1086,
        caption: "Folder design",
      },
      {
        src: "/images/services/graphic-design/design-gallery-8.jpg",
        alt: "Business card layout design",
        width: 1448,
        height: 1086,
        caption: "Card design",
      },
    ],
    content: {
      en: {
        name: "Graphic Design",
        shortDescription:
          "Turn your ideas into artwork for print, signs, apparel, vehicle graphics, and more.",
        pageHeadline: "Graphic Design Services in Newark, NJ",
        intro:
          "Turn your ideas into artwork for print, signs, apparel, and more. Whether you are starting from scratch or adapting existing brand assets, share your project goals and we will help you prepare clean, production-ready artwork.",
        editorialTag: "Creative & Artwork",
        editorialHighlights: [
          "Artwork for print, signs & apparel",
          "Layout & visual direction",
          "Aligned with your existing brand",
        ],
        quoteChecklist: [
          "Type of piece or project you need designed",
          "Goal of the piece and main information to include",
          "Desired formats or where the artwork will be used",
          "Any existing brand materials (logo, colors, fonts, or references)",
        ],
        quoteNote:
          "Planning to print or produce the piece with us too? Mention that so we can quote both design and production together.",
        ctaTitle: "Need Artwork Ready for Production?",
        ctaDescription:
          "Tell us about your idea and existing brand materials so we can guide your graphic design quote.",
        ctaButton: "Request a Graphic Design Quote",
        seoTitle: "Graphic Design in Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Turn your ideas into artwork for print, signs, apparel, and more. Graphic design services in Newark, NJ by Lord Signs & Printing.",
      },
      es: {
        name: "Diseño Gráfico",
        shortDescription:
          "Convierte tus ideas en diseños listos para impresión, letreros, ropa personalizada y más.",
        pageHeadline: "Diseño Gráfico en Newark, NJ",
        intro:
          "Convierte tus ideas en diseños listos para impresión, letreros, ropa personalizada y más. Compártenos el objetivo de tu pieza y los materiales de marca que ya tienes para comenzar.",
        editorialTag: "Diseño y Arte Final",
        editorialHighlights: [
          "Arte para impresión, letreros y ropa",
          "Composición y dirección visual",
          "Alineado a tu marca actual",
        ],
        quoteChecklist: [
          "Tipo de pieza o proyecto a diseñar",
          "Objetivo de la pieza y contenido principal",
          "Formatos deseados o dónde se utilizará el diseño",
          "Materiales de marca existentes (logo, colores, referencias)",
        ],
        quoteNote:
          "¿También deseas imprimir o producir la pieza con nosotros? Indícalo para cotizar todo junto.",
        ctaTitle: "¿Necesitas un diseño listo para producir?",
        ctaDescription:
          "Cuéntanos tu idea y qué materiales ya tienes para iniciar tu cotización por WhatsApp.",
        ctaButton: "Solicitar Cotización de Diseño",
        seoTitle: "Diseño Gráfico en Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Servicios de diseño gráfico en Newark, NJ para impresión, letreros, ropa y más. Cotiza con Lord Signs & Printing.",
      },
    },
  },
];

export function isValidServiceSlug(value: string): value is ServiceSlug {
  return (SERVICE_SLUGS as readonly string[]).includes(value);
}

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getRelatedServices(slug: ServiceSlug): ServiceDefinition[] {
  const current = getServiceBySlug(slug);
  if (!current) return [];
  return current.relatedSlugs
    .map((related) => getServiceBySlug(related))
    .filter((item): item is ServiceDefinition => Boolean(item));
}
