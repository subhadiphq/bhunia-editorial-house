import { houseCollections, publishedPieces, type HouseCollection, type Piece } from "./collections";
import type { Measurement } from "./piece-contract";

export function isPublicPiece(
  piece: Piece,
  collections: readonly HouseCollection[] = houseCollections,
) {
  return publishedPieces([piece], collections).length === 1;
}

export function approvedPrice(
  piece: Piece,
  collections: readonly HouseCollection[] = houseCollections,
) {
  const price = piece.price;
  if (
    !isPublicPiece(piece, collections) ||
    !price?.approved ||
    !Number.isFinite(price.amount) ||
    price.amount <= 0 ||
    !Intl.supportedValuesOf("currency").includes(price.currency)
  )
    return undefined;
  const digits = new Intl.NumberFormat("en", {
    style: "currency",
    currency: price.currency,
  }).resolvedOptions().maximumFractionDigits;
  if (digits === undefined) return undefined;
  const scaled = price.amount * 10 ** digits;
  if (Math.abs(scaled - Math.round(scaled)) > 0.000001) return undefined;
  return price;
}

export function approvedAccess(
  piece: Piece,
  collections: readonly HouseCollection[] = houseCollections,
) {
  if (
    !isPublicPiece(piece, collections) ||
    !piece.access?.approved ||
    !piece.access.legallyReady ||
    !collections.some((c) => c.slug === piece.collectionSlug && c.legallyReady)
  )
    return undefined;
  return piece.access;
}

export function approvedGallery(piece: Piece) {
  return piece.images.filter(
    (image) =>
      image.approved === true &&
      image.src.trim() &&
      image.alt.trim() &&
      image.caption.trim() &&
      Number.isFinite(image.width) &&
      Number.isFinite(image.height) &&
      image.width > 0 &&
      image.height > 0,
  );
}

export function validMeasurements(measurements: readonly Measurement[] = []) {
  return measurements.filter((m) => m.label.trim() && Number.isFinite(m.cm) && m.cm > 0);
}

export function measurementValue(cm: number, unit: "cm" | "in") {
  return new Intl.NumberFormat("en", { maximumFractionDigits: 2 }).format(
    unit === "in" ? cm / 2.54 : cm,
  );
}

export function pieceHead(piece: Piece | null | undefined, slug: string) {
  const preview = slug === "preview";
  const title = piece?.name ?? (preview ? "Piece presentation preview" : "Piece unavailable");
  const description =
    piece?.description ??
    piece?.story ??
    "BHUNIA Piece presentation. No approved design is implied.";
  const image = piece
    ? approvedGallery(piece).find((i) => i.src.startsWith("https://"))
    : undefined;
  return {
    meta: [
      { title: `${title} — BHUNIA Fashion House` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — BHUNIA Fashion House` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(!piece ? [{ name: "robots", content: "noindex" }] : []),
      ...(image
        ? [
            { property: "og:image", content: image.src },
            { name: "twitter:image", content: image.src },
          ]
        : []),
    ],
  };
}
