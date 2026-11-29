import { createFileRoute } from "@tanstack/react-router";
import { collectionHead, departments } from "@/lib/collections";
import { Breadcrumb, ContinueReading } from "@/components/collections/CollectionParts";
import { DepartmentCatalogue } from "@/components/collections/DepartmentCatalogue";
export const Route = createFileRoute("/collections/footwear")({
  head: () =>
    collectionHead(
      "Footwear",
      "The selective Footwear department of BHUNIA, scoped to Slippers, Slides and Sandals.",
      "/collections/footwear",
    ),
  component: Footwear,
});
function Footwear() {
  const d = departments.footwear;
  return (
    <>
      <div className="shell py-6">
        <Breadcrumb current="Footwear" />
      </div>
      <header className="tone-dark">
        <div className="shell py-14 md:py-24">
          <p className="eyebrow text-muted-foreground">{d.role}</p>
          <h1 className="mt-8 font-serif text-6xl font-light leading-none sm:text-8xl md:text-9xl">
            Footwear
          </h1>
          <div className="mt-14 grid gap-8 border-t pt-8 md:grid-cols-12">
            <h2 className="max-w-[17ch] font-serif text-3xl font-light md:col-span-7 md:text-5xl">
              {d.line}
            </h2>
            <p className="max-w-md text-sm leading-7 text-muted-foreground md:col-span-4 md:col-start-9">
              {d.note}
            </p>
          </div>
        </div>
      </header>
      <section className="shell py-14 md:py-20" aria-label="Footwear scope">
        <ol className="grid gap-8 md:grid-cols-3">
          {d.categories.map((category, i) => (
            <li key={category} className="border-b pb-8">
              <span className="caption text-muted-foreground">0{i + 1} / Category</span>
              <p className="mt-6 font-serif text-4xl font-light md:text-5xl">{category}</p>
            </li>
          ))}
        </ol>
        <p className="caption mt-6 text-muted-foreground">
          Category scope only. No verified footwear imagery or approved pieces are supplied.
        </p>
      </section>
      <DepartmentCatalogue slug="footwear" />
      <ContinueReading story="beyond-the-silhouette" label="Beyond the Silhouette" />
    </>
  );
}
