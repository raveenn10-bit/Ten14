"use client";
import { useT } from "@/lib/i18n";
import { useEffect, useRef, useState } from "react";
import { reduced } from "@/lib/motion";

const PHONE = "(max-width:599px)";

/** A still photo with an optional silent, looping film over it. The film loads only when it is about to be seen, and the photo stays if it can't play. */
export default function Cinema({ still, stillPhone, alt, video }: { still: string; stillPhone: string; alt: string; video: { desktop?: string; mobile?: string } }) {
  const { t } = useT();
  const box = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [on, setOn] = useState(false);
  const [paused, setPaused] = useState(false);
  const stop = useRef(false);

  useEffect(() => {
    if ((!video.desktop && !video.mobile) || reduced()) return;
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const mq = window.matchMedia(PHONE);
    let near = false;
    const pick = () => { if (near) { setOn(false); setSrc((mq.matches ? video.mobile ?? video.desktop : video.desktop ?? video.mobile) ?? null); } };
    const load = new IntersectionObserver(([e]) => { if (e.isIntersecting && !near) { near = true; pick(); } }, { rootMargin: "400px 0px" });
    const play = new IntersectionObserver(([e]) => { const v = film.current; if (!v) return; if (e.isIntersecting && !stop.current) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.1 });
    load.observe(box.current!); play.observe(box.current!);
    mq.addEventListener("change", pick);
    return () => { load.disconnect(); play.disconnect(); mq.removeEventListener("change", pick); };
  }, [video.desktop, video.mobile]);

  return (
    <div className="cinema" ref={box}>
      <div className="cinema-f">
      <picture><source media={PHONE} srcSet={stillPhone} /><img src={still} alt={alt} loading="lazy" decoding="async" /></picture>
      {src ? <video key={src} ref={film} src={src} muted autoPlay loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} data-on={on || undefined} onPlaying={() => setOn(true)} onError={() => { setOn(false); setSrc(null); }} /> : null}
      </div>
      {src && on ? <button className="cinema-b" onClick={() => { const v = film.current!; stop.current = !v.paused; setPaused(!v.paused); if (v.paused) v.play().catch(() => {}); else v.pause(); }} aria-label={paused ? t("Play the film") : t("Pause the film")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={paused ? "M8 6l10 6-10 6z" : "M9 6v12M15 6v12"} /></svg></button> : null}
    </div>
  );
}
