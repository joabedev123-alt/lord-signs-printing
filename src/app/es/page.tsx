import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isSpanishEnabled } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { buildPageMetadata } from "@/lib/metadata";
import { HomePageView } from "@/templates/HomePageView";

const dict = getDictionary("es");

export const metadata: Metadata = buildPageMetadata({
  locale: "es",
  path: "/",
  title: dict.seo.homeTitle,
  description: dict.seo.homeDescription,
});

export default function SpanishHomePage() {
  if (!isSpanishEnabled()) {
    notFound();
  }
  return <HomePageView locale="es" />;
}
