import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isSpanishEnabled } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { buildPageMetadata } from "@/lib/metadata";
import { ServicesIndexView } from "@/templates/ServicesIndexView";

const dict = getDictionary("es");

export const metadata: Metadata = buildPageMetadata({
  locale: "es",
  path: "/services",
  title: dict.servicesPage.seoTitle,
  description: dict.servicesPage.seoDescription,
});

export default function SpanishServicesPage() {
  if (!isSpanishEnabled()) {
    notFound();
  }
  return <ServicesIndexView locale="es" />;
}
