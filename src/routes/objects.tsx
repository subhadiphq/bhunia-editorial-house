import { createFileRoute } from "@tanstack/react-router";
import { collectionHead } from "@/lib/collections";
import { Breadcrumb, DepartmentLink } from "@/components/collections/CollectionParts";
export const Route = createFileRoute("/objects")({
  head: () =>
    collectionHead(
      "Objects",
      "Bags, Accessories and Footwear: three departments within BHUNIA Collections.",
      "/objects",
    ),
  component: Objects,
});
function Objects() {
  return (
    <section className="shell py-12 md:py-24">
      <Breadcrumb current="Objects" />
      <p className="eyebrow mt-12 text-muted-foreground">Bags / Accessories / Footwear</p>
      <h1 className="mt-6 font-serif text-6xl font-light md:text-8xl">Objects</h1>
      <p className="mt-8 max-w-lg text-sm leading-7 text-muted-foreground">
        Three distinct departments within Collections. No approved pieces are presented yet.
      </p>
      <nav aria-label="Object departments" className="mt-12 divide-y border-y">
        {(["bags", "accessories", "footwear"] as const).map((s) => (
          <DepartmentLink
            key={s}
            slug={s}
            className="flex w-full justify-between py-7 font-serif text-3xl"
          >
            {s === "bags" ? "Bags" : s === "accessories" ? "Accessories" : "Footwear"}
            <span aria-hidden>↗</span>
          </DepartmentLink>
        ))}
      </nav>
    </section>
  );
}
