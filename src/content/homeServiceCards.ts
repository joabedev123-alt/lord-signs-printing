import type { Locale } from "@/config/site";
import type { MediaAsset, ServiceSlug } from "@/content/services";

export interface HomeServiceCard {
  id: string;
  serviceSlug: ServiceSlug;
  image: MediaAsset;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  works: Record<Locale, string[]>;
  highlights?: Record<Locale, string[]>;
}

/**
 * Home "Our Services" showcase built from Fotos Titulos category images.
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
      en: "Make a strong first impression with professionally printed marketing materials for your business, event, or promotion.",
      es: "Causa una gran primera impresión con materiales de marketing impresos profesionalmente para tu negocio, evento o promoción.",
    },
    works: {
      en: [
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
      es: [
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
    works: {
      en: [
        "Architectural Plan Printing",
        "Copies & Document Printing",
        "Color and Black & White",
        "Scanning & Faxing",
        "Club Flyers — Color or B&W",
        "Binding & Laminating",
        "11 x 17 in. Posters",
      ],
      es: [
        "Impresión de planos de arquitectura",
        "Copias e impresión de documentos",
        "Color y blanco y negro",
        "Escaneo y fax",
        "Club flyers — color o B/N",
        "Encuadernación y plastificación",
        "Pósteres 11 x 17 in.",
      ],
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
      en: "Get noticed with custom signs and large graphics that help customers find your business and see your message.",
      es: "Destaca tu negocio con letreros y gráficos grandes que ayudan a los clientes a encontrarte y ver tu mensaje.",
    },
    works: {
      en: [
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
      es: [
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
      en: "Put your brand on custom apparel for your business, team, or next event. We offer DTF printing, silk screen printing, and embroidery for everything from staff uniforms to event shirts. Share your garment type, quantity, and sizes to request a quote.",
      es: "Pon tu marca en ropa personalizada para tu negocio, equipo o próximo evento. Ofrecemos impresión DTF, serigrafía y bordado para uniformes, camisetas de eventos y más. Compártenos el tipo de prenda, cantidad y tallas para cotizar.",
    },
    works: {
      en: ["Uniforms", "Caps", "Event shirts", "DTF printing", "Silk screen", "Embroidery"],
      es: ["Uniformes", "Gorras", "Camisetas de eventos", "Impresión DTF", "Serigrafía", "Bordado"],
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
      en: "Take your brand on the road with custom graphics for your vehicle. Whether you need full vehicle branding, magnet signs, or truck door signs, share your vehicle details and coverage goals to start your quote.",
      es: "Lleva tu marca a todas partes con gráficos personalizados para tu vehículo. Ya sea branding completo, magnet signs o truck door signs, compártenos los datos del vehículo para cotizar.",
    },
    works: {
      en: [
        "Vehicle Graphics",
        "Magnet Signs",
        "Truck Door Signs",
        "Partial & full vehicle branding",
        "Fleet lettering",
      ],
      es: [
        "Rotulación vehicular",
        "Magnet Signs",
        "Truck Door Signs",
        "Branding parcial o completo",
        "Lettering para flotas",
      ],
    },
    highlights: {
      en: ["Magnet Signs", "Truck Door Signs"],
      es: ["Magnet Signs", "Truck Door Signs"],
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
      en: "Promo products that put your brand in their hands—perfect for businesses, teams, and events.",
      es: "Productos promocionales que ponen tu marca en sus manos—ideales para negocios, equipos y eventos.",
    },
    works: {
      en: [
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
      es: [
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
    },
  },
];
