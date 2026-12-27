"use client";
import { createContext, useContext, useMemo } from "react";

export type Lang = "en" | "de" | "ru";
export const langs: { id: Lang; name: string; short: string }[] = [{ id: "en", name: "English", short: "EN" }, { id: "de", name: "Deutsch", short: "DE" }, { id: "ru", name: "Русский", short: "RU" }];
export type Dict = Record<string, string>;

/** "/de/menu" -> "/menu". English lives at the root. */
export const base = (path: string) => path.replace(/^\/(de|ru)(?=\/|$)/, "") || "/";
/** "/menu" -> "/de/menu". Safe to call on a path that already has its language. */
export const loc = (lang: Lang, href: string) => {
  if (!href.startsWith("/") || lang === "en") return href;
  const h = base(href);
  return `/${lang}${h === "/" ? "" : h}`;
};

const Ctx = createContext<{ lang: Lang; dict: Dict }>({ lang: "en", dict: {} });
export function I18n({ lang, dict, children }: { lang: Lang; dict: Dict; children: React.ReactNode }) {
  const v = useMemo(() => ({ lang, dict }), [lang, dict]);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}

const SEP: Record<Lang, string> = { en: ",", de: ".", ru: "\u00a0" };
/**
 * English text is the key; data/de.json and data/ru.json hold the translations (edit them there).
 * {x} is filled from the second argument. Forms split by "|" follow the plural rules of the language, chosen by n.
 */
export function useT() {
  const { lang, dict } = useContext(Ctx);
  return useMemo(() => {
    const t = (key: string, v?: Record<string, string | number>) => {
      let s = dict[key] ?? key;
      if (v && s.includes("|")) {
        const f = s.split("|"), r = new Intl.PluralRules(lang).select(Number(v.n));
        s = f[r === "one" ? 0 : r === "few" ? 1 : f.length - 1];
      }
      return v ? s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? "")) : s;
    };
    return {
      lang, t,
      rs: (n: number) => "Rs " + String(n).replace(/\B(?=(\d{3})+$)/g, SEP[lang]),
      num: (n: number, d = 1) => (lang === "en" ? n.toFixed(d) : n.toFixed(d).replace(".", ",")),
      clock: (m: number) => (lang === "en" ? `${((m / 60 + 11) | 0) % 12 + 1}:${String(m % 60).padStart(2, "0")} ${m < 720 ? "am" : "pm"}` : `${String((m / 60) | 0).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`),
    };
  }, [lang, dict]);
}
