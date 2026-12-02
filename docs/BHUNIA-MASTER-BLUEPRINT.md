# BHUNIA — Master Website Design & Development Blueprint

**Project:** BHUNIA / FASHION HOUSE — design-source workspace
**Status:** Living document. Stage 1 (design foundation + shell + homepage) completed as first pass; Stage 2 (The House and BHUNIA JOURNAL) Stage 3 (Collections and departments) and Stage 4 (Piece Detail Experience template) completed; remaining page work pending.
**Last updated:** 2026-12-02

---

## 1. Purpose of this workspace

This project is the **visual / UI-UX design source** for BHUNIA FASHION HOUSE. It is a **new, separate project** and must never replace, remix, edit, or connect to the existing canonical project. The original Lovable project and its GitHub repository remain **canonical and untouched**.

- This workspace is **design source only**: no production backend, authentication, payments, email, analytics, or persistence.
- **GitHub is intentionally deferred** — do not connect a repository until the owner asks.
- New source will be integrated into the original project later via a **separate GitHub branch / pull request with tests**. No merge, publish, or deploy without the owner's explicit permission.

---

## 2. Brand identity

| Element | Decision |
|---|---|
| Name | **BHUNIA / FASHION HOUSE** |
| Tagline | **ROOTED IN THE EARTH. CRAFTED IN SILENCE.** |
| Creative direction | Architectural Practical Luxury × Quiet Luxury × restrained Avant-Garde; minimalism is one possible influence, never a universal constraint |
| Positioning | A high-end **editorial digital fashion house** with a global range of original design languages and cultural perspectives, not a conventional ecommerce shop or an India-only creative scope |
| Charcoal | `#171717` |
| Warm ivory | `#F3F0E8` |
| Muted stone | `#A69F91` |

Design tokens and typography utilities live in `src/styles.css`; components use semantic tokens and `tone-*` utilities, never raw colour values.

---

## 3. Editorial-first design principles

- The **entire website is editorial-first**, with **page-specific visual identities**: each page has its own layout logic, scale, and tone.
- Collections may explore Indian and other global cultures, contemporary design, traditional reinterpretation, expressive, artistic, experimental, minimal and functional directions. Originality, premium quality, craftsmanship, functionality, design integrity and thoughtful curation are the unifying ambitions—not unverified production claims.
- Collections terminology: **House Collection** (major creative body), **Department** (Men/Women/Bags/Accessories/Footwear), **Category** (department scope), **Piece** (individual original design), **Edition** (production/exclusivity policy), and **Collection Archive** (past collections).
- **No generic ecommerce templates**, no repeated two-column/grid layouts across pages, no excessive explanatory copy.
- Sharp corners, thin dividing lines, no gradients, no decorative shadows.
- Light editorial serif (Cormorant Garamond) for headlines; precise sans-serif (Geist) for body text.
- Animation respects `prefers-reduced-motion`.
- Accessibility is a standing requirement: keyboard focus, semantic structure, image alt text, adequate touch targets, and no horizontal overflow at mobile widths.

---

## 4. Planned public pages

- Home
- The House
- Journal — index and article
- Collections — index and detail
- Men
- Women
- Bags
- Accessories
- Footwear
- Piece Detail Experience
- Application Access
- Invitation states (private)
- Archive
- Owner Registry
- Contact
- FAQ
- Privacy
- Terms
- Shipping & Returns

**Compatibility note:** keep the old `/objects` route working when it is later replaced by the separate object categories (Bags, Accessories, Footwear).

---

## 5. Commerce boundaries (hard rules)

- **No public cart/basket, Add to Cart, Buy Now, direct order placement, public product checkout, or card-entry form** — anywhere, ever, in this design source.
- The **Application Fee is a separate future provider-hosted transaction**, not a product checkout. It is out of scope for this workspace.
- `src/test/no-commerce.test.ts` guards these rules and must keep passing.

---

## 6. Application Access rules

- The application form remains **non-persistent in design source**: no real applicant data, no real Application ID, no real success state, email, payment, refund, or registry. Any such element shown is a clearly labelled mock.
- **Before applying**, the page must disclose that **selection is not guaranteed and rejection is possible**.
- The **Application Fee does not buy priority**, and **paying more cannot improve selection**.
- **Latest proposed House rule: the Application Fee is NON-REFUNDABLE, including when an applicant is not selected. This is not active or legally binding; it requires legal counsel review and fair exception/appeal handling.**
- Undecided placeholders (do not invent values): fee amount, currency, exact charging terms, payment provider, selection/purchase deadline, and invitation expiry.
- **Proposed rule:** a selected applicant who declines or fails to acquire by the stated deadline forfeits the Application Fee and is barred from reapplying. This and the non-refundable fee rule **must not be activated or presented as binding** until legal counsel review and fair exception/appeal handling are defined. Piece-specific approved exact price is separate from Application Fee; approximate brand positioning is not a Piece price.

---

## 7. Product, quota, and registry rules

- A **sold-out exact design is never reproduced**.
- **Country quotas** are researched and frozen before each application window. No invented percentages and no automatic transfer of unused quota.
- The **Owner Registry is anonymous by default** — never show buyer identity.
- **No invented prices, dates, quantities, origin, suppliers, materials, production claims, or founding year.** Concept/draft content is always labelled as such.
- The **family retail heritage of 25+ years must not be misrepresented as the age of BHUNIA Fashion House**.
- **THE EVERYDAY FORM remains a concept preview** until the owner says otherwise.
- The family clothing trade began in **1998**, spanning fabrics and ready-made garments. This is not BHUNIA's founding year, which remains unknown; no family-business location is asserted.
- BHUNIA is an independent Indian fashion house emerging from family retail experience, not the old shop renamed. Its international outlook is aspirational, not a claim of current international operations.

---

## 8. Staged roadmap

| Stage | Scope | Status |
|---|---|---|
| 1 | Design foundation (tokens, typography), site shell (header, footer, mobile menu), homepage | **Completed — first pass** |
| 2 | Editorial pages: The House; Journal index, Issue 01, six articles, categories, archive and visual notes | **Completed** |
| 3 | Collections index/detail and departments: Men, Women, Bags, Accessories, Footwear | **Completed — design-source presentation, empty approved records and labelled preview templates** |
| 4 | Piece Detail Experience page | **Completed — unpopulated, gated template; no approved Piece records** |
| 5 | Application Access and private Invitation states | Pending |
| 6 | Archive and Owner Registry | Pending |
| 7 | Support and policies: Contact, FAQ, Privacy, Terms, Shipping & Returns | Pending |
| 8 | Responsive QA and accessibility pass | Pending |
| 9 | Documentation handoff | Pending |
| 10 | Original-project integration workflow: separate GitHub branch/PR with tests, owner approval before any merge/publish/deploy | Pending |

---

## 9. Definition of done (per milestone)

1. Distinctive, editorial, visually polished, not template-like.
2. No public ecommerce purchase controls.
3. Concept/draft content clearly labelled.
4. Keyboard focus, semantic structure, reduced motion, image alt text, and touch targets considered.
5. No horizontal overflow at mobile widths.
6. No publish or deploy.
