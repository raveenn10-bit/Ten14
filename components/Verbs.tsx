"use client";
import { useT } from "@/lib/i18n";
import { useRef, useState } from "react";
import { A } from "./Shell";
import Title from "./Title";
import { Chars } from "./Stretch";
import { MOTION, ScrollTrigger, fitLine, fontsReady, gsap, reduced, useGSAP } from "@/lib/motion";
import { dishes } from "@/lib/menu";

const acts = [
  { verb: "Chopped", line: "Kottu, on the hotplate", id: "T4T-144", plate: "chicken-kottu", w: 818, h: 622 },
  { verb: "Folded", line: "Tacos, three to a plate", id: "T4T-038", plate: "mexican-tacos", w: 831, h: 633 },
  { verb: "Grilled", line: "Fish, left whole", id: "T4T-113", plate: "grilled-full-fish", w: 900, h: 662 },
  { verb: "Topped", line: "Pizza, thirteen ways", id: "T4T-180", plate: "pepperoni-pizza", w: 794, h: 579 },
  { verb: "Filled", line: "Roti, with banana and chocolate", id: "T4T-163", plate: "banana-chocolate-roti", w: 900, h: 566 },
];
const WIDE = "(min-width: 900px)";

/** Each word does what it says, and its plate answers. Plays in about a second and always ends on a readable word. */
function perform(a: HTMLElement, i: number) {
  const [x, y] = a.querySelectorAll<HTMLElement>(".vb-x"), cs = x.querySelectorAll(".c"), p = a.querySelector(".vb-p"), em = parseFloat(getComputedStyle(x).fontSize);
  const tl = gsap.timeline();
  if (i === 0) { // the blade crosses, the word slips apart, the plate jumps with the chopping
    tl.fromTo(p, { x: 130, rotation: 14 }, { x: 0, rotation: 0, duration: 0.7, ease: "settle" }, 0)
      .fromTo(a.querySelector(".vb-cut"), { scaleX: 0, autoAlpha: 1 }, { scaleX: 1, duration: 0.24, ease: "power4.in" }, 0.2)
      .to(a.querySelector(".vb-cut"), { autoAlpha: 0, duration: 0.25 }, 0.52)
      .fromTo(x, { x: 0 }, { x: -em * 0.09, duration: 0.8, ease: "power3.out" }, 0.44)
      .fromTo(y, { x: 0, y: 0, rotation: 0 }, { x: em * 0.09, y: em * 0.035, rotation: 1.4, duration: 0.8, ease: "power3.out" }, 0.44)
      .to(p, { keyframes: { y: [0, -16, 0, -11, 0, -6, 0] }, duration: 0.75, ease: "none" }, 0.46);
  }
  if (i === 1) // every letter folds up from its foot, the plate opens like a taco
    tl.fromTo(cs, { rotationX: -170, autoAlpha: 0, transformOrigin: "50% 82%" }, { rotationX: 0, autoAlpha: 1, duration: 0.75, stagger: 0.075, ease: "back.out(1.4)" }, 0)
      .fromTo(p, { rotationY: 88, transformPerspective: 1100, transformOrigin: "100% 50%" }, { rotationY: 0, duration: 0.95, ease: "power3.out" }, 0.05);
  if (i === 2) // cold and thin, then red hot and heavy, then cooling to green; the fish sears
    tl.fromTo(cs, { "--g": 100, color: "#a9a294", autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, stagger: 0.04 }, 0)
      .to(cs, { "--g": 700, color: "#a80307", duration: 0.5, stagger: 0.075, ease: "power2.in" }, 0.08)
      .to(cs, { "--g": 520, color: "#10301f", duration: 0.7, stagger: 0.06, ease: "power1.out" }, 1.05)
      .fromTo(p, { y: 90, scale: 0.92 }, { y: 0, scale: 1, duration: 0.7, ease: "settle" }, 0)
      .to(p, { keyframes: { x: [0, -3, 3, -2, 2, -1, 0] }, duration: 0.5, ease: "none" }, 0.75);
  if (i === 3) // letters land like toppings while the pizza spins under them
    tl.fromTo(cs, { y: () => -window.innerHeight * 0.75, rotation: (k: number) => (k % 2 ? 26 : -26) }, { y: 0, rotation: 0, duration: 0.95, stagger: 0.08, ease: "bounce.out" }, 0)
      .fromTo(p, { rotation: -150, scale: 0.82 }, { rotation: 0, scale: 1, duration: 1.15, ease: "power3.out" }, 0);
  if (i === 4) // an empty outline that fills up with chocolate
    tl.fromTo(x, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 }, 0)
      .fromTo(y, { clipPath: "inset(100% -6% 0% -6%)" }, { clipPath: "inset(-4% -6% -4% -6%)", duration: 1.15, ease: "sine.inOut" }, 0.15)
      .fromTo(p, { x: 120, rotation: -12 }, { x: 0, rotation: 0, duration: 0.9, ease: "settle" }, 0);
  return tl.fromTo(a.querySelectorAll(".vb-c>*"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.07, ease: "settle" }, 0.35);
}

