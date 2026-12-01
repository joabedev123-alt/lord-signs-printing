import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isSpanishEnabled } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { isValidServiceSlug } from "@/content/services";
import { buildPageMetadata } from "@/lib/metadata";
import { ContactPageView } from "@/templates/ContactPageView";

const dict = getDictionary("es");

export const metadata: Metadata = buildPageMetadata({
  locale: "es",
  path: "/contact",
  title: dict.contactPage.seoTitle,
  description: dict.contactPage.seoDescription,
});

interface SpanishContactPageProps {
  searchParams: Promise<{ service?: string | string[] }>;
}

export default async function SpanishContactPage({
  searchParams,
}: SpanishContactPageProps) {
  if (!isSpanishEnabled()) {
    notFound();
  }

  const params = await searchParams;
  const rawService = Array.isArray(params.service)
    ? params.service[0]
    : params.service || "";
  const initialService = isValidServiceSlug(rawService) ? rawService : "";

  return <ContactPageView locale="es" initialService={initialService} />;
}
