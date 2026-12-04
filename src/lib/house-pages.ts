// Content and metadata for Stages 5–7 pages. Every policy is draft, not effective, and pending legal review.
const SITE = "https://bhunia-editorial-house.lovable.app";

export function pageHead(title: string, description: string, path: string, noindex = false) {
  const url = `${SITE}${path}`;
  const full = `${title} — BHUNIA`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: url },
      ...(noindex ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** Marker shown on every policy page; tests assert it. */
export const DRAFT_MARKER = "Draft · Preview · Not effective · Legal review required";

export type PolicySlug = "privacy" | "terms" | "shipping-returns" | "application-terms";

export interface PolicySection {
  heading: string;
  body: string[];
  /** Facts that are undecided; rendered as visible placeholders, never filled in. */
  undecided?: string[];
}

export interface PolicyPage {
  title: string;
  path: `/${PolicySlug}`;
  summary: string;
  sections: PolicySection[];
}

const notice =
  "This page is a design-source draft. It is not in effect, creates no rights or obligations, and is not legal advice. Final wording requires review by qualified legal counsel.";

export const policies: Record<PolicySlug, PolicyPage> = {
  privacy: {
    title: "Privacy",
    path: "/privacy",
    summary: "How the House intends to treat personal information, once a real service exists.",
    sections: [
      { heading: "Status", body: [notice] },
      {
        heading: "What this design source collects",
        body: [
          "Nothing. This preview has no accounts, no analytics, no cookies set by the House, no forms that send data and no storage of any kind.",
        ],
      },
      {
        heading: "Intended principles",
        body: [
          "Collect only what an application genuinely needs. Keep the Owner Registry anonymous by default. Never show an owner's identity publicly.",
        ],
      },
      {
        heading: "Responsible entity and rights",
        body: ["These details will be confirmed before any personal data is processed."],
        undecided: [
          "Legal entity name",
          "Registered address",
          "Governing jurisdiction and applicable data-protection law",
          "Data retention periods",
          "Processors and service providers",
          "Privacy contact channel",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    path: "/terms",
    summary: "The intended terms for using the BHUNIA website.",
    sections: [
      { heading: "Status", body: [notice] },
      {
        heading: "Nature of the site",
        body: [
          "BHUNIA is an editorial fashion house. The site presents work; it does not sell Pieces publicly. Imagery shown in this preview is conceptual illustration and does not depict available products.",
        ],
      },
      {
        heading: "Intellectual property",
        body: ["Ownership and permitted-use terms will be defined with counsel."],
        undecided: ["Legal entity name", "Governing law and jurisdiction", "Dispute resolution"],
      },
    ],
  },
  "shipping-returns": {
    title: "Shipping & Returns",
    path: "/shipping-returns",
    summary: "Delivery and returns for acquired Pieces have not been decided.",
    sections: [
      { heading: "Status", body: [notice] },
      {
        heading: "Shipping",
        body: [
          "No Piece is currently available and no shipping service operates. No delivery region, carrier or timeline is offered.",
        ],
        undecided: [
          "Shipping regions",
          "Carriers",
          "Delivery timelines",
          "Shipping charges",
          "Duties and taxes",
        ],
      },
      {
        heading: "Returns",
        body: [
          "A returns policy will be defined, with counsel, before any acquisition is possible.",
        ],
        undecided: [
          "Return eligibility",
          "Return window",
          "Condition requirements",
          "Refund method and timing",
        ],
      },
    ],
  },
  "application-terms": {
    title: "Application Terms",
    path: "/application-terms",
    summary: "Proposed rules for application-led access. None are active.",
    sections: [
      { heading: "Status", body: [notice] },
      {
        heading: "Selection",
        body: [
          "Applying does not guarantee selection. An application may be declined.",
          "The Application Fee does not buy priority, and paying more cannot improve selection.",
        ],
      },
      {
        heading: "Proposed fee rule — not effective",
        body: [
          "Proposal under consideration: the Application Fee would be non-refundable, including when an applicant is not selected.",
          "Proposal under consideration: a selected applicant who declines, or does not acquire by a stated deadline, would forfeit the fee and could not reapply.",
          "Neither proposal is in effect. Both require qualified legal review and fair exception and appeal handling before they could ever apply.",
        ],
      },
      {
        heading: "Fee and Piece price are separate",
        body: [
          "A Piece's price is its own approved exact price. The Application Fee is a separate matter. Approximate brand positioning is not a Piece price.",
        ],
        undecided: [
          "Fee amount",
          "Currency",
          "When and how the fee is charged",
          "Payment provider",
          "Selection and acquisition deadline",
          "Invitation expiry",
          "Exception and appeal process",
        ],
      },
    ],
  },
};

export type InvitationState = "invited" | "pending" | "not-selected" | "closed";

export const invitationStates: Record<
  InvitationState,
  { label: string; heading: string; body: string }
> = {
  invited: {
    label: "Invited",
    heading: "An invitation has been extended.",
    body: "In a future service, this screen would explain the next step and its deadline. No deadline, Piece or price is set in this preview.",
  },
  pending: {
    label: "Under review",
    heading: "The application is under review.",
    body: "Review continues. Selection is not guaranteed. No review timeline has been decided.",
  },
  "not-selected": {
    label: "Not selected",
    heading: "The application was not selected.",
    body: "Selection is limited and not guaranteed. Any fee consequence is a proposal pending legal review and is not in effect.",
  },
  closed: {
    label: "Expired / closed",
    heading: "This invitation is no longer open.",
    body: "The period for this invitation has ended. Invitation expiry has not been decided for any real release.",
  },
};

export const faq: { q: string; a: string }[] = [
  {
    q: "Can I buy a Piece on this site?",
    a: "No. BHUNIA has no public sales. Acquisition is planned to be by application and invitation; this is not yet live.",
  },
  {
    q: "Does applying guarantee selection?",
    a: "No. Selection is not guaranteed and an application may be declined.",
  },
  {
    q: "Does paying more improve my chances?",
    a: "No. The Application Fee does not buy priority. Its amount, currency and terms have not been decided.",
  },
  {
    q: "Is the Application Fee refundable?",
    a: "The House is considering a non-refundable fee. This is a proposal only, not in effect, and requires legal review with fair exceptions and appeals.",
  },
  {
    q: "When was BHUNIA founded?",
    a: "BHUNIA's founding year has not been stated. The family clothing trade, spanning fabrics and ready-made garments, began in 1998; that is not the House's founding year.",
  },
  {
    q: "Will a sold-out design be made again?",
    a: "No. As House policy, an exact sold-out design is never reproduced.",
  },
  {
    q: "Is ownership public?",
    a: "No. The Owner Registry is intended to be anonymous by default. It does not yet exist.",
  },
  {
    q: "Are the images real products?",
    a: "No. Current imagery is conceptual illustration and does not depict available BHUNIA Pieces.",
  },
];
