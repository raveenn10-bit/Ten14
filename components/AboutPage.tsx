"use client";
import { useT } from "@/lib/i18n";
import { useRef } from "react";
import { A } from "./Shell";
import Title from "./Title";
import House from "./House";
import Reviews from "./Reviews";
import Photo from "./Photo";
import { useReveal } from "@/lib/reveal";
import { chapters } from "@/lib/menu";

export default function AboutPage() {
  const root = useRef<HTMLDivElement>(null);
  const { t } = useT();
  useReveal(root);
  const max = Math.max(...chapters.map((c) => c.count));
  return (
    <div className="ab" ref={root}>
      <section className="ph"><Title as="h1">{t("Local flavours, global tastes")}</Title></section>
      <section className="ab-g">
        <div className="ab-i" data-r="img"><Photo src="/shop/table" alt={t("A long timber table upstairs at Ten4teen, looking over the street")} sizes="55vw" /></div>
        <div><p className="ab-t">{t("Ten4teen Kitchen & Bar is on Yaddehimulla Road in Unawatuna, a short way from Galle. It’s a family restaurant: people order at the counter, sit upstairs or out front, and stay for the lights. The kitchen cooks rice with three curries and kottu next to tacos, ceviche, pizza and burgers, so a table of people can each order what they came for.")}</p>
          <A href="/find-us" className="btn">{t("Find us")}</A></div>
      </section>
      <section className="bars">
        <h2>{t("How 265 dishes split up")}</h2>
        <ul>{chapters.map((c) => <li key={c.slug}><A href={`/menu#${c.slug}`} className="bar"><span>{t(c.title)}</span><i><u style={{ width: `${(c.count / max) * 100}%` }} /></i><b>{c.count}</b></A></li>)}</ul>
      </section>
      <House />
      <Reviews />
    </div>
  );
}
