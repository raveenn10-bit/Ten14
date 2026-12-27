"use client";
import { useT } from "@/lib/i18n";
import { useCallback, useEffect, useRef, useState } from "react";
import { A, useShell } from "./Shell";
import Festoon from "./Festoon";
import Photo from "./Photo";
import { Chars } from "./Stretch";
import { fitLine, fontsReady, gsap, proximity, reduced, useGSAP, MOTION } from "@/lib/motion";
import { dishes, heroDishes as list } from "@/lib/menu";
import { useLocalTime, useWeather } from "@/lib/live";

const N = list.length, STEP = (Math.PI * 2) / N, HOLD = 5.2;

/** The hero: a round table facing the bay. Plates ride its rim; the dish name stands on the horizon behind it. */
export default function Turntable() {
  const root = useRef<HTMLElement>(null);
  const rot = useRef({ v: 0 });
  const target = useRef(0);
  const size = useRef({ rx: 500, ry: 120, small: false });
  const [idx, setIdx] = useState(0);
  const [auto, setAuto] = useState(true);
  const [pick, setPick] = useState<boolean | null>(null);
  const hold = useRef(false);
  const { ready, add } = useShell();
  const { t, rs } = useT();
  const time = useLocalTime(), weather = useWeather();
  const night = pick ?? time?.night ?? false;
  const dish = dishes[list[idx].id];

  const render = useCallback(() => {
    const el = root.current; if (!el) return;
    const { rx, ry, small } = size.current, r = rot.current.v;
    el.querySelectorAll<HTMLElement>(".tt-p").forEach((p, i) => {
      const th = i * STEP - r, c = Math.cos(th), s = Math.sin(th), near = (c + 1) / 2;
      const sc = 0.25 + 0.75 * Math.pow(near, small ? 2.8 : 4.4), y = ry * (small ? -0.05 + 0.105 * near ** 3 : -0.07 + 0.25 * near ** 3.4);
      p.style.transform = `translate(-50%,-50%) translate3d(${s * rx}px,${y}px,0) rotate(${s * -7}deg) scale(${sc})`;
      p.style.zIndex = String(10 + Math.round(near * 30));
    });
  }, []);

  const turn = useCallback((to: number, dur = 1.3) => {
    target.current = to; setIdx(((to % N) + N) % N);
    gsap.to(rot.current, { v: to * STEP, duration: reduced() ? 0 : dur, ease: "serve", overwrite: true, onUpdate: render, onComplete: render });
  }, [render]);

  useEffect(() => {
    const el = root.current!;
    let live = true, off = () => {};
    const layout = () => {
      if (!live) return;
      const w = el.clientWidth, h = el.clientHeight, small = w < 900;
      size.current = { rx: small ? w * 0.6 : Math.min(w * 0.4, 780), ry: h, small };
      let tall = h * 0.47;
      if (small) {
        // Phones: the caption keeps its place; the plate, table and word stack upward from it.
        const cap = el.querySelector<HTMLElement>(".tt-r")!.offsetTop, ph = Math.min(w * 0.58, h * (h < 620 ? 0.23 : h < 720 ? 0.25 : 0.29)), mid = cap - 12 - ph / 2, word = mid - ph * 0.45;
        el.style.setProperty("--ph", ph + "px");
        el.style.setProperty("--py", mid - h * 0.055 + "px");
        el.style.setProperty("--wb", h - word + "px");
        el.style.setProperty("--ty", word + ph * 0.06 + "px");
        tall = Math.max(84, word - 78);
      }
      el.querySelectorAll<HTMLElement>(".tt-w > span").forEach((s) => fitLine(s, w * (small ? 0.9 : 0.78), tall));
      render();
    };
    fontsReady().then(() => { layout(); off = proximity(el, gsap.utils.toArray(el.querySelectorAll<HTMLElement>(".tt-w .c")), 380, 700, 300); });
    const ro = new ResizeObserver(layout); ro.observe(el); ro.observe(el.querySelector(".tt-r")!);
    return () => { live = false; off(); ro.disconnect(); };
  }, [render]);

  // Opening: the view settles, the table comes up, plates swing round from the far side.
  useGSAP(() => {
    if (!ready || reduced()) { render(); return; }
    gsap.from(".tt-view", { scale: 1.25, duration: 2.4, ease: "settle" });
    gsap.from(".tt-table", { yPercent: 60, duration: 1.5, ease: "settle" });
    gsap.fromTo(rot.current, { v: -STEP * 3.2 }, { v: 0, duration: 2, ease: "settle", onUpdate: render });
    gsap.from(".tt-p img", { y: 260, scale: 0.3, autoAlpha: 0, duration: 1.2, stagger: 0.06, ease: "settle" });
    gsap.from(".tt-in", { y: 26, autoAlpha: 0, duration: 0.8, stagger: 0.08, delay: 0.7, ease: "settle", clearProps: "all" });
  }, { scope: root, dependencies: [ready] });

  // The name: letters climb up from behind the table, light to heavy.
  useGSAP(() => {
    const quick = reduced();
    gsap.utils.toArray<HTMLElement>(".tt-w").forEach((w, i) => {
      const cs = w.querySelectorAll(".c");
      if (i === idx) {
        gsap.set(w, { visibility: "visible" });
        if (quick) gsap.set(cs, { yPercent: 0, "--g": 380 });
        else if (ready) {
          gsap.timeline({ overwrite: true, delay: 0.25 })
            .fromTo(cs, { yPercent: 118, "--g": 100, rotation: () => gsap.utils.random(-14, 14) }, { yPercent: 0, rotation: 0, "--g": 640, duration: 1.05, stagger: 0.06, ease: "settle", overwrite: true })
            .to(cs, { "--g": 380, duration: 0.9, stagger: 0.06, ease: "sine.inOut" }, 0.75);
        } else gsap.set(cs, { yPercent: 118 });
      } else if (w.style.visibility === "visible") {
        gsap.to(cs, { yPercent: 118, "--g": 100, duration: quick ? 0 : 0.45, stagger: 0.03, ease: "power3.in", overwrite: true, onComplete: () => { w.style.visibility = "hidden"; } });
      }
    });
    if (ready && !quick) gsap.fromTo(".tt-cap > *", { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, stagger: 0.06, delay: 0.4, ease: "settle", overwrite: true });
  }, { scope: root, dependencies: [idx, ready] });

  useEffect(() => {
    if (!ready || !auto || reduced()) return;
    const t = setInterval(() => { if (!hold.current && !document.hidden && window.scrollY < window.innerHeight * 0.4) turn(target.current + 1); }, HOLD * 1000);
    return () => clearInterval(t);
  }, [ready, auto, turn, idx]);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
        .to(".tt-views", { yPercent: 22, ease: "none" }, 0).to(".tt-words", { yPercent: 42, ease: "none" }, 0).to(".tt-plates", { yPercent: 0, y: -60, ease: "none" }, 0);
    });
    return () => mm.revert();
  }, { scope: root });

  const drag = useRef<{ x: number; v: number; last: number; t: number; vel: number; on: boolean } | null>(null);
  const down = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("a,button")) return;
    drag.current = { x: e.clientX, v: rot.current.v, last: e.clientX, t: e.timeStamp, vel: 0, on: false };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.on) { if (Math.abs(dx) < 6) return; d.on = true; hold.current = true; gsap.killTweensOf(rot.current); root.current!.setPointerCapture(e.pointerId); }
    d.vel = (e.clientX - d.last) / Math.max(1, e.timeStamp - d.t); d.last = e.clientX; d.t = e.timeStamp;
    rot.current.v = d.v - dx / (size.current.rx * 0.95); render();
  };
  const up = () => {
    const d = drag.current; drag.current = null; if (!d?.on) return;
    hold.current = false;
    let to = Math.round((rot.current.v - d.vel * 0.45) / STEP);
    if (to === Math.round(d.v / STEP) && Math.abs(d.last - d.x) > 45) to += d.last < d.x ? 1 : -1;
    turn(to, 0.9);
  };

  return (
    <section className="tt" ref={root} data-night={night || undefined} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      aria-roledescription="carousel" aria-label={t("Dishes from the menu")}
      onKeyDown={(e) => { if (e.key === "ArrowRight") turn(target.current + 1); if (e.key === "ArrowLeft") turn(target.current - 1); }}>
      <div className="tt-views" aria-hidden="true">
        <div className="tt-view day"><Photo src="/place/bay-day" eager /></div>
        <div className="tt-view dusk"><Photo src="/place/palms-dusk" eager /></div>
      </div>
      <Festoon on={night} />
      <div className="tt-words" aria-hidden="true">{list.map((d) => <div className="tt-w" key={d.word}><span><Chars text={t(d.word)} /></span></div>)}</div>
      <div className="tt-table" aria-hidden="true" />
      <div className="tt-plates" aria-hidden="true">
        {list.map((d, i) => <div className="tt-p" key={d.id}><img src={`/plates/${d.plate}.webp`} alt="" draggable={false} fetchPriority={i === 0 ? "high" : "auto"} /></div>)}
      </div>
      <div className="tt-l">
        <h1 className="tt-in">{t("Local flavours,")}<br />{t("global tastes")}</h1>
        <p className="tt-in tt-live">
          <span data-open={time?.open || undefined}>{time ? <><b>{time.line}</b>{weather ? `. ${weather.temp}°C` : ""}</> : <b>{t("Open daily, 10 am to 10 pm")}</b>}</span>
          <button onClick={() => setPick(!night)}>{night ? t("See the bay by day") : t("Turn on the lights")}</button>
        </p>
        <div className="tt-in tt-cta"><A href="/menu" className="btn">{t("See the food menu")}</A><A href="/reserve" className="btn line">{t("Reserve a table")}</A></div>
      </div>
      <div className="tt-r tt-in">
        <div className="tt-cap">
          {list[idx].si ? <span className="si" lang="si">{list[idx].si}</span> : null}
          <strong>{t(dish.name)}</strong>
          <span>{rs(dish.price)}</span>
        </div>
        <div className="tt-c">
          <button onClick={() => turn(target.current - 1)} aria-label={t("Previous dish")}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button onClick={() => turn(target.current + 1)} aria-label={t("Next dish")}><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
          <button onClick={() => setAuto((a) => !a)} aria-label={auto ? t("Stop turning") : t("Keep turning")}><svg viewBox="0 0 24 24">{auto ? <path d="M9 6v12M15 6v12" /> : <path d="M8 6l10 6-10 6z" />}</svg></button>
          <button className="only-d" onClick={() => setPick(!night)} title={night ? t("See the bay by day") : t("Turn on the lights")} aria-label={night ? t("See the bay by day") : t("Turn on the lights")}><svg viewBox="0 0 24 24">{night ? <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M5 19l1.700-1.700M17.300 6.700L19 5" /> : <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900V15h7v-1.100A6 6 0 0 0 12 3z" />}</svg></button>
          <button className="tt-add" onClick={(e) => add(dish.id, list[idx].plate, e.currentTarget)}>{t("Add to order")}</button>
        </div>
      </div>
    </section>
  );
}
