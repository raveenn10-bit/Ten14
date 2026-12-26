// Turns data/source/menu.json (the Uber Eats extraction) into the compact file the site imports.
import { readFileSync, writeFileSync } from "node:fs";
const src = JSON.parse(readFileSync(new URL("../data/source/menu.json", import.meta.url), "utf8"));
const chapters = [
  ["sri-lankan", ["Sri Lankan Rice and Curry", "Kottu", "Special Roti"]],
  ["sizzlers", ["Ten4Teen Hot Sizzling Dish", "Grilled Dishes", "Hot Buttered", "Crispy Deep Fried", "Fish Items"]],
  ["mexican", ["Mexican Tacos", "Mexican Burritos", "Quesadilla with Chips", "Fajita", "Ceviche", "Mexican Rice", "Mexican Macaroni Pasta", "Mexican Manchurian", "Ten4Teen Mexican Special Salad"]],
  ["pizza-pasta", ["Pizza", "Pasta", "Spaghetti"]],
  ["wok", ["Fried Rice", "Noodles", "Chop Suey", "Curry"]],
  ["burgers", ["Burgers", "Wraps", "Shawarma", "Submarine"]],
  ["light", ["Bread and Breakfast", "Omelette", "Starters", "Soup", "Salad"]],
  ["sweet", ["Sweet Roti"]],
  ["drinks", ["Fruit Juice", "Lassi", "Milkshake", "Soft Drinks", "Tea", "Coffee"]],
];
const seen = new Set();
const out = {};
for (const [slug, cats] of chapters) {
  out[slug] = cats.map((c) => {
    const items = src.items.filter((i) => i.category === c);
    if (!items.length) throw new Error("Unknown category: " + c);
    items.forEach((i) => seen.add(i.id));
    return { name: c, items: items.map((i) => ({ id: i.id, name: i.name, desc: /uber eats/i.test(i.description || "") ? "" : i.description || "", price: Math.round(i.uberEatsPriceLkr) })) };
  });
}
if (seen.size !== src.items.length) throw new Error(`Placed ${seen.size} of ${src.items.length} dishes`);
writeFileSync(new URL("../data/menu.json", import.meta.url), JSON.stringify(out).replace(/Ten4 ?Teen/g, "Ten4teen"));
console.log(`${seen.size} dishes in ${chapters.length} chapters`);
