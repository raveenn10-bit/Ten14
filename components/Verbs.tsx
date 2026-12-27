"use client";
import { useRef, useState } from "react";
import { A } from "./Shell";
import Title from "./Title";
import { MOTION, ScrollTrigger, gsap, useGSAP } from "@/lib/motion";
import { dishes, rs } from "@/lib/menu";

const acts = [
  { verb: "Chopped", line: "Kottu, on the hotplate", id: "T4T-144", plate: "chicken-kottu", w: 818, h: 622 },
  { verb: "Folded", line: "Tacos, three to a plate", id: "T4T-038", plate: "mexican-tacos", w: 831, h: 633 },
  { verb: "Grilled", line: "Fish, left whole", id: "T4T-113", plate: "grilled-full-fish", w: 900, h: 662 },
  { verb: "Topped", line: "Pizza, thirteen ways", id: "T4T-180", plate: "pepperoni-pizza", w: 794, h: 579 },
  { verb: "Filled", line: "Roti, with banana and chocolate", id: "T4T-163", plate: "banana-chocolate-roti", w: 900, h: 566 },
];

/** Five things the kitchen does. Wide screens: one short pinned scene where scrolling, or the list, changes the plate. Phones: a row to swipe. */
export default function Verbs() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<ScrollTrigger | null>(null);
  const was = useRef(0);
  const [at, setAt] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia(root);
    mm.add(`${MOTION} and (min-width: 900px)`, () => {
      const el = root.current!; el.classList.add("stage");
      pin.current = ScrollTrigger.create({ trigger: el, start: "top top", end: () => "+=" + window.innerHeight * 1.6, pin: ".vb-in", anticipatePin: 1, invalidateOnRefresh: true, onUpdate: (s) => setAt(Math.min(acts.length - 1, Math.floor(s.progress * acts.length))) });
      return () => { el.classList.remove("stage"); pin.current = null; gsap.set(el.querySelectorAll(".vb-a,.vb-p"), { clearProps: "all" }); };
    });
    return () => mm.revert();
  }, { scope: root });

  useGSAP(() => {
    if (!pin.current) return;
    const as = gsap.utils.toArray<HTMLElement>(".vb-a"), from = was.current, dir = at >= from ? 1 : -1; was.current = at;
    as.forEach((a, i) => {
      const p = a.querySelector(".vb-p");
      if (i === at) {
        gsap.to(a, { autoAlpha: 1, duration: 0.35, overwrite: true });
        if (at !== from) gsap.fromTo(p, { x: dir * 150, rotation: dir * 16 }, { x: 0, rotation: 0, duration: 0.85, ease: "settle", overwrite: true });
      } else {
        gsap.to(a, { autoAlpha: 0, duration: i === from ? 0.28 : 0, overwrite: true });
        if (i === from) gsap.to(p, { x: dir * -110, rotation: dir * -12, duration: 0.4, ease: "power2.in", overwrite: true });
      }
    });
  }, { scope: root, dependencies: [at] });

  const show = (i: number) => { const s = pin.current; if (s) window.scrollTo(0, s.start + ((i + 0.5) / acts.length) * (s.end - s.start)); };

  return (
    <section className="vb" ref={root} aria-label="What the kitchen does">
      <div className="vb-in">
        <div className="vb-l">
          <Title>What the kitchen does</Title>
          <ul className="vb-n">{acts.map((x, i) => <li key={x.verb}><button aria-pressed={i === at} onClick={() => show(i)}>{x.verb}</button></li>)}</ul>
        </div>
        <div className="vb-r">
          {acts.map((x, i) => { const d = dishes[x.id]; return (
            <article className="vb-a" key={x.verb} data-i={i}>
              <div className="vb-p"><img src={`/plates/${x.plate}.webp`} alt="" width={x.w} height={x.h} loading="lazy" decoding="async" /></div>
              <div className="vb-c"><h3>{x.verb}</h3><p>{x.line}</p><A href="/menu">{d.name}, {rs(d.price)}</A></div>
            </article>); })}
        </div>
      </div>
    </section>
  );
}
