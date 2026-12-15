/**
 * The bilingual (Bangla/English) field-label dictionary for challan text — the words that print
 * on the challan itself (and, later, the UI around it): "Invoice No", "Date", line-item column
 * headers, and so on. Mirrors the *idea* behind hisab's `upload/i18n.ts` (a plain `Record<Locale,
 * T>` so the compiler itself enforces both locales having every key) but is written fresh here,
 * scoped to challan vocabulary only — hisab's dictionary covers its own upload/results screens,
 * which have no overlap with a challan's own printed fields.
 */
export type Locale = "en" | "bn";

export const DEFAULT_LOCALE: Locale = "en";

export interface ChallanLabels {
  documentTitle: string;
  challanNumberLabel: string;
  dateLabel: string;
  fromLabel: string;
  toLabel: string;
  phoneLabel: string;
  addressLabel: string;
  itemColumn: string;
  quantityColumn: string;
  unitPriceColumn: string;
  lineTotalColumn: string;
  goodsTotalLabel: string;
  codAmountLabel: string;
}

export const CHALLAN_LABELS: Record<Locale, ChallanLabels> = {
  en: {
    documentTitle: "Delivery Challan",
    challanNumberLabel: "Challan No",
    dateLabel: "Date",
    fromLabel: "From",
    toLabel: "To",
    phoneLabel: "Phone",
    addressLabel: "Address",
    itemColumn: "Item",
    quantityColumn: "Qty",
    unitPriceColumn: "Unit Price",
    lineTotalColumn: "Total",
    goodsTotalLabel: "Goods Total",
    codAmountLabel: "Amount to Collect (COD)",
  },
  bn: {
    documentTitle: "ডেলিভারি চালান",
    challanNumberLabel: "চালান নং",
    dateLabel: "তারিখ",
    fromLabel: "প্রেরক",
    toLabel: "প্রাপক",
    phoneLabel: "ফোন",
    addressLabel: "ঠিকানা",
    itemColumn: "পণ্য",
    quantityColumn: "পরিমাণ",
    unitPriceColumn: "একক মূল্য",
    lineTotalColumn: "মোট",
    goodsTotalLabel: "পণ্যের মোট মূল্য",
    codAmountLabel: "সংগ্রহযোগ্য টাকা (COD)",
  },
};

/** Looks up the label set for a locale, falling back to `DEFAULT_LOCALE` for anything not
 *  recognised (e.g. a stray value from stored/user input) rather than throwing — a challan should
 *  always be able to render in some language. */
export function getChallanLabels(locale: string): ChallanLabels {
  return CHALLAN_LABELS[locale as Locale] ?? CHALLAN_LABELS[DEFAULT_LOCALE];
}
