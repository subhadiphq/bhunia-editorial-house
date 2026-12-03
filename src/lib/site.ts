// Central navigation + placeholder-page registry for the design source.
// Every slug now has a dedicated route; SiteLink maps each one.
export type SectionSlug =
  | "collections"
  | "men"
  | "women"
  | "objects"
  | "journal"
  | "the-house"
  | "application-access"
  | "archive"
  | "owner-registry"
  | "contact"
  | "privacy"
  | "terms"
  | "application-terms"
  | "faq"
  | "shipping-returns";

export const sections: Record<SectionSlug, { title: string; note: string }> = {
  collections: { title: "Collections", note: "Collection studies and releases." },
  men: { title: "Men", note: "Menswear studies." },
  women: { title: "Women", note: "Womenswear studies." },
  objects: { title: "Objects", note: "Bags, Accessories and Footwear." },
  journal: { title: "Journal", note: "Notes on form, material and process." },
  "the-house": { title: "The House", note: "The people and principles behind BHUNIA." },
  "application-access": {
    title: "Application Access",
    note: "Acquisition is by application and invitation. Terms remain in preparation.",
  },
  archive: {
    title: "Archive & Editions",
    note: "Closed editions. A sold-out design is never reproduced.",
  },
  "owner-registry": {
    title: "Owner Registry",
    note: "An anonymous record of editions. Owner identity is never shown.",
  },
  contact: { title: "Contact", note: "Correspondence with the house." },
  privacy: { title: "Privacy", note: "Policy in preparation." },
  terms: { title: "Terms of Use", note: "Policy in preparation." },
  "application-terms": { title: "Application Terms", note: "Draft only. Not a binding live term." },
  faq: { title: "FAQ", note: "Confirmed answers only." },
  "shipping-returns": { title: "Shipping & Returns", note: "Draft. Not effective." },
};

export const primaryNav: {
  slug: SectionSlug;
  label: string;
  children?: ("bags" | "accessories" | "footwear")[];
}[] = [
  { slug: "collections", label: "Collections" },
  { slug: "men", label: "Men" },
  { slug: "women", label: "Women" },
  { slug: "objects", label: "Objects", children: ["bags", "accessories", "footwear"] },
  { slug: "journal", label: "Journal" },
  { slug: "the-house", label: "The House" },
];
