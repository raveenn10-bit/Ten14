"use client";
import { useT } from "@/lib/i18n";
import { A } from "./Shell";
export default function NotFound() {
  const { t } = useT();
  return <section className="ph nf"><h1 className="title">{t("That page isn’t on the menu.")}</h1><p>{t("The link may be old or mistyped.")}</p><A className="btn" href="/menu">{t("See the food menu")}</A></section>;
}
