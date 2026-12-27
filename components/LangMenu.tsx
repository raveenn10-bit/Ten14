"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { base, langs, loc, useT } from "@/lib/i18n";

/** Same page in another language. Plain links: each language is its own set of pages, and the order stays on the device. */
export function LangLinks({ className = "" }: { className?: string }) {
  const path = usePathname(), { lang } = useT();
  return <>{langs.map((l) => <a key={l.id} className={className} href={loc(l.id, base(path))} lang={l.id} hrefLang={l.id} aria-current={l.id === lang ? "true" : undefined}>{l.name}</a>)}</>;
}

export default function LangMenu() {
  const { t, lang } = useT();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const out = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); root.current?.querySelector("button")?.focus(); } };
    document.addEventListener("pointerdown", out); document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", out); document.removeEventListener("keydown", key); };
  }, [open]);
  return (
    <div className="lang" ref={root}>
      <button aria-expanded={open} aria-controls="lang-l" aria-label={`${t("Language")}: ${langs.find((l) => l.id === lang)!.name}`} onClick={() => setOpen((o) => !o)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M3.500 12h17M12 3.500c2.600 2.400 3.700 5.300 3.700 8.500s-1.100 6.100-3.700 8.500c-2.600-2.400-3.700-5.300-3.700-8.500s1.100-6.100 3.700-8.500z" /></svg>
        <span>{langs.find((l) => l.id === lang)!.short}</span>
      </button>
      <div id="lang-l" className="lang-l" hidden={!open}><LangLinks /></div>
    </div>
  );
}
