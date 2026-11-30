import { describe, it, expect } from "vitest";
import { priceOrder } from "@/lib/orders.server";
describe("priceOrder", () => {
  it("uses server prices", () => {
    expect(priceOrder([{ id: "flatwhite", qty: 2 }, { id: "filter", qty: 1 }]).total).toBe(420);
  });
  it("rejects unknown items", () => {
    expect(() => priceOrder([{ id: "free", qty: 1 }])).toThrow();
  });
});
