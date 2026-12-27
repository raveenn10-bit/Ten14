"use client";
import { useT } from "@/lib/i18n";
import { useEffect, useMemo, useRef, useState } from "react";
import { useShell } from "./Shell";
import Title from "./Title";
import Photo from "./Photo";
import { ScrollTrigger, gsap, useGSAP } from "@/lib/motion";
import { chapters, type Dish } from "@/lib/menu";
import { toggleFav, useStore } from "@/lib/store";

function Row({ d, plate }: { d: Dish; plate: string }) {
  const { add } = useShell();
  const { favs, cart } = useStore();
  const { t, rs } = useT();
  const fav = favs.includes(d.id), q = cart[d.id] || 0;
  return (
    <li className="dish">
      <button className="heart" aria-pressed={fav} aria-label={t("Save {x}", { x: t(d.name) })} onClick={(e) => { toggleFav(d.id); gsap.fromTo(e.currentTarget.firstElementChild, { scale: 0.5 }, { scale: 1, duration: 0.6, ease: "elastic.out(1.2,0.4)" }); }}>
        <svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" /></svg>
      </button>
      <div className="dish-n"><h4>{t(d.name)}</h4>{t(d.name) === d.name ? null : <p className="en" lang="en">{d.name}</p>}{d.desc ? <p>{t(d.desc)}</p> : null}</div>
      <b>{rs(d.price)}</b>
      <button className="plus" data-q={q || undefined} aria-label={q ? t("Add {x} to your order, {n} added", { x: t(d.name), n: q }) : t("Add {x} to your order", { x: t(d.name) })} onClick={(e) => add(d.id, plate, e.currentTarget)}>{q || "+"}</button>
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
  const { t } = useT();
  const term = q.trim().toLowerCase();
  const filtering = !!term || saved;

  const found = useMemo(() => {
    if (!filtering) return [];
    // Russian endings change with the case (курица, с курицей), so the last vowel is left out of the match.
    const words = term.split(/\s+/).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/[аеёиоуыюяй]$/, "") : w));
    return chapters.flatMap((c) => c.sections.flatMap((s) => s.items
      .filter((d) => (!saved || favs.includes(d.id)) && words.every((w) => [d.name, s.name, d.desc, t(d.name), t(s.name), t(d.desc)].join(" ").toLowerCase().includes(w)))
      .map((d) => ({ d, plate: c.plate }))));
  }, [filtering, term, saved, favs, t]);

  useGSAP(() => {
    if (filtering) return;
    gsap.utils.toArray<HTMLElement>(".mc").forEach((el) =>
      ScrollTrigger.create({ trigger: el, start: "top 45%", end: "bottom 45%", onToggle: (s) => s.isActive && setAt(el.id), onLeaveBack: () => el.id === chapters[0].slug && setAt(el.id) }));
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
        <Title as="h1">{t("The menu")}</Title>
        <p>{t("265 dishes. Prices are the Uber Eats prices from 26 December 2026 and may differ at the restaurant. Ask the kitchen about allergens before you order.")}</p>
      </section>
      <div className="mb">
        <div className="mb-s">
          <label className="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
            <span className="sr">{t("Search dishes")}</span>
            <input type="search" value={q} placeholder={t("Search dishes")} onChange={(e) => { setQ(e.target.value); top(); }} />
          </label>
          <button className="btn line sm" aria-pressed={saved} onClick={() => { setSaved((s) => !s); top(); }}>{t("Saved")} {favs.length || ""}</button>
        </div>
        <nav className="mb-c" aria-label={t("Menu chapters")} data-lenis-prevent-touch>
          {chapters.map((c) => <button key={c.slug} aria-current={(!filtering && at === c.slug) || undefined} onClick={() => { setQ(""); setSaved(false); requestAnimationFrame(() => go(`/menu#${c.slug}`)); }}>{t(c.short)}</button>)}
        </nav>
      </div>
      <div className="mbody">
        {filtering ? (
          <section className="found">
            <h2 aria-live="polite">{found.length ? t("{n} dish|{n} dishes", { n: found.length }) : saved && !favs.length ? t("No saved dishes yet") : t("No dish matches that")}</h2>
            {found.length ? <ul className="two">{found.map(({ d, plate }) => <Row key={d.id} d={d} plate={plate} />)}</ul>
              : <p>{saved && !favs.length ? t("Tap the heart next to a dish and it will wait for you here.") : t("Try one ingredient, such as “chicken”, “prawn” or “mango”.")}</p>}
          </section>
        ) : chapters.map((c) => (
          <section key={c.slug} id={c.slug} className="mc">
            <div className="mc-h">
              <div><h2>{t(c.title)}</h2><p>{t(c.blurb)}</p></div>
              <div className="mc-i"><Photo src={c.photo} sizes="(max-width:899px) 100vw, 40vw" /></div>
            </div>
            <div className="mc-b">
              {c.sections.map((s) => (
                <div className="ms" key={s.name}><h3>{t(s.name)}</h3><ul className="two">{s.items.map((d) => <Row key={d.id} d={d} plate={c.plate} />)}</ul></div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
