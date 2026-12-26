"use client";
import { useEffect, useRef, useState } from "react";
import { A } from "./Shell";
import { gsap, reduced, useGSAP } from "@/lib/motion";
import { C, place } from "@/lib/menu";

const links = [
  { href: "/", label: "Home", plate: "chicken-kottu", bg: C.turmeric, fg: C.ink },
  { href: "/menu", label: "Food menu", plate: "mexican-tacos", bg: C.lime, fg: C.ink },
  { href: "/reserve", label: "Reserve", plate: "sizzling-seafood", bg: C.chilli, fg: C.coconut },
  { href: "/gallery", label: "Gallery", plate: "pepperoni-pizza", bg: C.lagoon, fg: C.ink },
  { href: "/about", label: "About", plate: "rice-and-curry", bg: C.prawn, fg: C.ink },
  { href: "/find-us", label: "Find us", plate: "grilled-full-fish", bg: C.leaf, fg: C.coconut },
];

export default function NavOverlay({ open, close, path }: { open: boolean; close: () => void; path: string }) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [at, setAt] = useState(0);
  const shown = useRef(false);

  useGSAP(() => {
    const quick = reduced();
    tl.current = gsap.timeline({ paused: true })
      .set(root.current, { visibility: "visible" })
      .fromTo(root.current, { clipPath: "circle(0px at calc(100% - 44px) 44px)" }, { clipPath: "circle(150vmax at calc(100% - 44px) 44px)", duration: quick ? 0.01 : 0.85, ease: "serve" })
      .fromTo(".nav-l a > span", { yPercent: 120, "--w": 50 }, { yPercent: 0, "--w": 92, duration: quick ? 0.01 : 0.75, stagger: quick ? 0 : 0.055, ease: "settle" }, quick ? 0 : 0.28)
      .fromTo(".nav-plates", { rotation: -100, scale: 0.4 }, { rotation: 0, scale: 1, duration: quick ? 0.01 : 1, ease: "settle" }, quick ? 0 : 0.25)
      .fromTo(".nav-foot > *", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, stagger: 0.05 }, quick ? 0 : 0.7);
  }, { scope: root });

  useEffect(() => {
    const t = tl.current; if (!t) return;
    if (open) {
      const i = Math.max(0, links.findIndex((l) => l.href === path));
      setAt(i); shown.current = true;
      t.timeScale(1).play();
      const key = (e: KeyboardEvent) => {
        if (e.key === "Escape") { close(); document.querySelector<HTMLElement>(".burger")?.focus(); }
      };
      window.addEventListener("keydown", key);
      return () => window.removeEventListener("keydown", key);
    }
    if (shown.current) t.timeScale(1.7).reverse();
  }, [open, close, path]);

  useGSAP(() => {
    const l = links[at];
    gsap.to(root.current, { backgroundColor: l.bg, color: l.fg, duration: 0.5, ease: "power2.out", overwrite: "auto" });
    gsap.utils.toArray<HTMLElement>(".nav-plates img").forEach((im, i) =>
      gsap.to(im, { autoAlpha: i === at ? 1 : 0, rotation: i === at ? 0 : i < at ? -70 : 70, scale: i === at ? 1 : 0.6, duration: reduced() ? 0 : 0.65, ease: "settle", overwrite: true }));
  }, { scope: root, dependencies: [at] });

  return (
    <div id="nav" ref={root} className="nav" inert={!open}>
      <nav aria-label="Main">
        <ul className="nav-l" onMouseLeave={() => setAt(Math.max(0, links.findIndex((l) => l.href === path)))}>
          {links.map((l, i) => (
            <li key={l.href}>
              <A href={l.href} data-on={i === at || undefined} aria-current={l.href === path ? "page" : undefined}
                onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)} onClick={() => close()}><span>{l.label}</span></A>
            </li>
          ))}
        </ul>
      </nav>
      <div className="nav-plates" aria-hidden="true">{links.map((l) => <img key={l.plate} src={`/plates/${l.plate}.webp`} alt="" loading="lazy" />)}</div>
      <div className="nav-foot">
        <a href={place.tel}>{place.phone}</a>
        <a href={place.maps} target="_blank" rel="noopener">54A Yaddehimulla Road, Unawatuna</a>
        <a href={place.uber} target="_blank" rel="noopener">Order on Uber Eats</a>
      </div>
    </div>
  );
}
