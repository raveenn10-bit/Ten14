"use client";
import { useT } from "@/lib/i18n";
import { A } from "./Shell";
import { LangLinks } from "./LangMenu";
import { place } from "@/lib/menu";

export default function Footer() {
  const { t } = useT();
  return (
    <footer className="foot">
      <div className="foot-g">
        <div className="foot-b"><img className="foot-l" src="/logo.webp" alt="Ten4teen Kitchen and Bar, Unawatuna" width="260" height="260" loading="lazy" /><p>{t("Come hungry. Bring people who can’t agree.")}</p></div>
        <ul>
          <li><A href="/menu">{t("Food menu")}</A></li><li><A href="/reserve">{t("Reserve a table")}</A></li><li><A href="/gallery">{t("Gallery")}</A></li><li><A href="/about">{t("About")}</A></li><li><A href="/find-us">{t("Find us")}</A></li>
        </ul>
        <address>
          54A Yaddehimulla Road<br />Unawatuna, Galle 80600<br /><a href={place.maps} target="_blank" rel="noopener">{t("Open in Google Maps")}</a>
        </address>
        <div className="foot-o"><p>{t("Open daily, 10 am to 10 pm")}</p><a href={place.tel}>{place.phone}</a><a href={place.uber} target="_blank" rel="noopener">{t("Order on Uber Eats")}</a></div>
      </div>
      <nav className="foot-g2" aria-label={t("Language")}><LangLinks /></nav>
      <div className="foot-n">
        <p>{t("Restaurant photos are Ten4teen’s own, from Google Maps. Beach and coast photos show the Unawatuna area. Dish photos are illustrative. Prices are Uber Eats prices from 26 December 2026 and may differ at the restaurant.")}</p>
        <p>{t("Website concept by Harsh Apex Digital Solutions")}</p>
      </div>
    </footer>
  );
}
