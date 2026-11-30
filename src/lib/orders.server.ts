import { MENU } from "./menu";
export function priceOrder(items: { id: string; qty: number }[]) {
  const lines = items.map((i) => {
    const m = MENU.find((x) => x.id === i.id);
    if (!m) throw new Error("Unknown item");
    return { id: m.id, name: m.name, qty: i.qty, price: m.price };
  });
  return { lines, total: lines.reduce((s, l) => s + l.price * l.qty, 0) };
}
