import { createFileRoute, Outlet } from "@tanstack/react-router";
import { CollectionNav } from "@/components/collections/CollectionParts";
export const Route = createFileRoute("/collections")({ component: CollectionsLayout });
function CollectionsLayout() {
  return (
    <div className="[&_h1]:tracking-normal [&_h2]:tracking-normal [&_h3]:tracking-normal">
      <CollectionNav />
      <Outlet />
    </div>
  );
}
