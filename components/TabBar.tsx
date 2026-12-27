"use client";
import { useT } from "@/lib/i18n";
import { useEffect, useRef } from "react";
import { A } from "./Shell";
import { gsap, reduced } from "@/lib/motion";

const tabs = [
  { href: "/", label: "Home", d: "M4 11l8-7 8 7v9h-5v-6H9v6H4z" },
  { href: "/menu", label: "Menu", d: "M6 3v7a2.5 2.5 0 0 0 5 0V3M8.500 12v9M17 21v-7h-2.500V8c0-3 1.200-5 2.500-5z" },
  { href: "#order", label: "Order", d: "M5 8h14l-1 12H6zM9 8V6.500a3 3 0 0 1 6 0V8" },
  { href: "/reserve", label: "Reserve", d: "M4 6h16v14H4zM4 11h16M8 3v5M16 3v5" },
  { href: "/find-us", label: "Find us", d: "M12 21s-7-6.300-7-11.500a7 7 0 0 1 14 0C19 14.700 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z" },
];

/** Phone navigation. A drop of light slides to the page you're on; the bar ducks while you scroll down. */
export default function TabBar({ path, count, openCart }: { path: string; count: number; openCart: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { t: tr, lang } = useT();
  useEffect(() => {
    const el = ref.current!, on = el.querySelector<HTMLElement>("[aria-current]"), dot = el.querySelector(".tab-d");
    if (!on) { gsap.to(dot, { scale: 0, duration: 0.3 }); return; }
    gsap.to(dot, { x: on.offsetLeft + on.offsetWidth / 2, scale: 1, duration: reduced() ? 0 : 0.7, ease: "elastic.out(1,0.7)" });
  }, [path]);
  useEffect(() => {
    let y = window.scrollY;
    const f = () => { const n = window.scrollY; if (Math.abs(n - y) < 8) return; ref.current?.toggleAttribute("data-down", n > y && n > 300); y = n; };
    window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <nav className="tabs" ref={ref} aria-label={tr("Quick links")}>
      <i className="tab-d" />
      {tabs.map((t) => {
        const inner = <><svg viewBox="0 0 24 24" aria-hidden="true"><path d={t.d} /></svg><span>{lang === "en" ? t.label : tr("tab " + t.label)}</span>{t.href === "#order" && count ? <b className="count">{count}</b> : null}</>;
        return t.href === "#order" ? <button key={t.href} className="bag" onClick={openCart}>{inner}</button> : <A key={t.href} href={t.href} aria-current={path === t.href ? "page" : undefined}>{inner}</A>;
      })}
    </nav>
  );
}
