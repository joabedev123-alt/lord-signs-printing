import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isSpanishEnabled } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { hasPortfolioItems } from "@/content/portfolio";
import { buildPageMetadata } from "@/lib/metadata";
import { PortfolioPageView } from "@/templates/PortfolioPageView";

const dict = getDictionary("es");

export const metadata: Metadata = buildPageMetadata({
  locale: "es",
  path: "/portfolio",
  title: dict.portfolioPage.seoTitle,
  description: dict.portfolioPage.seoDescription,
  noIndex: !hasPortfolioItems(),
});

export default function SpanishPortfolioPage() {
  if (!isSpanishEnabled()) {
    notFound();
  }
  return <PortfolioPageView locale="es" />;
}
