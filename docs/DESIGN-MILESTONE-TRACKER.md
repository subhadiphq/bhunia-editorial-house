# BHUNIA — Design Milestone Tracker

Tracks progress against the staged roadmap in [BHUNIA-MASTER-BLUEPRINT.md](./BHUNIA-MASTER-BLUEPRINT.md).
**Last updated:** 2026-12-02

---

## Current status at a glance

- **Stage 1 — Design foundation + shell + homepage: COMPLETED (first pass).**
- **Stage 2 — The House and BHUNIA JOURNAL: COMPLETED.**
- **Stage 3 — Collections and five departments: COMPLETED (design-source presentation).**
- **Stage 4 — Piece Detail Experience: COMPLETED (unpopulated, gated template).**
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

### Stage 2 — Editorial pages — The House and Journal completed

The House delivered (2026-11-25):

- Dedicated `/the-house` editorial page with eight chapters: Identity, Philosophy, Heritage, Creative Approach, Collections, Edition & Ownership, Future Direction, Closing / Explore.
- Distinct type-led, image-led and asymmetric compositions using existing illustrative assets only; no new imagery or packages.
- Family clothing-trade year 1998 explicitly separated from BHUNIA's unknown founding year; fabrics and ready-made garments identified without location or historical-image claims.
- Aspirational international outlook and edition policy, without availability, quantities, owner data or invented achievements.
- Minimal The House destination updates in the existing header (desktop/mobile), footer and homepage entry; other holding pages retained.
- Existing tokens and site shell unchanged; no backend, application-flow changes, publication or deployment.

BHUNIA JOURNAL delivered (2026-11-27):

- `/journal` and `/journal/` resolve to the same editorial cover, with featured story, five latest editorials, category index, visual sequence and closing links.
- `/journal/issue-01`, `/journal/archive` and `/journal/visual-notes` provide contents, the Issue 01-only archive and an image-led conceptual sequence.
- All six approved article slugs and all six category routes resolve. Article pages use four hero compositions, semantic breadcrumbs, complete standfirsts, visual breaks, pull quotes, supplied references, computed approximate reading times, previous/next and two related stories.
- Every approved introduction and all 36 section bodies were compared programmatically with the original full manuscripts; all match. Exact titles, subtitles, categories and section order are retained, along with all 16 supplied reference links.
- Article 06 retains the 1998 family clothing-trade fact, including fabrics and ready-made garments, and explicitly says this is not BHUNIA's founding year. International outlook, application-led access and ownership records remain intentions, not current operations.
- Conceptual-image captions explicitly exclude BHUNIA products, archives and documentary records. No authors, publication dates, schedules, applications, payments, persistence or commerce controls were added.
- The House page and unrelated homepage/site-shell compositions were not redesigned. Existing Journal navigation links were retained.

Verified: 11 tests across four files pass, including exact manuscript structure, all route variants, supplied references, heritage facts, app routing and no-commerce guards. Targeted Journal lint passes. Automatic build reports OK. Playwright checked 51 route/viewport combinations at 1440px, 390px and 320px: no horizontal overflow, missing alt text, non-conceptual captions, broken visible images, incomplete metadata or browser errors. Previous/next and category breadcrumb navigation were exercised, and representative desktop/mobile screenshots were visually inspected.

Limitations: all imagery remains AI-generated, conceptual and illustrative; no real family/shop archive photographs or actual BHUNIA product imagery. Reference links are the owner-supplied sources, not a new independent research audit. No full screen-reader audit or complete keyboard-only walkthrough was performed. Collections and other unbuilt sections remain holding pages.

### Stage 3 — Collections & departments (Men, Women, Bags, Accessories, Footwear) ✅ Completed (2026-11-29)

Delivered:

- `/collections` with a campaign opening, creative-independence statement, truthful featured-presentation empty state, five department entries, Collection Archive entry, edition principles and related Journal / The House links.
- Distinct `/collections/men`, `/collections/women`, `/collections/bags`, `/collections/accessories` and `/collections/footwear` department compositions with their exact approved category scopes and interactive, accessible category filters.
- `/collections/archive` with a truthful empty archive, plus `/collections/preview` as an explicitly unpopulated, `noindex` Collection Detail template.
- `/pieces/preview` as an explicitly unpopulated, category-aware Piece presentation with neutral imagery, missing-information states and no live access claims.
- Browser-safe presentation contracts in `src/lib/collections.ts`: House Collection, Department, Category, Piece and Edition terminology; publication, legal-readiness, collection-membership and category-validation gates. Public records remain empty because no approved collection or Piece content was supplied.
- Shared navigation through `src/components/site/SiteLink.tsx`; desktop Objects department links, purpose-built mobile department links, footer department destinations and keyboard focus containment. Existing homepage, The House and Journal links now lead to the completed Collections destinations without editorial-content rewrites.
- Compatibility preserved: `/men` and `/women` redirect permanently to their department pages; `/objects` remains an Objects hub linking to Bags, Accessories and Footwear.
- Reduced-motion handling now removes both animation/transition duration and delay so mobile-menu content is immediately visible.

Verified:

