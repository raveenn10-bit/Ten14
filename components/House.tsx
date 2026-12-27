"use client";
import { useRef, useState } from "react";
import Title from "./Title";
import { useReveal } from "@/lib/reveal";
import { place } from "@/lib/menu";

const groups: { name: string; items: [string, string][] }[] = [
  { name: "At the table", items: [
    ["Eat in", "Tables downstairs, upstairs and outside. Order at the counter."],
    ["All day", "Breakfast, brunch, lunch, dinner and dessert, 10 am to 10 pm."],
    ["The bar", "Drinks with your food, and a DJ some evenings."],
  ] },
  { name: "For everyone", items: [
    ["With kids", "Kids’ menu, high chairs and a changing table."],
    ["Easy to use", "Wheelchair-accessible seating and free Wi-Fi."],
  ] },
  { name: "To go", items: [["Takeaway and delivery", "Call to collect, or order on Uber Eats."]] },
];

/** What the place offers, grouped by how you'd use it. */
export default function House() {
  const root = useRef<HTMLElement>(null);
  const [look, setLook] = useState(false);
  useReveal(root);
  return (
    <section className="house" ref={root}>
      <div className="house-g">
        <div className="house-i" data-r="img"><img src="/shop/swing.webp" alt="A swing seat with red cushions beside a potted plant, upstairs at Ten4teen" loading="lazy" decoding="async" width="903" height="1783" /></div>
        <div className="house-c">
          <Title>A family place, lights on till ten</Title>
          <div className="svc">
            {groups.map((g) => (
              <div className="svc-g" key={g.name} data-r="up"><h3>{g.name}</h3>
                <dl>{g.items.map(([h, p]) => <div key={h}><dt>{h}</dt><dd>{p}</dd></div>)}</dl></div>
            ))}
          </div>
          <div className="front" data-r="up">
            <p>54A Yaddehimulla Road, a short walk from the beach.</p>
            <div><a className="btn" href={place.maps} target="_blank" rel="noopener">Ten4teen on Google Maps</a><button className="btn line" aria-expanded={look} onClick={() => setLook(!look)}>{look ? "Close Street View" : "Stand on the street outside"}</button></div>
          </div>
        </div>
      </div>
      {look ? <div className="street"><iframe title="Street View outside Ten4teen" src={`https://www.google.com/maps?q=&layer=c&cbll=${place.lat},${place.lng}&cbp=11,335,0,0,-4&output=svembed`} allowFullScreen /></div> : null}
    </section>
  );
}
