"use client";
import { useT } from "@/lib/i18n";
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
  const { t } = useT();
  return (
    <section className="rooms" aria-labelledby="rooms-h">
      <div className="rooms-h"><Title id="rooms-h">{t("Have a look around")}</Title><A href="/gallery" className="btn line">{t("Open the full gallery")}</A></div>
      <Shots shots={shots} className="rooms-g" />
    </section>
  );
}
