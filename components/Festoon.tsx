"use client";
import { useEffect, useRef } from "react";
import { reduced } from "@/lib/motion";

/** A string of bulbs like the one over the restaurant's front. Each bulb is a small pendulum: the pointer, scrolling and a light breeze push it. */
export default function Festoon({ on = true, className = "" }: { on?: boolean; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current!;
    let w = 0, bulbs: { x: number; y: number; a: number; v: number; el: SVGGElement; k: number }[] = [], raf = 0, seen = true;
    const layout = () => {
      w = svg.clientWidth; if (!w) return;
      const wide = w > 760, hooks = wide ? 4 : 3, per = wide ? 5 : 3, sag = wide ? 66 : 38, seg = (w + 80) / hooks;
      svg.setAttribute("viewBox", `0 0 ${w} ${svg.clientHeight}`);
      const pt = (h: number, t: number) => ({ x: -40 + seg * (h + t), y: 6 + (h % 2 ? 10 : 0) * (1 - t) + ((h + 1) % 2 ? 10 : 0) * t + sag * 4 * t * (1 - t) });
      let d = "", out = "";
      for (let h = 0; h < hooks; h++) {
        for (let i = 0; i <= 16; i++) { const p = pt(h, i / 16); d += `${h + i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }
        for (let i = 0; i < per; i++) { const p = pt(h, (i + 0.5) / per); out += `<g data-x="${p.x}" data-y="${p.y}"><path d="M0 0v13" class="fl"/><rect x="-4.5" y="12" width="9" height="11" rx="2" class="fs"/><circle cy="35" r="30" class="fg"/><path d="M-4 23c-1 5-8 7-8 15a12 12 0 0 0 24 0c0-8-7-10-8-15z" class="fb"/></g>`; }
      }
      svg.querySelector("path.fw")!.setAttribute("d", d);
      const g = svg.querySelector("g.fr")!; g.innerHTML = out;
      bulbs = [...g.children].map((el, i) => ({ el: el as SVGGElement, x: +(el as SVGGElement).dataset.x!, y: +(el as SVGGElement).dataset.y!, a: 0, v: 0, k: 0.012 + (i % 4) * 0.0015 }));
      bulbs.forEach((b, i) => { b.el.style.setProperty("--d", `${0.5 + i * 0.07}s`); b.el.setAttribute("transform", `translate(${b.x} ${b.y})`); });
    };
    layout();
    const ro = new ResizeObserver(layout); ro.observe(svg);
    if (reduced()) return () => ro.disconnect();
    let px = 0, sy = window.scrollY;
    const move = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect(), dx = e.clientX - px; px = e.clientX;
      if (e.clientY > r.bottom + 120 || Math.abs(dx) > 200) return;
      bulbs.forEach((b) => { const d = Math.hypot(r.left + b.x - e.clientX, r.top + b.y + 30 - e.clientY); if (d < 130) b.v += (dx * 0.09 * (1 - d / 130)); });
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) raf = requestAnimationFrame(tick); }); io.observe(svg);
    function tick(t: number) {
      if (!seen) { raf = 0; return; }
      const dy = window.scrollY - sy; sy = window.scrollY;
      bulbs.forEach((b, i) => {
        b.v += -b.k * b.a + Math.sin(t / 1400 + i * 0.7) * 0.018 + Math.max(-40, Math.min(40, dy)) * 0.012 * (i % 2 ? 1 : -1);
        b.v *= 0.975; b.a = Math.max(-55, Math.min(55, b.a + b.v));
        b.el.setAttribute("transform", `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.a.toFixed(2)})`);
      });
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", move, { passive: true });
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener("pointermove", move); };
  }, []);
  return <svg ref={ref} className={`festoon ${className}`} data-on={on || undefined} aria-hidden="true" preserveAspectRatio="none"><path className="fw" /><g className="fr" /></svg>;
}
