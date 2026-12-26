"use client";
import { useRef, useState } from "react";
import { MOTION, gsap, reduced, useGSAP } from "@/lib/motion";
import { place } from "@/lib/menu";
import { useGoogle } from "@/lib/live";
import Stretch from "./Stretch";

const svc: [string, string][] = [
  ["Eat in", "Tables downstairs, upstairs and outside. Order at the counter."],
  ["All day", "Breakfast, brunch, lunch, dinner and dessert, 10 am to 10 pm."],
  ["The bar", "Drinks with your food, and a DJ some evenings."],
  ["With kids", "Kids’ menu, high chairs and a changing table."],
  ["Takeaway and delivery", "Call to collect, or order on Uber Eats."],
  ["Easy to use", "Wheelchair-accessible seating and free Wi-Fi."],
];
const lamps = [["dome", 120], ["cane", 210], ["dome", 80], ["cane", 150], ["dome", 230], ["cane", 100]] as const;

/** What the place offers, under the lamps that hang in its front room: black domes and woven cane. */
export default function House() {
  const root = useRef<HTMLElement>(null);
  const [look, setLook] = useState(false);
  const g = useGoogle();
  useGSAP(() => {
    const mm = gsap.matchMedia(root);
    mm.add(MOTION, () => {
      const ls = gsap.utils.toArray<SVGGElement>(".lamp");
      ls.forEach((l, i) => {
        gsap.set(l, { transformOrigin: "50% 0%" });
        gsap.fromTo(l, { rotation: i % 2 ? 16 : -16 }, { rotation: 0, duration: 4.5, ease: "elastic.out(1.1,0.18)", scrollTrigger: { trigger: root.current, start: "top 65%", once: true } });
      });
      gsap.from(".lamp .glow", { opacity: 0, duration: 0.12, stagger: 0.16, repeat: 2, yoyo: false, scrollTrigger: { trigger: root.current, start: "top 55%", once: true } });
      gsap.utils.toArray<HTMLElement>(".svc li").forEach((li) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: li, start: "top 88%", once: true } });
        tl.from(li.querySelector("i"), { scaleX: 0, duration: 0.9, ease: "settle" }).from(li.querySelectorAll("h3,p"), { yPercent: 70, autoAlpha: 0, duration: 0.8, stagger: 0.08, ease: "settle" }, 0.1);
      });
    });
    return () => mm.revert();
  }, { scope: root });
  const nudge = (e: React.PointerEvent) => { if (!reduced()) gsap.fromTo(e.currentTarget, { rotation: e.movementX > 0 ? -9 : 9 }, { rotation: 0, duration: 3.4, ease: "elastic.out(1.2,0.16)", overwrite: true }); };
  return (
    <section className="house" ref={root}>
      <div className="lamps" aria-hidden="true">
        {lamps.map(([k, len], i) => (
          <svg key={i} className={`lamp ${k}`} viewBox={`0 0 160 ${len + 170}`} style={{ height: len + 170 }} onPointerEnter={nudge}>
            <path d={`M80 0V${len}`} stroke="currentColor" strokeWidth="1.6" />
            <ellipse className="glow" cx="80" cy={len + 92} rx="78" ry="74" />
            {k === "dome" ? <><path d={`M72 ${len - 8}h16v14H72z`} fill="currentColor" /><path d={`M18 ${len + 58}C20 ${len + 22} 46 ${len + 4} 80 ${len + 4}s60 18 62 54z`} fill="currentColor" /><path className="lit" d={`M22 ${len + 58}h116c-14 12-102 12-116 0z`} /></>
              : <><path className="cane" d={`M66 ${len}h28c4 30 32 46 32 84 0 20-20 30-46 30s-46-10-46-30c0-38 28-54 32-84z`} /><g className="weave">{Array.from({ length: 9 }, (_, j) => <path key={j} d={`M${66 - j * 3.6} ${len + 8 + j * 12}q${14 + j * 3.6} 7 ${28 + j * 7.2} 0`} />)}{Array.from({ length: 7 }, (_, j) => <path key={"v" + j} d={`M${70 + j * 3.4} ${len}C${70 + j * 3.4} ${len + 40} ${38 + j * 14} ${len + 50} ${40 + j * 13.4} ${len + 104}`} />)}</g></>}
          </svg>
        ))}
      </div>
      <div className="wrap">
        <Stretch lines={["A family place,", "lights on till ten"]} className="house-t" />
        <ul className="svc">{svc.map(([h, p]) => <li key={h}><i /><h3>{h}</h3><p>{p}</p></li>)}</ul>
        <div className="front">
          {g?.photos.length ? (
            <div className="gphotos">{g.photos.slice(0, 6).map((p) => <a key={p.src} href={p.url} target="_blank" rel="noopener"><img src={p.src} alt="Ten4teen, photographed by a guest" loading="lazy" /><span>{p.by}, Google Maps</span></a>)}</div>
          ) : (
            <div className="street">
              {look ? <iframe title="Street View outside Ten4teen" src={`https://www.google.com/maps?q=&layer=c&cbll=${place.lat},${place.lng}&cbp=11,300,0,0,-6&output=svembed`} loading="lazy" allowFullScreen />
                : <button onClick={() => setLook(true)}><span className="street-t">Stand on the street outside</span><span className="btn">Open Street View</span></button>}
            </div>
          )}
          <p>54A Yaddehimulla Road, a short walk from the beach. <a href={place.maps} target="_blank" rel="noopener">See guests’ photos of the place on Google Maps</a>.</p>
        </div>
      </div>
    </section>
  );
}
