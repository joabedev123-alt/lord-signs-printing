import type { Locale } from "@/config/site";

export const SERVICE_SLUGS = [
  "printing",
  "signs",
  "custom-apparel",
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
  shortDescription: string;
  pageHeadline: string;
  intro: string;
  editorialTag: string;
  editorialHighlights: string[];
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
  /**
   * Add real project photography when available.
   * When omitted, the UI renders a crisp typographic composition.
   */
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
    relatedSlugs: ["graphic-design", "signs"],
    cardImage: undefined,
    heroImage: undefined,
    galleryImages: [],
    content: {
      en: {
        name: "Printing",
        shortDescription:
          "Make a strong first impression with professionally printed materials for your business, event, or promotion.",
        pageHeadline: "Professional Printing Services in Newark, NJ",
        intro:
          "Make a strong first impression with professionally printed materials for your business, event, or promotion. Tell us what you need printed and our team will help you move forward with a clear quote.",
        editorialTag: "Print Production",
        editorialHighlights: [
          "Business materials",
          "Event & promotional pieces",
          "Print-ready or guided setup",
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
        seoTitle: "Printing Services in Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Professional printing services in Newark, NJ for your business, event, or promotion. Request a custom quote from Lord Signs & Printing.",
      },
      es: {
        name: "Impresión",
        shortDescription:
          "Causa una gran primera impresión con materiales impresos de alta calidad para tu negocio, evento o promoción.",
        pageHeadline: "Servicios de Impresión en Newark, NJ",
        intro:
          "Causa una gran primera impresión con materiales impresos de alta calidad para tu negocio, evento o promoción. Cuéntanos qué necesitas imprimir y te ayudaremos con una cotización clara.",
        editorialTag: "Producción de Impresión",
        editorialHighlights: [
          "Materiales comerciales",
          "Piezas para eventos y promociones",
          "Con arte listo o apoyo en diseño",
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
        seoTitle: "Servicios de Impresión en Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Servicios profesionales de impresión en Newark, NJ para negocios, eventos y promociones. Solicita tu cotización en Lord Signs & Printing.",
      },
    },
  },
  {
    slug: "signs",
    icon: "bi-signpost",
    accentColor: "lime",
    relatedSlugs: ["vehicle-graphics", "graphic-design"],
    cardImage: undefined,
    heroImage: undefined,
    galleryImages: [],
    content: {
      en: {
        name: "Signs",
        shortDescription:
          "Get noticed with custom signs that help customers find your business and see your message.",
        pageHeadline: "Custom Signs & Signage in Newark, NJ",
        intro:
          "Get noticed with custom signs that help customers find your business and see your message. Share where your sign will be used and the approximate size so we can prepare your quote.",
        editorialTag: "Business Signage",
        editorialHighlights: [
          "Storefront & business visibility",
          "Indoor & outdoor messaging",
          "Built around your space",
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
        seoTitle: "Custom Signs in Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Custom signs in Newark, NJ to help customers find your business and see your message. Request a quote from Lord Signs & Printing.",
      },
      es: {
        name: "Letreros",
        shortDescription:
          "Destaca tu negocio con letreros personalizados que ayudan a los clientes a encontrarte y ver tu mensaje.",
        pageHeadline: "Letreros y Señalización en Newark, NJ",
        intro:
          "Destaca tu negocio con letreros personalizados que ayudan a los clientes a encontrarte y ver tu mensaje. Compártenos dónde se usará y las medidas aproximadas para cotizar tu proyecto.",
        editorialTag: "Señalización Comercial",
        editorialHighlights: [
          "Visibilidad para tu negocio",
          "Uso interior y exterior",
          "Adaptado a tu espacio",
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
        seoTitle: "Letreros Personalizados en Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Letreros personalizados en Newark, NJ para destacar tu negocio y tu mensaje. Solicita una cotización en Lord Signs & Printing.",
      },
    },
  },
  {
    slug: "custom-apparel",
    icon: "bi-tag",
    accentColor: "pink",
    relatedSlugs: ["graphic-design", "printing"],
    cardImage: undefined,
    heroImage: undefined,
    galleryImages: [],
    content: {
      en: {
        name: "Custom Apparel",
        shortDescription:
          "Put your brand on apparel for your business, team, or next event.",
        pageHeadline: "Custom Branded Apparel in Newark, NJ",
        intro:
          "Put your brand on apparel for your business, team, or next event. From staff uniforms to event apparel, share your garment type, quantity, and sizing details to request a quote.",
        editorialTag: "Branded Wear",
        editorialHighlights: [
          "Business & team apparel",
          "Event merchandise",
          "Logo & custom artwork",
        ],
        quoteChecklist: [
          "Type of garment or apparel item",
          "Total quantity needed",
          "Size breakdown (or approximate size range)",
          "Whether you have a logo or artwork ready to use",
        ],
        quoteNote:
          "Need help preparing your logo or graphic for apparel? Let us know and we can pair it with graphic design.",
        ctaTitle: "Outfitting Your Team or Event?",
        ctaDescription:
          "Send us your garment type, quantities, and sizes so we can prepare your quote.",
        ctaButton: "Request an Apparel Quote",
        seoTitle: "Custom Apparel in Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Custom apparel in Newark, NJ for businesses, teams, and events. Put your brand on apparel with Lord Signs & Printing.",
      },
      es: {
        name: "Ropa Personalizada",
        shortDescription:
          "Lleva tu marca en prendas personalizadas para tu negocio, equipo o próximo evento.",
        pageHeadline: "Ropa Personalizada en Newark, NJ",
        intro:
          "Lleva tu marca en prendas personalizadas para tu negocio, equipo o próximo evento. Compártenos el tipo de prenda, cantidad y tallas para preparar tu cotización.",
        editorialTag: "Prendas con Tu Marca",
        editorialHighlights: [
          "Uniformes para negocios y equipos",
          "Prendas para eventos",
          "Aplicación de logo o diseño",
        ],
        quoteChecklist: [
          "Tipo de prenda que deseas personalizar",
          "Cantidad total necesaria",
          "Tallas requeridas",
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
          "Ropa personalizada en Newark, NJ para tu negocio, equipo o evento. Solicita una cotización en Lord Signs & Printing.",
      },
    },
  },
  {
    slug: "vehicle-graphics",
    icon: "bi-truck",
    accentColor: "yellow",
    relatedSlugs: ["signs", "graphic-design"],
    cardImage: undefined,
    heroImage: undefined,
    galleryImages: [],
    content: {
      en: {
        name: "Vehicle Graphics",
        shortDescription:
          "Take your brand on the road with custom graphics for your vehicle.",
        pageHeadline: "Custom Vehicle Graphics in Newark, NJ",
        intro:
          "Take your brand on the road with custom graphics for your vehicle. Whether you are branding a work van, truck, or company vehicle, share your vehicle details and coverage goals to start your quote.",
        editorialTag: "Mobile Branding",
        editorialHighlights: [
          "Commercial vans, trucks & cars",
          "Targeted or full-area graphics",
          "Built for road visibility",
        ],
        quoteChecklist: [
          "Vehicle year, make, and model",
          "Area of the vehicle you want to customize",
          "Goal of the project (logo, contact info, promotional messaging, or full branding)",
        ],
        quoteNote:
          "Have an existing company logo or brand colors? Mention them in your quote request.",
        ctaTitle: "Put Your Brand in Motion",
        ctaDescription:
          "Tell us about your vehicle and what you want to display to request a custom quote.",
        ctaButton: "Request a Vehicle Graphics Quote",
        seoTitle: "Vehicle Graphics in Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Take your brand on the road with custom vehicle graphics in Newark, NJ. Request a quote from Lord Signs & Printing.",
      },
      es: {
        name: "Rotulación Vehicular",
        shortDescription:
          "Lleva tu marca a todas partes con rotulación y gráficos personalizados para tu vehículo.",
        pageHeadline: "Rotulación Vehicular en Newark, NJ",
        intro:
          "Lleva tu marca a todas partes con gráficos personalizados para tu vehículo. Compártenos los datos del vehículo y el área que deseas personalizar para cotizar tu proyecto.",
        editorialTag: "Marca en Movimiento",
        editorialHighlights: [
          "Vans, camionetas y autos comerciales",
          "Áreas específicas o cobertura amplia",
          "Alta visibilidad en carretera",
        ],
        quoteChecklist: [
          "Año, marca y modelo del vehículo",
          "Área del vehículo que deseas personalizar",
          "Objetivo del proyecto (logo, datos de contacto o imagen comercial)",
        ],
        quoteNote:
          "Si ya cuentas con tu logotipo o colores de marca, menciónalo al solicitar tu cotización.",
        ctaTitle: "Pon tu marca en movimiento",
        ctaDescription:
          "Envíanos los datos de tu vehículo y el objetivo del proyecto para cotizar por WhatsApp.",
        ctaButton: "Solicitar Cotización Vehicular",
        seoTitle: "Rotulación Vehicular en Newark, NJ | Lord Signs & Printing",
        seoDescription:
          "Rotulación vehicular personalizada en Newark, NJ para llevar tu marca a todas partes. Solicita cotización en Lord Signs & Printing.",
      },
    },
  },
  {
    slug: "graphic-design",
    icon: "bi-vector-pen",
    accentColor: "blue",
    relatedSlugs: ["printing", "signs", "custom-apparel"],
    cardImage: undefined,
    heroImage: undefined,
    galleryImages: [],
    content: {
      en: {
        name: "Graphic Design",
        shortDescription:
          "Turn your ideas into artwork for print, signs, apparel, and more.",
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
