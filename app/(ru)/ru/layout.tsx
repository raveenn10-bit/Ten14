import localFont from "next/font/local";
import DictRu from "@/components/DictRu";
import Root, { Shell } from "@/components/Root";
import { layoutMeta } from "@/lib/seo";
export { viewport } from "@/lib/seo";
export const metadata = layoutMeta("ru");
// Kalnia and Viaoda Libre have no Cyrillic, so Playfair draws those letters. Latin letters and numbers keep the brand fonts.
const serif = localFont({ src: "../../fonts/playfair-cyrillic.woff2", variable: "--c-serif", weight: "300 900", display: "swap", adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116" }] });
const sans = localFont({ src: "../../fonts/montserrat-cyrillic.woff2", variable: "--c-sans", weight: "100 900", display: "swap", adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116" }] });
export default function Layout({ children }: { children: React.ReactNode }) { return <Root lang="ru" className={`${serif.variable} ${sans.variable}`}><DictRu><Shell>{children}</Shell></DictRu></Root>; }
