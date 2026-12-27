"use client";
import { base, loc, useT } from "@/lib/i18n";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type AnchorHTMLAttributes, type MouseEvent } from "react";
import { ScrollTrigger, fitLine, fontsReady, gsap, reduced } from "@/lib/motion";
import { C } from "@/lib/menu";
import { addOne, useStore } from "@/lib/store";
import { useLocalTime } from "@/lib/live";
import NavOverlay from "./NavOverlay";
import CartDrawer from "./CartDrawer";
import Footer from "./Footer";
import TabBar from "./TabBar";
import WhatsApp from "./WhatsApp";
import LangMenu from "./LangMenu";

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
  "/": { label: "Ten4teen", bg: C.red, fg: C.cream },
};

/** Sections land just under the sticky menu bar when there is one. */
const offset = () => (document.querySelector<HTMLElement>(".mb")?.offsetHeight ?? 62) - 2;

export function A({ href, onClick, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const { go } = useShell();
  const { lang } = useT();
  return (
    <Link href={loc(lang, href)} {...rest} onClick={(e: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(e);
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      go(href);
    }}>{children}</Link>
  );
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { t, lang } = useT();
  const path = base(usePathname());
  const [nav, setNav] = useState(false);
  const [cart, setCart] = useState(false);
  const [ready, setReady] = useState(false);
  const lenis = useRef<Lenis | null>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const bag = useRef<HTMLButtonElement>(null);
  const live = useRef<HTMLDivElement>(null);
  const [first0] = useState(path === "/");
  const busy = useRef(true);
  const pending = useRef<string | null>(null);
  const { cart: lines } = useStore();
  const time = useLocalTime();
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
    w.replaceChildren(...[...r.label].map((ch) => { const c = document.createElement("span"); c.className = "c"; c.textContent = ch === " " ? "\u00a0" : ch; return c; }));
    el.style.visibility = "visible";
    gsap.set(w.children, { "--g": 420 });
    fitLine(w, window.innerWidth * 0.86, window.innerHeight * 0.6);
    return [...w.children];
  }, []);

  const lift = useCallback((delay = 0) => {
    const el = curtain.current!;
    gsap.timeline({ delay, onComplete: () => { el.style.visibility = "hidden"; busy.current = false; ScrollTrigger.refresh(); } })
      .to([...word.current!.children], { yPercent: -125, "--g": 100, duration: 0.5, stagger: 0.025, ease: "power3.in" })
      .to(el, { clipPath: "ellipse(120% 0% at 50% 0%)", duration: 0.8, ease: "serve" }, 0.3)
      .call(() => setReady(true), [], 0.45);
  }, []);

  const jump = useCallback((hash: string) => {
    const el = hash ? document.getElementById(hash) : null;
    const y = el ? el.getBoundingClientRect().top + window.scrollY - offset() : 0;
    // The new page can be longer than the last one, so Lenis must measure it first or it stops short.
    if (lenis.current) { lenis.current.resize(); lenis.current.scrollTo(y, { immediate: true, force: true }); } else window.scrollTo(0, y);
  }, []);

  // First load of the home page: the name stretches from narrow to full width, then clears for the hero. Other pages open at once.
  useLayoutEffect(() => {
    let dead = false;
    if (reduced() || base(window.location.pathname) !== "/") {
      curtain.current!.style.visibility = "hidden"; busy.current = false; setReady(true);
      if (window.location.hash) fontsReady().then(() => { if (!dead) requestAnimationFrame(() => jump(window.location.hash.slice(1))); });
      return () => { dead = true; };
    }
    fontsReady().then(() => {
      if (dead) return;
      const cs = dress(window.location.pathname);
      gsap.set(word.current, { autoAlpha: 1 });
      gsap.fromTo(cs, { "--g": 100, yPercent: 125, rotation: 10 }, { "--g": 520, yPercent: 0, rotation: 0, duration: 0.95, stagger: 0.05, ease: "settle", onComplete: () => { if (dead) return; if (window.location.hash) jump(window.location.hash.slice(1)); lift(0.12); } });
    });
    return () => { dead = true; };
  }, [dress, jump, lift]);

  const go = useCallback((to: string) => {
    const href = loc(lang, to);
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
    gsap.to("#main,.foot", { opacity: 0, duration: 0.16, ease: "power1.in", onComplete: () => router.push(href, { scroll: false }) });
  }, [ready, router, lang]);

  // The new page has mounted while faded out: place the scroll, then show it.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const href = pending.current; pending.current = null;
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      jump(href?.split("#")[1] || "");
      busy.current = false;
      gsap.fromTo("#main,.foot", { opacity: href && !reduced() ? 0 : 1 }, { opacity: 1, duration: href && !reduced() ? 0.3 : 0, ease: "power1.out", clearProps: "opacity", overwrite: true });
    });
    return () => cancelAnimationFrame(id);
  }, [path, jump]);

  // Adding a dish sends its plate to the order button.
  const add = useCallback((id: string, plate: string, from?: HTMLElement | null) => {
    addOne(id);
    if (live.current) live.current.textContent = t("Added to your order");
    const b = [bag.current, document.querySelector<HTMLButtonElement>(".tabs .bag")].find((x) => x?.offsetParent);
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
  }, [t]);

  useEffect(() => { fontsReady().then(() => ScrollTrigger.refresh()); }, []);

  return (
    <ShellCtx.Provider value={{ go, add, openCart: () => setCart(true), ready }}>
      <a className="skip" href="#main">{t("Skip to content")}</a>
      <header className="head">
        <A href="/" className="mark" aria-label={t("Ten4teen, home")}><img src="/logo-badge.webp" alt="" width="120" height="120" /></A>
        <nav className="head-n" aria-label={t("Pages")}>
          {[["/menu", "Food menu"], ["/gallery", "Gallery"], ["/about", "About"], ["/find-us", "Find us"]].map(([h, l]) => <A key={h} href={h} aria-current={path === h ? "page" : undefined}>{t(l)}</A>)}
        </nav>
        <div className="head-r">
          {time ? <span className="now" data-open={time.open || undefined}>{time.line}</span> : null}
          <button ref={bag} className="pill order" onClick={() => setCart(true)}>{t("Your order")} <b className="count">{count}</b></button>
          <A href="/reserve" className="pill hot">{t("Reserve a table")}</A>
          <LangMenu />
          <button className="burger" aria-expanded={nav} aria-controls="nav" aria-label={nav ? t("Close navigation") : t("Open navigation")} onClick={() => setNav((v) => !v)}><i /><i /></button>
        </div>
      </header>
      <TabBar path={path} count={count} openCart={() => { setNav(false); setCart(true); }} />
      <WhatsApp />
      <NavOverlay open={nav} close={() => setNav(false)} path={path} />
      <CartDrawer open={cart} close={() => setCart(false)} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer key={path} />
      <div ref={curtain} className="curtain" aria-hidden="true" suppressHydrationWarning style={first0 ? undefined : { visibility: "hidden" }}><img src="/logo-badge.webp" alt="" className="cur-l" /><div><span ref={word}>Ten4teen</span></div></div>
      <div ref={live} className="sr" role="status" />
      <noscript><style>{`.curtain{display:none!important}`}</style></noscript>
    </ShellCtx.Provider>
  );
}
