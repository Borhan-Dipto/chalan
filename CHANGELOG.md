# Changelog

## 2026-12-15
- Project scaffolding: Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 +
  Vitest, ESLint 9 flat config, CI (lint/typecheck/test/build on push/PR to main).
- Core challan data model (`src/lib/challan/types.ts`): shop branding, a line item, a recipient,
  and a full `Challan`, plus a `lineItemsTotal()` helper. 4 new unit tests.
