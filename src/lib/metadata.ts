import type { Metadata } from "next";
import {
  SITE_CONFIG,
  isSpanishEnabled,
  type Locale,
} from "@/config/site";
import { localizePath } from "@/lib/routes";

interface BuildPageMetadataArgs {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  noIndex = false,
}: BuildPageMetadataArgs): Metadata {
  const localizedPath = localizePath(locale, path);
  const siteUrl = SITE_CONFIG.siteUrl;
  const spanishEnabled = isSpanishEnabled();

  const alternates: Metadata["alternates"] = {};

  if (siteUrl) {
    alternates.canonical = `${siteUrl}${localizedPath}`;
  }

  if (spanishEnabled) {
    const enUrl = siteUrl
      ? `${siteUrl}${localizePath("en", path)}`
      : localizePath("en", path);
    const esUrl = siteUrl
      ? `${siteUrl}${localizePath("es", path)}`
      : localizePath("es", path);
    alternates.languages = {
      "en-US": enUrl,
      es: esUrl,
      "x-default": enUrl,
    };
  }

  const ogImageUrl = siteUrl
    ? `${siteUrl}/images/brand/lord-signs-flyer.png`
    : "/images/brand/lord-signs-flyer.png";

  return {
    title,
    description,
    alternates: Object.keys(alternates).length > 0 ? alternates : undefined,
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      locale: locale === "es" ? "es_US" : "en_US",
      siteName: SITE_CONFIG.businessName,
      url: siteUrl ? `${siteUrl}${localizedPath}` : undefined,
      images: [
        {
          url: ogImageUrl,
          width: 1672,
          height: 941,
          alt: `${SITE_CONFIG.businessName} — ${SITE_CONFIG.tagline[locale]}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function buildLocalBusinessJsonLd() {
  const siteUrl = SITE_CONFIG.siteUrl;

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.businessName,
    description:
      "Local print shop in Newark, New Jersey offering printing, custom signs, custom apparel, vehicle graphics, and graphic design.",
    telephone: SITE_CONFIG.phone.e164,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.region,
      addressCountry: SITE_CONFIG.address.country,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: SITE_CONFIG.hours.daysOfWeek,
        opens: SITE_CONFIG.hours.opens,
        closes: SITE_CONFIG.hours.closes,
      },
    ],
    ...(siteUrl
      ? {
          url: siteUrl,
          image: `${siteUrl}/images/brand/lord-signs-flyer.png`,
          logo: `${siteUrl}/images/brand/logo-header.png`,
        }
      : {}),
  };
}
