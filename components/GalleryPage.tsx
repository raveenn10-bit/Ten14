"use client";
import Stretch from "./Stretch";
import Shots, { type Shot } from "./Shots";

const shots: Shot[] = [
  ["/shop/table", "Upstairs, looking over the street", "w"], ["/shop/front", "Ten4teen from Yaddehimulla Road at night", ""], ["/shop/bottles", "Cordials on the bar", ""],
  ["/shop/lamp", "A cane lamp over the bar", ""], ["/shop/swing", "The swing seat", ""], ["/shop/bar", "The bar and its cane lamps", "w"], ["/shop/roti", "Fresh roti, stacked and ready", "w"], ["/shop/upstairs", "Along the glass, upstairs", ""], ["/shop/bench", "Cushions by the window", ""],
  ["/place/bay-day", "Unawatuna, green water and a wooded headland", "w"], ["/place/rice-lotus-leaf", "Rice and curries on a lotus leaf", ""], ["/place/hoppers", "Hoppers with fried garlic, and a leaf of curries", ""], ["chicken-kottu", "Chicken kottu", ""], ["grilled-full-fish", "Grilled full fish with chips and salad", ""],
  ["/place/fisherman", "A fisherman wading in at sunset", "w"], ["mexican-tacos", "Tacos with guacamole", ""], ["hero-sizzling-seafood", "Hot sizzling seafood", "w"], ["prawn-ceviche", "Prawn ceviche", ""], ["/place/beach-aerial", "Unawatuna beach from the air", "w"], ["/place/palms-dusk", "Palms at dusk on the south coast", ""],
  ["pepperoni-pizza", "Pepperoni pizza", ""], ["hero-rice-and-curry", "Rice and curry", "w"], ["special-cheese-burger", "Special cheese burger", ""], ["hot-buttered-calamari", "Hot buttered calamari", ""],
  ["sri-lankan-spices", "Cinnamon, chilli, pepper and lime", ""], ["hero-pizza-pasta", "Pizza and seafood spaghetti", "w"], ["seafood-soup", "Seafood soup", ""], ["banana-chocolate-roti", "Banana and chocolate roti", ""], ["tropical-drinks", "Lassi, passion fruit and lime", ""],
];

export default function GalleryPage() {
  return (
    <div className="gal">
      <section className="ph"><Stretch as="h1" lines={["Look closer"]} hero /><p>The restaurant, the coast around it, and dishes from the menu. Dish photos are illustrative, so your plate may look different.</p></section>
      <Shots shots={shots} />
    </div>
  );
}
