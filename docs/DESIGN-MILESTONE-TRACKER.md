# BHUNIA — Design Milestone Tracker

Tracks progress against the staged roadmap in [BHUNIA-MASTER-BLUEPRINT.md](./BHUNIA-MASTER-BLUEPRINT.md).
**Last updated:** 2026-11-25

---

## Current status at a glance

- **Stage 1 — Design foundation + shell + homepage: COMPLETED (first pass).**
- **Stage 2 — The House: COMPLETED. Journal index/article: PENDING.**
- **All other remaining page work: PENDING.**
- Workspace remains design source only: no backend, auth, payments, email, analytics, or persistence. GitHub intentionally not connected. Nothing published or deployed.

---

## Stage log

### Stage 1 — Design foundation, shell, homepage ✅ (first pass, 2026-11-25)

Delivered:

- Design tokens and typography in `src/styles.css` (charcoal `#171717`, warm ivory `#F3F0E8`, muted stone `#A69F91`; Cormorant Garamond + Geist; sharp corners, thin rules, no gradients).
- Site shell in `src/components/site/`: centred text wordmark header, six-item navigation, Objects hover menu (Bags / Accessories / Footwear marked "Soon"), framed Application Access button, full-screen numbered mobile menu, editorial footer.
- Homepage in `src/routes/index.tsx`: full-screen campaign hero, brand entry statement, THE EVERYDAY FORM concept preview (labelled "Concept preview · Provisional"), staggered Men/Women/Objects imagery, two product stories (labelled "Illustrative · Not available"), full-width material close-up, Journal preview beside Archive / Owner Registry panel, Application Access section with selection disclaimer.
- Holding pages via `src/routes/$section.tsx` for all unbuilt sections.
- Commerce guard test `src/test/no-commerce.test.ts` — fails if cart / Buy Now / checkout controls are ever added.

Verified: no horizontal overflow at desktop and mobile widths, no build errors, no-commerce test passing.

Known limitations:

- All nine photos are AI-generated placeholders; product imagery is generic, not BHUNIA designs.
- Wordmark is typed text, not a final logo.
- No keyboard-only walkthrough or screen-reader test performed yet.
- Hero headline sizing and mobile "Illustrative" label placement were adjusted after visual checks but not re-verified visually.

### Stage 2 — Editorial pages — The House completed; Journal pending

The House delivered (2026-11-25):

- Dedicated `/the-house` editorial page with eight chapters: Identity, Philosophy, Heritage, Creative Approach, Collections, Edition & Ownership, Future Direction, Closing / Explore.
- Distinct type-led, image-led and asymmetric compositions using existing illustrative assets only; no new imagery or packages.
- Family clothing-trade year 1998 explicitly separated from BHUNIA's unknown founding year; fabrics and ready-made garments identified without location or historical-image claims.
- Aspirational international outlook and edition policy, without availability, quantities, owner data or invented achievements.
- Minimal The House destination updates in the existing header (desktop/mobile), footer and homepage entry; other holding pages retained.
- Existing tokens and site shell unchanged; no backend, application-flow changes, publication or deployment.

Limitations: all imagery remains AI-generated and illustrative; no real family/shop archive photographs or actual BHUNIA product imagery. Journal index and article remain pending.

Verified: automatic build OK; all five tests across three files pass (including no-commerce and heritage facts); new page/fact/test files pass lint. Desktop 1536px and mobile 390px/320px checks show no horizontal overflow, all images loaded and no browser errors. Header, footer, homepage entry and closing links were exercised; Collections and Journal still reach holding pages. Full-project lint remains unsuccessful with 88 formatting errors and six warnings in existing files; unrelated files were not reformatted. No screen-reader audit performed.

### Stage 3 — Collections & departments (Men, Women, Bags, Accessories, Footwear) ⬜ Pending

Note: keep old `/objects` compatibility when splitting into separate object categories.

### Stage 4 — Product Details ⬜ Pending

### Stage 5 — Application Access & private Invitation states ⬜ Pending

Sensitive rules to honour: selection-not-guaranteed disclosure before applying; fee buys no priority; full refund for non-selected applicants; fee amount/currency/terms/refund period/provider/invitation expiry are undecided placeholders; forfeiture rule stays inactive until legal approval; form non-persistent (mock IDs/success only).

### Stage 6 — Archive & Owner Registry ⬜ Pending

Registry anonymous by default; never show buyer identity.

### Stage 7 — Support & policies (Contact, FAQ, Privacy, Terms, Shipping & Returns) ⬜ Pending

### Stage 8 — Responsive QA & accessibility pass ⬜ Pending

### Stage 9 — Documentation handoff ⬜ Pending

### Stage 10 — Original-project integration ⬜ Pending

Separate GitHub branch/PR with tests into the canonical project; no merge/publish/deploy without owner's permission. Original project remains canonical and untouched until then.

---

## Recommended next milestone

**Stage 2 — Journal index + article** to complete the editorial milestone. Stage 5 — Application Access remains an optional earlier priority if requested, due to its sensitive selection, fee and refund rules.
