"use client";
import { useRef } from "react";
import Title from "./Title";
import { useReveal } from "@/lib/reveal";

/** The real front of the restaurant, full width. */
export default function Inside() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  return (
    <section className="in" ref={root}>
      <div className="in-i" data-p><picture><source media="(max-width:899px)" srcSet="/shop/front-m.webp" /><img src="/shop/front.webp" alt="Ten4teen at night: tables out front under black and cane lamps, and a glass-fronted upper floor" loading="lazy" decoding="async" /></picture></div>
      <div className="in-c"><Title>Look for the lights</Title><p data-r="up">54A Yaddehimulla Road. Two floors, with festoon bulbs along the front and long timber tables looking down over the street.</p></div>
    </section>
  );
}
