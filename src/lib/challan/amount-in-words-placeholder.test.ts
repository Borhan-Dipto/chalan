import { describe, expect, it } from "vitest";
import { amountInWordsPlaceholder, integerInWords } from "./amount-in-words-placeholder";

describe("integerInWords", () => {
  it("handles zero", () => {
    expect(integerInWords(0)).toBe("Zero");
  });

  it("handles single and double digits", () => {
    expect(integerInWords(7)).toBe("Seven");
    expect(integerInWords(19)).toBe("Nineteen");
    expect(integerInWords(42)).toBe("Forty-Two");
  });

  it("handles hundreds", () => {
    expect(integerInWords(100)).toBe("One Hundred");
    expect(integerInWords(305)).toBe("Three Hundred Five");
  });

  it("handles thousands", () => {
    expect(integerInWords(1000)).toBe("One Thousand");
    expect(integerInWords(1250)).toBe("One Thousand Two Hundred Fifty");
  });

  it("handles millions and billions", () => {
    expect(integerInWords(2_000_000)).toBe("Two Million");
    expect(integerInWords(1_000_000_000)).toBe("One Billion");
  });

  it("handles a number spanning every group", () => {
    expect(integerInWords(1_234_567_890)).toBe(
      "One Billion Two Hundred Thirty-Four Million Five Hundred Sixty-Seven Thousand Eight Hundred Ninety",
    );
  });
});

describe("amountInWordsPlaceholder", () => {
  it("omits the poisha part for a whole-taka amount", () => {
    expect(amountInWordsPlaceholder(1250)).toBe("Taka One Thousand Two Hundred Fifty Only");
  });

  it("includes the poisha part when present", () => {
    expect(amountInWordsPlaceholder(1250.5)).toBe(
      "Taka One Thousand Two Hundred Fifty and Poisha Fifty Only",
    );
  });

  it("handles zero taka", () => {
    expect(amountInWordsPlaceholder(0)).toBe("Taka Zero Only");
  });

  it("rounds to the nearest poisha", () => {
    expect(amountInWordsPlaceholder(10.004)).toBe("Taka Ten Only");
    expect(amountInWordsPlaceholder(10.006)).toBe("Taka Ten and Poisha One Only");
  });

  it("rejects a negative amount", () => {
    expect(() => amountInWordsPlaceholder(-5)).toThrow();
  });

  it("rejects a non-finite amount", () => {
    expect(() => amountInWordsPlaceholder(Number.NaN)).toThrow();
    expect(() => amountInWordsPlaceholder(Number.POSITIVE_INFINITY)).toThrow();
  });
});
