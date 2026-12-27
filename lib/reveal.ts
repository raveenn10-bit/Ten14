"use client";
import type { RefObject } from "react";
import { MOTION, ScrollTrigger, gsap, useGSAP } from "./motion";

/**
 * Quiet entrances shared by the sections below the hero.
 * data-r="up": rises a little, in a gentle stagger. data-r="img": the photo is uncovered. data-p: the photo drifts inside its frame.
 * Only opacity and transforms move, so links and buttons stay reachable by keyboard the whole time.
 */
export function useReveal(root: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(() => {
    const mm = gsap.matchMedia(root as RefObject<HTMLElement>);
    mm.add(MOTION, () => {
      const el = root.current!, all = (s: string) => gsap.utils.toArray<HTMLElement>(el.querySelectorAll(s));
      const ups = all('[data-r="up"]'), imgs = all('[data-r="img"]');
      if (ups.length) {
        gsap.set(ups, { opacity: 0, y: 18 });
        ScrollTrigger.batch(ups, { start: "top 92%", once: true, onEnter: (e) => gsap.to(e, { opacity: 1, y: 0, duration: 0.7, stagger: 0.06, ease: "settle", clearProps: "opacity,transform" }) });
      }
      imgs.forEach((x) => {
        gsap.timeline({ scrollTrigger: { trigger: x, start: "top 86%", once: true } })
          .fromTo(x, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, ease: "settle", clearProps: "clipPath" });
      });
      all("[data-p]").forEach((x) => gsap.fromTo(x.querySelector("img"), { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: x, start: "top bottom", end: "bottom top", scrub: true } }));
    });
    return () => mm.revert();
  }, { scope: root as RefObject<HTMLElement>, dependencies: deps, revertOnUpdate: true });
}
