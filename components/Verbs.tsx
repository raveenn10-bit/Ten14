"use client";
import { useRef } from "react";
import { A } from "./Shell";
import { MOTION, ScrollTrigger, fitLine, fontsReady, gsap, useGSAP } from "@/lib/motion";
import { dishes, rs } from "@/lib/menu";

const acts = [
  { verb: "Chopped", line: "Kottu, on the hotplate", id: "T4T-144", plate: "chicken-kottu", bg: "#ffe6b0" },
  { verb: "Folded", line: "Tacos, three to a plate", id: "T4T-038", plate: "mexican-tacos", bg: "#dcebcf" },
  { verb: "Grilled", line: "Fish, left whole", id: "T4T-113", plate: "grilled-full-fish", bg: "#fbdccf" },
  { verb: "Topped", line: "Pizza, thirteen ways", id: "T4T-180", plate: "pepperoni-pizza", bg: "#cfe2ec" },
  { verb: "Filled", line: "Roti, with banana and chocolate", id: "T4T-163", plate: "banana-chocolate-roti", bg: "#f7d5dc" },
];
const L = ({ t }: { t: string }) => <>{[...t].map((c, i) => <span className="c" key={i}>{c}</span>)}</>;

/** Five things the kitchen does. Each verb does what it says: cut, fold, heat up, land on top, fill. */
export default function Verbs() {
  const root = useRef<HTMLElement>(null);
  useGSAP((_, contextSafe) => {
    const mm = gsap.matchMedia(root);
    let alive = true;
    fontsReady().then(contextSafe!(() => {
      if (!alive) return;
      const q = gsap.utils.selector(root), fit = () => {
        const small = window.innerWidth < 900;
        q<HTMLElement>(".vb-v").forEach((v) => v.querySelectorAll<HTMLElement>(".vb-x").forEach((x) => fitLine(x, v.clientWidth * (x.textContent === "Grilled" ? 0.77 : small ? 0.94 : 0.88), window.innerHeight * (small ? 0.3 : 0.56))));
      };
      gsap.set(q(".vb-v .c"), { "--g": 520 }); fit();
      mm.add(MOTION, () => {
        const ps = q<HTMLElement>(".vb-a"), W = () => window.innerWidth;
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + window.innerHeight * 4.6, pin: ".vb-in", scrub: 0.5, invalidateOnRefresh: true, onRefreshInit: fit } });
        ps.forEach((p, i) => {
          const t = i * 2.6, img = p.querySelector("img"), v = p.querySelector(".vb-v")!, cap = p.querySelector(".vb-c");
          const [a, b] = v.querySelectorAll<HTMLElement>(".vb-x"), ca = a.querySelectorAll(".c");
          const inn = i === 0 ? 0 : t;
          gsap.set(p, { autoAlpha: i ? 0 : 1 });
          if (i) tl.set(p, { autoAlpha: 1 }, t).to(".vb-in", { backgroundColor: acts[i].bg, duration: 0.9 }, t - 0.3).fromTo(img, { x: W, rotation: 200 }, { x: 0, rotation: 0, duration: 1.3, ease: "power2.out" }, t - 0.15).fromTo(cap, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.6 }, t + 0.8);
          if (i === 0) { // cut clean through, then slid apart
            tl.fromTo([a, b], { x: 0 }, { x: (k: number) => (k ? 1 : -1) * W() * 0.045, duration: 1.1, ease: "power3.out" }, 0.5)
              .fromTo(b, { y: 0, rotation: 0 }, { y: () => window.innerHeight * 0.018, rotation: 1.6, duration: 1.1, ease: "power3.out" }, 0.5)
              .fromTo(".vb-cut", { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power4.in" }, 0.08).to(".vb-cut", { autoAlpha: 0, duration: 0.3 }, 0.6)
              .to(img, { keyframes: { y: [0, -16, 0, -10, 0] }, duration: 0.7 }, 0.5);
          }
          if (i === 1) tl.fromTo(ca, { rotationX: -178, autoAlpha: 0, transformOrigin: "50% 100%" }, { rotationX: 0, autoAlpha: 1, duration: 0.9, stagger: 0.11, ease: "power2.out" }, inn);
          if (i === 2) tl.fromTo(ca, { "--g": 100, color: "#8f8a80", y: 0 }, { "--g": 700, color: "#a80307", duration: 0.8, stagger: 0.14 }, inn).fromTo(ca, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, stagger: 0.05 }, inn).to(ca, { color: "#10301f", "--g": 520, duration: 0.6, stagger: 0.05 }, inn + 1.5);
          if (i === 3) tl.fromTo(ca, { y: () => -window.innerHeight * 0.7, rotation: (k: number) => (k % 2 ? 24 : -24) }, { y: 0, rotation: 0, duration: 1.15, stagger: 0.12, ease: "bounce.out" }, inn);
          if (i === 4) tl.fromTo(a, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, inn).fromTo(b, { clipPath: "inset(100% -5% 0% -5%)" }, { clipPath: "inset(0% -5% 0% -5%)", duration: 1.4, ease: "sine.inOut" }, inn + 0.35);
          if (i < ps.length - 1) tl.to(img, { x: () => -W(), rotation: -160, duration: 0.95, ease: "power2.in" }, t + 2.2).to(v, { yPercent: -60, autoAlpha: 0, duration: 0.6, ease: "power2.in" }, t + 2.3).to(cap, { autoAlpha: 0, duration: 0.4 }, t + 2.2).set(p, { autoAlpha: 0 }, t + 3.15);
        });
        tl.to({}, { duration: 0.3 });
        ScrollTrigger.sort(); ScrollTrigger.refresh();
        return () => { gsap.set(ps, { clearProps: "all" }); };
      });
    }));
    return () => { alive = false; mm.revert(); };
  }, { scope: root });
  return (
    <section className="vb" ref={root} aria-label="What the kitchen does">
      <div className="vb-in" style={{ backgroundColor: acts[0].bg }}>
        {acts.map((x, i) => { const d = dishes[x.id]; return (
          <article className={`vb-a v${i}`} key={x.verb}>
            <h2 className="vb-v" aria-label={x.verb}><span className="vb-x" aria-hidden="true"><L t={x.verb} /></span>{i === 0 || i === 4 ? <span className="vb-x two-x" aria-hidden="true"><L t={x.verb} /></span> : null}{i === 0 ? <i className="vb-cut" /> : null}</h2>
            <img src={`/plates/${x.plate}.webp`} alt="" loading={i ? "lazy" : "eager"} />
            <div className="vb-c"><p>{x.line}</p><A href={`/menu`} className="txt">{d.name}, {rs(d.price)}</A></div>
          </article>); })}
      </div>
    </section>
  );
}
