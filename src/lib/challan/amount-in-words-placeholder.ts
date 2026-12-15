/**
 * PLACEHOLDER ONLY — a minimal amount-in-words helper so a challan can print a "Taka ... Only"
 * line before the real implementation exists. This is NOT the final version: the portfolio's
 * sibling `taka` library (https://github.com/Borhan-Dipto/taka, not yet published) is the real
 * source of truth for writing taka amounts in words, and is expected to do it properly — Bangla
 * digits, the South Asian lakh/crore grouping BD actually uses (not international
 * thousand/million/billion groups), and a Bangla-script word form, not just English. Once `taka`
 * is published, this file should be deleted and every call site should import from it instead —
 * see chalan's ROADMAP.md, which tracks that as its own item. Deliberately kept as small as
 * possible (English only, international grouping) rather than trying to get BD-convention
 * grouping right twice in two different repos.
 */

const ONES = [
  "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
  "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen",
  "Eighteen", "Nineteen",
];
const TENS = [
  "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety",
];

function threeDigitsInWords(n: number): string {
  const parts: string[] = [];
  if (n >= 100) {
    parts.push(`${ONES[Math.floor(n / 100)]} Hundred`);
    n %= 100;
  }
  if (n >= 20) {
    const tens = TENS[Math.floor(n / 10)];
    const ones = ONES[n % 10];
    parts.push(ones ? `${tens}-${ones}` : tens);
  } else if (n > 0) {
    parts.push(ONES[n]);
  }
  return parts.join(" ");
}

/** Converts a non-negative integer to English words using international (thousand/million)
 *  grouping. Exported for testing; `amountInWordsPlaceholder` is the function challan code
 *  should actually call. */
export function integerInWords(n: number): string {
  if (n === 0) return "Zero";
  const groups: [number, string][] = [
    [1_000_000_000, "Billion"],
    [1_000_000, "Million"],
    [1_000, "Thousand"],
    [1, ""],
  ];
  const parts: string[] = [];
  let remaining = n;
  for (const [size, label] of groups) {
    const count = Math.floor(remaining / size);
    if (count > 0) {
      parts.push(label ? `${threeDigitsInWords(count)} ${label}` : threeDigitsInWords(count));
      remaining %= size;
    }
  }
  return parts.join(" ").trim();
}

/**
 * Renders a taka amount as a words line, e.g. `amountInWordsPlaceholder(1250.5)` →
 * `"Taka One Thousand Two Hundred Fifty and Poisha Fifty Only"`. Rounds to the nearest poisha
 * (2 decimal places) first; a zero poisha part is omitted.
 *
 * PLACEHOLDER — see the file-level comment above. Do not treat this as BD-convention-correct;
 * it is intentionally the simplest thing that can print a real sentence today.
 */
export function amountInWordsPlaceholder(amount: number): string {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error(`amountInWordsPlaceholder: amount must be a non-negative finite number, got ${amount}`);
  }
  const rounded = Math.round(amount * 100);
  const taka = Math.floor(rounded / 100);
  const poisha = rounded % 100;

  const takaWords = `Taka ${integerInWords(taka)}`;
  if (poisha === 0) {
    return `${takaWords} Only`;
  }
  return `${takaWords} and Poisha ${integerInWords(poisha)} Only`;
}
