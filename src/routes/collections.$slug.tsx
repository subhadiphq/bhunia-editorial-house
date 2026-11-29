import { createFileRoute, notFound } from "@tanstack/react-router";
import { collectionHead, getCollection } from "@/lib/collections";
import { Unavailable } from "@/components/collections/CollectionParts";
import { CollectionPresentation } from "@/components/collections/PresentationTemplates";
export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    if (params.slug === "preview") return null;
    const collection = getCollection(params.slug);
    if (!collection) throw notFound();
    return collection;
  },
  head: ({ params, loaderData }) => {
    const head = collectionHead(
      loaderData?.name ??
        (params.slug === "preview" ? "Collection presentation preview" : "Collection unavailable"),
      loaderData?.concept ??
        "Unpopulated House Collection presentation in the BHUNIA design source. No approved release is implied.",
      `/collections/${encodeURIComponent(params.slug)}`,
    );
    return loaderData
      ? head
      : { ...head, meta: [...head.meta, { name: "robots", content: "noindex" }] };
  },
  notFoundComponent: () => <Unavailable />,
  errorComponent: () => <Unavailable error />,
  component: CollectionDetail,
});
function CollectionDetail() {
  return <CollectionPresentation collection={Route.useLoaderData()} />;
}
