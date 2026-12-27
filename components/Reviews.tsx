"use client";
import { useT } from "@/lib/i18n";
import { useRef } from "react";
import Title from "./Title";
import { useReveal } from "@/lib/reveal";
import { place, ratings } from "@/lib/menu";
import { useGoogle } from "@/lib/live";

/* Our summaries of public reviews, not quotes. Each links to where it was posted. */
const notes = [
  { t: "Umut kept coming back, and ordered something new each time.", who: "Umut, five stars on Google, December 2026", url: place.maps },
  { t: "Yana got big plates, small bills, and a cooking lesson from the staff.", who: "Yana, five stars on Google, November 2026", url: place.maps },
  { t: "Steve and Debbie stayed four nights and ate here on two of them.", who: "Steve and Debbie, five stars on Google", url: place.guru },
  { t: "One traveller summed it up as a restaurant that a real family runs.", who: "Review on Tripadvisor", url: place.tripadvisor },
];
const Star = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" /></svg>;

export default function Reviews() {
  const root = useRef<HTMLElement>(null);
  const { t, num } = useT();
  const g = useGoogle();
  useReveal(root, [g]);
  const list = g?.reviews.length ? g.reviews.slice(0, 4).map((r) => ({ t: r.text.length > 230 ? r.text.slice(0, 225).replace(/\s+\S*$/, "") + "…" : r.text, who: `${r.name}, ${r.stars} ${r.stars === 1 ? "star" : "stars"} on Google, ${r.when}`, url: r.url })) : notes.map((n) => ({ ...n, t: t(n.t), who: t(n.who) }));
  const score = g?.rating ?? ratings.google.score, count = g?.count ?? ratings.google.count, tot = ratings.google.stars.reduce((a, b) => a + b, 0);
  return (
    <section className="rv" ref={root}>
      <div className="rv-g">
        <div className="rv-a">
          <Title>{t("What guests say")}</Title>
          <div className="rv-s" data-r="up"><b>{num(score)}<Star /></b><a href={place.maps} target="_blank" rel="noopener">{t("Google, {n} review|Google, {n} reviews", { n: count })}</a>
            <ul className="bars5" aria-label={t("Google reviews by stars")}>{ratings.google.stars.map((v, k) => <li key={k}><span>{5 - k}</span><i><u style={{ width: `${(v / tot) * 100}%` }} /></i><em>{Math.round((v / tot) * 100)}%</em></li>)}</ul></div>
          <div className="rv-o" data-r="up">
            <div className="rv-s"><b>{num(ratings.tripadvisor.score)}<Star /></b><a href={place.tripadvisor} target="_blank" rel="noopener">{t("Tripadvisor, {n} review|Tripadvisor, {n} reviews", { n: ratings.tripadvisor.count })}</a></div>
            <div className="rv-s"><b>{num(ratings.guru.score)}<Star /></b><a href={place.guru} target="_blank" rel="noopener">{t("Restaurant Guru, {n} vote|Restaurant Guru, {n} votes", { n: ratings.guru.count })}</a></div>
          </div>
        </div>
        <div className="rv-b">
          <ul className="rv-l">{list.map((n) => <li key={n.t} data-r="up"><p>{n.t}</p><a href={n.url} target="_blank" rel="noopener">{n.who}</a></li>)}</ul>
          <p className="fine">{g ? t("Reviews come live from Google.") : t("These are our summaries of public reviews, not quotes. Ratings read on 26 December 2026.")} <a href={`https://search.google.com/local/writereview?placeid=${place.placeId}`} target="_blank" rel="noopener">{t("Write a review")}</a></p>
        </div>
      </div>
    </section>
  );
}
