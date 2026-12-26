"use client";
import { useRef, useState } from "react";
import Photo from "./Photo";
import Stretch from "./Stretch";
import { MOTION, gsap, useGSAP } from "@/lib/motion";
import { place } from "@/lib/menu";

const starts = [
  { id: "fort", label: "Galle Fort", at: "6.0269,80.2170" }, { id: "rail", label: "Galle station", at: "Galle Railway Station, Sri Lanka" },
  { id: "mirissa", label: "Mirissa", at: "Mirissa Beach, Sri Lanka" }, { id: "air", label: "Colombo airport", at: "Bandaranaike International Airport, Sri Lanka" },
];
const modes = [["d", "Car or tuk-tuk", "driving"], ["w", "Walk", "walking"], ["r", "Bus or train", "transit"]] as const;
const km = (a: number, b: number) => {
  const r = Math.PI / 180, x = Math.sin(((place.lat - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(place.lat * r) * Math.sin(((place.lng - b) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
};

export default function Directions({ top = false }: { top?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [from, setFrom] = useState<{ id: string; at: string } | null>(null);
  const [mode, setMode] = useState(0);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  useGSAP(() => {
    const mm = gsap.matchMedia(root);
    mm.add(MOTION, () => {
      gsap.fromTo(".way-bg", { scale: 1.25, yPercent: -7 }, { scale: 1.05, yPercent: 7, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      if (!top) gsap.from(".way-p", { y: 120, duration: 1.2, ease: "settle", scrollTrigger: { trigger: ".way-p", start: "top 95%", once: true } });
    });
    return () => mm.revert();
  }, { scope: root });
  const locate = () => {
    if (!navigator.geolocation) { setMsg("This browser can’t share a location. Pick a starting point, or open Google Maps."); return; }
    setBusy(true); setMsg("");
    navigator.geolocation.getCurrentPosition((p) => {
      const { latitude: a, longitude: b } = p.coords, d = km(a, b);
      setBusy(false); setFrom({ id: "me", at: `${a.toFixed(5)},${b.toFixed(5)}` });
      setMsg(d < 0.15 ? "You’re practically at the door." : `You’re about ${d < 1 ? Math.round(d * 100) * 10 + " m" : d.toFixed(d < 10 ? 1 : 0) + " km"} away in a straight line. The map shows the road.`);
    }, (e) => { setBusy(false); setMsg(e.code === 1 ? "Location is blocked for this site. Allow it in your browser settings, or pick a starting point." : "We couldn’t find your location. Try again, or pick a starting point."); }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  };
  const dest = `${place.lat},${place.lng}`;
  const map = from ? `https://www.google.com/maps?saddr=${encodeURIComponent(from.at)}&daddr=${dest}&dirflg=${modes[mode][0]}&output=embed` : `https://www.google.com/maps?q=Ten4teen+Restaurant+Unawatuna&z=16&output=embed`;
  const nav = `https://www.google.com/maps/dir/?api=1&destination=Ten4teen+Restaurant+Unawatuna&destination_place_id=${place.placeId}&travelmode=${modes[mode][2]}${from && from.id !== "me" ? `&origin=${encodeURIComponent(from.at)}` : ""}`;
  return (
    <section className="way" ref={root}>
      <div className="way-bg"><Photo src="/place/beach-aerial" /></div>
      <Stretch as={top ? "h1" : "h2"} hero={top} lines={["Find us by", "the beach"]} className="way-t" />
      <div className="way-p">
        <div className="way-f">
          <h3>Where are you coming from?</h3>
          <button className="btn me" onClick={locate} disabled={busy}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" /></svg>{busy ? "Finding you…" : "Use where I am now"}</button>
          <div className="chips">{starts.map((s) => <button key={s.id} aria-pressed={from?.id === s.id} onClick={() => { setFrom({ id: s.id, at: s.at }); setMsg(""); }}>{s.label}</button>)}</div>
          <div className="chips seg" role="group" aria-label="How you’re travelling">{modes.map((m, i) => <button key={m[0]} aria-pressed={i === mode} onClick={() => setMode(i)}>{m[1]}</button>)}</div>
          <p className="way-m" role="status">{msg}</p>
          <a className="btn go" href={nav} target="_blank" rel="noopener">Start in Google Maps</a>
          <dl><div><dt>Address</dt><dd>{place.address}</dd></div><div><dt>Hours</dt><dd>Daily, 10 am to 10 pm</dd></div><div><dt>Phone</dt><dd><a href={place.tel}>{place.phone}</a></dd></div></dl>
        </div>
        <div className="map"><iframe key={map} title={from ? "Route to Ten4teen" : "Map of Ten4teen, Unawatuna"} src={map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
      </div>
    </section>
  );
}
