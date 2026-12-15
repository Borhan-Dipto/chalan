/**
 * Core data model for a challan (a delivery challan and/or invoice). Deliberately
 * framework-free — no Next.js, no React — so it can be unit tested in isolation and reused from
 * both the single-order form and the CSV batch path once those exist (Phase 2).
 */

/** The shop's own branding, shown on every challan it issues. Logo is a URL/data URI once the
 *  upload feature exists (Phase 2); optional for now so a challan can be built and tested before
 *  that's wired up. */
export interface ShopBranding {
  shopName: string;
  address: string;
  phone?: string;
  logoUrl?: string;
}

/** A single line of goods on the challan — one SKU/description, a quantity and a unit price.
 *  Amounts are plain numbers in taka (no paisa subdivision modelled yet; see
 *  `amount-in-words.ts`'s own notes on why poisha is out of scope for now). */
export interface ChallanLineItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

/** Recipient (customer) details for a single challan. Phone/address are what a courier needs to
 *  actually deliver the order — kept here rather than folded into `ChallanLineItem` since they
 *  describe the challan as a whole, not any one line. */
export interface ChallanRecipient {
  name: string;
  phone: string;
  address: string;
}

/** A complete challan: who it's from, who it's going to, what's in it, and its own sequential
 *  number (see `numbering.ts`). `codAmount` is the amount to be collected on delivery — usually
 *  the line-item total, but kept as its own field since a shop may want to charge a different
 *  COD amount (e.g. a partial advance already paid) than the line items sum to. */
export interface Challan {
  challanNumber: string;
  issuedShop: ShopBranding;
  recipient: ChallanRecipient;
  lineItems: ChallanLineItem[];
  codAmount: number;
  issuedAt: Date;
}

/** Sum of `quantity * unitPrice` across every line item — the goods total before any COD
 *  adjustment. Exported separately from `Challan` itself so a caller can show "goods total" next
 *  to "amount to collect" without recomputing this by hand. */
export function lineItemsTotal(lineItems: ChallanLineItem[]): number {
  return lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
}
