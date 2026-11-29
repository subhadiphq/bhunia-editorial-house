import { createFileRoute } from "@tanstack/react-router";
import { collectionHead, departments } from "@/lib/collections";
import { Breadcrumb, ContinueReading } from "@/components/collections/CollectionParts";
import { DepartmentCatalogue } from "@/components/collections/DepartmentCatalogue";
import { collectionImages } from "@/components/collections/images";
export const Route = createFileRoute("/collections/women")({
  head: () =>
    collectionHead(
      "Women",
      "The core womenswear department of BHUNIA. A creative vocabulary of silhouettes and individual expression.",
      "/collections/women",
    ),
  component: Women,
});
function Women() {
  const d = departments.women;
  const image = collectionImages.women;
  return (
    <>
      <div className="shell py-5">
        <Breadcrumb current="Women" />
      </div>
      <header className="tone-dark relative">
        <figure className="h-[70svh] min-h-[32rem] max-h-[48rem] overflow-hidden">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            fetchPriority="high"
            className="h-full w-full object-cover object-[50%_32%] brightness-[0.65]"
          />
          <figcaption className="caption absolute bottom-5 left-5 right-5 bg-background/90 p-3 text-foreground md:left-auto md:right-12">
            {image.caption}
          </figcaption>
        </figure>
        <div className="shell pointer-events-none absolute inset-0 flex flex-col justify-between py-10 pb-24">
          <p className="eyebrow">{d.role}</p>
          <h1 className="font-serif text-7xl font-light leading-none sm:text-8xl md:text-9xl">
            Women
          </h1>
        </div>
      </header>
      <section className="shell grid gap-8 py-16 md:grid-cols-12 md:py-24">
        <h2 className="max-w-[15ch] font-serif text-4xl font-light md:col-span-7 md:text-6xl">
          {d.line}
        </h2>
        <p className="max-w-md self-end text-sm leading-7 text-muted-foreground md:col-span-4 md:col-start-9">
          {d.note}
        </p>
      </section>
      <DepartmentCatalogue slug="women" />
      <ContinueReading story="the-art-of-seeing" label="The Art of Seeing" />
    </>
  );
}
