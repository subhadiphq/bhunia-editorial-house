import { createFileRoute } from "@tanstack/react-router";
import { collectionHead, departments } from "@/lib/collections";
import { Breadcrumb, ContinueReading, StudyFigure } from "@/components/collections/CollectionParts";
import { DepartmentCatalogue } from "@/components/collections/DepartmentCatalogue";
import { collectionImages } from "@/components/collections/images";
export const Route = createFileRoute("/collections/men")({
  head: () =>
    collectionHead(
      "Men",
      "The core menswear department of BHUNIA. Explore its category scope and future editorial presentations.",
      "/collections/men",
    ),
  component: Men,
});
function Men() {
  const d = departments.men;
  return (
    <>
      <header className="shell pt-8 pb-16 md:pb-24">
        <Breadcrumb current="Men" />
        <div className="mt-8 grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow text-muted-foreground">{d.role}</p>
            <h1 className="mt-6 font-serif text-7xl font-light leading-none md:text-9xl">Men</h1>
            <h2 className="mt-10 max-w-[18ch] font-serif text-4xl font-light md:text-5xl">
              {d.line}
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground">{d.note}</p>
          </div>
          <StudyFigure
            image={collectionImages.men}
            eager
            className="md:col-span-4 md:col-start-9"
          />
        </div>
      </header>
      <DepartmentCatalogue slug="men" />
      <ContinueReading />
    </>
  );
}
