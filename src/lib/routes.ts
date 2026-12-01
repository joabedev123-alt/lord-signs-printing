import type { Locale } from "@/config/site";
import type { ServiceSlug } from "@/content/services";

export function localizePath(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") {
    return normalized;
  }
  return normalized === "/" ? "/es" : `/es${normalized}`;
}

export function getServicePath(locale: Locale, slug: ServiceSlug): string {
  return localizePath(locale, `/services/${slug}`);
}

export function getQuotePath(locale: Locale, service?: ServiceSlug): string {
  const base = localizePath(locale, "/contact");
  if (!service) return base;
  return `${base}?service=${encodeURIComponent(service)}`;
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const withoutEs =
    pathname === "/es"
      ? "/"
      : pathname.startsWith("/es/")
        ? pathname.slice(3)
        : pathname || "/";
  return localizePath(targetLocale, withoutEs);
}
