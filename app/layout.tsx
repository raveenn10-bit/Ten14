import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Shell from "@/components/Shell";
import { place } from "@/lib/menu";

const display = localFont({ src: "./fonts/anybody.woff2", variable: "--f-display", weight: "100 900", declarations: [{ prop: "font-stretch", value: "50% 150%" }], display: "swap" });
const text = localFont({ src: "./fonts/instrument.woff2", variable: "--f-text", weight: "400 700", display: "swap" });
const sign = localFont({ src: "./fonts/stick-latin.woff2", variable: "--f-sign", weight: "200 800", display: "swap" });
const signSi = localFont({ src: "./fonts/stick-sinhala.woff2", variable: "--f-sinhala", weight: "200 800", display: "swap", preload: false, adjustFontFallback: false });

const site = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Ten4Teen Restaurant, Unawatuna", template: "%s | Ten4Teen, Unawatuna" },
  description: "Kottu, sizzling seafood, tacos, pizza and sweet roti on Yaddehimulla Road, Unawatuna. Browse all 265 dishes and plan your table.",
  // Remove this line once the owner has approved photos, prices and hours.
  robots: { index: false, follow: false },
  icons: { icon: "/favicon.svg" },
  openGraph: { title: "Ten4Teen Restaurant, Unawatuna", description: "Local flavours. Global tastes.", images: ["/og-share.jpg"], type: "website" },
};
export const viewport: Viewport = { themeColor: "#f6b21b", viewportFit: "cover" };

const ld = {
  "@context": "https://schema.org", "@type": "Restaurant", name: "Ten4Teen Restaurant", telephone: place.phone,
  address: { "@type": "PostalAddress", streetAddress: "54A Yaddehimulla Road", addressLocality: "Unawatuna", addressRegion: "Southern Province", postalCode: "80600", addressCountry: "LK" },
  servesCuisine: ["Sri Lankan", "Seafood", "Mexican", "Italian"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${sign.variable} ${signSi.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
