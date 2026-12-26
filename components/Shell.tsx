"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type AnchorHTMLAttributes, type MouseEvent } from "react";
import { ScrollTrigger, fitWidth, fontsReady, gsap, reduced } from "@/lib/motion";
import { C } from "@/lib/menu";
import { addOne, useStore } from "@/lib/store";
import NavOverlay from "./NavOverlay";
import CartDrawer from "./CartDrawer";
import Footer from "./Footer";

type Ctx = {
  go: (href: string) => void;
  add: (id: string, plate: string, from?: HTMLElement | null) => void;
  openCart: () => void;
  /** True once the opening curtain has lifted, so page intros can start. */
  ready: boolean;
};
const ShellCtx = createContext<Ctx>({ go: () => {}, add: () => {}, openCart: () => {}, ready: false });
export const useShell = () => useContext(ShellCtx);

const routes: Record<string, { label: string; bg: string; fg: string }> = {
  "/": { label: "Ten4Teen", bg: C.ink, fg: C.turmeric },
  "/menu": { label: "Menu", bg: C.turmeric, fg: C.ink },
  "/reserve": { label: "Reserve", bg: C.prawn, fg: C.ink },
  "/gallery": { label: "Gallery", bg: C.leaf, fg: C.coconut },
  "/about": { label: "About", bg: C.lime, fg: C.ink },
  "/find-us": { label: "Find us", bg: C.lagoon, fg: C.ink },
};

/** Sections land just under the sticky menu bar when there is one. */
const offset = () => (document.querySelector<HTMLElement>(".mb")?.offsetHeight ?? 62) - 2;

