import { createFileRoute, notFound } from "@tanstack/react-router";
import { departments, getPiece, isDepartment, type DepartmentSlug } from "@/lib/collections";
import { Unavailable } from "@/components/collections/CollectionParts";
import { PiecePresentation } from "@/components/collections/PiecePresentation";
import { pieceHead } from "@/lib/piece-presentation";
export const Route = createFileRoute("/pieces/$slug")({
  validateSearch: (
    input: Record<string, unknown>,
  ): { department?: DepartmentSlug; category?: string | undefined } => {
    const department =
      typeof input["department"] === "string" && isDepartment(input["department"])
        ? input["department"]
        : "men";
    const category =
      typeof input["category"] === "string" &&
      (departments[department].categories as readonly string[]).includes(input["category"])
        ? input["category"]
        : undefined;
    // Always set category (undefined when invalid) so a raw, unvalidated parent value cannot leak through.
    return { department, category };
  },
  loader: ({ params }) => {
    if (params.slug === "preview") return null;
    const piece = getPiece(params.slug);
    if (!piece) throw notFound();
    return piece;
  },
  head: ({ params, loaderData }) => pieceHead(loaderData, params.slug),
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
