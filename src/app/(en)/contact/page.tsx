import type { Metadata } from "next";
import { getDictionary } from "@/content/dictionaries";
import { isValidServiceSlug } from "@/content/services";
import { buildPageMetadata } from "@/lib/metadata";
import { ContactPageView } from "@/templates/ContactPageView";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/contact",
  title: dict.contactPage.seoTitle,
  description: dict.contactPage.seoDescription,
});

interface ContactPageProps {
  searchParams: Promise<{ service?: string | string[] }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const rawService = Array.isArray(params.service)
    ? params.service[0]
    : params.service || "";
  const initialService = isValidServiceSlug(rawService) ? rawService : "";

  return <ContactPageView locale="en" initialService={initialService} />;
}
