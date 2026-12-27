"use client";
import { useT } from "@/lib/i18n";
import { useEffect, useRef, useState } from "react";
import { A, useShell } from "./Shell";
import Turntable from "./Turntable";
import Title from "./Title";
import House from "./House";
import Inside from "./Inside";
import Rooms from "./Rooms";
import Verbs from "./Verbs";
import Reviews from "./Reviews";
import Directions from "./Directions";
import Photo from "./Photo";
import Cinema from "./Cinema";
import { MOTION, gsap, reduced, useGSAP } from "@/lib/motion";
import { useReveal } from "@/lib/reveal";
import { sizzle } from "@/lib/media";
import { chapters, dishes, starters } from "@/lib/menu";

/* The iron-pan dishes, beside a silent film of the pan. */
function Hotplate() {
  const ref = useRef<HTMLElement>(null);
  const { add } = useShell();
  const { t, rs } = useT();
  const items = chapters[1].sections[0].items;
  useReveal(ref);
  useGSAP(() => {
    const mm = gsap.matchMedia(ref);
    mm.add(MOTION, () => { gsap.fromTo(".cinema-f", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 10%", scrub: 0.5 } }); });
    return () => mm.revert();
  }, { scope: ref });
  return (
    <section className="hp" ref={ref}>
      <Cinema still="/video/sizzle-16x9.webp" stillPhone="/video/sizzle-9x16.webp" alt={t("Prawns, calamari and fish on a hot iron pan")} video={sizzle} />
      <div className="hp-c">
        <Title>{t("Hot sizzling, from the iron pan")}</Title>
        <p data-r="up">{t("Still spitting when it reaches the table.")}</p>
        <ul className="hp-l">
          {items.map((d) => (
            <li key={d.id} data-r="up"><span>{t(d.name.replace("Hot Sizzling ", ""))}</span><b>{rs(d.price)}</b>
              <button className="plus" aria-label={t("Add {x} to your order", { x: t(d.name) })} onClick={(e) => add(d.id, "sizzling-seafood", e.currentTarget)}>+</button></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* The nine chapters of the menu, one photo each, all cropped the same. */
function Chapters() {
  const { t } = useT();
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section className="ch" ref={ref}>
      <div className="ch-h"><Title>{t("What are you craving?")}</Title><p data-r="up">{t("265 dishes in nine chapters. Pick one and go straight to it.")}</p><A href="/menu" className="btn line">{t("Open the food menu")}</A></div>
      <ul className="ch-g">
        {chapters.map((c) => <li key={c.slug} data-r="up"><A href={`/menu#${c.slug}`}><span className="ch-i"><Photo src={c.photo} sizes="(max-width:899px) 100vw, 26vw" /></span><span className="ch-t">{t(c.title)}</span><span className="ch-n">{t("{n} dish|{n} dishes", { n: c.count })}</span></A></li>)}
      </ul>
    </section>
  );
}

/* Phone: a stack of dishes to flick through. Right adds to the order, left moves on. */
function Deck() {
  const { t, rs } = useT();
  const ref = useRef<HTMLDivElement>(null);
  const { add } = useShell();
  const [top, setTop] = useState(0);
  const g = useRef<{ x: number; y: number; dx: number; go: boolean } | null>(null);
  const card = () => ref.current!.querySelector<HTMLElement>(`[data-k="0"]`)!;
  const n = starters.length;
  const toss = (dir: number) => {
    const el = card(), s = starters[top % n];
    if (dir > 0) add(s.id, s.plate, el.querySelector<HTMLElement>("h3"));
    const next = () => setTop((k) => k + 1);
    if (reduced()) return next();
    gsap.to(el, { x: dir * window.innerWidth * 1.2, rotation: dir * 10, duration: 0.38, ease: "power2.in", onComplete: next });
  };
  useEffect(() => {
    ref.current!.querySelectorAll<HTMLElement>(".dk").forEach((el) => {
      const k = +el.dataset.k!, to = { x: 0, y: Math.min(k, 2) * -10, scale: 1 - Math.min(k, 2) * 0.045, rotation: 0, autoAlpha: k > 2 ? 0 : 1 };
      if (k === n - 1) gsap.set(el, to); else gsap.to(el, { ...to, duration: reduced() ? 0 : 0.4, ease: "settle" });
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
          const el = card(); gsap.set(el, { x: d.dx, rotation: d.dx * 0.03 });
          el.querySelector<HTMLElement>(".say-a")!.style.opacity = String(Math.max(0, Math.min(1, d.dx / 90))); el.querySelector<HTMLElement>(".say-b")!.style.opacity = String(Math.max(0, Math.min(1, -d.dx / 90)));
        }}
        onPointerUp={() => { const d = g.current; g.current = null; if (!d?.go) return; if (Math.abs(d.dx) > 95) toss(Math.sign(d.dx)); else gsap.to(card(), { x: 0, rotation: 0, duration: 0.4, ease: "settle" }); }}
        onPointerCancel={() => { if (g.current?.go) gsap.to(card(), { x: 0, rotation: 0, duration: 0.4 }); g.current = null; }}>
        {starters.map((s, i) => { const k = (((i - top) % n) + n) % n, d = dishes[s.id]; return (
          <article className="dk" key={s.id} data-k={k} style={{ zIndex: n - k }} aria-hidden={k !== 0}>
            <div className="dk-i"><Photo src={s.photo} sizes="90vw" /></div><b className="say-a">{t("Add")}</b><b className="say-b">{t("Next")}</b>
            <div className="dk-t"><h3>{t(d.name)}</h3><p>{rs(d.price)}</p></div>
          </article>); })}
      </div>
      <div className="dk-b"><button className="btn line" onClick={() => toss(-1)}>{t("Next dish")}</button><button className="btn" onClick={() => toss(1)}>{t("Add to order")}</button></div>
      <A href="/menu" className="txt">{t("See all 265 dishes")}</A>
    </div>
  );
}

/* Recommended dishes. Wide screens: a row that scrolls sideways by trackpad, touch or the arrows. Phones: the deck. */
function Starters() {
  const { t, rs } = useT();
  const ref = useRef<HTMLElement>(null);
  const rail = useRef<HTMLUListElement>(null);
  const { add } = useShell();
  const [edge, setEdge] = useState([true, false]);
  useReveal(ref);
  const read = () => { const r = rail.current!; setEdge([r.scrollLeft < 8, r.scrollLeft > r.scrollWidth - r.clientWidth - 8]); };
  useEffect(() => { read(); window.addEventListener("resize", read); return () => window.removeEventListener("resize", read); }, []);
  const slide = (d: number) => { const r = rail.current!, c = r.firstElementChild as HTMLElement; r.scrollBy({ left: d * (c.offsetWidth + 24) * 2, behavior: reduced() ? "auto" : "smooth" }); };
  return (
    <section className="sw" ref={ref}>
      <div className="sw-h">
        <div><Title>{t("New here? Start with these.")}</Title><p className="only-m">{t("Swipe right to add a dish, left to see the next.")}</p></div>
        <div className="sw-b only-d"><A href="/menu" className="btn line">{t("See all 265 dishes")}</A>
          <button className="arw" onClick={() => slide(-1)} disabled={edge[0]} aria-label={t("Previous dishes")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button className="arw" onClick={() => slide(1)} disabled={edge[1]} aria-label={t("More dishes")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button></div>
      </div>
      <ul className="rail only-d" ref={rail} onScroll={read}>
        {starters.map((s) => { const d = dishes[s.id]; return (
          <li className="card" key={s.id} data-r="up">
            <div className="card-i"><Photo src={s.photo} sizes="26vw" /></div>
            <div className="card-t"><h3>{t(d.name)}</h3><b>{rs(d.price)}</b></div>{d.desc ? <p>{t(d.desc)}</p> : null}
            <button className="btn line" onClick={(e) => add(d.id, s.plate, e.currentTarget)}>{t("Add to order")}</button>
          </li>); })}
      </ul>
      <Deck />
    </section>
  );
}

export default function Home() {
  return (<><Turntable /><Verbs /><Inside /><Rooms /><Hotplate /><House /><Chapters /><Starters /><Reviews /><Directions /></>);
}
