import { createFileRoute } from "@tanstack/react-router";
import { collectionHead, departments } from "@/lib/collections";
import { Breadcrumb, ContinueReading } from "@/components/collections/CollectionParts";
import { DepartmentCatalogue } from "@/components/collections/DepartmentCatalogue";
export const Route = createFileRoute("/collections/accessories")({
  head: () =>
    collectionHead(
      "Accessories",
      "A selective department of functional details and smaller objects within BHUNIA.",
      "/collections/accessories",
    ),
  component: Accessories,
});
function Accessories() {
  const d = departments.accessories;
  return (
    <>
      <header className="shell pt-8 pb-16 md:pb-24">
        <Breadcrumb current="Accessories" />
        <p className="eyebrow mt-10 text-muted-foreground">{d.role}</p>
        <h1 className="mt-6 break-words font-serif text-5xl font-light leading-none sm:text-7xl lg:text-8xl">
          Accessories
        </h1>
        <div className="mt-14 grid gap-10 border-t pt-10 md:grid-cols-12">
          <p className="eyebrow text-muted-foreground md:col-span-3">Detail / Object / Function</p>
          <div className="md:col-span-8">
            <h2 className="max-w-[19ch] font-serif text-4xl font-light md:text-6xl">{d.line}</h2>
            <p className="mt-8 max-w-md text-sm leading-7 text-muted-foreground">{d.note}</p>
          </div>
        </div>
      </header>
      <section className="tone-stone">
        <div className="shell grid gap-8 py-14 md:grid-cols-12 md:py-20">
          <p className="caption text-muted-foreground md:col-span-3">
            An editorial space
            <br />
            Not a Piece presentation
          </p>
          <p className="max-w-[18ch] font-serif text-4xl font-light leading-tight md:col-span-8 md:text-6xl">
            Small in scale.
            <br />
            <em>Not in consideration.</em>
          </p>
        </div>
      </section>
      <DepartmentCatalogue slug="accessories" />
      <ContinueReading story="the-art-of-seeing" label="The Art of Seeing" />
    </>
  );
}
