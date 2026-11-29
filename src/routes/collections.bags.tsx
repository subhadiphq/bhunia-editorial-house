import { createFileRoute } from "@tanstack/react-router";
import { collectionHead, departments } from "@/lib/collections";
import { Breadcrumb, ContinueReading, StudyFigure } from "@/components/collections/CollectionParts";
import { DepartmentCatalogue } from "@/components/collections/DepartmentCatalogue";
import { collectionImages } from "@/components/collections/images";
export const Route = createFileRoute("/collections/bags")({
  head: () =>
    collectionHead(
      "Bags",
      "Bags, the supporting department of BHUNIA: everyday function, carrying and object design.",
      "/collections/bags",
    ),
  component: Bags,
});
function Bags() {
  const d = departments.bags;
  return (
    <>
      <header className="shell pt-8 pb-16 md:pb-24">
        <Breadcrumb current="Bags" />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-b pb-8">
          <h1 className="font-serif text-7xl font-light leading-none md:text-9xl">Bags</h1>
          <p className="eyebrow text-muted-foreground">{d.role}</p>
        </div>
        <div className="mt-12 grid items-center gap-10 md:grid-cols-12">
          <StudyFigure
            image={collectionImages.bags}
            eager
            className="mx-auto w-full max-w-lg md:col-span-6 md:col-start-4"
          />
          <h2 className="font-serif text-3xl font-light md:col-span-3 md:col-start-1 md:row-start-1">
            {d.line}
          </h2>
          <p className="max-w-md text-sm leading-7 text-muted-foreground md:col-span-3 md:col-start-10 md:row-start-1">
            {d.note}
          </p>
        </div>
      </header>
      <DepartmentCatalogue slug="bags" />
      <ContinueReading story="the-language-of-material" label="The Language of Material" />
    </>
  );
}
