"use client";
import { useEffect, useRef } from "react";
import { A } from "./Shell";
import { gsap, reduced } from "@/lib/motion";
import { dishes, place, rs } from "@/lib/menu";
import { clearCart, setQty, useStore } from "@/lib/store";

export default function CartDrawer({ open, close }: { open: boolean; close: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const was = useRef<HTMLElement | null>(null);
  const { cart } = useStore();
  const lines = Object.entries(cart).filter(([id]) => dishes[id]);
  const total = lines.reduce((n, [id, q]) => n + dishes[id].price * q, 0);

  useEffect(() => {
    const el = root.current!, panel = el.querySelector(".cart-p"), veil = el.querySelector(".veil");
    const d = reduced() ? 0 : 0.7;
    const axis = window.matchMedia("(max-width: 899px)").matches ? "yPercent" : "xPercent";
    if (open) {
      was.current = document.activeElement as HTMLElement;
      el.style.visibility = "visible";
      gsap.to(veil, { opacity: 1, duration: d * 0.6, overwrite: true });
      gsap.fromTo(panel, { xPercent: 0, yPercent: 0, [axis]: 104 }, { [axis]: 0, duration: d, ease: "settle", overwrite: true });
      if (d) gsap.from(el.querySelectorAll(".cl"), { x: 60, opacity: 0, duration: 0.5, stagger: 0.05, delay: 0.15, ease: "settle", clearProps: "all" });
      el.querySelector<HTMLElement>(".cart-x")?.focus({ preventScroll: true });
      const key = (e: KeyboardEvent) => e.key === "Escape" && close();
      window.addEventListener("keydown", key);
      return () => window.removeEventListener("keydown", key);
    }
    if (el.style.visibility === "visible") {
      gsap.to(veil, { opacity: 0, duration: d * 0.6, overwrite: true });
      gsap.to(panel, { [axis]: 104, duration: d * 0.7, ease: "power3.in", overwrite: true, onComplete: () => { el.style.visibility = "hidden"; } });
      was.current?.focus?.({ preventScroll: true });
    }
  }, [open, close]);

  return (
    <div ref={root} className="cart" inert={!open} role="dialog" aria-modal="true" aria-label="Your order">
      <div className="veil" onClick={close} />
      <div className="cart-p" data-lenis-prevent>
        <div className="cart-h"><h2>Your order</h2><button className="cart-x btn line" onClick={close}>Close</button></div>
        {lines.length === 0 ? (
          <div className="cart-0">
            <img src="/plates/chicken-kottu.webp" alt="" />
            <p>Nothing here yet. Add dishes from the menu and the total adds up as you go.</p>
            <A href="/menu" className="btn" onClick={close}>Open the food menu</A>
          </div>
        ) : (
          <>
            <ul className="lines">
              {lines.map(([id, q]) => {
                const d = dishes[id];
                return (
                  <li key={id} className="cl">
                    <img src={`/plates/${d.plate}.webp`} alt="" />
                    <div><strong>{d.name}</strong><span>{rs(d.price * q)}</span></div>
                    <div className="qty">
                      <button aria-label={`One less ${d.name}`} onClick={() => setQty(id, q - 1)}>−</button>
                      <output>{q}</output>
                      <button aria-label={`One more ${d.name}`} onClick={() => setQty(id, q + 1)}>+</button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="cart-f">
              <p className="sum"><span>Total</span><strong>{rs(total)}</strong></p>
              <p className="fine">This list stays on your device and isn’t sent to the kitchen. Read it out over the phone, or place the order on Uber Eats. Prices are Uber Eats prices and may differ at the restaurant.</p>
              <a className="btn" href={place.tel}>Call {place.phone}</a>
              <a className="btn line" href={place.uber} target="_blank" rel="noopener">Order on Uber Eats</a>
              <button className="txt" onClick={clearCart}>Clear the list</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
