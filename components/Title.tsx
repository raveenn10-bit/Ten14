"use client";
import { useRef } from "react";
import { useShell } from "./Shell";
import { MOTION, SplitText, fontsReady, gsap, useGSAP } from "@/lib/motion";

/** Section heading. Its lines rise once, together; nothing is split letter by letter. */
export default function Title({ children, as: Tag = "h2", className = "", id }: { children: string; as?: "h1" | "h2"; className?: string; id?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { ready } = useShell();
  const hero = Tag === "h1";
  useGSAP((_, contextSafe) => {
    let live = true;
    const mm = gsap.matchMedia();
    fontsReady().then(contextSafe!(() => {
      if (!live || (hero && !ready)) return;
      mm.add(MOTION, () => {
        const s = SplitText.create(ref.current, { type: "lines", mask: "lines", linesClass: "tl", autoSplit: true, onSplit: (x) => gsap.from(x.lines, { yPercent: 105, duration: 0.9, stagger: 0.09, ease: "settle", scrollTrigger: hero ? undefined : { trigger: ref.current, start: "top 90%", once: true } }) });
        return () => s.revert();
      });
    }));
    return () => { live = false; mm.revert(); };
  }, { dependencies: [ready], revertOnUpdate: true });
  return <Tag ref={ref} id={id} className={`title ${className}`}>{children}</Tag>;
}
