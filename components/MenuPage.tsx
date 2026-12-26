"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useShell } from "./Shell";
import Stretch from "./Stretch";
import { MOTION, ScrollTrigger, gsap, useGSAP } from "@/lib/motion";
import { chapters, rs, type Dish } from "@/lib/menu";
import { toggleFav, useStore } from "@/lib/store";

function Row({ d, plate }: { d: Dish; plate: string }) {
  const { add } = useShell();
  const { favs, cart } = useStore();
  const fav = favs.includes(d.id), q = cart[d.id] || 0;
  return (
    <li className="dish">
      <button className="heart" aria-pressed={fav} aria-label={`Save ${d.name}`} onClick={(e) => { toggleFav(d.id); gsap.fromTo(e.currentTarget.firstElementChild, { scale: 0.5 }, { scale: 1, duration: 0.6, ease: "elastic.out(1.2,0.4)" }); }}>
        <svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" /></svg>
      </button>
      <div className="dish-n"><h4>{d.name}</h4>{d.desc ? <p>{d.desc}</p> : null}</div>
      <b>{rs(d.price)}</b>
      <button className="plus" data-q={q || undefined} aria-label={`Add ${d.name} to your order${q ? `, ${q} added` : ""}`} onClick={(e) => add(d.id, plate, e.currentTarget)}>{q || "+"}</button>
    </li>
  );
}

export default function MenuPage() {
  const root = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [saved, setSaved] = useState(false);
  const [at, setAt] = useState(chapters[0].slug);
  const { favs } = useStore();
  const { go } = useShell();
  const term = q.trim().toLowerCase();
  const filtering = !!term || saved;

  const found = useMemo(() => {
    if (!filtering) return [];
    const words = term.split(/\s+/).filter(Boolean);
    return chapters.flatMap((c) => c.sections.flatMap((s) => s.items
      .filter((d) => (!saved || favs.includes(d.id)) && words.every((w) => (d.name + " " + s.name + " " + d.desc).toLowerCase().includes(w)))
      .map((d) => ({ d, plate: c.plate }))));
  }, [filtering, term, saved, favs]);

  useGSAP(() => {
    if (filtering) return;
    const mm = gsap.matchMedia(root);
    gsap.utils.toArray<HTMLElement>(".mc").forEach((el) =>
      ScrollTrigger.create({ trigger: el, start: "top 45%", end: "bottom 45%", onToggle: (s) => s.isActive && setAt(el.id), onLeaveBack: () => el.id === chapters[0].slug && setAt(el.id) }));
    mm.add(MOTION, () => {
      gsap.utils.toArray<HTMLElement>(".mc").forEach((el) => {
        gsap.fromTo(el.querySelector(".mc-p"), { rotation: -80, yPercent: 6 }, { rotation: 24, yPercent: -10, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top -60%", scrub: 0.8 } });
      });
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [filtering], revertOnUpdate: true });

  useEffect(() => { ScrollTrigger.refresh(); }, [found.length, filtering]);

  // Keep the active chapter in view in the rail.
  useEffect(() => {
    const rail = root.current?.querySelector<HTMLElement>(".mb-c"), el = rail?.querySelector<HTMLElement>("[aria-current]");
    if (rail && el) rail.scrollTo({ left: el.offsetLeft - rail.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [at]);

  const top = () => { const y = root.current!.querySelector<HTMLElement>(".mbody")!.offsetTop - 130; if (window.scrollY > y) window.scrollTo(0, y); };

  return (
    <div ref={root} className="menu">
      <section className="ph">
        <Stretch as="h1" lines={["The menu"]} hero />
        <p>265 dishes. Prices are the Uber Eats prices from 26 December 2026 and may differ at the restaurant. Ask the kitchen about allergens before you order.</p>
      </section>
      <div className="mb">
        <div className="mb-s">
          <label className="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
            <span className="sr">Search dishes</span>
            <input type="search" value={q} placeholder="Search dishes" onChange={(e) => { setQ(e.target.value); top(); }} />
          </label>
          <button className="btn line sm" aria-pressed={saved} onClick={() => { setSaved((s) => !s); top(); }}>Saved {favs.length || ""}</button>
        </div>
        <nav className="mb-c" aria-label="Menu chapters" data-lenis-prevent-touch>
          {chapters.map((c) => <button key={c.slug} aria-current={(!filtering && at === c.slug) || undefined} onClick={() => { setQ(""); setSaved(false); requestAnimationFrame(() => go(`/menu#${c.slug}`)); }}>{c.short}</button>)}
        </nav>
      </div>
      <div className="mbody">
        {filtering ? (
          <section className="found">
            <h2 aria-live="polite">{found.length ? `${found.length} ${found.length === 1 ? "dish" : "dishes"}` : saved && !favs.length ? "No saved dishes yet" : "No dish matches that"}</h2>
            {found.length ? <ul className="two">{found.map(({ d, plate }) => <Row key={d.id} d={d} plate={plate} />)}</ul>
              : <p>{saved && !favs.length ? "Tap the heart next to a dish and it will wait for you here." : "Try one ingredient, such as “chicken”, “prawn” or “mango”."}</p>}
          </section>
        ) : chapters.map((c) => (
          <section key={c.slug} id={c.slug} className="mc" style={{ background: c.bg, color: c.fg }}>
            <div className="mc-h">
              <Stretch lines={[c.title]} max={13} />
              <p>{c.blurb}</p>
              <img className="mc-p" src={`/plates/${c.plate}.webp`} alt="" loading="lazy" />
            </div>
            <div className="mc-b">
              {c.sections.map((s) => (
                <div className="ms" key={s.name}><h3>{s.name}</h3><ul className="two">{s.items.map((d) => <Row key={d.id} d={d} plate={c.plate} />)}</ul></div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