/** Five things the kitchen does. Wide screens: one pinned scene where scrolling, or the list, changes the dish. Phones: a row to swipe. */
export default function Verbs() {
  const { t, rs } = useT();
  const root = useRef<HTMLElement>(null);
  const pin = useRef<ScrollTrigger | null>(null);
  const runs = useRef<(gsap.core.Timeline | undefined)[]>([]);
  const was = useRef(-1);
  const [at, setAt] = useState(-1);

  // One type size for all five words: the longest one fills its column.
  useGSAP(() => {
    let live = true;
    const el = root.current!, words = gsap.utils.toArray<HTMLElement>(el.querySelectorAll(".vb-x"));
    const fit = () => {
      if (!live) return;
      const room = words[0].parentElement!.clientWidth * 0.9, cap = window.matchMedia(WIDE).matches ? window.innerHeight * 0.32 : 110;
      const size = Math.min(...words.map((w) => fitLine(w, room, cap)));
      words.forEach((w) => { w.style.fontSize = size + "px"; });
    };
    gsap.set(el.querySelectorAll(".vb-x .c"), { "--g": 520 });
    fontsReady().then(fit);
    let w = el.clientWidth;
    const ro = new ResizeObserver(() => { if (el.clientWidth !== w) { w = el.clientWidth; fit(); } }); ro.observe(el);
    return () => { live = false; ro.disconnect(); };
  }, { scope: root });

  useGSAP(() => {
    const el = root.current!, mm = gsap.matchMedia(root);
    const near = { trigger: el, start: "top 60%", once: true };
    mm.add(`${MOTION} and ${WIDE}`, () => {
      el.classList.add("stage");
      pin.current = ScrollTrigger.create({ trigger: el, start: "top top", end: () => "+=" + window.innerHeight * 2.5, pin: ".vb-in", anticipatePin: 1, invalidateOnRefresh: true, onUpdate: (s) => setAt(Math.min(acts.length - 1, Math.floor(s.progress * acts.length))) });
      ScrollTrigger.create({ ...near, onEnter: () => setAt((v) => Math.max(v, 0)) });
      return () => { el.classList.remove("stage"); pin.current = null; was.current = -1; runs.current.forEach((r) => r?.revert()); runs.current = []; gsap.set(el.querySelectorAll(".vb-a,.vb-p"), { clearProps: "opacity,visibility,transform" }); setAt(-1); };
    });
    mm.add(`${MOTION} and (max-width: 899px)`, () => {
      const row = el.querySelector(".vb-r")!, cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll(".vb-a"));
      let seen = false, now = 0;
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { now = cards.indexOf(e.target as HTMLElement); if (seen) setAt(now); } }), { root: row, threshold: 0.75 });
      cards.forEach((c) => io.observe(c));
      ScrollTrigger.create({ ...near, onEnter: () => { seen = true; setAt(now); } });
      return () => { io.disconnect(); runs.current.forEach((r) => r?.revert()); runs.current = []; setAt(-1); };
    });
    return () => mm.revert();
  }, { scope: root });

  useGSAP((_, contextSafe) => {
    if (at < 0 || reduced()) return;
    const as = gsap.utils.toArray<HTMLElement>(".vb-a"), from = was.current; was.current = at;
    const play = contextSafe!(() => { runs.current[at]?.revert(); runs.current[at] = perform(as[at], at); });
    if (!pin.current) { play(); return; }
    as.forEach((a, i) => {
      if (i === at) { gsap.killTweensOf(a); gsap.set(a, { autoAlpha: 1, x: 0 }); }
      else if (i === from) gsap.to(a, { autoAlpha: 0, x: at > from ? -60 : 60, duration: 0.22, ease: "power2.in", overwrite: true, onComplete: () => { runs.current[i]?.progress(1); } });
      else { gsap.killTweensOf(a); gsap.set(a, { autoAlpha: 0 }); }
    });
    play();
  }, { scope: root, dependencies: [at] });

  const show = (i: number) => { const s = pin.current; if (s) window.scrollTo(0, s.start + ((i + 0.5) / acts.length) * (s.end - s.start)); };

  return (
    <section className="vb" ref={root} aria-label={t("What the kitchen does")}>
      <div className="vb-in">
        <Title className="vb-t">{t("What the kitchen does")}</Title>
        <div className="vb-r">
          {acts.map((x, i) => { const d = dishes[x.id]; return (
            <article className={`vb-a v${i}`} key={x.verb}>
              <div className="vb-w">
                <h3 aria-label={t(x.verb)}><span className="vb-x" aria-hidden="true"><Chars text={t(x.verb)} /></span>{i === 0 || i === 4 ? <span className="vb-x two-x" aria-hidden="true"><Chars text={t(x.verb)} /></span> : null}{i === 0 ? <i className="vb-cut" /> : null}</h3>
                <div className="vb-c"><p>{t(x.line)}</p><A href="/menu">{t(d.name)}, {rs(d.price)}</A></div>
              </div>
              <div className="vb-p"><img src={`/plates/${x.plate}.webp`} alt="" width={x.w} height={x.h} loading="lazy" decoding="async" /></div>
            </article>); })}
        </div>
        <ul className="vb-n">{acts.map((x, i) => <li key={x.verb}><button aria-pressed={i === Math.max(at, 0)} onClick={() => show(i)}>{t(x.verb)}</button></li>)}</ul>
      </div>
    </section>
  );
}
