import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./sections.css";
import Shell from "@/components/Shell";
import { place } from "@/lib/menu";

// Kalnia stands in for "Sugar", Viaoda Libre for "Grande". Both are open licensed.
// To use the licensed originals, drop the .woff2 files in app/fonts and change the two src paths.
const display = localFont({ src: "./fonts/kalnia.woff2", variable: "--f-display", weight: "100 700", declarations: [{ prop: "font-stretch", value: "100% 125%" }], display: "swap" });
const grande = localFont({ src: "./fonts/viaoda.woff2", variable: "--f-grande", weight: "400", display: "swap" });
const text = localFont({ src: "./fonts/montserrat.woff2", variable: "--f-text", weight: "100 900", display: "swap" });
const sinhala = localFont({ src: "./fonts/sinhala.woff2", variable: "--f-sinhala", weight: "100 900", display: "swap", preload: false, adjustFontFallback: false });

const site = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Ten4teen Kitchen & Bar, Unawatuna", template: "%s | Ten4teen, Unawatuna" },
  description: "A family restaurant on Yaddehimulla Road, Unawatuna. Kottu, sizzling seafood, rice and curry, tacos and pizza, open daily 10 am to 10 pm.",
  // Remove this line once the owner has approved photos and prices.
  robots: { index: false, follow: false },
  openGraph: { title: "Ten4teen Kitchen & Bar, Unawatuna", description: "Local flavours. Global tastes.", images: ["/og-share.jpg"], type: "website" },
};
export const viewport: Viewport = { themeColor: "#f7f5f6", viewportFit: "cover" };

const ld = {
  "@context": "https://schema.org", "@type": "Restaurant", name: "Ten4teen Kitchen & Bar", telephone: place.phone, openingHours: "Mo-Su 10:00-22:00",
  geo: { "@type": "GeoCoordinates", latitude: place.lat, longitude: place.lng },
  address: { "@type": "PostalAddress", streetAddress: "54A Yaddehimulla Road", addressLocality: "Unawatuna", addressRegion: "Southern Province", postalCode: "80600", addressCountry: "LK" },
  servesCuisine: ["Sri Lankan", "Seafood", "Mexican", "Italian"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${grande.variable} ${text.variable} ${sinhala.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
