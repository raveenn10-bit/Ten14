"use client";
import { useT } from "@/lib/i18n";
import { useRef, useState } from "react";
import Title from "./Title";
import { useReveal } from "@/lib/reveal";
import { useLocalTime } from "@/lib/live";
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
  const { t, lang, num } = useT();
  const time = useLocalTime();
  useReveal(root);
  const locate = () => {
    if (!navigator.geolocation) { setMsg(t("This browser can’t share a location. Pick a starting point, or open Google Maps.")); return; }
    setBusy(true); setMsg("");
    navigator.geolocation.getCurrentPosition((p) => {
      const { latitude: a, longitude: b } = p.coords, d = km(a, b);
      setBusy(false); setFrom({ id: "me", at: `${a.toFixed(5)},${b.toFixed(5)}` });
      setMsg(d < 0.15 ? t("You’re practically at the door.") : t("You’re about {x} away in a straight line. The map shows the road.", { x: d < 1 ? `${Math.round(d * 100) * 10} ${t("m")}` : `${num(d, d < 10 ? 1 : 0)} ${t("km")}` }));
    }, (e) => { setBusy(false); setMsg(e.code === 1 ? t("Location is blocked for this site. Allow it in your browser settings, or pick a starting point.") : t("We couldn’t find your location. Try again, or pick a starting point.")); }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  };
  const dest = `${place.lat},${place.lng}`;
  const map = from ? `https://www.google.com/maps?saddr=${encodeURIComponent(from.at)}&daddr=${dest}&dirflg=${modes[mode][0]}&output=embed&hl=${lang}` : `https://www.google.com/maps?q=Ten4teen+Restaurant+Unawatuna&z=16&output=embed&hl=${lang}`;
  const nav = `https://www.google.com/maps/dir/?api=1&destination=Ten4teen+Restaurant+Unawatuna&destination_place_id=${place.placeId}&travelmode=${modes[mode][2]}${from && from.id !== "me" ? `&origin=${encodeURIComponent(from.at)}` : ""}`;
  return (
    <section className={`way ${top ? "top" : ""}`} ref={root}>
      <div className="way-h">
        <Title as={top ? "h1" : "h2"}>{t("Find us by the beach")}</Title>
        <dl data-r="up"><div><dt>{t("Address")}</dt><dd>{place.address}</dd></div><div><dt>{t("Hours")}</dt><dd>{t("Daily, 10 am to 10 pm")}{time ? <span data-open={time.open || undefined}>{time.line}</span> : null}</dd></div><div><dt>{t("Phone")}</dt><dd><a href={place.tel}>{place.phone}</a></dd></div></dl>
      </div>
      <div className="way-p" data-r="up">
        <div className="way-f">
          <h3>{t("Where are you coming from?")}</h3>
          <button className="btn me" onClick={locate} disabled={busy}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" /></svg>{busy ? t("Finding you…") : t("Use where I am now")}</button>
          <div className="chips">{starts.map((s) => <button key={s.id} aria-pressed={from?.id === s.id} onClick={() => { setFrom({ id: s.id, at: s.at }); setMsg(""); }}>{t(s.label)}</button>)}</div>
          <div className="chips seg" role="group" aria-label={t("How you’re travelling")}>{modes.map((m, i) => <button key={m[0]} aria-pressed={i === mode} onClick={() => setMode(i)}>{t(m[1])}</button>)}</div>
          <p className="way-m" role="status">{msg}</p>
          <a className="btn go" href={nav} target="_blank" rel="noopener">{t("Start in Google Maps")}</a>
        </div>
        <div className="map"><iframe key={map} title={from ? t("Route to Ten4teen") : t("Map of Ten4teen, Unawatuna")} src={map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
      </div>
    </section>
  );
}
