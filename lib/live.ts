"use client";
import { useT } from "@/lib/i18n";
import { useEffect, useState } from "react";
import { place } from "./menu";

/** The clock on the wall in Unawatuna. Hours: 10 am to 10 pm daily (Google listing, kept by the business). */
export function useLocalTime() {
  const [t, setT] = useState<{ label: string; open: boolean; night: boolean; line: string } | null>(null);
  const { t: tr } = useT();
  useEffect(() => {
    const tick = () => {
      const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Colombo", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
      const h = +p.find((x) => x.type === "hour")!.value, m = +p.find((x) => x.type === "minute")!.value;
      const open = h >= 10 && h < 22, left = 22 * 60 - (h * 60 + m);
      setT({
        label: `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`, open, night: h >= 18 || h < 6,
        line: open ? (left <= 60 ? tr("Closing in {n} min", { n: left }) : tr("Open until 10 pm")) : h < 10 ? tr("Opens at 10 am") : tr("Opens tomorrow at 10 am"),
      });
    };
    tick(); const id = setInterval(tick, 20000); return () => clearInterval(id);
  }, [tr]);
  return t;
}

export function useWeather() {
  const [w, setW] = useState<{ temp: number; sunset: string } | null>(null);
  useEffect(() => {
    const c = new AbortController();
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.lat}&longitude=${place.lng}&current=temperature_2m&daily=sunset&forecast_days=1&timezone=Asia%2FColombo`, { signal: c.signal })
      .then((r) => r.json()).then((d) => {
        const [h, m] = d.daily.sunset[0].split("T")[1].split(":").map(Number);
        setW({ temp: Math.round(d.current.temperature_2m), sunset: `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} pm` });
      }).catch(() => {});
    return () => c.abort();
  }, []);
  return w;
}

export type Live = { rating: number; count: number; reviews: { name: string; when: string; stars: number; text: string; url: string }[]; photos: { src: string; by: string; url: string }[] };
/** Real reviews and photos from Google, when the site has an API key. Null otherwise. */
let once: Promise<Live | null> | null = null;
export function useGoogle() {
  const [g, setG] = useState<Live | null>(null);
  useEffect(() => { once ??= fetch("/api/google").then((r) => (r.ok ? r.json() : null)).then((d) => (d?.rating ? d : null)).catch(() => null); let on = true; once.then((d) => on && setG(d)); return () => { on = false; }; }, []);
  return g;
}
