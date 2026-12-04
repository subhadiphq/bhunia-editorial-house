import { createFileRoute, Link } from "@tanstack/react-router";
import { collectionHead, publishedCollections } from "@/lib/collections";
import { Breadcrumb, ContinueReading, EmptyState } from "@/components/collections/CollectionParts";
export const Route = createFileRoute("/collections/archive")({
  head: () =>
    collectionHead(
      "Collection Archive",
      "A record of past approved House Collections. No archived collections are currently presented.",
      "/collections/archive",
    ),
  component: CollectionArchive,
});
const archiveEntryFields = [
  "House Collection name",
  "Presentation period",
  "Departments included",
  "Selected Pieces",
  "Edition note",
  "Related Journal stories",
] as const;

function CollectionArchive() {
  const archive = publishedCollections().filter((c) => c.status === "Archived");
  return (
    <>
      <header className="shell pt-8 pb-16 md:pb-24">
        <Breadcrumb current="Collection Archive" />
        <p className="eyebrow mt-12 text-muted-foreground">The House / Past presentations</p>
        <h1 className="mt-6 font-serif text-5xl font-light leading-tight sm:text-7xl lg:text-8xl">
          Collection
          <br />
          <em>Archive</em>
        </h1>
        <p className="mt-8 max-w-lg text-sm leading-7 text-muted-foreground">
          A collection’s place in the House continues beyond its presentation. This is reserved for
          a verified record—not an invented past.
        </p>
      </header>
      <section className="shell pb-20 md:pb-28">
        {archive.length ? (
          archive.map((c) => (
            <Link
              key={c.slug}
              to="/collections/$slug"
              params={{ slug: c.slug }}
              className="block border-t py-8"
            >
              <h2 className="font-serif text-4xl">{c.name} ↗</h2>
              <p className="caption mt-3">Archived</p>
            </Link>
          ))
        ) : (
          <EmptyState title="No archived collections yet.">
            <p>
              No past, approved House Collections are supplied. There are no historical release
              dates, editions or archival photographs to present.
            </p>
          </EmptyState>
        )}
        <section
          aria-labelledby="entry-template"
          className="mt-16 border border-dashed p-6 md:p-10"
        >
          <p className="eyebrow text-muted-foreground">Preview · Entry template · Not a record</p>
          <h2 id="entry-template" className="mt-4 font-serif text-3xl md:text-4xl">
            How an archive entry will read
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
            The layout a verified past House Collection would take. Every field stays empty until
            the House approves real information.
          </p>
          <dl className="mt-8 divide-y border-y">
            {archiveEntryFields.map((field) => (
              <div
                key={field}
                className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6"
              >
                <dt className="min-w-0 text-sm">{field}</dt>
                <dd className="caption text-muted-foreground">[ Awaiting verified record ]</dd>
              </div>
            ))}
          </dl>
        </section>
        <Link
          to="/collections"
          className="eyebrow link-quiet mt-8 inline-flex min-h-12 items-center"
        >
          ← Return to Collections
        </Link>
      </section>
      <ContinueReading />
    </>
  );
}
