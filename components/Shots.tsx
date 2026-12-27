"use client";
import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState } from "react";
import { Flip, MOTION, ScrollTrigger, gsap, reduced, useGSAP } from "@/lib/motion";

export type Shot = [file: string, alt: string, shape: "" | "w" | "t"];
const file = (f: string) => (f[0] === "/" ? f : "/photos/" + f) + ".webp";

/** Photo grid. Tap a photo to open it full screen, then swipe, use the arrow keys or the buttons. */
export default function Shots({ shots, className = "", lit = false }: { shots: Shot[]; className?: string; lit?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const flip = useRef<Flip.FlipState | null>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia(root);
    mm.add(MOTION, () => {
      if (lit) {
        // Each photo comes on like a lamp: dim, two flickers, then lit.
        gsap.utils.toArray<HTMLElement>(".shot img").forEach((im, i) => gsap.timeline({ scrollTrigger: { trigger: im.parentElement, start: "top 86%", once: true } })
          .fromTo(im, { filter: "brightness(.14) saturate(.5)" }, { keyframes: [{ filter: "brightness(.9) saturate(1)", duration: 0.07 }, { filter: "brightness(.22) saturate(.6)", duration: 0.1 }, { filter: "brightness(1.18) saturate(1.05)", duration: 0.07, delay: 0.12 }, { filter: "brightness(1) saturate(1)", duration: 0.8 }], clearProps: "filter" }, 0.13 * (i % 3)));
        return;
      }
      gsap.set(".shot", { clipPath: "inset(18% 18% 18% 18% round 24px)" });
      gsap.set(".shot img", { scale: 1.35 });
      ScrollTrigger.batch(".shot", { start: "top 92%", once: true, onEnter: (els) => {
        gsap.to(els, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.1, stagger: 0.09, ease: "settle", clearProps: "clipPath" });
        gsap.to(els.map((e) => e.querySelector("img")), { scale: 1, duration: 1.4, stagger: 0.09, ease: "settle", clearProps: "transform" });
      } });
    });
    return () => mm.revert();
  }, { scope: root });

  const sx = useRef(0);
  const step = useCallback((d: number) => setOpen((o) => (o! + d + shots.length) % shots.length), [shots.length]);
  const thumb = (i: number) => root.current!.querySelectorAll<HTMLElement>(".shot img")[i];
  const show = (i: number) => { if (!reduced()) flip.current = Flip.getState(thumb(i)); setOpen(i); };
  const hide = useCallback(() => {
    if (open === null) return;
    const img = box.current!.querySelector("img")!, back = thumb(open);
    const end = () => { setOpen(null); (back.closest("button") as HTMLElement).focus({ preventScroll: true }); };
    if (reduced()) return end();
    gsap.to(box.current, { backgroundColor: "rgba(16,48,31,0)", duration: 0.4 });
    gsap.to(box.current!.querySelectorAll(".lb-b"), { autoAlpha: 0, duration: 0.2 });
    Flip.fit(img, back, { duration: 0.55, ease: "serve", scale: true, onComplete: end });
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    document.documentElement.classList.add("locked");
    const img = box.current!.querySelector("img")!;
    if (flip.current) {
      const st = flip.current; flip.current = null;
      gsap.fromTo(box.current, { backgroundColor: "rgba(16,48,31,0)" }, { backgroundColor: "rgba(16,48,31,1)", duration: 0.5 });
      Flip.from(st, { targets: img, duration: 0.7, ease: "serve", scale: true });
      box.current!.querySelector<HTMLElement>("button")!.focus();
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") hide();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.documentElement.classList.remove("locked"); };
  }, [open, hide, step]);

  return (
    <>
      <div className={`gal-g ${className}`} ref={root}>
        {shots.map(([f, alt, w], i) => <button key={f} className={`shot ${w}`} onClick={() => show(i)} aria-label={`Enlarge: ${alt}`}><img src={file(f)} alt="" data-flip-id={f} loading={i < 3 && !lit ? "eager" : "lazy"} /></button>)}
      </div>
      {open !== null ? createPortal(
        <div className="lb" ref={box} role="dialog" aria-modal="true" aria-label={shots[open][1]} onClick={(e) => e.target === e.currentTarget && Math.abs(e.clientX - sx.current) < 45 && hide()} data-lenis-prevent
          onPointerDown={(e) => { sx.current = e.clientX; }} onPointerUp={(e) => { const d = e.clientX - sx.current; if (Math.abs(d) > 45) step(d < 0 ? 1 : -1); }}>
          <img src={file(shots[open][0])} alt={shots[open][1]} data-flip-id={shots[open][0]} draggable={false} />
          <div className="lb-b"><p>{shots[open][1]}</p>
            <button className="pill" onClick={() => step(-1)}>Previous</button><button className="pill" onClick={() => step(1)}>Next</button><button className="pill" onClick={hide}>Close</button></div>
        </div>, document.body,
      ) : null}
    </>
  );
}
