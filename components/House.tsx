"use client";
import { useT } from "@/lib/i18n";
import { useRef, useState } from "react";
import { A } from "./Shell";
import Title from "./Title";
import { useReveal } from "@/lib/reveal";
import { useLocalTime } from "@/lib/live";
import { place } from "@/lib/menu";

const groups: { name: string; items: [string, string][] }[] = [
  { name: "At the table", items: [
    ["Eat in", "Tables downstairs, upstairs and outside. Order at the counter."],
    ["All day", "Breakfast, brunch, lunch, dinner and dessert, 10 am to 10 pm."],
    ["The bar", "Drinks with your food, and a DJ some evenings."],
  ] },
  { name: "For everyone", items: [
    ["With kids", "Kids’ menu, high chairs and a changing table."],
    ["Easy to use", "Wheelchair-accessible seating and free Wi-Fi."],
  ] },
  { name: "To go", items: [["Takeaway and delivery", "Call to collect, or order on Uber Eats."]] },
];

/** How many Google reviews mention each dish. Read from the listing on 27 December 2026. */
const talked: [string, number][] = [["Roti", 54], ["Kottu", 24], ["Tom Yum", 19], ["Sri Lankan curry", 11]];

/** The restaurant in detail: what it is, what it offers, and how to reach it. */
export default function House() {
  const root = useRef<HTMLElement>(null);
  const [look, setLook] = useState(false);
  const { t, lang } = useT();
  const time = useLocalTime();
  useReveal(root);
  return (
    <section className="house" ref={root}>
      <div className="house-g">
        <div className="house-p">
          <div className="house-i" data-r="img"><img src="/shop/swing.webp" alt={t("A swing seat with red cushions beside a potted plant, upstairs at Ten4teen")} loading="lazy" decoding="async" width="903" height="1783" /></div>
          <div className="house-j" data-r="img"><img src="/shop/cushions.webp" alt={t("A long bench with woven cushions along the wall")} loading="lazy" decoding="async" width="1256" height="936" /></div>
        </div>
        <div className="house-c">
          <Title>{t("A family place, lights on till ten")}</Title>
          <p className="house-l" data-r="up">{t("Ten4teen is a two-storey family restaurant on Yaddehimulla Road, a short walk from Unawatuna beach. Order at the counter, then take a table out front, inside, or upstairs at the glass.")}</p>
          <div className="svc">
            {groups.map((g) => (
              <div className="svc-g" key={g.name} data-r="up"><h3>{t(g.name)}</h3>
                <dl>{g.items.map(([h, p]) => <div key={h}><dt>{t(h)}</dt><dd>{t(p)}</dd></div>)}</dl></div>
            ))}
          </div>
        </div>
      </div>
      <dl className="facts" data-r="up">
        <div><dt>{t("Hours")}</dt><dd>{t("Daily, 10 am to 10 pm")}{time ? <span data-open={time.open || undefined}>{time.line}</span> : null}</dd></div>
        <div><dt>{t("Address")}</dt><dd>{place.address}<a href={place.maps} target="_blank" rel="noopener">{t("Open in Google Maps")}</a></dd></div>
        <div><dt>{t("Call or message")}</dt><dd><a href={place.tel}>{place.phone}</a><a href={`https://wa.me/${place.whatsapp}`} target="_blank" rel="noopener">{t("Message on WhatsApp")}</a></dd></div>
        <div><dt>{t("Order in")}</dt><dd>{t("Call to collect, or have it delivered.")}<a href={place.uber} target="_blank" rel="noopener">{t("Order on Uber Eats")}</a></dd></div>
      </dl>
      <div className="talk" data-r="up"><h3>{t("What guests write about most")}</h3>
        <ul>{talked.map(([n, c]) => <li key={n}><b>{t(n)}</b><span>{t("in {n} Google reviews", { n: c })}</span></li>)}</ul></div>
      <div className="front" data-r="up"><A href="/reserve" className="btn">{t("Reserve a table")}</A><button className="btn line" aria-expanded={look} onClick={() => setLook(!look)}>{look ? t("Close Street View") : t("Stand on the street outside")}</button></div>
      {look ? <div className="street"><iframe title={t("Street View outside Ten4teen")} src={`https://www.google.com/maps?q=&layer=c&cbll=${place.lat},${place.lng}&cbp=11,335,0,0,-4&output=svembed&hl=${lang}`} allowFullScreen /></div> : null}
    </section>
  );
}
