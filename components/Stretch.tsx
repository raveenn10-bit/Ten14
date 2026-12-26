"use client";
import { useRef } from "react";
import { useShell } from "./Shell";
import { MOTION, ScrollTrigger, fitLine, fontsReady, gsap, proximity, useGSAP } from "@/lib/motion";

export const Chars = ({ text }: { text: string }) => <>{[...text].map((c, i) => <span className="c" key={i}>{c === " " ? "\u00a0" : c}</span>)}</>;

/**
 * Headline whose lines are sized to fill the column, letter by letter.
 * "enter": letters rise and gain weight once. "scrub": a wave of weight follows the scroll.
 */
export default function Stretch({ lines, as: Tag = "h2", className = "", mode = "enter", hero = false, max, weight = 420 }: {
  lines: string[]; as?: "h1" | "h2" | "p" | "div"; className?: string; mode?: "enter" | "scrub"; hero?: boolean; max?: number; weight?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const { ready } = useShell();
  useGSAP((_, contextSafe) => {
    const root = ref.current!;
    const spans = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(".st > span"));
    const chars = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(".c"));
    let last = 0, alive = true, off = () => {};
    const cap = () => (max && window.innerWidth > 899 ? (max / 100) * window.innerWidth : Infinity);
    const measure = () => spans.forEach((s) => fitLine(s, root.clientWidth * 0.95, cap()));
    const mm = gsap.matchMedia(root);
    const start = contextSafe!(() => {
      if (!alive) return;
      gsap.set(chars, { "--g": weight });
      measure(); last = root.clientWidth;
      if (hero && !ready) { gsap.set(chars, { yPercent: 125 }); return; }
      mm.add(MOTION, () => {
        spans.forEach((s, i) => {
          const cs = s.querySelectorAll(".c");
          if (mode === "scrub") {
            gsap.timeline({ scrollTrigger: { trigger: s, start: "clamp(top 96%)", end: "clamp(top 30%)", scrub: 0.6 } })
              .fromTo(cs, { "--g": 100, yPercent: 46, rotation: 7 }, { "--g": 700, yPercent: 0, rotation: 0, duration: 1, stagger: 0.12, ease: "power2.out" })
              .to(cs, { "--g": weight, duration: 0.9, stagger: 0.12 }, 0.8);
          } else {
            gsap.fromTo(cs, { yPercent: 125, "--g": 100 }, { yPercent: 0, "--g": weight, duration: 1.2, delay: i * 0.1, stagger: { amount: 0.4 }, ease: "settle", scrollTrigger: hero ? undefined : { trigger: root, start: "top 88%", once: true } });
          }
        });
      });
      if (mode === "enter") off = proximity(root, chars, weight);
    });
    fontsReady().then(start);
    const ro = new ResizeObserver(() => {
      if (!last || Math.abs(root.clientWidth - last) < 2) return;
      last = root.clientWidth; measure(); ScrollTrigger.refresh();
    });
    ro.observe(root);
    return () => { alive = false; off(); ro.disconnect(); mm.revert(); };
  }, { scope: ref, dependencies: [ready], revertOnUpdate: true });
  return (
    <Tag ref={ref as never} className={`stretch ${className}`} aria-label={lines.join(" ")}>
      {lines.map((l) => <span className="st" key={l} aria-hidden="true"><span><Chars text={l} /></span></span>)}
    </Tag>
  );
}
