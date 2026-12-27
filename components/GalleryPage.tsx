"use client";
import { useT } from "@/lib/i18n";
import Title from "./Title";
import Shots, { type Shot } from "./Shots";

const groups: { name: string; note?: string; shots: Shot[] }[] = [
  { name: "The restaurant", shots: [
    ["/shop/table", "Upstairs, looking over the street", "w"], ["/shop/front", "Ten4teen from Yaddehimulla Road at night", ""], ["/shop/bottles", "Cordials on the bar", ""],
    ["/shop/lamp", "A cane lamp over the bar", ""], ["/shop/swing", "The swing seat", ""], ["/shop/bar", "The bar and its cane lamps", "w"], ["/shop/roti", "Fresh roti, stacked and ready", "w"], ["/shop/upstairs", "Along the glass, upstairs", ""], ["/shop/bench", "Cushions by the window", ""],
  ] },
  { name: "On the menu", note: "Dish photos are illustrative, so your plate may look different.", shots: [
    ["/place/rice-lotus-leaf", "Rice and curries on a lotus leaf", ""], ["/place/hoppers", "Hoppers with fried garlic, and a leaf of curries", ""], ["grilled-full-fish", "Grilled full fish with chips and salad", "w"], ["chicken-kottu", "Chicken kottu", ""],
    ["mexican-tacos", "Tacos with guacamole", ""], ["hero-sizzling-seafood", "Hot sizzling seafood", "w"], ["prawn-ceviche", "Prawn ceviche", ""], ["pepperoni-pizza", "Pepperoni pizza", ""], ["hero-rice-and-curry", "Rice and curry", "w"], ["special-cheese-burger", "Special cheese burger", ""], ["hot-buttered-calamari", "Hot buttered calamari", ""],
    ["sri-lankan-spices", "Cinnamon, chilli, pepper and lime", ""], ["hero-pizza-pasta", "Pizza and seafood spaghetti", "w"], ["seafood-soup", "Seafood soup", ""], ["banana-chocolate-roti", "Banana and chocolate roti", ""], ["tropical-drinks", "Lassi, passion fruit and lime", ""],
  ] },
  { name: "Around Unawatuna", shots: [
    ["/place/bay-day", "Unawatuna, green water and a wooded headland", "w s"], ["/place/beach-aerial", "Unawatuna beach from the air", "w s"], ["/place/fisherman", "A fisherman wading in at sunset", "w s"], ["/place/palms-dusk", "Palms at dusk on the south coast", "w s"],
  ] },
];

export default function GalleryPage() {
  const { t } = useT();
  return (
    <div className="gal">
      <section className="ph"><Title as="h1">{t("Look closer")}</Title><p>{t("The restaurant, dishes from the menu, and the coast around it.")}</p></section>
      {groups.map((g) => <section className="gal-s" key={g.name}><div className="gal-h"><h2>{t(g.name)}</h2>{g.note ? <p>{t(g.note)}</p> : null}</div><Shots shots={g.shots} /></section>)}
    </div>
  );
}
