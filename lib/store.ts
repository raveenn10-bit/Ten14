"use client";
import { useSyncExternalStore } from "react";

type State = { cart: Record<string, number>; favs: string[] };
const empty: State = { cart: {}, favs: [] };
const KEY = "ten4teen";
let state: State = empty;
let loaded = false;
const subs = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "null");
    if (s && typeof s.cart === "object" && Array.isArray(s.favs)) state = s;
  } catch {}
}
function set(next: State) {
  state = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  subs.forEach((f) => f());
}
export function useStore() {
  return useSyncExternalStore(
    (f) => { load(); subs.add(f); queueMicrotask(f); return () => { subs.delete(f); }; },
    () => state,
    () => empty,
  );
}
export const setQty = (id: string, q: number) => {
  const cart = { ...state.cart };
  if (q <= 0) delete cart[id]; else cart[id] = Math.min(q, 99);
  set({ ...state, cart });
};
export const addOne = (id: string) => setQty(id, (state.cart[id] || 0) + 1);
export const clearCart = () => set({ ...state, cart: {} });
export const toggleFav = (id: string) =>
  set({ ...state, favs: state.favs.includes(id) ? state.favs.filter((x) => x !== id) : [...state.favs, id] });
