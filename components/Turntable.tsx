"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { A, useShell } from "./Shell";
import { fitWidth, fontsReady, gsap, reduced, useGSAP, ScrollTrigger, MOTION } from "@/lib/motion";
import { dishes, heroDishes as list, rs } from "@/lib/menu";

const N = list.length, STEP = (Math.PI * 2) / N, HOLD = 4.6;

/** The hero: a lazy Susan. Plates ride an ellipse; the dish name sits between the back plates and the front one. */
export default function Turntable() {
  const root = useRef<HTMLElement>(null);
  const rot = useRef({ v: 0 });
  const target = useRef(0);
  const size = useRef({ rx: 500, ry: 120 });
  const fits = useRef<number[]>([]);
  const [idx, setIdx] = useState(0);
  const [auto, setAuto] = useState(true);
  const hover = useRef(false);
  const { ready, add } = useShell();
  const dish = dishes[list[idx].id];

  const render = useCallback(() => {
    const el = root.current; if (!el) return;
    const { rx, ry } = size.current, r = rot.current.v;
    el.querySelectorAll<HTMLElement>(".tt-p").forEach((p, i) => {
      const th = i * STEP - r, c = Math.cos(th), s = Math.sin(th), near = (c + 1) / 2;
      const sc = 0.26 + 0.74 * Math.pow(near, 3);
      p.style.transform = `translate(-50%,-50%) translate3d(${s * rx}px,${c * ry}px,0) rotate(${s * -9}deg) scale(${sc})`;
      p.style.zIndex = String(c > 0.8 ? 40 : 5 + Math.round(near * 10));
    });
    const ring = el.querySelector<SVGElement>(".tt-ring");
    if (ring) ring.style.strokeDashoffset = String((r / (Math.PI * 2)) * 360);
  }, []);

  const turn = useCallback((to: number, dur = 1.25) => {
    target.current = to;
    setIdx(((to % N) + N) % N);
    gsap.to(rot.current, { v: to * STEP, duration: reduced() ? 0 : dur, ease: "serve", overwrite: true, onUpdate: render, onComplete: render });
  }, [render]);

  // Size the table and give each word the width that fills the page.
  useEffect(() => {
    const el = root.current!;
    let live = true;
    const layout = () => {
      if (!live) return;
      const w = el.clientWidth, h = el.clientHeight;
      size.current = { rx: Math.min(w * (w < 760 ? 0.62 : 0.43), 820), ry: h * (w < 760 ? 0.13 : 0.19) };
      el.style.setProperty("--rx", size.current.rx + "px");
      el.style.setProperty("--ry", size.current.ry + "px");
      const words = el.querySelectorAll<HTMLElement>(".tt-w > span");
      fits.current = [...words].map((s) => fitWidth(s, w * (w < 760 ? 0.93 : 0.94), 1.2));
      render();
    };
    fontsReady().then(layout);
    const ro = new ResizeObserver(layout); ro.observe(el);
    return () => { live = false; ro.disconnect(); };
  }, [render]);

  // Opening: plates swing in from the far side.
  useGSAP(() => {
    if (!ready) return;
    gsap.set(root.current, { autoAlpha: 1 });
    if (reduced()) { render(); return; }
    gsap.fromTo(rot.current, { v: -STEP * 3.2 }, { v: 0, duration: 1.7, ease: "settle", onUpdate: render });
    gsap.from(".tt-p img", { scale: 0.2, autoAlpha: 0, duration: 1, stagger: 0.05, ease: "settle" });
    gsap.from(".tt-in", { y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.07, delay: 0.5, ease: "settle", clearProps: "all" });
  }, { scope: root, dependencies: [ready] });

  // Word, colour and caption follow the plate at the front.
  useGSAP(() => {
    const words = gsap.utils.toArray<HTMLElement>(".tt-w");
    const quick = reduced();
    gsap.to(root.current, { backgroundColor: list[idx].bg, color: list[idx].fg, duration: quick ? 0 : 0.9, ease: "power2.inOut", overwrite: "auto" });
    words.forEach((w, i) => {
      const s = w.firstElementChild as HTMLElement;
      if (i === idx) {
        const fit = fits.current[i] || 100;
        gsap.set(w, { visibility: "visible" });
        if (quick) gsap.set(s, { yPercent: 0, "--w": fit });
        else if (ready) gsap.fromTo(s, { yPercent: 112, "--w": 50 }, { yPercent: 0, "--w": () => fits.current[i] || fit, duration: 1.15, delay: 0.22, ease: "settle", overwrite: true });
        else gsap.set(s, { yPercent: 112 });
      } else if (w.style.visibility === "visible") {
        gsap.to(s, { yPercent: -112, "--w": 50, duration: quick ? 0 : 0.5, ease: "power3.in", overwrite: true, onComplete: () => { w.style.visibility = "hidden"; } });
      }
    });
    if (ready && !quick) gsap.fromTo(".tt-cap > *", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.05, delay: 0.35, ease: "settle", overwrite: true });
  }, { scope: root, dependencies: [idx, ready] });

  // Quiet autoplay, only while the hero is on screen and nobody is touching it.
  useEffect(() => {
    if (!ready || !auto || reduced()) return;
    const t = setInterval(() => {
      if (hover.current || document.hidden || window.scrollY > window.innerHeight * 0.4) return;
      turn(target.current + 1);
    }, HOLD * 1000);
    return () => clearInterval(t);
  }, [ready, auto, turn, idx]);

  // Leaving the hero: the table drops back while the page moves on.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
        .to(".tt-stage", { yPercent: 16, scale: 0.9, ease: "none" }, 0)
        .to(".tt-words", { yPercent: 34, ease: "none" }, 0);
    });
    return () => mm.revert();
  }, { scope: root });

  // Spin it by hand.
  const drag = useRef<{ x: number; y: number; v: number; last: number; t: number; vel: number; on: boolean } | null>(null);
  const down = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("a,button")) return;
    drag.current = { x: e.clientX, y: e.clientY, v: rot.current.v, last: e.clientX, t: e.timeStamp, vel: 0, on: false };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.on) {
      if (Math.abs(dx) < 6) return;
      d.on = true; hover.current = true;
      gsap.killTweensOf(rot.current);
      root.current!.setPointerCapture(e.pointerId);
    }
    d.vel = (e.clientX - d.last) / Math.max(1, e.timeStamp - d.t); d.last = e.clientX; d.t = e.timeStamp;
    rot.current.v = d.v - dx / (size.current.rx * 0.95);
    render();
  };
  const up = () => {
    const d = drag.current; drag.current = null; if (!d?.on) return;
    hover.current = false;
    turn(Math.round((rot.current.v - d.vel * 0.45) / STEP), 0.9);
  };

  return (
    <section className="tt" ref={root} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      aria-roledescription="carousel" aria-label="Dishes from the menu"
      onKeyDown={(e) => { if (e.key === "ArrowRight") turn(target.current + 1); if (e.key === "ArrowLeft") turn(target.current - 1); }}>
      <div className="tt-words" aria-hidden="true">
        {list.map((d) => <div className="tt-w" key={d.word}><span>{d.word}</span></div>)}
      </div>
      <div className="tt-stage" aria-hidden="true">
        <svg className="tt-table" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <ellipse cx="500" cy="500" rx="498" ry="498" fill="currentColor" opacity=".1" />
          <ellipse className="tt-ring" cx="500" cy="500" rx="455" ry="452" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" pathLength={360} strokeDasharray="1 4" opacity=".55" />
        </svg>
      </div>
      <div className="tt-plates" aria-hidden="true">
        {list.map((d, i) => (
          <div className="tt-p" key={d.id}><img src={`/plates/${d.plate}.webp`} alt="" draggable={false} fetchPriority={i === 0 ? "high" : "auto"} /></div>
        ))}
      </div>
      <div className="tt-l">
        <h1 className="tt-in">Local flavours.<br />Global tastes.</h1>
        <div className="tt-in tt-cta"><A href="/menu" className="btn">See the food menu</A><A href="/reserve" className="btn line">Reserve a table</A></div>
      </div>
      <div className="tt-r tt-in">
        <div className="tt-cap">
          {list[idx].si ? <span className="si" lang="si">{list[idx].si}</span> : null}
          <strong>{dish.name.replace("Ten4 Teen", "Ten4Teen")}</strong>
          <span>{rs(dish.price)}</span>
        </div>
        <div className="tt-c">
          <button onClick={() => turn(target.current - 1)} aria-label="Previous dish"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button onClick={() => turn(target.current + 1)} aria-label="Next dish"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
          <button onClick={() => setAuto((a) => !a)} aria-label={auto ? "Stop turning" : "Keep turning"}><svg viewBox="0 0 24 24">{auto ? <path d="M9 6v12M15 6v12" /> : <path d="M8 6l10 6-10 6z" />}</svg></button>
          <button className="tt-add" onClick={(e) => add(dish.id, list[idx].plate, e.currentTarget)}>Add to order</button>
        </div>
      </div>
    </section>
  );
}
