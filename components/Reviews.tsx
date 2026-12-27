"use client";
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
  const g = useGoogle();
  useReveal(root, [g]);
  const list = g?.reviews.length ? g.reviews.slice(0, 4).map((r) => ({ t: r.text.length > 230 ? r.text.slice(0, 225).replace(/\s+\S*$/, "") + "…" : r.text, who: `${r.name}, ${r.stars} ${r.stars === 1 ? "star" : "stars"} on Google, ${r.when}`, url: r.url })) : notes;
  const score = g?.rating ?? ratings.google.score, count = g?.count ?? ratings.google.count, tot = ratings.google.stars.reduce((a, b) => a + b, 0);
  return (
    <section className="rv" ref={root}>
      <div className="rv-g">
        <div className="rv-a">
          <Title>What guests say</Title>
          <div className="rv-s" data-r="up"><b>{score.toFixed(1)}<Star /></b><a href={place.maps} target="_blank" rel="noopener">Google, {count} reviews</a>
            <ul className="bars5" aria-label="Google reviews by stars">{ratings.google.stars.map((v, k) => <li key={k}><span>{5 - k}</span><i><u style={{ width: `${(v / tot) * 100}%` }} /></i><em>{Math.round((v / tot) * 100)}%</em></li>)}</ul></div>
          <div className="rv-o" data-r="up">
            <div className="rv-s"><b>{ratings.tripadvisor.score.toFixed(1)}<Star /></b><a href={place.tripadvisor} target="_blank" rel="noopener">Tripadvisor, {ratings.tripadvisor.count} reviews</a></div>
            <div className="rv-s"><b>{ratings.guru.score.toFixed(1)}<Star /></b><a href={place.guru} target="_blank" rel="noopener">Restaurant Guru, {ratings.guru.count} votes</a></div>
          </div>
        </div>
        <div className="rv-b">
          <ul className="rv-l">{list.map((n) => <li key={n.t} data-r="up"><p>{n.t}</p><a href={n.url} target="_blank" rel="noopener">{n.who}</a></li>)}</ul>
          <p className="fine">{g ? "Reviews come live from Google." : `These are our summaries of public reviews, not quotes. Ratings read on ${ratings.asOf}.`} <a href={`https://search.google.com/local/writereview?placeid=${place.placeId}`} target="_blank" rel="noopener">Write a review</a></p>
        </div>
      </div>
    </section>
  );
}
