export type MenuItem = { id: string; name: string; desc: string; price: number; category: "Coffee" | "Cold" | "Bites" };
export const MENU: MenuItem[] = [
  { id: "filter", name: "South Indian Filter", desc: "Strong decoction, frothy milk, steel tumbler.", price: 60, category: "Coffee" },
  { id: "espresso", name: "Double Espresso", desc: "Chikmagalur single-origin, bright and bold.", price: 120, category: "Coffee" },
  { id: "flatwhite", name: "Chikmagalur Flat White", desc: "Velvet microfoam over a ristretto double.", price: 180, category: "Coffee" },
  { id: "mocha", name: "1 AM Mocha", desc: "Dark chocolate, extra shot, no regrets.", price: 200, category: "Coffee" },
  { id: "coldbrew", name: "18-Hour Cold Brew", desc: "Slow-steeped, smooth, served over ice.", price: 160, category: "Cold" },
  { id: "tonic", name: "Espresso Tonic", desc: "Tonic, orange peel, a floating shot.", price: 190, category: "Cold" },
  { id: "frappe", name: "Deadline Frappe", desc: "Blended coffee, jaggery syrup, whipped top.", price: 170, category: "Cold" },
  { id: "croissant", name: "Butter Croissant", desc: "Baked every evening, flaky and warm.", price: 110, category: "Bites" },
  { id: "maggi", name: "Midnight Masala Maggi", desc: "The hostel classic, done properly.", price: 90, category: "Bites" },
  { id: "toastie", name: "Paneer Tikka Toastie", desc: "Grilled sourdough, mint chutney.", price: 150, category: "Bites" },
];
