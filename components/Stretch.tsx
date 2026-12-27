"use client";
/** One span per letter, for type whose weight is animated. Used by the hero and the navigation overlay. */
export const Chars = ({ text }: { text: string }) => <>{[...text].map((c, i) => <span className="c" key={i}>{c === " " ? "\u00a0" : c}</span>)}</>;
