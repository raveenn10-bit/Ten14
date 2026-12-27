"use client";
import { useRef } from "react";
import { A } from "./Shell";
import { MOTION, ScrollTrigger, SplitText, fontsReady, gsap, useGSAP } from "@/lib/motion";

/* Photos from the restaurant's own Google Maps account. */
const stops = [
  { k: "front", t: "Look for the lights", p: "54A Yaddehimulla Road, two floors, festoon bulbs along the front.", alt: "Ten4teen at night: tables out front under black and cane lamps, and a glass-fronted upper floor" },
  { k: "table", t: "Sit up at the glass", p: "Long timber tables upstairs, with the street going by below.", alt: "A long timber table upstairs, looking down over the street through a glass wall" },
  { k: "bench", t: "Claim a cushion", p: "Window benches with room for the whole table.", alt: "A cushioned bench behind a timber table, with a framed picture of elephants" },
  { k: "bar", t: "Pull up a stool", p: "Fresh juice, lassi and shakes under the cane lamps.", alt: "The bar: a timber counter, wooden stools, lit shelves and hanging cane lamps" },
];
const PANES = 4;
const Img = ({ k, alt = "" }: { k: string; alt?: string }) => <picture><source media="(max-width:899px)" srcSet={`/shop/${k}-m.webp`} /><img src={`/shop/${k}.webp`} alt={alt} loading="lazy" draggable={false} /></picture>;

/** Pinned walk through the real place: up the front, in through the windows, along the table, to the bar. */
export default function Inside() {
  const root = useRef<HTMLElement>(null);
  useGSAP((_, contextSafe) => {
    const mm = gsap.matchMedia(root);
    let alive = true;
    fontsReady().then(contextSafe!(() => {
      if (!alive) return;
      mm.add(MOTION, () => {
        root.current!.classList.add("walk");
        const heads = gsap.utils.toArray<HTMLElement>(".in-c h2").map((h) => SplitText.create(h, { type: "words,chars", mask: "chars", wordsClass: "in-w", charsClass: "in-ch" }));
        const caps = gsap.utils.toArray<HTMLElement>(".in-c");
        const rise = () => { const i = root.current!.querySelector<HTMLElement>(".in-front img")!; return Math.max(0, i.offsetHeight - window.innerHeight); };
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + window.innerHeight * 4.6, pin: ".in-p", scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true } });
        const say = (i: number, at: number, until?: number) => {
          tl.set(caps[i], { autoAlpha: 1 }, at).from(heads[i].chars, { yPercent: 115, duration: 0.7, stagger: 0.022, ease: "power3.out" }, at).from(caps[i].querySelector("p"), { autoAlpha: 0, y: 22, duration: 0.5 }, at + 0.35);
          if (until) tl.to(caps[i], { autoAlpha: 0, yPercent: -30, duration: 0.45, ease: "power1.in" }, until);
        };
        // Street level first, then the camera climbs to the upper floor and goes in through the glass.
        tl.fromTo(".in-front img", { y: () => -rise() }, { y: 0, duration: 3, ease: "sine.inOut" }, 0)
          .to(".in-front", { scale: 3.1, duration: 1.7, ease: "power2.in" }, 2.6)
          .to(".in-front", { autoAlpha: 0, duration: 0.6 }, 3.7)
          .fromTo(".in-table img", { scale: 1.45, xPercent: 0 }, { scale: 1.02, duration: 1.7, ease: "power2.out" }, 3.5)
          .fromTo(".in-table img", { objectPosition: "12% 50%" }, { objectPosition: "78% 50%", duration: 3 }, 3.7);
        if (caps[0]) tl.to(caps[0], { autoAlpha: 0, yPercent: -30, duration: 0.45, ease: "power1.in" }, 1.9);
        say(1, 4.3, 6.1);
        [["bench", 6.3, 2, 8.6], ["bar", 8.8, 3, 0]].forEach(([k, at, i, until]) => {
          tl.set(`.in-${k}`, { autoAlpha: 1 }, at as number)
            .fromTo(`.in-${k} .pane`, { clipPath: (j: number) => `inset(0% ${j % 2 ? 0 : 100}% 0% ${j % 2 ? 100 : 0}%)` }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, stagger: 0.16, ease: "power2.inOut" }, at as number)
            .fromTo(`.in-${k} img`, { scale: 1.28 }, { scale: 1, duration: 2.3, ease: "power1.out" }, at as number);
          say(i as number, (at as number) + 1, (until as number) || undefined);
        });
        tl.from(".in-go", { autoAlpha: 0, y: 24, duration: 0.5 }, 10.5).to({}, { duration: 0.8 });
        gsap.from(heads[0].chars, { yPercent: 115, duration: 0.9, stagger: 0.03, ease: "settle", scrollTrigger: { trigger: root.current, start: "top 45%", once: true } });
        return () => { root.current?.classList.remove("walk"); heads.forEach((h) => h.revert()); };
      });
      ScrollTrigger.sort(); ScrollTrigger.refresh();
    }));
    return () => { alive = false; mm.revert(); };
  }, { scope: root });
  return (
    <section className="in" ref={root} aria-label="Inside Ten4teen">
      <div className="in-p">
        {stops.map((s, i) => (
          <div key={s.k} className={`in-s in-${s.k}`}>
            {i < 2 ? <Img k={s.k} alt={s.alt} /> : Array.from({ length: PANES }, (_, j) => <div key={j} className="pane" style={{ left: `${(j * 100) / PANES}%`, width: `${100 / PANES + 0.1}%` }}><div style={{ width: `${PANES * 100}%`, left: `${-j * 100}%` }}><Img k={s.k} alt={j ? "" : s.alt} /></div></div>)}
          </div>
        ))}
        {stops.map((s, i) => <div className="in-c" key={s.k}><h2>{s.t}</h2><p>{s.p}</p>{i === stops.length - 1 ? <A href="/reserve" className="btn in-go">Reserve a table</A> : null}</div>)}
      </div>
    </section>
  );
}
