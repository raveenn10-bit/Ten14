import type { Metadata, Viewport } from "next";
import de from "@/data/de.json";
import ru from "@/data/ru.json";
import type { Dict, Lang } from "./i18n";

const dict: Record<Lang, Dict> = { en: {}, de, ru };
const tr = (l: Lang, k: string) => dict[l][k] ?? k;
const site = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

/** Title and description of each page, in English. The translations are in data/de.json and data/ru.json. */
const pages: Record<string, [string, string]> = {
  "": ["Ten4teen Kitchen & Bar, Unawatuna", "A family restaurant on Yaddehimulla Road, Unawatuna. Kottu, sizzling seafood, rice and curry, tacos and pizza, open daily 10 am to 10 pm."],
  menu: ["Food menu", "All 265 dishes at Ten4teen, Unawatuna, with prices: rice and curry, kottu, sizzlers, tacos, pizza, roti and drinks."],
  gallery: ["Gallery", "Dishes from the Ten4teen menu, up close."],
  about: ["About", "Ten4teen Restaurant on Yaddehimulla Road, Unawatuna."],
  reserve: ["Reserve a table", "Plan a table at Ten4teen, Unawatuna, and call to confirm."],
  "find-us": ["Find us", "Address, phone, hours and map for Ten4teen Restaurant, Unawatuna."],
};
export const slugs = Object.keys(pages);

export const layoutMeta = (l: Lang): Metadata => ({
  metadataBase: new URL(site),
  title: { default: tr(l, pages[""][0]), template: `%s | ${tr(l, "Ten4teen Kitchen & Bar, Unawatuna").replace(" Kitchen & Bar", "")}` },
  description: tr(l, pages[""][1]),
  // Remove this line once the owner has approved photos and prices.
  robots: { index: false, follow: false },
  openGraph: { title: tr(l, pages[""][0]), description: tr(l, "Local flavours. Global tastes."), images: ["/og-share.jpg"], type: "website", locale: { en: "en_GB", de: "de_DE", ru: "ru_RU" }[l] },
});

export function pageMeta(l: Lang, slug: string): Metadata {
  const p = pages[slug];
  if (!p) return {};
  const at = (x: Lang) => (x === "en" ? "" : `/${x}`) + (slug ? `/${slug}` : "") || "/";
  return {
    ...(slug ? { title: tr(l, p[0]), description: tr(l, p[1]) } : {}),
    alternates: { canonical: at(l), languages: { en: at("en"), de: at("de"), ru: at("ru"), "x-default": at("en") } },
  };
}
export const viewport: Viewport = { themeColor: "#f7f5f6", viewportFit: "cover" };
