import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { isSpanishEnabled } from "@/config/site";
import { SiteShell } from "@/components/SiteShell";
import { HtmlLangSync } from "@/components/HtmlLangSync";

export default function SpanishLayout({ children }: { children: ReactNode }) {
  if (!isSpanishEnabled()) {
    notFound();
  }

  return (
    <div lang="es">
      <HtmlLangSync lang="es" />
      <SiteShell locale="es">{children}</SiteShell>
    </div>
  );
}
