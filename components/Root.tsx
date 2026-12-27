import localFont from "next/font/local";
import "@/app/globals.css";
import "@/app/sections.css";
import Shell from "./Shell";
import type { Lang } from "@/lib/i18n";
import { place } from "@/lib/menu";

// Kalnia stands in for "Sugar", Viaoda Libre for "Grande". Both are open licensed.
// To use the licensed originals, drop the .woff2 files in app/fonts and change the two src paths.
const display = localFont({ src: "../app/fonts/kalnia.woff2", variable: "--f-display", weight: "100 700", declarations: [{ prop: "font-stretch", value: "100% 125%" }], display: "swap" });
const grande = localFont({ src: "../app/fonts/viaoda.woff2", variable: "--f-grande", weight: "400", display: "swap" });
const text = localFont({ src: "../app/fonts/montserrat.woff2", variable: "--f-text", weight: "100 900", display: "swap" });
const sinhala = localFont({ src: "../app/fonts/sinhala.woff2", variable: "--f-sinhala", weight: "100 900", display: "swap", preload: false, adjustFontFallback: false });

const ld = {
  "@context": "https://schema.org", "@type": "Restaurant", name: "Ten4teen Kitchen & Bar", telephone: place.phone, openingHours: "Mo-Su 10:00-22:00",
  geo: { "@type": "GeoCoordinates", latitude: place.lat, longitude: place.lng },
  address: { "@type": "PostalAddress", streetAddress: "54A Yaddehimulla Road", addressLocality: "Unawatuna", addressRegion: "Southern Province", postalCode: "80600", addressCountry: "LK" },
  servesCuisine: ["Sri Lankan", "Seafood", "Mexican", "Italian"],
};

/** The document around every page. Each language has its own root layout that calls this. */
export default function Root({ lang, className = "", children }: { lang: Lang; className?: string; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${display.variable} ${grande.variable} ${text.variable} ${sinhala.variable} ${className}`.trim()}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        {children}
      </body>
    </html>
  );
}
export { Shell };
