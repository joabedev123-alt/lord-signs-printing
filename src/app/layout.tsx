import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Barlow_Condensed, Inter } from "next/font/google";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@/styles/globals.css";
import { SITE_CONFIG } from "@/config/site";
import { buildLocalBusinessJsonLd } from "@/lib/metadata";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    SITE_CONFIG.siteUrl || "https://lord-signs-printing.vercel.app",
  ),
  title: {
    default: `${SITE_CONFIG.businessName} | Print Shop in Newark, NJ`,
    template: `%s`,
  },
  description:
    "Your local print shop in Newark, NJ. Full Printing Services for Less: professional printing, custom signs, custom apparel, vehicle graphics, and graphic design.",
};

export const viewport: Viewport = {
  themeColor: "#081526",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = buildLocalBusinessJsonLd();

  return (
    <html
      lang="en-US"
      className={`${barlowCondensed.variable} ${inter.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
