"use client";
import { A } from "./Shell";
import Title from "./Title";
import Shots, { type Shot } from "./Shots";

const shots: Shot[] = [
  ["/shop/table", "Upstairs, looking over the street", "a"], ["/shop/lamp", "A cane lamp over the bar", "b"],
  ["/shop/upstairs", "Along the glass, upstairs", "c"], ["/shop/bar", "The bar and its cane lamps", "d"], ["/shop/bottles", "Cordials on the bar", "c"],
  ["/shop/bench", "Cushions by the window", "e"], ["/shop/roti", "Fresh roti, stacked and ready", "f"],
];

/** Photographs of the restaurant itself, on the home page. Each one opens full screen. */
export default function Rooms() {
  return (
    <section className="rooms" aria-labelledby="rooms-h">
      <div className="rooms-h"><Title id="rooms-h">Have a look around</Title><A href="/gallery" className="btn line">Open the full gallery</A></div>
      <Shots shots={shots} className="rooms-g" />
    </section>
  );
}