- 33 tests across six files pass, including route rendering for every Collections/department/archive/preview page, mobile department navigation and Escape/focus behaviour, exact category scopes, publication/legal-readiness gates, Piece/category integrity, compatibility route resolution and no-commerce/no-persistence safeguards.
- Targeted lint passes for all Collections, navigation and new test files. Automatic production build and typecheck report `build OK`.
- Playwright checked 48 route/viewport combinations at 1440px, 1536px, 390px and 320px: one semantic page heading, complete metadata, loaded images, meaningful alt text, conceptual captions, valid link targets, no horizontal overflow and no console/runtime errors.
- Desktop skip-link and keyboard Objects-submenu navigation passed. Mobile focus wrapping, Escape focus restoration, department navigation and immediate reduced-motion visibility passed. Representative desktop/mobile screenshots were visually inspected.

Limitations:

- No approved House Collection, Piece, material, release, edition or availability records exist; preview routes demonstrate structure only and do not represent original BHUNIA designs.
- Existing imagery remains conceptual AI illustration. No full screen-reader audit was performed; automated and keyboard checks do not replace one.
- Full-project lint still reports 49 pre-existing formatting errors and six Fast Refresh warnings in unrelated legacy shell/homepage/UI files. Those files were not reformatted. The route-rendering test harness also emits jsdom-only document-shell warnings; the real-browser pass has no console errors.

### Stage 4 — Piece Detail Experience ✅ Completed (2026-12-02)

- `/pieces/$slug` with `/pieces/preview` (noindex): breadcrumb Collections → Department → Piece, identity panel, Commercial & Access panel, accessible gallery (thumbnails, arrow keys, Radix enlarged-image dialog with Escape and focus return) with neutral empty state, Design Story, Material & Craftsmanship, Function & Use, category-aware specifications for all five departments (cm/inch only when real values exist), Edition & Ownership policy, related content only from approved records, Department/Collections/Archive navigation.
- Gates: publication requires approved + published + valid parent House Collection/department/category; price requires separate approval plus valid amount/currency; access requires approval and legal readiness of Piece and Collection; images require approval, alt, caption and dimensions. Public House Collection and Piece arrays remain empty.
- Fix: Piece query validation now always overrides `category`, so an out-of-scope value (e.g. footwear `Boots`) can no longer pass through from the root route's raw search.
- Verification: 49/49 tests pass (8 files); typecheck clean; targeted lint clean; production build OK. Chromium QA at 1440, 1536, 390 and 320px: six preview query variants plus an unknown slug per width — exactly one h1, noindex present, no horizontal overflow, no broken or missing-alt images, no empty/`#` links, no forms or purchase/apply wording, no console/runtime errors; keyboard focus visible; footer navigation link exercised.
- Limitations: no approved Pieces or real imagery, so the gallery and lightbox are verified only by the jsdom UI test, not in a real browser with images; no backend, application or fee flow; no full screen-reader audit.

### Stage 5 — Application Access & private Invitation states ⬜ Pending

Sensitive rules to honour: selection is not guaranteed; fee buys no priority. Latest proposed House policy: Application Fee is NON-REFUNDABLE, including non-selection; a selected applicant declining or failing to acquire by the stated deadline forfeits the fee and is barred from reapplying. Neither term is active or legally binding before legal counsel review and fair exception/appeal handling. Fee amount/currency/charging terms/provider/deadline/invitation expiry remain undecided. Piece-specific approved exact price is separate from Application Fee; approximate brand positioning is never a Piece price. No fee or forfeiture processing is implemented.

### Stage 6 — Archive & Owner Registry ⬜ Pending

Registry anonymous by default; never show buyer identity.

### Stage 7 — Support & policies (Contact, FAQ, Privacy, Terms, Shipping & Returns) ⬜ Pending

### Stage 8 — Responsive QA & accessibility pass ⬜ Pending

### Stage 9 — Documentation handoff ⬜ Pending

### Stage 10 — Original-project integration ⬜ Pending

Separate GitHub branch/PR with tests into the canonical project; no merge/publish/deploy without owner's permission. Original project remains canonical and untouched until then.

---

## Recommended next milestone

**Stage 5 — Application Access & private Invitation states** (design-only, no live fee, payment or forfeiture processing; proposed non-refundable fee terms pending legal review).

### Collections QA pass (2026-11-30)
- Routes checked in Chromium at 1440, 1536, 390 and 320px (68 route/width combinations): /, /the-house, /journal, /collections, five departments, /collections/archive, /collections/preview, /pieces/preview, unknown collection/piece slugs, and legacy /men, /women, /objects.
- Results: no horizontal overflow, no images without alt text, no broken images, exactly one h1 per page, no links without a destination, no runtime or console errors. Unknown slugs correctly return a 404 with the "unavailable" page.
- Automated: 33/33 tests pass; targeted Collections lint clean; production build passes.
- No code changes were needed in this pass.
- Pre-existing, unrelated: full-project lint reports 49 Prettier formatting errors in legacy files (e.g. src/components/site/ConceptLabel.tsx, Wordmark.tsx), left untouched.
- Remaining limits: imagery is conceptual AI illustration; no approved House Collection or Piece records exist, so detail pages show labelled previews only; no full screen-reader audit.
