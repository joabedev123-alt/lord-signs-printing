import type { Metadata } from "next";
import { getDictionary } from "@/content/dictionaries";
import { buildPageMetadata } from "@/lib/metadata";
import { ServicesIndexView } from "@/templates/ServicesIndexView";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/services",
  title: dict.servicesPage.seoTitle,
  description: dict.servicesPage.seoDescription,
});

export default function ServicesPage() {
  return <ServicesIndexView locale="en" />;
}
