import type { PieceDetailFields } from "./piece-contract";

// Browser-safe presentation contracts. Empty by design: no approved House records supplied.
export const departments = {
  men: {
    label: "Men",
    role: "Core fashion department",
    line: "Expression, in every proportion.",
    note: "A space for changing silhouettes, individual character and the possibilities of everyday dress.",
    categories: [
      "Shirts",
      "T-shirts",
      "Trousers",
      "Jackets & Overshirts",
      "Co-ordinated Sets",
      "Signature Pieces",
    ],
  },
  women: {
    label: "Women",
    role: "Core fashion department",
    line: "Many forms. One perspective.",
    note: "Fluid or structured. Familiar or unexpected. A creative vocabulary open to different ways of dressing.",
    categories: [
      "Shirts & Tops",
      "Trousers",
      "Skirts",
      "Dresses",
      "Jackets & Outerwear",
      "Co-ordinated Sets",
      "Signature Pieces",
    ],
  },
  bags: {
    label: "Bags",
    role: "Supporting department",
    line: "An object. A purpose. A point of view.",
    note: "Carrying as a design consideration: the relationship between an object, its function and its place in daily life.",
    categories: ["Backpacks", "Everyday Bags", "Structured Bags", "Utility Bags", "Signature Bags"],
  },
  accessories: {
    label: "Accessories",
    role: "Selective department",
    line: "The detail has a language of its own.",
    note: "A selective consideration of smaller objects, personal function and the detail that completes an expression.",
    categories: [
      "Belts",
      "Wallets",
      "Card Holders",
      "Small Leather Goods",
      "Selected Functional Accessories",
    ],
  },
  footwear: {
    label: "Footwear",
    role: "Selective department",
    line: "A different ground for expression.",
    note: "A focused scope of open footwear, where movement, everyday function and design integrity can meet.",
    categories: ["Slippers", "Slides", "Sandals"],
  },
} as const;
export type DepartmentSlug = keyof typeof departments;
export const departmentSlugs = Object.keys(departments) as DepartmentSlug[];
export const internalWorkflow = [
  "Research",
  "Design Development",
  "Sampling",
  "Quality Review",
  "Approval",
  "Publication",
] as const;
export const publicStatuses = [
  "Presented",
  "Application Open",
  "Application Closed",
  "Allocation in Progress",
  "Fully Allocated",
  "Archived",
] as const;
export type PublicStatus = (typeof publicStatuses)[number];
export interface EditorialImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}
export interface HouseCollection {
  slug: string;
  name: string;
  approved: boolean;
  published: boolean;
  status?: PublicStatus;
  legallyReady: boolean;
  concept: string;
  departments: DepartmentSlug[];
  pieceSlugs: string[];
  journalSlugs: string[];
  images: EditorialImage[];
  researchContext?: string;
  designLanguage?: string;
  verifiedConstruction?: string;
  editionNotes?: string;
  accessInformation?: string;
}
export interface Piece extends PieceDetailFields {
  slug: string;
  name: string;
  reference: string;
  collectionSlug: string;
  department: DepartmentSlug;
  category: string;
  approved: boolean;
  published: boolean;
  story: string;
  images: (EditorialImage & { approved?: boolean })[];
  verifiedMaterial?: string;
  verifiedConstruction?: string;
  fitOrDimensions?: string;
  functionNotes?: string;
  care?: string;
  editionNotes?: string;
  accessInformation?: string;
}
export const houseCollections: readonly HouseCollection[] = [];
export const pieces: readonly Piece[] = [];
export const editionPrinciples = {
  reproduceExactSoldOutDesign: false,
  quotaFrozenBeforeApplications: true,
  unusedQuotaAutomaticallyTransferred: false,
  ownerIdentityPublicByDefault: false,
} as const;
export function isDepartment(slug: string): slug is DepartmentSlug {
  return Object.hasOwn(departments, slug);
}
export function publishedCollections(records: readonly HouseCollection[] = houseCollections) {
  return records.filter((c) => c.approved && c.published);
}
export function getCollection(slug: string) {
  return publishedCollections().find((c) => c.slug === slug);
}
export function visibleStatus(collection: HouseCollection): PublicStatus | undefined {
  if (!collection.approved || !collection.published) return undefined;
  if (collection.status === "Presented" || collection.status === "Archived")
    return collection.status;
  return collection.legallyReady ? collection.status : undefined;
}
export function publishedPieces(
  records: readonly Piece[] = pieces,
  collections: readonly HouseCollection[] = houseCollections,
) {
  return records.filter(
    (piece) =>
      piece.approved &&
      piece.published &&
      (!piece.specifications || piece.specifications.department === piece.department) &&
      publishedCollections(collections).some(
        (c) =>
          c.slug === piece.collectionSlug &&
          c.departments.includes(piece.department) &&
          c.pieceSlugs.includes(piece.slug),
      ) &&
      (departments[piece.department].categories as readonly string[]).includes(piece.category),
  );
}
export function getPiece(slug: string) {
  return publishedPieces().find((p) => p.slug === slug);
}
export function categorySearch(input: Record<string, unknown>): { category?: string } {
  return typeof input["category"] === "string" ? { category: input["category"] } : {};
}
export function collectionHead(title: string, description: string, path: string) {
  const url = `https://bhunia-editorial-house.lovable.app${path}`;
  return {
    meta: [
      { title: `${title} — BHUNIA Collections` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — BHUNIA Collections` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
