"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Stretch from "./Stretch";
import { Flip, MOTION, ScrollTrigger, gsap, reduced, useGSAP } from "@/lib/motion";

const shots: [string, string, string][] = [
  ["/place/bay-day", "Unawatuna, green water and a wooded headland", "w"], ["/place/rice-lotus-leaf", "Rice and curries on a lotus leaf", ""], ["/place/hoppers", "Hoppers with fried garlic, and a leaf of curries", ""], ["chicken-kottu", "Chicken kottu", ""], ["grilled-full-fish", "Grilled full fish with chips and salad", ""],
  ["/place/fisherman", "A fisherman wading in at sunset", "w"], ["mexican-tacos", "Tacos with guacamole", ""], ["hero-sizzling-seafood", "Hot sizzling seafood", "w"], ["prawn-ceviche", "Prawn ceviche", ""], ["/place/beach-aerial", "Unawatuna beach from the air", "w"], ["/place/palms-dusk", "Palms at dusk on the south coast", ""],
  ["pepperoni-pizza", "Pepperoni pizza", ""], ["hero-rice-and-curry", "Rice and curry", "w"], ["special-cheese-burger", "Special cheese burger", ""], ["hot-buttered-calamari", "Hot buttered calamari", ""],
  ["sri-lankan-spices", "Cinnamon, chilli, pepper and lime", ""], ["hero-pizza-pasta", "Pizza and seafood spaghetti", "w"], ["seafood-soup", "Seafood soup", ""], ["banana-chocolate-roti", "Banana and chocolate roti", ""], ["tropical-drinks", "Lassi, passion fruit and lime", ""],
];

const file = (f: string) => (f[0] === "/" ? f : "/photos/" + f) + ".webp";

export default function GalleryPage() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const flip = useRef<Flip.FlipState | null>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia(root);
    mm.add(MOTION, () => {
      gsap.set(".shot", { clipPath: "inset(18% 18% 18% 18% round 24px)" });
      gsap.set(".shot img", { scale: 1.35 });
      ScrollTrigger.batch(".shot", { start: "top 92%", once: true, onEnter: (els) => {
        gsap.to(els, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.1, stagger: 0.09, ease: "settle", clearProps: "clipPath" });
        gsap.to(els.map((e) => e.querySelector("img")), { scale: 1, duration: 1.4, stagger: 0.09, ease: "settle", clearProps: "transform" });
      } });
    });
    return () => mm.revert();
  }, { scope: root });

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
      if (e.key === "ArrowRight") setOpen((o) => (o! + 1) % shots.length);
      if (e.key === "ArrowLeft") setOpen((o) => (o! + shots.length - 1) % shots.length);
    };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.documentElement.classList.remove("locked"); };
  }, [open, hide]);

  return (
    <div className="gal" ref={root}>
      <section className="ph"><Stretch as="h1" lines={["Look closer"]} hero /><p>The coast around Unawatuna, and dishes from the menu. Dish photos are illustrative, so your plate may look different.</p></section>
      <div className="gal-g">
        {shots.map(([f, alt, w], i) => <button key={f} className={`shot ${w}`} onClick={() => show(i)} aria-label={`Enlarge: ${alt}`}><img src={file(f)} alt="" data-flip-id={f} loading={i < 3 ? "eager" : "lazy"} /></button>)}
      </div>
      {open !== null ? (
        <div className="lb" ref={box} role="dialog" aria-modal="true" aria-label={shots[open][1]} onClick={(e) => e.target === e.currentTarget && hide()} data-lenis-prevent>
          <img src={file(shots[open][0])} alt={shots[open][1]} data-flip-id={shots[open][0]} />
          <div className="lb-b"><p>{shots[open][1]}</p>
            <button className="pill" onClick={() => setOpen((open + shots.length - 1) % shots.length)}>Previous</button><button className="pill" onClick={() => setOpen((open + 1) % shots.length)}>Next</button><button className="pill" onClick={hide}>Close</button></div>
        </div>
      ) : null}
    </div>
  );
}
