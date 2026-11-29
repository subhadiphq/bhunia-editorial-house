import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  collectionHead,
  departmentSlugs,
  departments,
  publishedCollections,
  visibleStatus,
} from "@/lib/collections";
import {
  ContinueReading,
  DepartmentLink,
  EditionNote,
  EmptyState,
} from "@/components/collections/CollectionParts";
import { collectionImages } from "@/components/collections/images";
export const Route = createFileRoute("/collections/")({
  head: () =>
    collectionHead(
      "Collections",
      "The creative bodies of work and five departments of BHUNIA. No approved House Collection is currently presented.",
      "/collections",
    ),
  component: CollectionsHome,
});
function CollectionsHome() {
  const current = publishedCollections().filter((c) => c.status !== "Archived");
  const image = collectionImages.campaign;
  return (
    <>
      <header className="tone-dark relative">
        <figure className="relative h-[72svh] min-h-[31rem] max-h-[50rem] overflow-hidden">
          <img
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            fetchPriority="high"
            className="h-full w-full object-cover object-[48%_30%]"
          />
          <figcaption className="caption absolute bottom-5 right-5 left-5 bg-background/90 px-3 py-2 text-foreground md:left-auto md:right-12">
            {image.caption}
          </figcaption>
        </figure>
        <div className="shell pointer-events-none absolute inset-0 flex flex-col justify-between py-8 pb-24 md:py-12 md:pb-28">
          <p className="eyebrow">BHUNIA / Fashion House</p>
          <div>
            <h1 className="font-serif text-6xl font-light leading-none sm:text-8xl lg:text-9xl">
              Collections
            </h1>
            <p className="mt-5 max-w-[24ch] font-serif text-2xl leading-snug md:text-3xl">
              Different expressions.
              <br />
              <em>A coherent House.</em>
            </p>
          </div>
        </div>
      </header>
      <section className="shell grid gap-8 py-16 md:grid-cols-12 md:py-24">
        <p className="eyebrow text-muted-foreground md:col-span-3">Creative independence</p>
        <div className="md:col-span-8">
          <h2 className="font-serif text-4xl font-light leading-tight md:text-6xl">
            A point of view,
            <br />
            <em>not a single aesthetic.</em>
          </h2>
          <p className="mt-8 max-w-xl text-sm leading-7 text-muted-foreground">
            BHUNIA’s creative outlook is global. Indian and other cultural perspectives,
            contemporary ideas and traditional reinterpretations may inform a House
            Collection—expressive, experimental, minimal or functional, as its own direction
            requires.
          </p>
          <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">
            Originality, premium quality, craftsmanship, functionality, design integrity and
            thoughtful curation are the unifying ambitions.
          </p>
          <a
            href="#departments"
            className="eyebrow mt-8 inline-flex min-h-12 items-center gap-4 border-b"
          >
            Discover the departments
            <ArrowDown size={16} aria-hidden />
          </a>
        </div>
      </section>
      <section className="tone-stone">
        <div className="shell py-16 md:py-24">
          <p className="eyebrow mb-8 text-muted-foreground">
            House Collection / Featured presentation
          </p>
          {current.length ? (
            current.map((c) => (
              <Link
                key={c.slug}
                to="/collections/$slug"
                params={{ slug: c.slug }}
                className="block border-t py-10"
              >
                <p className="caption">{visibleStatus(c)}</p>
                <h2 className="mt-4 font-serif text-4xl md:text-6xl">{c.name} ↗</h2>
                <p className="mt-5 max-w-xl text-sm leading-7">{c.concept}</p>
              </Link>
            ))
          ) : (
            <EmptyState title="The first presentation is still to come.">
              <p>
                No real, approved House Collection has been supplied for this design source. No
                collection title, release date or live availability is announced.
              </p>
              <p className="mt-4">
                The existing THE EVERYDAY FORM study remains a provisional concept, not an approved
                House Collection.
              </p>
            </EmptyState>
          )}
          <Link
            to="/collections/$slug"
            params={{ slug: "preview" }}
            className="caption link-quiet mt-8 inline-flex min-h-11 items-center"
          >
            View Collection presentation · unpopulated design preview ↗
          </Link>
        </div>
      </section>
      <section
        id="departments"
        aria-labelledby="department-title"
        className="shell scroll-mt-24 py-20 md:py-32"
      >
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-6">
          <h2 id="department-title" className="font-serif text-4xl font-light md:text-6xl">
            The departments
          </h2>
          <p className="caption text-muted-foreground">Five perspectives within the House</p>
        </div>
        <ol className="border-t">
          {departmentSlugs.map((slug, i) => (
            <li key={slug} className="border-b">
              <DepartmentLink
                slug={slug}
                className="group grid w-full grid-cols-[2rem_1fr_auto] gap-4 py-7 md:grid-cols-[4rem_1fr_16rem_auto] md:py-10"
              >
                <span className="caption text-muted-foreground">0{i + 1}</span>
                <span className="font-serif text-4xl font-light sm:text-5xl md:text-6xl">
                  {departments[slug].label}
                </span>
                <span className="caption hidden text-muted-foreground md:block">
                  {departments[slug].role}
                </span>
                <ArrowUpRight size={24} aria-hidden className="shrink-0" />
              </DepartmentLink>
            </li>
          ))}
        </ol>
      </section>
      <section className="border-t">
        <div className="shell grid gap-8 py-16 md:grid-cols-12 md:py-24">
          <p className="eyebrow text-muted-foreground md:col-span-3">Collection Archive</p>
          <div className="md:col-span-8">
            <h2 className="font-serif text-4xl font-light md:text-5xl">
              A place for what came before.
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-muted-foreground">
              Past House Collections will belong here when there is a verified history to present.
              The archive is currently empty.
            </p>
            <Link
              to="/collections/archive"
              className="eyebrow mt-8 inline-flex min-h-12 items-center gap-5 border-b"
            >
              Enter the Collection Archive
              <ArrowUpRight size={18} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
      <EditionNote />
      <ContinueReading />
    </>
  );
}
