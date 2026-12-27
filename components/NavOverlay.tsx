"use client";
import { useT } from "@/lib/i18n";
import { useEffect, useRef, useState } from "react";
import { A } from "./Shell";
import { gsap, reduced, useGSAP } from "@/lib/motion";
import { place } from "@/lib/menu";
import Photo from "./Photo";
import { Chars } from "./Stretch";
import { LangLinks } from "./LangMenu";

const links = [
  { href: "/", label: "Home", photo: "/shop/front" },
  { href: "/menu", label: "Food menu", photo: "/place/rice-lotus-leaf" },
  { href: "/reserve", label: "Reserve", photo: "/shop/bench" },
  { href: "/gallery", label: "Gallery", photo: "/shop/bottles" },
  { href: "/about", label: "About", photo: "/shop/bar" },
  { href: "/find-us", label: "Find us", photo: "/place/beach-aerial" },
];

export default function NavOverlay({ open, close, path }: { open: boolean; close: () => void; path: string }) {
  const root = useRef<HTMLDivElement>(null);
  const { t: tr } = useT();
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [at, setAt] = useState(0);
  const shown = useRef(false);

  useGSAP(() => {
    const quick = reduced();
    tl.current = gsap.timeline({ paused: true })
      .set(root.current, { visibility: "visible" })
      .fromTo(root.current, { clipPath: "circle(0px at calc(100% - 44px) 44px)" }, { clipPath: "circle(150vmax at calc(100% - 44px) 44px)", duration: quick ? 0.01 : 0.85, ease: "serve" })
      .fromTo(".nav-l .c", { yPercent: 130, "--g": 100 }, { yPercent: 0, "--g": 300, duration: quick ? 0.01 : 0.8, stagger: quick ? 0 : 0.012, ease: "settle" }, quick ? 0 : 0.28)
      .fromTo(".nav-ph", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: quick ? 0.01 : 1, ease: "settle" }, quick ? 0 : 0.25)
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
    const quick = reduced();
    gsap.utils.toArray<HTMLElement>(".nav-ph > .photo").forEach((im, i) => {
      if (i === at) { gsap.set(im, { zIndex: 2 }); gsap.fromTo(im, { clipPath: "inset(0% 0% 100% 0%)", scale: 1.15 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: quick ? 0 : 0.8, ease: "settle", overwrite: true }); }
      else gsap.set(im, { zIndex: 1, delay: 0 });
    });
    gsap.utils.toArray<HTMLElement>(".nav-l a").forEach((a, i) => gsap.to(a.querySelectorAll(".c"), { "--g": i === at ? 620 : 300, duration: quick ? 0 : 0.5, stagger: 0.02, ease: "settle", overwrite: "auto" }));
  }, { scope: root, dependencies: [at] });

  return (
    <div id="nav" ref={root} className="nav" inert={!open}>
      <nav aria-label={tr("Main")}>
        <ul className="nav-l" onMouseLeave={() => setAt(Math.max(0, links.findIndex((l) => l.href === path)))}>
          {links.map((l, i) => (
            <li key={l.href}>
              <A href={l.href} data-on={i === at || undefined} aria-current={l.href === path ? "page" : undefined}
                onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)} onClick={() => close()}><span aria-label={tr(l.label)}><Chars text={tr(l.label)} /></span></A>
            </li>
          ))}
        </ul>
      </nav>
      <div className="nav-ph" aria-hidden="true">{links.map((l) => <Photo key={l.photo} src={l.photo} sizes="50vw" />)}</div>
      <div className="nav-foot">
        <div className="nav-g"><LangLinks /></div>
        <a href={place.tel}>{place.phone}</a>
        <a href={place.maps} target="_blank" rel="noopener">54A Yaddehimulla Road, Unawatuna</a>
        <a href={place.uber} target="_blank" rel="noopener">{tr("Order on Uber Eats")}</a>
      </div>
    </div>
  );
}
