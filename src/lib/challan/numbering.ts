/**
 * Sequential per-shop challan numbering (e.g. `CH-0001`). Deliberately a pure function over a
 * sequence number rather than anything stateful — Phase 1 has no storage yet, so *where* the
 * next sequence number comes from (an account's own counter, eventually) is a Phase 3 concern;
 * this module only has to turn "shop X's 7th challan" into a consistent, readable number and
 * back again.
 */

const DEFAULT_PREFIX = "CH";
const MIN_DIGITS = 4;

export interface ChallanNumberOptions {
  /** Short, shop-level prefix. Defaults to "CH" for a generic challan; a shop could eventually
   *  use its own initials once accounts exist. */
  prefix?: string;
}

/**
 * Builds a challan number like `CH-0001` from a 1-based sequence number. Pads to at least
 * `MIN_DIGITS` digits, but grows beyond that rather than truncating once a shop passes 9999
 * challans — losing the uniqueness guarantee at scale would be worse than an unevenly padded
 * number.
 */
export function generateChallanNumber(sequence: number, options: ChallanNumberOptions = {}): string {
  if (!Number.isInteger(sequence) || sequence < 1) {
    throw new Error(`generateChallanNumber: sequence must be a positive integer, got ${sequence}`);
  }
  const prefix = options.prefix?.trim() || DEFAULT_PREFIX;
  const digits = String(sequence).padStart(MIN_DIGITS, "0");
  return `${prefix}-${digits}`;
}

/**
 * The inverse of `generateChallanNumber`: pulls the sequence number back out of a challan number
 * string, or returns `null` if it doesn't look like one (wrong shape, not actually numeric). Used
 * for display/lookup, not for re-deriving the "next" sequence — that still comes from wherever
 * the real counter lives once accounts exist.
 */
export function parseChallanNumber(challanNumber: string, options: ChallanNumberOptions = {}): number | null {
  const prefix = options.prefix?.trim() || DEFAULT_PREFIX;
  const match = challanNumber.match(new RegExp(`^${prefix}-(\\d+)$`));
  if (!match) return null;
  const sequence = Number.parseInt(match[1], 10);
  return Number.isInteger(sequence) && sequence >= 1 ? sequence : null;
}
