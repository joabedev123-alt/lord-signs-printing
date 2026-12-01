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
 * Real completed projects go here.
 * Keep this array empty until verified photos of real client work are added to `public/images/portfolio/`.
 *
 * When items are added:
 * - "Our Work" automatically appears in the header and footer navigation.
 * - Up to 4 featured items (or the first 4 items) appear on the Home page with a "View Our Work" link.
 * - `/portfolio` displays the full filterable gallery and is automatically included in `sitemap.xml`.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [];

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
