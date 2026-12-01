import type { Metadata } from "next";
import { getDictionary } from "@/content/dictionaries";
import { hasPortfolioItems } from "@/content/portfolio";
import { buildPageMetadata } from "@/lib/metadata";
import { PortfolioPageView } from "@/templates/PortfolioPageView";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/portfolio",
  title: dict.portfolioPage.seoTitle,
  description: dict.portfolioPage.seoDescription,
  noIndex: !hasPortfolioItems(),
});

export default function PortfolioPage() {
  return <PortfolioPageView locale="en" />;
}
