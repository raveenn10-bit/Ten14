import raw from "@/data/menu.json";

export type Dish = { id: string; name: string; desc: string; price: number };
export type Section = { name: string; items: Dish[] };
export type Chapter = {
  slug: string; title: string; short: string; blurb: string; plate: string; bg: string; fg: string; sections: Section[]; count: number;
};

export const C = {
  ink: "#0b2b20", coconut: "#f5f8f2", turmeric: "#f6b21b", chilli: "#c92e1c",
  lime: "#c9dc45", prawn: "#f59a7b", leaf: "#1f7a4d", lagoon: "#8fd3c8", guava: "#f7b3bd",
};

const meta: Omit<Chapter, "sections" | "count">[] = [
  { slug: "sri-lankan", title: "Sri Lankan", short: "Sri Lankan", blurb: "Rice with three curries, kottu chopped on the hotplate, and filled roti.", plate: "rice-and-curry", bg: C.turmeric, fg: C.ink },
  { slug: "sizzlers", title: "Sizzlers & grill", short: "Sizzlers", blurb: "Seafood, chicken and pork off the grill, or still spitting on a hot iron pan.", plate: "sizzling-seafood", bg: C.chilli, fg: C.coconut },
  { slug: "mexican", title: "Mexican", short: "Mexican", blurb: "Tacos, burritos, fajitas, quesadillas and ceviche. The longest chapter on the menu.", plate: "mexican-tacos", bg: C.lime, fg: C.ink },
  { slug: "pizza-pasta", title: "Pizza & pasta", short: "Pizza & pasta", blurb: "Thirteen pizzas, plus pasta and spaghetti.", plate: "pepperoni-pizza", bg: C.lagoon, fg: C.ink },
  { slug: "wok", title: "Rice & noodles", short: "Rice & noodles", blurb: "Fried rice, noodles and chop suey from the wok, and one Thai green curry.", plate: "seafood-fried-rice", bg: C.leaf, fg: C.coconut },
  { slug: "burgers", title: "Burgers & wraps", short: "Burgers", blurb: "Cheese burgers, shawarma, wraps and submarines.", plate: "special-cheese-burger", bg: C.prawn, fg: C.ink },
  { slug: "light", title: "Breakfast & bites", short: "Breakfast & bites", blurb: "Egg hoppers, omelettes, soups, salads and starters.", plate: "egg-hoppers-breakfast", bg: C.coconut, fg: C.ink },
  { slug: "sweet", title: "Sweet roti", short: "Sweet roti", blurb: "Warm roti folded around fruit and chocolate.", plate: "banana-chocolate-roti", bg: C.guava, fg: C.ink },
  { slug: "drinks", title: "Drinks", short: "Drinks", blurb: "Fruit juice, lassi, milkshakes, soft drinks, tea and coffee.", plate: "drinks", bg: C.ink, fg: C.coconut },
];

export const chapters: Chapter[] = meta.map((m) => {
  const sections = (raw as Record<string, Section[]>)[m.slug];
  return { ...m, sections, count: sections.reduce((n, s) => n + s.items.length, 0) };
});

export const dishes: Record<string, Dish & { plate: string }> = {};
for (const c of chapters) for (const s of c.sections) for (const i of s.items) dishes[i.id] = { ...i, plate: c.plate };

export const rs = (n: number) => "Rs " + n.toLocaleString("en-US");

export const place = {
  phone: "+94 77 777 9118",
  tel: "tel:+94777779118",
  address: "54A Yaddehimulla Road, Unawatuna, Galle 80600",
  maps: "https://www.google.com/maps/search/?api=1&query=Ten4teen+Restaurant+Unawatuna",
  uber: "https://www.ubereats.com/lk/store/ten4teen-restaurant-unawatuna/t-cGkVaRUbKMX1xfoB8Fpw/89f917af-84d0-46bb-a245-e7a6b5940562",
  guru: "https://restaurantguru.com/Ten4teen-Unawatuna",
};

export const heroDishes = [
  { id: "T4T-144", word: "Kottu", si: "කොත්තු", plate: "chicken-kottu", bg: C.turmeric, fg: C.ink },
  { id: "T4T-086", word: "Sizzle", si: "", plate: "sizzling-seafood", bg: C.chilli, fg: C.coconut },
  { id: "T4T-216", word: "Ceviche", si: "", plate: "prawn-ceviche", bg: C.lime, fg: C.ink },
  { id: "T4T-202", word: "Burger", si: "", plate: "special-cheese-burger", bg: C.prawn, fg: C.ink },
  { id: "T4T-113", word: "Fish", si: "මාළු", plate: "grilled-full-fish", bg: C.leaf, fg: C.coconut },
  { id: "T4T-180", word: "Pizza", si: "", plate: "pepperoni-pizza", bg: C.lagoon, fg: C.ink },
  { id: "T4T-163", word: "Roti", si: "රොටි", plate: "banana-chocolate-roti", bg: C.guava, fg: C.ink },
];

export const starters = [
  { id: "T4T-204", photo: "hero-rice-and-curry", plate: "rice-and-curry" },
  { id: "T4T-116", photo: "hot-buttered-calamari", plate: "hot-buttered-calamari" },
  { id: "T4T-038", photo: "mexican-tacos", plate: "mexican-tacos" },
  { id: "T4T-178", photo: "prawn-spaghetti", plate: "prawn-spaghetti" },
  { id: "T4T-005", photo: "egg-hoppers-breakfast", plate: "egg-hoppers-breakfast" },
  { id: "T4T-130", photo: "seafood-fried-rice", plate: "seafood-fried-rice" },
  { id: "T4T-256", photo: "tropical-drinks", plate: "drinks" },
];
