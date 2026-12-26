"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, CustomEase, useGSAP);
CustomEase.create("serve", "0.7,0,0.15,1");
CustomEase.create("settle", "0.16,1,0.3,1");
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText, Flip, useGSAP };
export const MOTION = "(prefers-reduced-motion: no-preference)";
export const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const fontsReady = () => (document.fonts ? document.fonts.ready : Promise.resolve());

/** Set the font size so a line fills `target` px, up to `max` px. */
export function fitLine(el: HTMLElement, target: number, max = Infinity) {
  el.style.fontSize = "100px";
  const w = el.getBoundingClientRect().width || 1;
  const size = Math.min(max, (100 * target) / w);
  el.style.fontSize = size + "px";
  return size;
}

/** Letters near the pointer grow heavier. Returns a cleanup. */
export function proximity(root: HTMLElement, chars: HTMLElement[], base: number, peak = 700, radius = 260) {
  if (reduced() || !window.matchMedia("(hover: hover)").matches) return () => {};
  const set = chars.map((c) => gsap.quickTo(c, "--g", { duration: 0.5, ease: "power3" }));
  let boxes: { x: number; y: number }[] = [];
  const read = () => { boxes = chars.map((c) => { const r = c.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }); };
  const move = (e: PointerEvent) => {
    boxes.forEach((b, i) => { const d = Math.hypot(e.clientX - b.x, (e.clientY - b.y) * 0.7); set[i](base + (peak - base) * Math.max(0, 1 - d / radius)); });
  };
  const out = () => set.forEach((s) => s(base));
  root.addEventListener("pointerenter", read); root.addEventListener("pointermove", move); root.addEventListener("pointerleave", out);
  return () => { root.removeEventListener("pointerenter", read); root.removeEventListener("pointermove", move); root.removeEventListener("pointerleave", out); };
}
