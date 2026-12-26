"use client";
import { useRef } from "react";
import { useShell } from "./Shell";
import { MOTION, ScrollTrigger, fitWidth, fontsReady, gsap, useGSAP } from "@/lib/motion";

/**
 * Headline whose lines are each widened along the font's width axis until they
 * fill the column. "enter" plays once in view; "scrub" follows the scroll.
 */
export default function Stretch({ lines, as: Tag = "h2", className = "", mode = "enter", hero = false }: {
  lines: string[]; as?: "h1" | "h2" | "p" | "div"; className?: string; mode?: "enter" | "scrub"; hero?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { ready } = useShell();

  useGSAP((_, contextSafe) => {
    const root = ref.current!;
    const spans = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(".st > span"));
    let fits: number[] = [];
    const measure = () => { fits = spans.map((s) => fitWidth(s, root.clientWidth)); };
    let last = 0, alive = true;
    const mm = gsap.matchMedia(root);
    const start = contextSafe!(() => {
      if (!alive) return;
      measure(); last = root.clientWidth;
      if (hero && !ready) { spans.forEach((s) => gsap.set(s, { yPercent: 120 })); return; }
      mm.add(MOTION, () => {
        spans.forEach((s, i) => {
          if (mode === "scrub") {
            gsap.fromTo(s, { "--w": 50 }, { "--w": () => fits[i], ease: "none", scrollTrigger: { trigger: s, start: "clamp(top 100%)", end: "clamp(top 45%)", scrub: 0.6, invalidateOnRefresh: true } });
          } else {
            gsap.fromTo(s, { yPercent: 120, "--w": 50 }, { yPercent: 0, "--w": fits[i], duration: 1.15, delay: i * 0.09, ease: "settle", scrollTrigger: hero ? undefined : { trigger: root, start: "top 85%", once: true } });
          }
        });
      });
    });
    fontsReady().then(start);
    const ro = new ResizeObserver(() => {
      if (!last || Math.abs(root.clientWidth - last) < 2) return;
      last = root.clientWidth; measure(); ScrollTrigger.refresh();
    });
    ro.observe(root);
    return () => { alive = false; ro.disconnect(); mm.revert(); };
  }, { scope: ref, dependencies: [ready], revertOnUpdate: true });

  return (
    <Tag ref={ref as never} className={`stretch ${className}`} aria-label={lines.join(" ")}>
      {lines.map((l) => <span className="st" key={l} aria-hidden="true"><span>{l}</span></span>)}
    </Tag>
  );
}
