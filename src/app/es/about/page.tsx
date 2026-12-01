import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isSpanishEnabled } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { buildPageMetadata } from "@/lib/metadata";
import { AboutPageView } from "@/templates/AboutPageView";

const dict = getDictionary("es");

export const metadata: Metadata = buildPageMetadata({
  locale: "es",
  path: "/about",
  title: dict.aboutPage.seoTitle,
  description: dict.aboutPage.seoDescription,
});

export default function SpanishAboutPage() {
  if (!isSpanishEnabled()) {
    notFound();
  }
  return <AboutPageView locale="es" />;
}
