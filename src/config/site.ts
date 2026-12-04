export type Locale = "en" | "es";

export const SITE_CONFIG = {
  businessName: "Lord Signs & Printing",
  city: "Newark, New Jersey",
  address: {
    display: "124 Polk St., Newark, NJ",
    street: "124 Polk St.",
    city: "Newark",
    region: "NJ",
    country: "US",
  },
  phone: {
    display: "(973) 522-0019",
    href: "tel:+19735220019",
    e164: "+19735220019",
  },
  whatsapp: {
    number: "19735220019",
    baseUrl: "https://wa.me/19735220019",
  },
  email: {
    display: "lordprinting@gmail.com",
    href: "mailto:lordprinting@gmail.com",
  },
  hours: {
    en: "Monday–Friday, 10:00 AM–6:00 PM",
    es: "Lunes a viernes, 10:00 AM–6:00 PM",
    opens: "10:00",
    closes: "18:00",
    daysOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  },
  tagline: {
    en: "Your Print Shop",
    es: "Su Imprenta de Confianza",
  },
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=124+Polk+St.%2C+Newark%2C+NJ",
  googleReviewsUrl:
    "https://www.google.com/search?q=Lord+Signs+%26+Printing&hl=en#lrd=0x89c2539a6de68c59:0xc0e2bc0cfff3c5d0,1,,,,",
  /**
   * Verified social URLs for Lord Signs & Printing.
   * Empty entries are automatically hidden across the site.
   */
  socialLinks: {
    whatsapp: "https://wa.me/19735220019",
    instagram: "https://www.instagram.com/lordprinting/",
    facebook: "https://www.facebook.com/lordprintingonline",
    youtube: "https://www.youtube.com/@LordPrinting",
  },
  /**
   * Shipping carriers displayed in the footer "We Ship" section.
   */
  shippingCarriers: [
    { id: "ups", label: "UPS" },
    { id: "fedex", label: "FedEx" },
    { id: "usps", label: "USPS" },
  ] as const,
  /**
   * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://lordsignsandprinting.com)
   * to enable canonical URLs, Open Graph absolute URLs, and sitemap hostnames.
   */
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/+$/, ""),
  /**
   * Spanish (/es) and the language switcher are enabled by default.
   * Set NEXT_PUBLIC_ENABLE_SPANISH=false to disable /es and hide the switcher.
   */
  features: {
    enableSpanish: process.env.NEXT_PUBLIC_ENABLE_SPANISH !== "false",
  },
  credits: {
    label: "Produzida com 💚 por CAMALY",
    href: "https://camaly.com.br/",
  },
} as const;

export function isSpanishEnabled(): boolean {
  return SITE_CONFIG.features.enableSpanish;
}

export function getActiveSocialLinks(): Array<{
  id: string;
  label: string;
  href: string;
  icon: string;
}> {
  const entries = [
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: SITE_CONFIG.socialLinks.whatsapp,
      icon: "bi-whatsapp",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: SITE_CONFIG.socialLinks.instagram,
      icon: "bi-instagram",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: SITE_CONFIG.socialLinks.facebook,
      icon: "bi-facebook",
    },
    {
      id: "youtube",
      label: "YouTube",
      href: SITE_CONFIG.socialLinks.youtube,
      icon: "bi-youtube",
    },
  ];
  return entries.filter((item) => Boolean(item.href && item.href.trim()));
}
