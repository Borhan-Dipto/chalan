import { describe, expect, it } from "vitest";
import { lineItemsTotal } from "./types";
import type { ChallanLineItem } from "./types";

describe("lineItemsTotal", () => {
  it("sums quantity * unitPrice across every line", () => {
    const items: ChallanLineItem[] = [
      { description: "Saree", quantity: 2, unitPrice: 1200 },
      { description: "Delivery charge", quantity: 1, unitPrice: 80 },
    ];
    expect(lineItemsTotal(items)).toBe(2 * 1200 + 1 * 80);
  });

  it("returns 0 for no line items", () => {
    expect(lineItemsTotal([])).toBe(0);
  });

  it("handles a single line item", () => {
    expect(lineItemsTotal([{ description: "Shirt", quantity: 3, unitPrice: 450 }])).toBe(1350);
  });

  it("handles fractional unit prices without rounding early", () => {
    const items: ChallanLineItem[] = [{ description: "Item", quantity: 3, unitPrice: 99.5 }];
    expect(lineItemsTotal(items)).toBeCloseTo(298.5);
  });
});
