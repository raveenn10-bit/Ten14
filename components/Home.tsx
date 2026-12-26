"use client";
import { Fragment, useRef } from "react";
import { A, useShell } from "./Shell";
import Turntable from "./Turntable";
import Stretch from "./Stretch";
import { MOTION, ScrollTrigger, fitWidth, fontsReady, gsap, useGSAP } from "@/lib/motion";
import { chapters, dishes, place, rs, starters } from "@/lib/menu";

/* One sentence about the kitchen, with plates opening up between the words. */
const sentence: (string | { plate: string })[] = [
  "One kitchen on Yaddehimulla Road chops kottu,", { plate: "chicken-kottu" }, "folds tacos,", { plate: "mexican-tacos" },
  "grills fish whole,", { plate: "grilled-full-fish" }, "tops pizza,", { plate: "pepperoni-pizza" }, "and fills roti with banana and chocolate.", { plate: "banana-chocolate-roti" },
];
function Sentence() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia(ref);
    mm.add(MOTION, () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".say-t", start: "top 78%", end: "bottom 55%", scrub: 0.5 } });
      gsap.utils.toArray<HTMLElement>(".say-t > *").forEach((el, i) => {
        if (el.tagName === "I") tl.from(el, { width: 0, duration: 2.4, ease: "power2.out" }, i).from(el.firstElementChild, { rotation: -160, scale: 0.2, duration: 2.4, ease: "power2.out" }, i);
        else tl.from(el, { opacity: 0.14, duration: 1.4, ease: "none" }, i);
      });
    });
    return () => mm.revert();
  }, { scope: ref });
  return (
    <section className="say" ref={ref}>
      <p className="say-t">
        {sentence.map((s, i) => typeof s === "string"
          ? s.split(" ").map((w, j) => <Fragment key={i + "-" + j}><span>{w}</span>{" "}</Fragment>)
          : <Fragment key={i}><i aria-hidden="true"><img src={`/plates/${s.plate}.webp`} alt="" loading="lazy" /></i>{" "}</Fragment>)}
      </p>
    </section>
  );
}

