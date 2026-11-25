# BHUNIA — Design Milestone Tracker

Tracks progress against the staged roadmap in [BHUNIA-MASTER-BLUEPRINT.md](./BHUNIA-MASTER-BLUEPRINT.md).
**Last updated:** 2026-11-25

---

## Current status at a glance

- **Stage 1 — Design foundation + shell + homepage: COMPLETED (first pass).**
- **All remaining page work: PENDING.**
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

### Stage 2 — Editorial pages (The House, Journal) ⬜ Pending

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

**Stage 5 — Application Access page** (pulled forward ahead of Stages 2–4 if desired): it carries the most sensitive rules (selection disclaimer, fee placeholders, refund wording) and shapes how collection and product pages lead to it. Otherwise proceed in roadmap order with **Stage 2 — The House + Journal**.
