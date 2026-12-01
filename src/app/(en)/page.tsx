import type { Metadata } from "next";
import { getDictionary } from "@/content/dictionaries";
import { buildPageMetadata } from "@/lib/metadata";
import { HomePageView } from "@/templates/HomePageView";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/",
  title: dict.seo.homeTitle,
  description: dict.seo.homeDescription,
});

export default function HomePage() {
  return <HomePageView locale="en" />;
}
