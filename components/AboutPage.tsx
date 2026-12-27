"use client";
import { useRef } from "react";
import { A } from "./Shell";
import Stretch from "./Stretch";
import House from "./House";
import Reviews from "./Reviews";
import Photo from "./Photo";
import { MOTION, gsap, useGSAP, SplitText, fontsReady } from "@/lib/motion";
import { chapters } from "@/lib/menu";

export default function AboutPage() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP((_, contextSafe) => {
    const mm = gsap.matchMedia(root);
    let alive = true;
    fontsReady().then(contextSafe!(() => {
      if (!alive) return;
      mm.add(MOTION, () => {
        const split = SplitText.create(".ab-t", { type: "lines", mask: "lines", autoSplit: true, onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 1, stagger: 0.08, ease: "settle", scrollTrigger: { trigger: ".ab-t", start: "top 85%", once: true } }) });
        gsap.fromTo(".ab-i .photo", { scale: 1.3, yPercent: -6 }, { scale: 1.05, yPercent: 6, ease: "none", scrollTrigger: { trigger: ".ab-i", start: "top bottom", end: "bottom top", scrub: true } });
        gsap.from(".bar i", { scaleX: 0, duration: 1.2, stagger: 0.07, ease: "settle", scrollTrigger: { trigger: ".bars", start: "top 80%", once: true } });
        return () => split.revert();
      });
    }));
    return () => { alive = false; mm.revert(); };
  }, { scope: root });
  const max = Math.max(...chapters.map((c) => c.count));
  return (
    <div className="ab" ref={root}>
      <section className="ph"><Stretch as="h1" lines={["Local flavours,", "global tastes"]} hero /></section>
      <section className="ab-g">
        <div className="ab-i"><Photo src="/shop/table" alt="A long timber table upstairs at Ten4teen, looking over the street" sizes="55vw" /></div>
        <div><p className="ab-t">Ten4teen Kitchen & Bar is on Yaddehimulla Road in Unawatuna, a short way from Galle. It’s a family restaurant: people order at the counter, sit upstairs or out front, and stay for the lights. The kitchen cooks rice with three curries and kottu next to tacos, ceviche, pizza and burgers, so a table of people can each order what they came for.</p>
          <A href="/find-us" className="btn">Find us</A></div>
      </section>
      <section className="wrap bars">
        <h2>How 265 dishes split up</h2>
        <ul>{chapters.map((c, i) => <li key={c.slug}><A href={`/menu#${c.slug}`} className="bar"><span>{c.title}</span><i style={{ width: `${(c.count / max) * 100}%`, background: ["#a80307", "#1d5b38", "#ffb52e", "#7fa98a", "#b0a998"][i % 5] }} /><b>{c.count}</b></A></li>)}</ul>
      </section>
      <House />
      <Reviews />
    </div>
  );
}
