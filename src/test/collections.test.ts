import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import {
  departments,
  editionPrinciples,
  houseCollections,
  pieces,
  publishedCollections,
  publishedPieces,
  visibleStatus,
  type HouseCollection,
  type Piece,
} from "@/lib/collections";
import { routeTree } from "@/routeTree.gen";

const approvedCollection: HouseCollection = {
  slug: "test-collection",
  name: "Test collection",
  approved: true,
  published: true,
  legallyReady: false,
  concept: "Test concept",
  departments: ["men"],
  pieceSlugs: ["test-piece"],
  journalSlugs: [],
  images: [],
};

const approvedPiece: Piece = {
  slug: "test-piece",
  name: "Test piece",
  reference: "TEST-01",
  collectionSlug: "test-collection",
  department: "men",
  category: "Shirts",
  approved: true,
  published: true,
  story: "Test story",
  images: [],
};

describe("Collections architecture", () => {
  it("keeps all five exact department category scopes", () => {
    expect(
      Object.fromEntries(
        Object.entries(departments).map(([slug, department]) => [slug, department.categories]),
      ),
    ).toEqual({
      men: [
        "Shirts",
        "T-shirts",
        "Trousers",
        "Jackets & Overshirts",
        "Co-ordinated Sets",
        "Signature Pieces",
      ],
      women: [
        "Shirts & Tops",
        "Trousers",
        "Skirts",
        "Dresses",
        "Jackets & Outerwear",
        "Co-ordinated Sets",
        "Signature Pieces",
      ],
      bags: ["Backpacks", "Everyday Bags", "Structured Bags", "Utility Bags", "Signature Bags"],
      accessories: [
        "Belts",
        "Wallets",
        "Card Holders",
        "Small Leather Goods",
        "Selected Functional Accessories",
      ],
      footwear: ["Slippers", "Slides", "Sandals"],
    });
  });

  it("ships no invented public collection or Piece records", () => {
    expect(houseCollections).toEqual([]);
    expect(pieces).toEqual([]);
    expect(publishedCollections()).toEqual([]);
    expect(publishedPieces()).toEqual([]);
  });

  it("shows access statuses only for approved, published and legally ready collections", () => {
    expect(visibleStatus({ ...approvedCollection, status: "Application Open" })).toBeUndefined();
    expect(
      visibleStatus({ ...approvedCollection, status: "Application Open", legallyReady: true }),
    ).toBe("Application Open");
    expect(visibleStatus({ ...approvedCollection, status: "Presented" })).toBe("Presented");
    expect(visibleStatus({ ...approvedCollection, status: "Archived" })).toBe("Archived");
    expect(
      visibleStatus({ ...approvedCollection, published: false, status: "Presented" }),
    ).toBeUndefined();
    expect(
      visibleStatus({ ...approvedCollection, approved: false, status: "Archived" }),
    ).toBeUndefined();
  });

  it("publishes a Piece only when its collection, department and category agree", () => {
    expect(publishedPieces([approvedPiece], [approvedCollection])).toEqual([approvedPiece]);
    expect(publishedPieces([{ ...approvedPiece, published: false }], [approvedCollection])).toEqual(
      [],
    );
    expect(
      publishedPieces([{ ...approvedPiece, department: "women" }], [approvedCollection]),
    ).toEqual([]);
    expect(
      publishedPieces([{ ...approvedPiece, category: "Sandals" }], [approvedCollection]),
    ).toEqual([]);
    expect(publishedPieces([approvedPiece], [{ ...approvedCollection, pieceSlugs: [] }])).toEqual(
      [],
    );
  });

  it("retains edition principles without representing them as live access", () => {
    expect(editionPrinciples).toEqual({
      reproduceExactSoldOutDesign: false,
      quotaFrozenBeforeApplications: true,
      unusedQuotaAutomaticallyTransferred: false,
      ownerIdentityPublicByDefault: false,
    });
  });

  it("resolves Collections, departments, previews, archive and compatibility routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const cases = [
      ["/collections", "/collections/"],
      ["/collections/", "/collections/"],
      ["/collections/men", "/collections/men"],
      ["/collections/women", "/collections/women"],
      ["/collections/bags", "/collections/bags"],
      ["/collections/accessories", "/collections/accessories"],
      ["/collections/footwear", "/collections/footwear"],
      ["/collections/archive", "/collections/archive"],
      ["/collections/preview", "/collections/$slug"],
      ["/pieces/preview", "/pieces/$slug"],
      ["/men", "/men"],
      ["/women", "/women"],
      ["/objects", "/objects"],
    ] as const;

    for (const [path, routeId] of cases) {
      expect(router.matchRoutes(path).at(-1)?.routeId, path).toBe(routeId);
    }
  });
});
