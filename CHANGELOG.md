# Changelog

## 2026-12-15
- Project scaffolding: Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 +
  Vitest, ESLint 9 flat config, CI (lint/typecheck/test/build on push/PR to main).
- Core challan data model (`src/lib/challan/types.ts`): shop branding, a line item, a recipient,
  and a full `Challan`, plus a `lineItemsTotal()` helper. 4 new unit tests.
- Sequential per-shop challan numbering (`src/lib/challan/numbering.ts`): turns a 1-based sequence
  number into a challan number like `CH-0001`, growing past 4 digits rather than truncating once a
  shop passes 9,999 challans; `parseChallanNumber()` reverses it for lookup/display. 12 new unit
  tests.
- Bilingual (Bangla/English) field-label dictionary for challan text (`src/lib/challan/labels.ts`):
  the words printed on the challan itself — "Challan No", "From"/"To", line-item column headers,
  the COD-amount label — with a typed `Record<Locale, ChallanLabels>` so the compiler refuses a
  locale missing a key, and `getChallanLabels()` falling back to English for an unrecognised
  locale value. 4 new unit tests.
- Amount-in-words placeholder (`src/lib/challan/amount-in-words-placeholder.ts`): a minimal
  English, international-grouping ("thousand"/"million") number-to-words converter so a challan
  can print a "Taka ... Only" line today. Explicitly flagged in the file itself as a stand-in —
  the sibling `taka` library is the real source of truth for BD-convention (lakh/crore) amounts
  in words, in Bangla, once it's published; this file should be deleted and replaced with a real
  import at that point. 12 new unit tests. Phase 1 (the challan engine) is now complete.