/* Pinned: ingredients fall into the iron pan, then the five sizzlers are served. */
function Hotplate() {
  const ref = useRef<HTMLElement>(null);
  const { add } = useShell();
  const items = chapters[1].sections[0].items;
  useGSAP((_, contextSafe) => {
    const mm = gsap.matchMedia(ref);
    let alive = true;
    const build = contextSafe!(() => {
      if (!alive) return;
      mm.add({ motion: MOTION, wide: "(min-width: 900px)" }, (ctx) => {
        const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
        const lines = gsap.utils.toArray<HTMLElement>(".hp-w > span");
        const fits = lines.map((l) => fitWidth(l, l.parentElement!.clientWidth));
        if (!motion) return;
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ref.current, start: "top top", end: () => "+=" + window.innerHeight * 2.4, pin: ".hp-in", scrub: 0.7, anticipatePin: 1 } });
        tl.fromTo(lines[0], { "--w": 50 }, { "--w": fits[0], duration: 3, ease: "power2.out" }, 0)
          .fromTo(lines[1], { "--w": 50 }, { "--w": fits[1], duration: 3, ease: "power2.out" }, 0.4)
          .fromTo(".hp-pan", { scale: 0.55, rotation: -28 }, { scale: 1, rotation: 0, duration: 4, ease: "power1.out" }, 0);
        const from = [[-70, -40, -200], [75, -55, 160], [70, 60, -140], [-75, 45, 220], [10, -90, 300]];
        gsap.utils.toArray<HTMLElement>(".hp-i").forEach((el, i) => {
          tl.fromTo(el, { x: from[i][0] + "vw", y: from[i][1] + "vh", rotation: from[i][2], scale: 1.25 }, { x: 0, y: 0, rotation: 0, scale: 0.8, duration: 3, ease: "power1.out" }, 0.5 + i * 0.45)
            .to(el, { scale: 0.15, autoAlpha: 0, duration: 0.7, ease: "power2.in" }, 3.5 + i * 0.45);
        });
        tl.to(".hp-pan", { keyframes: { rotation: [0, 5, -4, 3, 0] }, duration: 1.6 }, 4.2)
          .fromTo(".hp-steam i", { opacity: 0 }, { opacity: 1, duration: 0.8, stagger: 0.15 }, 4.4)
          .to(".hp-words", { autoAlpha: 0, yPercent: -12, duration: 1 }, 5.6)
          .to(".hp-panw", wide ? { xPercent: -46, scale: 0.92, duration: 1.8, ease: "power2.inOut" } : { y: () => window.innerHeight * -0.3, scale: 0.8, duration: 1.8, ease: "power2.inOut" }, 5.6)
          .fromTo(".hp-list > *", { autoAlpha: 0, x: wide ? 90 : 0, y: wide ? 0 : 50 }, { autoAlpha: 1, x: 0, y: 0, duration: 1.1, stagger: 0.28, ease: "power2.out" }, 6.4)
          .to({}, { duration: 1.2 });
      });
      ScrollTrigger.sort(); ScrollTrigger.refresh();
    });
    fontsReady().then(build);
    return () => { alive = false; mm.revert(); };
  }, { scope: ref });
  return (
    <section className="hp" ref={ref}>
      <div className="hp-in">
        <div className="hp-words" aria-hidden="true"><div className="hp-w"><span>Hot</span></div><div className="hp-w"><span>sizzling</span></div></div>
        <div className="hp-panw">
          <img className="hp-pan" src="/plates/sizzling-seafood.webp" alt="Prawns, calamari and fish on a hot iron pan" />
          <div className="hp-steam" aria-hidden="true"><i /><i /><i /></div>
          <div className="hp-is" aria-hidden="true">
            <img className="hp-i" src="/ingredients/prawn-float.webp" alt="" /><img className="hp-i" src="/ingredients/chilli-garlic.webp" alt="" /><img className="hp-i" src="/ingredients/lime-curry-leaves.webp" alt="" /><img className="hp-i" src="/ingredients/prawn-float.webp" alt="" /><img className="hp-i" src="/ingredients/chilli-garlic.webp" alt="" />
          </div>
        </div>
        <div className="hp-list">
          <h2>Still spitting when it reaches the table</h2>
          <ul>
            {items.map((d) => (
              <li key={d.id}><span>{d.name.replace("Hot Sizzling ", "")}</span><b>{rs(d.price)}</b>
                <button className="plus" aria-label={`Add ${d.name} to your order`} onClick={(e) => add(d.id, "sizzling-seafood", e.currentTarget)}>+</button></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* The nine chapters. A pointer stretches a row; on touch, the row in the middle of the screen stretches. */
function Chapters() {
  const ref = useRef<HTMLElement>(null);
  useGSAP((_, contextSafe) => {
    const mm = gsap.matchMedia(ref);
    const rows = gsap.utils.toArray<HTMLElement>(".ch-r");
    mm.add({ hover: "(hover: hover) and (min-width: 900px)", touch: "(hover: none), (max-width: 899px)", motion: MOTION }, (ctx) => {
      const { hover, motion } = ctx.conditions as { hover: boolean; motion: boolean };
      const on = (r: HTMLElement, yes: boolean) => {
        const c = chapters[+r.dataset.i!], d = motion ? 0.6 : 0;
        gsap.to(r.querySelector(".ch-f"), { scaleY: yes ? 1 : 0, duration: d * 0.8, ease: "settle", overwrite: true });
        gsap.to(r, { color: yes ? c.fg : "#0b2b20", duration: d * 0.5, overwrite: "auto" });
        gsap.to(r.querySelector(".ch-t"), { "--w": yes ? (hover ? 128 : 88) : hover ? 78 : 58, duration: d, ease: "settle", overwrite: true });
        gsap.to(r.querySelector("img"), { scale: yes ? 1 : 0, rotation: yes ? 0 : -90, duration: d * 1.2, ease: "settle", overwrite: true });
      };
      rows.forEach((r) => gsap.set(r.querySelector("img"), { scale: 0, rotation: -90 }));
      if (hover) {
        const off: (() => void)[] = [];
        rows.forEach((r) => {
          const img = r.querySelector(".ch-p")!;
          const x = gsap.quickTo(img, "x", { duration: 0.7, ease: "power3" });
          const a = contextSafe!(() => on(r, true)), b = contextSafe!(() => on(r, false));
          const m = (e: MouseEvent) => x((e.clientX - window.innerWidth * 0.62) * 0.22);
          r.addEventListener("pointerenter", a); r.addEventListener("pointerleave", b); r.addEventListener("focus", a); r.addEventListener("blur", b);
          if (motion) r.addEventListener("pointermove", m);
          off.push(() => { r.removeEventListener("pointerenter", a); r.removeEventListener("pointerleave", b); r.removeEventListener("focus", a); r.removeEventListener("blur", b); r.removeEventListener("pointermove", m); });
        });
        return () => off.forEach((f) => f());
      }
      rows.forEach((r) => ScrollTrigger.create({ trigger: r, start: "top 52%", end: "bottom 52%", onToggle: (s) => on(r, s.isActive) }));
    });
    return () => mm.revert();
  }, { scope: ref });
  return (
    <section className="ch" ref={ref}>
      <div className="wrap ch-h"><h2>What are you craving?</h2><p>265 dishes in nine chapters. Pick one and go straight to it.</p></div>
      <div>
        {chapters.map((c, i) => (
          <A key={c.slug} href={`/menu#${c.slug}`} className="ch-r" data-i={i}>
            <span className="ch-f" style={{ background: c.slug === "light" ? "#ffd98a" : c.bg }} />
            <span className="ch-t">{c.title}</span>
            <span className="ch-p"><img src={`/plates/${c.plate}.webp`} alt="" loading="lazy" /></span>
            <span className="ch-n">{c.count} dishes</span>
          </A>
        ))}
      </div>
    </section>
  );
}

/* Photographs on a rail; scrolling down slides it sideways. */
function Starters() {
  const ref = useRef<HTMLElement>(null);
  const { add } = useShell();
  useGSAP(() => {
    const mm = gsap.matchMedia(ref);
    mm.add(`${MOTION} and (min-width: 900px)`, () => {
      const rail = ref.current!.querySelector<HTMLElement>(".rail")!;
      const dist = () => rail.scrollWidth - window.innerWidth;
      const move = gsap.to(rail, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });
      gsap.utils.toArray<HTMLElement>(".card").forEach((c) => {
        gsap.fromTo(c.querySelector("img"), { xPercent: -9 }, { xPercent: 9, ease: "none", scrollTrigger: { trigger: c, containerAnimation: move, start: "left right", end: "right left", scrub: true } });
      });
    });
    mm.add(`${MOTION} and (max-width: 899px)`, () => {
      gsap.from(".card", { x: 120, duration: 1, stagger: 0.08, ease: "settle", scrollTrigger: { trigger: ".rail", start: "top 85%", once: true }, clearProps: "transform" });
    });
    return () => mm.revert();
  }, { scope: ref });
  return (
    <section className="sw" ref={ref}>
      <div className="rail" data-lenis-prevent-touch>
        <div className="rail-h"><h2>New here? Start with these.</h2><A href="/menu" className="btn">See all 265 dishes</A></div>
        {starters.map((s, i) => {
          const d = dishes[s.id];
          return (
            <article className={`card c${i % 3}`} key={s.id}>
              <div className="card-i"><img src={`/photos/${s.photo}.webp`} alt="" loading="lazy" /></div>
              <h3>{d.name}</h3>
              {d.desc ? <p>{d.desc}</p> : null}
              <div className="card-f"><b>{rs(d.price)}</b><button className="btn line" onClick={(e) => add(d.id, s.plate, e.currentTarget)}>Add to order</button></div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section className="vis">
      <div className="wrap">
        <Stretch lines={["54A Yaddehimulla", "Road, Unawatuna"]} mode="scrub" className="vis-t" />
        <div className="vis-g">
          <p>In Unawatuna, Galle. Google lists the kitchen as open daily, 10 am to 10 pm. Call ahead if you’re coming early or late.</p>
          <div className="row"><A href="/reserve" className="btn">Reserve a table</A><a href={place.maps} className="btn line" target="_blank" rel="noopener">Get directions</a><a href={place.tel} className="btn line">Call {place.phone}</a></div>
          <p className="fine">Been already? Read what guests say, or leave a review, on <a href={place.maps} target="_blank" rel="noopener">Google Maps</a> and <a href={place.guru} target="_blank" rel="noopener">Restaurant Guru</a>.</p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (<><Turntable /><Sentence /><Hotplate /><Chapters /><Starters /><Visit /></>);
}
