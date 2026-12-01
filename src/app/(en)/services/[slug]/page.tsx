import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICE_SLUGS, getServiceBySlug } from "@/content/services";
import { buildPageMetadata } from "@/lib/metadata";
import { ServiceDetailView } from "@/templates/ServiceDetailView";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const content = service.content.en;
  return buildPageMetadata({
    locale: "en",
    path: `/services/${service.slug}`,
    title: content.seoTitle,
    description: content.seoDescription,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailView locale="en" service={service} />;
}
