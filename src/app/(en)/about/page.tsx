import type { Metadata } from "next";
import { getDictionary } from "@/content/dictionaries";
import { buildPageMetadata } from "@/lib/metadata";
import { AboutPageView } from "@/templates/AboutPageView";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/about",
  title: dict.aboutPage.seoTitle,
  description: dict.aboutPage.seoDescription,
});

export default function AboutPage() {
  return <AboutPageView locale="en" />;
}
