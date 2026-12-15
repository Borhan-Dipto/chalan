# Roadmap

Chalan is built in small, shippable steps — one item per working day. Each item must leave the
app building, linted and fully tested. Tick an item (`- [x]`) in the same commit that completes
it, and add a line to `CHANGELOG.md`.

Rules for every step:
- Real behaviour only: no filler commits, no placeholder features.
- Every change to `src/lib` comes with tests.
- "Done" means launched and able to make money, not just feature-complete — see Phase 3 below,
  and the owner's project doc `portfolio-strategy.md` for why.

## Phase 1 — Challan engine
- [x] Core types: shop/branding info, a challan line item, a full `Challan`
- [x] Sequential per-shop challan numbering scheme (e.g. `CH-0001`)
- [x] Bilingual (Bangla/English) field-label dictionary for challan text
- [ ] Amount-in-words helper — **placeholder only**, to be replaced once the sibling
      [taka](https://github.com/Borhan-Dipto/taka) library is published and can be imported for
      real; keep this one deliberately minimal rather than building a second, competing
      implementation to maintain

## Phase 2 — The app
- [ ] Single-order challan form: shop-branding fields (name, address; logo upload later)
- [ ] Print-styled challan page, printable / "Save as PDF" via the browser's own print dialog —
      deliberately not a PDF-rendering library on day one; revisit only if the roadmap calls for
      something a browser print can't do (e.g. server-generated PDFs for emailing)
- [ ] Batch generation from a CSV of orders
- [ ] Bangla / English interface toggle
- [ ] Dark mode
- [ ] Accessibility pass (keyboard, focus, contrast, screen-reader labels)

## Phase 3 — Launch: accounts, billing and go-live

A finished engine and a polished UI are not "done" — chalan is meant to be a real product a shop
owner can sign up for and pay for, not a portfolio demo. See the project's business-strategy doc
for the full reasoning; this phase is its checklist for chalan specifically.

- [ ] User accounts (email magic link or Google sign-in) — so a shop's logo, branding and order
      history persist instead of being re-entered every visit
- [ ] Pricing page: a free tier (limited challans/month, default template, maybe a watermark) and
      a paid tier (unlimited challans, custom branding, batch generation)
- [ ] Billing: manual bKash/Nagad payment + manual activation to start; move to SSLCommerz
      (bKash/Nagad/Rocket/cards) once there's real paying demand
- [ ] Usage limits enforced per plan (e.g. a free-tier monthly challan cap)
- [ ] Terms of Service and Privacy Policy — the app handles real shop branding and customer order
      data, so this is explicit, not boilerplate
- [ ] Production deploy on a real custom domain
- [ ] Launch bar met: a stranger lands on the page, understands the problem in one scroll, can
      try it free with their own order details, and can subscribe without emailing Borhan to ask
      how
