import { describe, expect, it } from "vitest";
import {
  houseCollections,
  pieces,
  publishedPieces,
  type HouseCollection,
  type Piece,
} from "@/lib/collections";
import {
  approvedAccess,
  approvedGallery,
  approvedPrice,
  measurementValue,
  pieceHead,
  validMeasurements,
} from "@/lib/piece-presentation";
import { specificationScopes } from "@/lib/piece-contract";

const parent: HouseCollection = {
  slug: "test-house",
  name: "Test only",
  approved: true,
  published: true,
  legallyReady: true,
  concept: "Test only",
  departments: ["men", "women", "bags", "accessories", "footwear"],
  pieceSlugs: ["test-piece"],
  journalSlugs: [],
  images: [],
};
const piece: Piece = {
  slug: "test-piece",
  name: "Test only",
  reference: "TEST",
  collectionSlug: parent.slug,
  department: "men",
  category: "Shirts",
  approved: true,
  published: true,
  story: "Test only",
  images: [],
};

describe("Piece publication and commercial safety", () => {
  it("keeps public records and all preview data empty", () => {
    expect(houseCollections).toEqual([]);
    expect(pieces).toEqual([]);
    expect(publishedPieces()).toEqual([]);
    expect(approvedPrice(piece)).toBeUndefined();
    expect(approvedAccess(piece)).toBeUndefined();
    expect(approvedGallery(piece)).toEqual([]);
  });
  it("requires Piece approval, publication, parent membership and matching specification department", () => {
    expect(publishedPieces([piece], [parent])).toEqual([piece]);
    for (const change of [
      { approved: false },
      { published: false },
      { category: "Sandals" },
      { collectionSlug: "absent" },
    ] as const) {
      expect(publishedPieces([{ ...piece, ...change }], [parent])).toEqual([]);
    }
    expect(publishedPieces([piece], [{ ...parent, approved: false }])).toEqual([]);
    expect(publishedPieces([piece], [{ ...parent, published: false }])).toEqual([]);
    expect(publishedPieces([piece], [{ ...parent, pieceSlugs: [] }])).toEqual([]);
    expect(publishedPieces([piece], [{ ...parent, departments: ["women"] }])).toEqual([]);
    expect(
      publishedPieces([{ ...piece, specifications: { department: "bags" } }], [parent]),
    ).toEqual([]);
  });
  it("requires separate explicit exact-price approval and a valid positive amount and ISO currency", () => {
    const priced = { ...piece, price: { amount: 1234.56, currency: "USD", approved: true } };
    expect(approvedPrice(priced, [parent])).toEqual({
      amount: 1234.56,
      currency: "USD",
      approved: true,
    });
    expect(
      approvedPrice({ ...priced, price: { ...priced.price, approved: false } }, [parent]),
    ).toBeUndefined();
    for (const amount of [0, -1, NaN, Infinity, 1.234])
      expect(
        approvedPrice({ ...priced, price: { ...priced.price, amount } }, [parent]),
      ).toBeUndefined();
    for (const currency of ["usd", "XYZ", "", "US"])
      expect(
        approvedPrice({ ...priced, price: { ...priced.price, currency } }, [parent]),
      ).toBeUndefined();
    expect(approvedPrice({ ...priced, published: false }, [parent])).toBeUndefined();
    expect(
      approvedPrice({ ...priced, price: { amount: 120, currency: "JPY", approved: true } }, [
        parent,
      ]),
    ).toBeDefined();
    expect(
      approvedPrice({ ...priced, price: { amount: 120.5, currency: "JPY", approved: true } }, [
        parent,
      ]),
    ).toBeUndefined();
  });
  it("keeps access readiness independent from price and content approval", () => {
    const access = { approved: true, legallyReady: true, status: "Application Open" as const };
    expect(approvedAccess({ ...piece, access }, [parent])).toEqual(access);
    expect(
      approvedAccess({ ...piece, access: { ...access, approved: false } }, [parent]),
    ).toBeUndefined();
    expect(
      approvedAccess({ ...piece, access: { ...access, legallyReady: false } }, [parent]),
    ).toBeUndefined();
    expect(
      approvedAccess({ ...piece, access }, [{ ...parent, legallyReady: false }]),
    ).toBeUndefined();
    expect(approvedAccess({ ...piece, published: false, access }, [parent])).toBeUndefined();
    expect(approvedAccess({ ...piece, approved: false, access }, [parent])).toBeUndefined();
    expect(approvedAccess(piece, [parent])).toBeUndefined();
  });
  it("requires separately approved imagery with descriptions, captions and valid dimensions", () => {
    const image = {
      src: "/test.jpg",
      alt: "Test view",
      caption: "Test caption",
      width: 400,
      height: 500,
      approved: true,
    };
    expect(approvedGallery({ ...piece, images: [image] })).toEqual([image]);
    for (const change of [
      { approved: false },
      { alt: "" },
      { caption: "" },
      { width: 0 },
      { height: NaN },
    ]) {
      expect(approvedGallery({ ...piece, images: [{ ...image, ...change }] })).toEqual([]);
    }
    expect(
      approvedGallery({
        ...piece,
        images: [
          { src: "/concept.jpg", alt: "Concept", caption: "Concept", width: 400, height: 500 },
        ],
      }),
    ).toEqual([]);
  });
  it("converts supplied centimetres to inches without introducing measurements", () => {
    expect(validMeasurements()).toEqual([]);
    expect(
      validMeasurements([
        { label: "Width", cm: 25.4 },
        { label: "Invalid", cm: -1 },
        { label: "", cm: 5 },
      ]),
    ).toEqual([{ label: "Width", cm: 25.4 }]);
    expect(measurementValue(25.4, "in")).toBe("10");
    expect(measurementValue(25.4, "cm")).toBe("25.4");
  });
  it("preserves all five category-aware information scopes", () => {
    expect(specificationScopes.men).toEqual([
      "Available sizes",
      "Garment measurements",
      "Fit / silhouette",
      "Fit notes",
      "Model information",
      "Garment care",
    ]);
    expect(specificationScopes.women).toEqual(specificationScopes.men);
    expect(specificationScopes.bags).toEqual([
      "Dimensions",
      "Strap / carry details",
      "Capacity / storage",
      "Pockets / compartments",
      "Weight",
      "Hardware",
      "Materials",
      "Care",
    ]);
    expect(specificationScopes.accessories).toEqual([
      "Dimensions",
      "Material / finish",
      "Function",
      "Compatibility",
      "Care",
    ]);
    expect(specificationScopes.footwear).toEqual([
      "Foot measurement guidance",
      "Size chart",
      "Fit",
      "Sole",
      "Upper",
      "Construction",
      "Care",
    ]);
  });
  it("keeps previews and unavailable pages noindex and never assigns a preview social image", () => {
    const preview = pieceHead(null, "preview").meta;
    expect(preview).toContainEqual({ name: "robots", content: "noindex" });
    expect(preview.some((m) => "property" in m && m.property === "og:image")).toBe(false);
    expect(pieceHead(undefined, "absent").meta).toContainEqual({
      name: "robots",
      content: "noindex",
    });
    const image = {
      src: "https://example.com/verified-test.jpg",
      alt: "Test",
      caption: "Test",
      width: 400,
      height: 500,
      approved: true,
    };
    expect(pieceHead({ ...piece, images: [image] }, piece.slug).meta).toContainEqual({
      property: "og:image",
      content: image.src,
    });
    expect(pieceHead({ ...piece, images: [image] }, piece.slug).meta).toContainEqual({
      name: "twitter:image",
      content: image.src,
    });
  });
});
