import { describe, expect, it } from "vitest";
import { generateChallanNumber, parseChallanNumber } from "./numbering";

describe("generateChallanNumber", () => {
  it("pads single-digit sequences to 4 digits with the default CH prefix", () => {
    expect(generateChallanNumber(1)).toBe("CH-0001");
  });

  it("pads to 4 digits for larger sequences that still fit", () => {
    expect(generateChallanNumber(42)).toBe("CH-0042");
    expect(generateChallanNumber(9999)).toBe("CH-9999");
  });

  it("grows beyond 4 digits rather than truncating", () => {
    expect(generateChallanNumber(10000)).toBe("CH-10000");
    expect(generateChallanNumber(123456)).toBe("CH-123456");
  });

  it("uses a custom prefix when given", () => {
    expect(generateChallanNumber(5, { prefix: "RS" })).toBe("RS-0005");
  });

  it("trims whitespace from a custom prefix", () => {
    expect(generateChallanNumber(5, { prefix: "  RS  " })).toBe("RS-0005");
  });

  it("falls back to the default prefix for an empty custom prefix", () => {
    expect(generateChallanNumber(5, { prefix: "   " })).toBe("CH-0005");
  });

  it("rejects a non-positive sequence", () => {
    expect(() => generateChallanNumber(0)).toThrow();
    expect(() => generateChallanNumber(-3)).toThrow();
  });

  it("rejects a non-integer sequence", () => {
    expect(() => generateChallanNumber(1.5)).toThrow();
  });
});

describe("parseChallanNumber", () => {
  it("round-trips with generateChallanNumber for the default prefix", () => {
    for (const n of [1, 42, 9999, 10000, 123456]) {
      expect(parseChallanNumber(generateChallanNumber(n))).toBe(n);
    }
  });

  it("round-trips with a custom prefix", () => {
    const num = generateChallanNumber(7, { prefix: "RS" });
    expect(parseChallanNumber(num, { prefix: "RS" })).toBe(7);
  });

  it("returns null for a differently-prefixed number", () => {
    const num = generateChallanNumber(7, { prefix: "RS" });
    expect(parseChallanNumber(num)).toBeNull();
  });

  it("returns null for garbage input", () => {
    expect(parseChallanNumber("not-a-challan-number")).toBeNull();
    expect(parseChallanNumber("")).toBeNull();
    expect(parseChallanNumber("CH-")).toBeNull();
    expect(parseChallanNumber("CH-abcd")).toBeNull();
  });
});
