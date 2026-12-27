"use client";
import { useEffect, useRef, useState } from "react";
import { A, useShell } from "./Shell";
import Turntable from "./Turntable";
import { Chars } from "./Stretch";
import House from "./House";
import Inside from "./Inside";
import Rooms from "./Rooms";
import Verbs from "./Verbs";
import Reviews from "./Reviews";
import Directions from "./Directions";
import Photo from "./Photo";
import { MOTION, ScrollTrigger, fitLine, fontsReady, gsap, reduced, useGSAP } from "@/lib/motion";
import { chapters, dishes, rs, starters } from "@/lib/menu";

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
        lines.forEach((l) => { gsap.set(l.querySelectorAll(".c"), { "--g": 700 }); fitLine(l, l.parentElement!.clientWidth * 0.98, window.innerHeight * 0.5); });
        if (!motion) return;
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ref.current, start: "top top", end: () => "+=" + window.innerHeight * 2.4, pin: ".hp-in", scrub: 0.7, anticipatePin: 1 } });
        tl.fromTo(lines[0].querySelectorAll(".c"), { "--g": 100, yPercent: 40 }, { "--g": 700, yPercent: 0, duration: 2, stagger: 0.3, ease: "power2.out" }, 0)
          .fromTo(lines[1].querySelectorAll(".c"), { "--g": 100, yPercent: 40 }, { "--g": 700, yPercent: 0, duration: 2, stagger: 0.2, ease: "power2.out" }, 0.4)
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
        <div className="hp-words" aria-hidden="true"><div className="hp-w"><span><Chars text="Hot" /></span></div><div className="hp-w"><span><Chars text="sizzling" /></span></div></div>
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

/* The nine chapters. Desktop: a list with one photo frame that changes. Phone: cards that stack as you scroll. */
function Chapters() {
  const ref = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  useGSAP(() => {
    const mm = gsap.matchMedia(ref);
    mm.add(`${MOTION} and (max-width: 899px)`, () => {
      const cards = gsap.utils.toArray<HTMLElement>(".ch-c");
      cards.forEach((c, i) => {
        gsap.fromTo(c.querySelector(".photo"), { scale: 1.35 }, { scale: 1, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "top 90px", scrub: true } });
        gsap.fromTo(c.querySelectorAll(".c"), { yPercent: 120, "--g": 100 }, { yPercent: 0, "--g": 460, duration: 0.9, stagger: 0.03, ease: "settle", scrollTrigger: { trigger: c, start: "top 62%", toggleActions: "play none none reverse" } });
        if (cards[i + 1]) gsap.fromTo(c.firstElementChild, { scale: 1, filter: "brightness(1)" }, { scale: 0.92, filter: "brightness(.6)", ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 90px", scrub: true } });
      });
    });
    mm.add(`${MOTION} and (min-width: 900px)`, () => {
      gsap.from(".ch-l .m", { yPercent: 110, duration: 1, stagger: 0.06, ease: "settle", scrollTrigger: { trigger: ".ch-l", start: "top 78%", once: true } });
    });
    return () => mm.revert();
  }, { scope: ref });
  useGSAP(() => {
    const q = reduced();
    gsap.utils.toArray<HTMLElement>(".ch-ph .photo").forEach((p, i) => {
      if (i !== at) { gsap.set(p, { zIndex: +(p.style.zIndex || 0) > 1 ? 1 : 0 }); return; }
      gsap.set(p, { zIndex: 2 });
      gsap.fromTo(p, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: q ? 0 : 0.85, ease: "settle", overwrite: true });
      gsap.fromTo(p.children, { scale: 1.3 }, { scale: 1, duration: q ? 0 : 1.3, ease: "settle" });
    });
    gsap.utils.toArray<HTMLElement>(".ch-l a").forEach((a, i) => gsap.to(a.querySelectorAll(".c"), { "--g": i === at ? 620 : 240, duration: q ? 0 : 0.55, stagger: 0.018, ease: "settle", overwrite: "auto" }));
  }, { scope: ref, dependencies: [at] });
  return (
    <section className="ch" ref={ref}>
      <div className="wrap ch-h"><h2>What are you craving?</h2><p>265 dishes in nine chapters. Pick one and go straight to it.</p></div>
      <div className="wrap ch-d">
        <ul className="ch-l">{chapters.map((c, i) => <li key={c.slug}><A href={`/menu#${c.slug}`} data-on={i === at || undefined} onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)}><span className="m" aria-label={c.title}><Chars text={c.title} /></span><em>{c.count}</em></A></li>)}</ul>
        <div className="ch-ph" aria-hidden="true">{chapters.map((c) => <Photo key={c.slug} src={c.photo} sizes="45vw" />)}</div>
      </div>
      <div className="ch-m">
        {chapters.map((c) => (
          <A key={c.slug} href={`/menu#${c.slug}`} className="ch-c"><span className="ch-in"><Photo src={c.photo} sizes="100vw" /><span className="ch-tx"><span className="ch-t" aria-label={c.title}><Chars text={c.title} /></span><span>{c.count} dishes</span></span></span></A>
        ))}
      </div>
    </section>
  );
}

