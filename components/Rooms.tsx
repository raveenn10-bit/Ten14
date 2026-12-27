"use client";
import { A } from "./Shell";
import Shots, { type Shot } from "./Shots";

const shots: Shot[] = [
  ["/shop/table", "Upstairs, looking over the street", "w"], ["/shop/front", "Ten4teen from Yaddehimulla Road at night", "t"], ["/shop/bottles", "Cordials on the bar", ""],
  ["/shop/bench", "Cushions by the window", "w"], ["/shop/lamp", "A cane lamp over the bar", ""], ["/shop/swing", "The swing seat", ""], ["/shop/upstairs", "Along the glass, upstairs", "t"],
  ["/shop/bar", "The bar and its cane lamps", "w"], ["/shop/roti", "Fresh roti, stacked and ready", ""], ["/shop/cushions", "Benches along the wall", "w"],
];

/** Gallery of the restaurant itself, on the home page. */
export default function Rooms() {
  return (
    <section className="rooms" aria-labelledby="rooms-h">
      <div className="rooms-h"><h2 id="rooms-h">Have a look around</h2><A href="/gallery" className="btn line">Open the full gallery</A></div>
      <Shots shots={shots} className="rooms-g" lit />
    </section>
  );
}
