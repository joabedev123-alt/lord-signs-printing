import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isSpanishEnabled } from "@/config/site";
import { SERVICE_SLUGS, getServiceBySlug } from "@/content/services";
import { buildPageMetadata } from "@/lib/metadata";
import { ServiceDetailView } from "@/templates/ServiceDetailView";

interface SpanishServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: SpanishServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const content = service.content.es;
  return buildPageMetadata({
    locale: "es",
    path: `/services/${service.slug}`,
    title: content.seoTitle,
    description: content.seoDescription,
  });
}

export default async function SpanishServiceDetailPage({
  params,
}: SpanishServicePageProps) {
  if (!isSpanishEnabled()) {
    notFound();
  }

  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailView locale="es" service={service} />;
}
