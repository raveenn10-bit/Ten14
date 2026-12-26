"use client";
import { Fragment, useRef, useState } from "react";
import { MOTION, gsap, reduced, useGSAP } from "@/lib/motion";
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
  const [i, setI] = useState(0);
  const g = useGoogle();
  const list = g?.reviews.length ? g.reviews.map((r) => ({ t: r.text.length > 230 ? r.text.slice(0, 225).replace(/\s+\S*$/, "") + "…" : r.text, who: `${r.name}, ${r.stars} ${r.stars === 1 ? "star" : "stars"} on Google, ${r.when}`, url: r.url })) : notes;
  const n = list[i % list.length], long = n.t.length > 90;
  const go = (d: number) => {
    const next = () => setI((v) => (v + d + list.length) % list.length);
    if (reduced()) return next();
    gsap.to(root.current!.querySelectorAll(".rv-t .w"), { yPercent: -110, duration: 0.35, stagger: 0.012, ease: "power2.in", onComplete: next });
  };
  useGSAP(() => {
    if (reduced()) return;
    gsap.fromTo(".rv-t .w", { yPercent: 115, rotation: 8 }, { yPercent: 0, rotation: 0, duration: 0.9, stagger: 0.035, ease: "settle", scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
    gsap.fromTo(".rv-w", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, delay: 0.4 });
  }, { scope: root, dependencies: [i, g], revertOnUpdate: false });
  useGSAP(() => {
    const mm = gsap.matchMedia(root);
    mm.add(MOTION, () => {
      gsap.from(".bars5 i", { scaleX: 0, duration: 1.1, stagger: 0.08, ease: "settle", scrollTrigger: { trigger: ".rv-s", start: "top 85%", once: true } });
      gsap.utils.toArray<HTMLElement>(".rv-n").forEach((el) => {
        const to = +el.dataset.v!, o = { v: 0 };
        gsap.to(o, { v: to, duration: 1.6, ease: "power3.out", onUpdate: () => { el.textContent = o.v.toFixed(1); }, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
    });
    return () => mm.revert();
  }, { scope: root });
  const x = useRef(0);
  const score = g?.rating ?? ratings.google.score, count = g?.count ?? ratings.google.count, tot = ratings.google.stars.reduce((a, b) => a + b, 0);
  return (
    <section className="rv" ref={root}>
      <div className="wrap">
        <h2>What guests say</h2>
        <div className="rv-q" onTouchStart={(e) => { x.current = e.touches[0].clientX; }} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - x.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); }}>
          <p className={`rv-t ${long ? "long" : ""}`} aria-live="polite" key={i + n.t}><span className="sr">{n.t}</span><span aria-hidden="true">{n.t.split(" ").map((w, k) => <Fragment key={k}><span className="m"><span className="w">{w}</span></span>{" "}</Fragment>)}</span></p>
          <div className="rv-w"><a href={n.url} target="_blank" rel="noopener">{n.who}</a>
            <span className="tt-c"><button onClick={() => go(-1)} aria-label="Previous review"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button><button onClick={() => go(1)} aria-label="Next review"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button></span></div>
        </div>
        <div className="rv-s">
          <div className="rv-g"><b><span className="rv-n" data-v={score}>{score.toFixed(1)}</span><Star /></b><a href={place.maps} target="_blank" rel="noopener">Google, {count} reviews</a>
            <ul className="bars5" aria-label="Google reviews by stars">{ratings.google.stars.map((v, k) => <li key={k}><span>{5 - k}</span><i style={{ width: `${(v / 202) * 100}%` }} /><em>{Math.round((v / tot) * 100)}%</em></li>)}</ul></div>
          <div><b><span className="rv-n" data-v={ratings.tripadvisor.score}>4.0</span><Star /></b><a href={place.tripadvisor} target="_blank" rel="noopener">Tripadvisor, {ratings.tripadvisor.count} reviews</a></div>
          <div><b><span className="rv-n" data-v={ratings.guru.score}>4.5</span><Star /></b><a href={place.guru} target="_blank" rel="noopener">Restaurant Guru, {ratings.guru.count} votes</a></div>
        </div>
        <p className="fine">{g ? "Reviews come live from Google." : `The lines above are our summaries of public reviews, not quotes. Ratings read on ${ratings.asOf}.`} <a href={`https://search.google.com/local/writereview?placeid=${place.placeId}`} target="_blank" rel="noopener">Write a review</a></p>
      </div>
    </section>
  );
}
