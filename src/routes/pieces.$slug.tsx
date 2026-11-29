import { createFileRoute, notFound } from "@tanstack/react-router";
import {
  collectionHead,
  departments,
  getPiece,
  isDepartment,
  type DepartmentSlug,
} from "@/lib/collections";
import { Unavailable } from "@/components/collections/CollectionParts";
import { PiecePresentation } from "@/components/collections/PresentationTemplates";
export const Route = createFileRoute("/pieces/$slug")({
  validateSearch: (
    input: Record<string, unknown>,
  ): { department?: DepartmentSlug; category?: string } => {
    const department =
      typeof input["department"] === "string" && isDepartment(input["department"])
        ? input["department"]
        : "men";
    const category =
      typeof input["category"] === "string" &&
      (departments[department].categories as readonly string[]).includes(input["category"])
        ? input["category"]
        : undefined;
    return { department, ...(category ? { category } : {}) };
  },
  loader: ({ params }) => {
    if (params.slug === "preview") return null;
    const piece = getPiece(params.slug);
    if (!piece) throw notFound();
    return piece;
  },
  head: ({ params, loaderData }) => {
    const head = collectionHead(
      loaderData?.name ??
        (params.slug === "preview" ? "Piece presentation preview" : "Piece unavailable"),
      loaderData?.story ??
        "An unpopulated, category-aware Piece presentation in the BHUNIA design source. No original design is implied.",
      `/pieces/${encodeURIComponent(params.slug)}`,
    );
    return loaderData
      ? head
      : { ...head, meta: [...head.meta, { name: "robots", content: "noindex" }] };
  },
  notFoundComponent: () => <Unavailable piece />,
  errorComponent: () => <Unavailable piece error />,
  component: PieceDetail,
});
function PieceDetail() {
  const search = Route.useSearch();
  return (
    <PiecePresentation
      piece={Route.useLoaderData()}
      {...(search.department ? { department: search.department } : {})}
      {...(search.category ? { category: search.category } : {})}
    />
  );
}
