# Chalan · চালান

**Bilingual invoices and delivery challans for Bangladeshi online shops — generated in seconds, not hand-written.**

> 🚧 In active development. Follow progress in [ROADMAP.md](./ROADMAP.md) and [CHANGELOG.md](./CHANGELOG.md).

## The problem

Small online shops in Bangladesh hand-write or cobble together invoices and delivery challans in
Word or Excel for every order — one at a time, often needed in both Bangla and English for the
same shipment, and inconsistent from one order to the next. During a busy packing window, that's
slow and unprofessional-looking.

## What Chalan does (planned)

Chalan generates a branded, bilingual (Bangla/English) invoice and delivery challan for a single
order or a whole batch from a CSV, ready to print or save as a PDF. It's built as a sibling to
[hisab](https://github.com/Borhan-Dipto/hisab) and
[order-guard](https://github.com/Borhan-Dipto/order-guard) for the same shop-owner customer, and
is meant to depend on [taka](https://github.com/Borhan-Dipto/taka) (once published) for writing
amounts in words — see [ROADMAP.md](./ROADMAP.md) for the exact sequencing.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Vitest. Challan data modelling,
numbering and formatting logic lives in framework-free `src/lib`; the UI is in `src/app`.

## Privacy

Chalan is not yet handling any real shop data — this section will be filled in, and a proper
Privacy Policy added, before it asks for a shop's branding (logo, name, address) or any customer's
order details (name, address, phone). See the launch checklist in [ROADMAP.md](./ROADMAP.md).

## Status

Just started — see [ROADMAP.md](./ROADMAP.md) for what's built and what's next.

## License

MIT — see [LICENSE](./LICENSE).
