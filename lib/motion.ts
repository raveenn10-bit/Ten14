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

/**
 * Anybody has a width axis (50–150). Find the width that makes a line exactly
 * fill `target` px; if the axis runs out, nudge the font size instead.
 */
export function fitWidth(el: HTMLElement, target: number, maxGrow = 1.25) {
  el.style.fontSize = "";
  const at = (w: number) => { el.style.setProperty("--w", String(w)); return el.getBoundingClientRect().width; };
  const size = parseFloat(getComputedStyle(el).fontSize);
  const narrow = at(50);
  if (narrow > target) { el.style.fontSize = (size * target) / narrow + "px"; return 50; }
  const wide = at(150);
  if (wide < target) { el.style.fontSize = size * Math.min(maxGrow, target / wide) + "px"; return 150; }
  let lo = 50, hi = 150;
  for (let i = 0; i < 9; i++) { const mid = (lo + hi) / 2; if (at(mid) > target) hi = mid; else lo = mid; }
  at(lo);
  return lo;
}
export const fontsReady = () => (document.fonts ? document.fonts.ready : Promise.resolve());