export function A({ href, onClick, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const { go } = useShell();
  return (
    <Link href={href} {...rest} onClick={(e: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(e);
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      go(href);
    }}>{children}</Link>
  );
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const [nav, setNav] = useState(false);
  const [cart, setCart] = useState(false);
  const [ready, setReady] = useState(false);
  const lenis = useRef<Lenis | null>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const bag = useRef<HTMLButtonElement>(null);
  const live = useRef<HTMLDivElement>(null);
  const busy = useRef(true);
  const pending = useRef<string | null>(null);
  const { cart: lines } = useStore();
  const count = Object.values(lines).reduce((a, b) => a + b, 0);

  // Smooth scrolling, driven by GSAP's clock so pins and scroll stay in step.
  useEffect(() => {
    if (reduced()) return;
    const l = new Lenis({ lerp: 0.11, anchors: false });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
  }, []);

  useEffect(() => {
    const locked = nav || cart;
    document.documentElement.classList.toggle("locked", locked);
    if (locked) lenis.current?.stop(); else lenis.current?.start();
  }, [nav, cart]);

  const dress = useCallback((href: string) => {
    const r = routes[href.split(/[?#]/)[0]] || routes["/"];
    const el = curtain.current!, w = word.current!;
    el.style.background = r.bg; el.style.color = r.fg;
    w.textContent = r.label;
    el.style.visibility = "visible";
    fitWidth(w, window.innerWidth * 0.92);
    return parseFloat(w.style.getPropertyValue("--w"));
  }, []);

  const lift = useCallback((delay = 0) => {
    const el = curtain.current!;
    gsap.timeline({ delay, onComplete: () => { el.style.visibility = "hidden"; busy.current = false; ScrollTrigger.refresh(); } })
      .to(word.current, { yPercent: -115, duration: 0.55, ease: "serve" })
      .to(el, { clipPath: "ellipse(120% 0% at 50% 0%)", duration: 0.8, ease: "serve" }, 0.12)
      .call(() => setReady(true), [], 0.3);
  }, []);

  const jump = useCallback((hash: string) => {
    const el = hash ? document.getElementById(hash) : null;
    const y = el ? el.getBoundingClientRect().top + window.scrollY - offset() : 0;
    if (lenis.current) lenis.current.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
  }, []);

  // First load: the name stretches from narrow to full width, then clears.
  useLayoutEffect(() => {
    let dead = false;
    if (reduced()) { curtain.current!.style.visibility = "hidden"; busy.current = false; setReady(true); return; }
    fontsReady().then(() => {
      if (dead) return;
      const to = dress(window.location.pathname);
      gsap.set(word.current, { autoAlpha: 1 });
      gsap.fromTo(word.current, { "--w": 50, yPercent: 110 }, { "--w": to, yPercent: 0, duration: 0.95, ease: "serve", onComplete: () => { if (dead) return; if (window.location.hash) jump(window.location.hash.slice(1)); lift(0.12); } });
    });
    return () => { dead = true; };
  }, [dress, jump, lift]);

  const go = useCallback((href: string) => {
    const [p, hash = ""] = href.split("#");
    setNav(false); setCart(false);
    if (p === window.location.pathname) {
      const el = hash ? document.getElementById(hash) : null;
      const y = el ? el.getBoundingClientRect().top + window.scrollY - offset() : 0;
      if (lenis.current) { lenis.current.start(); lenis.current.scrollTo(y, { duration: 1.1, force: true }); } else window.scrollTo(0, y);
      return;
    }
    if (busy.current && ready) return;
    if (reduced()) { pending.current = href; router.push(href, { scroll: false }); return; }
    busy.current = true; pending.current = href;
    const to = dress(href);
    gsap.timeline({ onComplete: () => router.push(href, { scroll: false }) })
      .set(word.current, { autoAlpha: 1 })
      .fromTo(curtain.current, { clipPath: "ellipse(120% 0% at 50% 100%)" }, { clipPath: "ellipse(120% 130% at 50% 100%)", duration: 0.75, ease: "serve" })
      .fromTo(word.current, { yPercent: 110, "--w": 50 }, { yPercent: 0, "--w": to, duration: 0.7, ease: "settle" }, 0.25);
  }, [dress, ready, router]);

  // The new page has mounted under the curtain: place the scroll, then lift.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const href = pending.current; pending.current = null;
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      jump(href?.split("#")[1] || "");
      if (href && !reduced()) lift(0.1); else busy.current = false;
    });
    return () => cancelAnimationFrame(id);
  }, [path, jump, lift]);

  // Adding a dish sends its plate to the order button.
  const add = useCallback((id: string, plate: string, from?: HTMLElement | null) => {
    addOne(id);
    if (live.current) live.current.textContent = "Added to your order";
    const b = bag.current;
    if (!b || !from || reduced()) return;
    const s = from.getBoundingClientRect(), e = b.getBoundingClientRect();
    const img = document.createElement("img");
    img.src = `/plates/${plate}.webp`; img.alt = ""; img.className = "fly";
    document.body.appendChild(img);
    gsap.set(img, { x: s.left + s.width / 2 - 45, y: s.top + s.height / 2 - 32 });
    gsap.timeline({ onComplete: () => img.remove() })
      .from(img, { scale: 0.3, duration: 0.18, ease: "back.out(2)" })
      .to(img, { x: e.left + e.width / 2 - 45, duration: 0.6, ease: "power2.inOut" }, 0.12)
      .to(img, { y: e.top + e.height / 2 - 32, scale: 0.25, rotation: 200, duration: 0.6, ease: "back.in(1.3)" }, 0.12)
      .fromTo(b, { scale: 1.14 }, { scale: 1, duration: 0.5, ease: "elastic.out(1,0.45)", clearProps: "transform" }, 0.7);
  }, []);

  useEffect(() => { fontsReady().then(() => ScrollTrigger.refresh()); }, []);

  return (
    <ShellCtx.Provider value={{ go, add, openCart: () => setCart(true), ready }}>
      <a className="skip" href="#main">Skip to content</a>
      <header className="head">
        <A href="/" className="mark" aria-label="Ten4Teen, home"><span>Ten</span><b>4</b><span>Teen</span></A>
        <div className="head-r">
          <A href="/menu" className="pill wide-only" aria-current={path === "/menu" ? "page" : undefined}>Food menu</A>
          <A href="/reserve" className="pill wide-only" aria-current={path === "/reserve" ? "page" : undefined}>Reserve a table</A>
          <button ref={bag} className="pill" onClick={() => setCart(true)}>Your order <b className="count">{count}</b></button>
          <button className="burger" aria-expanded={nav} aria-controls="nav" aria-label={nav ? "Close navigation" : "Open navigation"} onClick={() => setNav((v) => !v)}><i /><i /></button>
        </div>
      </header>
      <NavOverlay open={nav} close={() => setNav(false)} path={path} />
      <CartDrawer open={cart} close={() => setCart(false)} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer key={path} />
      <div ref={curtain} className="curtain" aria-hidden="true"><div><span ref={word}>Ten4Teen</span></div></div>
      <div ref={live} className="sr" role="status" />
      <noscript><style>{`.curtain{display:none!important}`}</style></noscript>
    </ShellCtx.Provider>
  );
}
