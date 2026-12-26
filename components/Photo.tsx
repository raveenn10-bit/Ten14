"use client";
import { useState } from "react";
import { unsplash } from "@/lib/menu";

/** Local file first, sharper CDN copy over it when there is one. */
export default function Photo({ src, alt = "", sizes = "100vw", eager = false, className = "" }: { src: string; alt?: string; sizes?: string; eager?: boolean; className?: string }) {
  const id = unsplash[src];
  const [fine, setFine] = useState(false);
  const cdn = (w: number) => `https://images.unsplash.com/${id}?auto=format&fit=max&q=72&w=${w}`;
  return (
    <span className={`photo ${className}`}>
      <img src={`${src}.webp`} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} draggable={false} />
      {id ? <img className="fine" data-on={fine || undefined} aria-hidden="true" alt="" loading={eager ? "eager" : "lazy"} draggable={false}
        src={cdn(1200)} srcSet={[640, 1080, 1600, 2200].map((w) => `${cdn(w)} ${w}w`).join(", ")} sizes={sizes}
        ref={(el) => { if (el?.complete && el.naturalWidth && !fine) setFine(true); }} onLoad={() => setFine(true)} onError={(e) => e.currentTarget.remove()} /> : null}
    </span>
  );
}
