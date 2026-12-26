import raw from "@/data/menu.json";

export type Dish = { id: string; name: string; desc: string; price: number };
export type Section = { name: string; items: Dish[] };
export type Chapter = {
  slug: string; title: string; short: string; blurb: string; plate: string; photo: string; bg: string; fg: string; sections: Section[]; count: number;
};

export const C = {
  ink: "#10301f", paper: "#f7f5f6", stone: "#b0a998", leafy: "#1d5b38", foam: "#d5e6d8", mango: "#ffb52e", red: "#a80307", cream: "#fffaf0",
  butter: "#ffe6b0", leaf: "#dcebcf", shell: "#fbdccf", guava: "#f7d5dc", sky: "#cfe2ec",
};

const meta: Omit<Chapter, "sections" | "count">[] = [
  { slug: "sri-lankan", photo: "/place/rice-lotus-leaf", title: "Sri Lankan", short: "Sri Lankan", blurb: "Rice with three curries, kottu chopped on the hotplate, and filled roti.", plate: "rice-and-curry", bg: C.butter, fg: C.ink },
  { slug: "sizzlers", photo: "/photos/hero-sizzling-seafood", title: "Sizzlers & grill", short: "Sizzlers", blurb: "Seafood, chicken and pork off the grill, or still spitting on a hot iron pan.", plate: "sizzling-seafood", bg: C.ink, fg: C.paper },
  { slug: "mexican", photo: "/photos/mexican-tacos", title: "Mexican", short: "Mexican", blurb: "Tacos, burritos, fajitas, quesadillas and ceviche. The longest chapter on the menu.", plate: "mexican-tacos", bg: C.leaf, fg: C.ink },
  { slug: "pizza-pasta", photo: "/photos/pepperoni-pizza", title: "Pizza & pasta", short: "Pizza & pasta", blurb: "Thirteen pizzas, plus pasta and spaghetti.", plate: "pepperoni-pizza", bg: C.shell, fg: C.ink },
  { slug: "wok", photo: "/photos/seafood-fried-rice", title: "Rice & noodles", short: "Rice & noodles", blurb: "Fried rice, noodles and chop suey from the wok, and one Thai green curry.", plate: "seafood-fried-rice", bg: C.foam, fg: C.ink },
  { slug: "burgers", photo: "/photos/special-cheese-burger", title: "Burgers & wraps", short: "Burgers", blurb: "Cheese burgers, shawarma, wraps and submarines.", plate: "special-cheese-burger", bg: C.butter, fg: C.ink },
  { slug: "light", photo: "/place/hoppers", title: "Breakfast & bites", short: "Breakfast & bites", blurb: "Egg hoppers, omelettes, soups, salads and starters.", plate: "egg-hoppers-breakfast", bg: C.paper, fg: C.ink },
  { slug: "sweet", photo: "/photos/banana-chocolate-roti", title: "Sweet roti", short: "Sweet roti", blurb: "Warm roti folded around fruit and chocolate.", plate: "banana-chocolate-roti", bg: C.guava, fg: C.ink },
  { slug: "drinks", photo: "/photos/tropical-drinks", title: "Drinks", short: "Drinks", blurb: "Fruit juice, lassi, milkshakes, soft drinks, tea and coffee.", plate: "drinks", bg: C.sky, fg: C.ink },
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
  // Digits only, with country code. Change this if the restaurant uses another number for WhatsApp.
  whatsapp: "94777779118",
  address: "54A Yaddehimulla Road, Unawatuna, Galle 80600",
  lat: 6.0107333, lng: 80.2479135, placeId: "ChIJqXzr-Mtz4ToRdLulxHBieYA",
  tripadvisor: "https://www.tripadvisor.com/Restaurant_Review-g644047-d19859207-Reviews-Ten4Teen-Unawatuna_Galle_District_Southern_Province.html",
  maps: "https://www.google.com/maps/search/?api=1&query=Ten4teen+Restaurant+Unawatuna&query_place_id=ChIJqXzr-Mtz4ToRdLulxHBieYA",
  uber: "https://www.ubereats.com/lk/store/ten4teen-restaurant-unawatuna/t-cGkVaRUbKMX1xfoB8Fpw/89f917af-84d0-46bb-a245-e7a6b5940562",
  guru: "https://restaurantguru.com/Ten4teen-Unawatuna",
};

export const heroDishes = [
  { id: "T4T-144", word: "Kottu", si: "කොත්තු", plate: "chicken-kottu" },
  { id: "T4T-086", word: "Sizzle", si: "", plate: "sizzling-seafood" },
  { id: "T4T-216", word: "Ceviche", si: "", plate: "prawn-ceviche" },
  { id: "T4T-202", word: "Burger", si: "", plate: "special-cheese-burger" },
  { id: "T4T-113", word: "Fish", si: "මාළු", plate: "grilled-full-fish" },
  { id: "T4T-180", word: "Pizza", si: "", plate: "pepperoni-pizza" },
  { id: "T4T-163", word: "Roti", si: "රොටි", plate: "banana-chocolate-roti" },
];

export const starters = [
  { id: "T4T-204", photo: "/place/rice-lotus-leaf", plate: "rice-and-curry" },
  { id: "T4T-116", photo: "/photos/hot-buttered-calamari", plate: "hot-buttered-calamari" },
  { id: "T4T-038", photo: "/photos/mexican-tacos", plate: "mexican-tacos" },
  { id: "T4T-178", photo: "/photos/prawn-spaghetti", plate: "prawn-spaghetti" },
  { id: "T4T-005", photo: "/place/hoppers", plate: "egg-hoppers-breakfast" },
  { id: "T4T-130", photo: "/photos/seafood-fried-rice", plate: "seafood-fried-rice" },
  { id: "T4T-256", photo: "/photos/tropical-drinks", plate: "drinks" },
];

/** Free-licence photos (Unsplash) of Unawatuna and the coast. The local copy shows at once; the CDN sharpens it. */
export const unsplash: Record<string, string> = {
  "/place/bay-day": "photo-1665765416044-7107644ecac2",
  "/place/palms-dusk": "photo-1645839449907-72c4d3cb8fb3",
  "/place/fisherman": "photo-1522144315648-1230f4b13991",
  "/place/beach-aerial": "photo-1552309551-2f80ffeb4964",
  "/place/rice-lotus-leaf": "photo-1742281095650-dd3c50c08772",
  "/place/hoppers": "photo-1742281095661-29de44440bb6",
};

/** Public ratings, read on 26 December 2026. */
export const ratings = {
  asOf: "26 December 2026",
  google: { score: 3.6, count: 393, stars: [202, 41, 35, 32, 83] },
  tripadvisor: { score: 4.0, count: 22 },
  guru: { score: 4.5, count: 383 },
};
