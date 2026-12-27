"use client";
import { useT } from "@/lib/i18n";
import { useEffect, useRef, useState } from "react";
import Title from "./Title";
import { gsap, reduced } from "@/lib/motion";
import { place } from "@/lib/menu";

const times = Array.from({ length: 23 }, (_, i) => 10 * 60 + i * 30);
/** For the line that is read out or sent to the restaurant, which is always English. */
const clockEn = (m: number) => `${((m / 60 + 11) | 0) % 12 + 1}:${String(m % 60).padStart(2, "0")} ${m < 720 ? "am" : "pm"}`;
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export default function ReservePage() {
  const { t, lang, clock } = useT();
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("");
  const [min, setMin] = useState("");
  const [time, setTime] = useState(19 * 60);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const slip = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLOutputElement>(null);
  useEffect(() => { const d = iso(new Date()); setMin(d); setDate(d); }, []);
  useEffect(() => {
    if (!done || !slip.current) return;
    if (!reduced()) gsap.fromTo(slip.current, { clipPath: "inset(0 0 100% 0)", y: -30 }, { clipPath: "inset(0 0 0% 0)", y: 0, duration: 1.1, ease: "steps(14)" });
    slip.current.focus({ preventScroll: true });
    slip.current.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" });
  }, [done]);
  const day = (l: string) => (date ? new Date(date + "T12:00").toLocaleDateString(l, { weekday: "long", day: "numeric", month: "long" }) : "");
  const nice = day(lang === "en" ? "en-GB" : lang), people = t("{n} person|{n} people", { n: guests });
  const step = (n: number) => {
    setGuests((g) => Math.min(20, Math.max(1, g + n))); setDone(false);
    if (!reduced()) gsap.fromTo(num.current, { yPercent: n > 0 ? 70 : -70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: "settle" });
  };
  const text = `Table at Ten4teen for ${guests} ${guests === 1 ? "person" : "people"}, ${day("en-GB")}, ${clockEn(time)}. Name: ${name.trim()}.${note.trim() ? " Note: " + note.trim() : ""}`;

  return (
    <div className="res">
      <section className="ph"><Title as="h1">{t("Your table")}</Title><p>{t("Fill this in, then call to confirm. The site doesn’t send bookings yet, so your table is held once the restaurant says yes.")}</p></section>
      <div className="res-g">
        <form noValidate onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) { setErr(t("Add the name the table should be under.")); document.getElementById("r-name")?.focus(); return; }
          if (!date || date < min) { setErr(t("Pick today or a later date.")); document.getElementById("r-date")?.focus(); return; }
          setErr(""); setCopied(false); setDone(true);
        }}>
          <fieldset className="guests"><legend>{t("How many of you?")}</legend>
            <div><button type="button" onClick={() => step(-1)} aria-label={t("One fewer")}>−</button><output ref={num} aria-live="polite">{guests}</output><button type="button" onClick={() => step(1)} aria-label={t("One more")}>+</button></div>
          </fieldset>
          <div className="pair">
            <label>{t("Date")}<input id="r-date" type="date" value={date} min={min} onChange={(e) => { setDate(e.target.value); setDone(false); }} /></label>
            <label>{t("Time")}<select value={time} onChange={(e) => { setTime(+e.target.value); setDone(false); }}>{times.map((m) => <option key={m} value={m}>{clock(m)}</option>)}</select></label>
          </div>
          <label>{t("Name")}<input id="r-name" value={name} autoComplete="name" maxLength={60} aria-describedby="r-err" onChange={(e) => { setName(e.target.value); setErr(""); setDone(false); }} /></label>
          <label>{t("Anything the kitchen should know? (optional)")}<textarea rows={3} maxLength={240} value={note} onChange={(e) => { setNote(e.target.value); setDone(false); }} /></label>
          <p id="r-err" className="err" role="alert">{err}</p>
          <button className="btn">{t("Write my booking slip")}</button>
        </form>
        <div className="slip-w">
          {done ? (
            <div className="slip" ref={slip} tabIndex={-1}>
              <h2>{t("Booking slip")}</h2>
              <dl><div><dt>{t("Table for")}</dt><dd>{people}</dd></div><div><dt>{t("Day")}</dt><dd>{nice}</dd></div><div><dt>{t("Time")}</dt><dd>{clock(time)}</dd></div><div><dt>{t("Name")}</dt><dd>{name.trim()}</dd></div>{note.trim() ? <div><dt>{t("Note")}</dt><dd>{note.trim()}</dd></div> : null}</dl>
              <p><strong>{t("Not booked yet.")}</strong> {t("Call and read this out to confirm.")}</p>
              {lang === "en" ? null : <p className="slip-e">{t("In English, for the call:")}<span lang="en">{text}</span></p>}
              <a className="btn" href={place.tel}>{t("Call {x}", { x: place.phone })}</a>
              <button className="btn line" onClick={async () => { try { await navigator.clipboard.writeText(text); setCopied(true); } catch { setCopied(false); } }}>{copied ? t("Copied") : t("Copy details")}</button>
            </div>
          ) : <img src="/shop/table.webp" alt={t("A long timber table upstairs at Ten4teen, looking over the street")} className="res-p" width="1775" height="1325" />}
        </div>
      </div>
    </div>
  );
}