/* Phone: a stack of dishes to flick through. Right adds to the order, left moves on. */
function Deck() {
  const ref = useRef<HTMLDivElement>(null);
  const { add } = useShell();
  const [top, setTop] = useState(0);
  const g = useRef<{ x: number; y: number; dx: number; go: boolean } | null>(null);
  const card = () => ref.current!.querySelector<HTMLElement>(`[data-k="0"]`)!;
  const n = starters.length;
  const toss = (dir: number) => {
    const el = card(), s = starters[top % n];
    if (dir > 0) add(s.id, s.plate, el.querySelector<HTMLElement>("h3"));
    const next = () => setTop((t) => t + 1);
    if (reduced()) return next();
    gsap.to(el, { x: dir * window.innerWidth * 1.2, rotation: dir * 22, duration: 0.45, ease: "power2.in", onComplete: next });
  };
  useEffect(() => {
    ref.current!.querySelectorAll<HTMLElement>(".dk").forEach((el) => {
      const k = +el.dataset.k!, to = { x: 0, y: Math.min(k, 3) * -13, scale: 1 - Math.min(k, 3) * 0.055, rotation: k === 0 ? 0 : k % 2 ? 2.2 : -2.2, autoAlpha: k > 3 ? 0 : 1 };
      if (k === n - 1) gsap.set(el, to); else gsap.to(el, { ...to, duration: reduced() ? 0 : 0.55, ease: "back.out(1.5)" });
      el.querySelectorAll<HTMLElement>(".say-a,.say-b").forEach((x) => { x.style.opacity = "0"; });
    });
  }, [top, n]);
  return (
    <div className="deck">
      <div className="dks" ref={ref}
        onPointerDown={(e) => { if (!(e.target as HTMLElement).closest("button")) g.current = { x: e.clientX, y: e.clientY, dx: 0, go: false }; }}
        onPointerMove={(e) => {
          const d = g.current; if (!d) return; d.dx = e.clientX - d.x;
          if (!d.go) { if (Math.abs(d.dx) < 7) return; d.go = true; ref.current!.setPointerCapture(e.pointerId); }
          const el = card(); gsap.set(el, { x: d.dx, rotation: d.dx * 0.06 });
          el.querySelector<HTMLElement>(".say-a")!.style.opacity = String(Math.max(0, Math.min(1, d.dx / 90))); el.querySelector<HTMLElement>(".say-b")!.style.opacity = String(Math.max(0, Math.min(1, -d.dx / 90)));
        }}
        onPointerUp={() => { const d = g.current; g.current = null; if (!d?.go) return; if (Math.abs(d.dx) > 95) toss(Math.sign(d.dx)); else gsap.to(card(), { x: 0, rotation: 0, duration: 0.6, ease: "back.out(2)", onUpdate: () => {} }); }}
        onPointerCancel={() => { if (g.current?.go) gsap.to(card(), { x: 0, rotation: 0, duration: 0.4 }); g.current = null; }}>
        {starters.map((s, i) => { const k = (((i - top) % n) + n) % n, d = dishes[s.id]; return (
          <article className="dk" key={s.id} data-k={k} style={{ zIndex: n - k }} aria-hidden={k !== 0}>
            <Photo src={s.photo} sizes="90vw" /><b className="say-a">Add</b><b className="say-b">Next</b>
            <div><h3>{d.name}</h3><p>{rs(d.price)}</p></div>
          </article>); })}
      </div>
      <div className="dk-b"><button className="btn line" onClick={() => toss(-1)}>Next dish</button><button className="btn" onClick={() => toss(1)}>Add to order</button></div>
      <A href="/menu" className="txt">See all 265 dishes</A>
    </div>
  );
}

/* Desktop: photographs on a rail; scrolling down slides it sideways. */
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
        gsap.fromTo(c.querySelector(".photo"), { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: c, containerAnimation: move, start: "left right", end: "right left", scrub: true } });
      });
    });
    return () => mm.revert();
  }, { scope: ref });
  return (
    <section className="sw" ref={ref}>
      <div className="rail">
        <div className="rail-h"><h2>New here? Start with these.</h2><p className="only-m">Swipe right to add a dish, left to see the next.</p><A href="/menu" className="btn only-d">See all 265 dishes</A></div>
        {starters.map((s, i) => { const d = dishes[s.id]; return (
          <article className={`card c${i % 3} only-d`} key={s.id}>
            <div className="card-i"><Photo src={s.photo} sizes="42vw" /></div>
            <h3>{d.name}</h3>{d.desc ? <p>{d.desc}</p> : null}
            <div className="card-f"><b>{rs(d.price)}</b><button className="btn line" onClick={(e) => add(d.id, s.plate, e.currentTarget)}>Add to order</button></div>
          </article>); })}
      </div>
      <Deck />
    </section>
  );
}

export default function Home() {
  return (<><Turntable /><Verbs /><Inside /><Rooms /><House /><Hotplate /><Chapters /><Starters /><Reviews /><Directions /></>);
}
