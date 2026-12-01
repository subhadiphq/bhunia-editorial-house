import { Link } from "@tanstack/react-router";
import {
  departments,
  getCollection,
  publishedPieces,
  type DepartmentSlug,
  type Piece,
} from "@/lib/collections";
import {
  approvedAccess,
  approvedGallery,
  approvedPrice,
  isPublicPiece,
} from "@/lib/piece-presentation";
import { getArticle } from "@/lib/journal";
import { Breadcrumb, DepartmentLink, EditionNote } from "./CollectionParts";
import { PieceGallery } from "./PieceGallery";
import { PieceSpecifications } from "./PieceSpecifications";

function VerifiedFields({ fields }: { fields: [string, string | undefined][] }) {
  return (
    <dl className="grid gap-x-12 sm:grid-cols-2">
      {fields
        .filter(([, value]) => value?.trim())
        .map(([label, value]) => (
          <div key={label} className="border-t py-6">
            <dt className="caption text-muted-foreground tracking-normal">{label}</dt>
            <dd className="mt-3 text-sm leading-7">{value}</dd>
          </div>
        ))}
    </dl>
  );
}

export function PiecePresentation({
  piece: suppliedPiece,
  department = "men",
  category,
}: {
  piece: Piece | null;
  department?: DepartmentSlug;
  category?: string;
}) {
  // Defense in depth: unpublished content cannot be shown even when passed directly to this view.
  const piece = suppliedPiece && isPublicPiece(suppliedPiece) ? suppliedPiece : null;
  const preview = piece === null;
  const slug = piece?.department ?? department;
  const selectedCategory =
    piece?.category ??
    ((departments[slug].categories as readonly string[]).includes(category ?? "")
      ? category
      : undefined);
  const collection = piece ? getCollection(piece.collectionSlug) : undefined;
  const price = piece ? approvedPrice(piece) : undefined;
  const access = piece ? approvedAccess(piece) : undefined;
  const craft = piece?.craftsmanship;
  const materials: [string, string | undefined][] = [
    ["Composition", craft?.composition ?? piece?.verifiedMaterial],
    ["Lining", craft?.lining],
    ["Hardware", craft?.hardware],
    ["Finishes", craft?.finishes],
    ["Origin", craft?.origin],
    ["Construction", craft?.construction ?? piece?.verifiedConstruction],
    ["Techniques", craft?.techniques],
    ["Quality details", craft?.qualityDetails],
  ];
  const use: [string, string | undefined][] = [
    ["Function", piece?.use?.function ?? piece?.functionNotes],
    ["Comfort", piece?.use?.comfort],
    ["Movement", piece?.use?.movement],
    ["Care", piece?.use?.care ?? piece?.care],
  ];
  const related = publishedPieces().filter(
    (p) => piece?.relatedPieceSlugs?.includes(p.slug) && p.slug !== piece.slug,
  );
  const stories =
    piece?.journalSlugs?.flatMap((s) => {
      const story = getArticle(s);
      return story ? [story] : [];
    }) ?? [];
  return (
    <article className="[&_h1]:tracking-normal [&_h2]:tracking-normal [&_h3]:tracking-normal">
      {preview && (
        <aside className="tone-stone border-b">
          <div className="shell py-5">
            <p className="eyebrow tracking-normal">Unpopulated design-source preview</p>
            <p className="caption mt-2 max-w-2xl tracking-normal">
              Not an original design or an approved release. No Piece name, reference, price,
              material, edition or availability is asserted.
            </p>
          </div>
        </aside>
      )}
      <div className="shell pt-6">
        <Breadcrumb current={piece?.name ?? "Piece presentation"} department={slug} />
      </div>
      <div className="shell grid items-start gap-10 pt-8 pb-16 md:grid-cols-12 md:gap-12 md:pb-24">
        <header className="min-w-0 md:col-span-5 md:col-start-8 md:row-start-1 md:pt-8">
          <p className="eyebrow text-muted-foreground tracking-normal">
            Piece / {selectedCategory ?? departments[slug].label}
          </p>
          <h1 className="mt-6 max-w-[14ch] font-serif text-5xl font-light leading-tight sm:text-6xl lg:text-7xl">
            {piece?.name ?? "Piece presentation"}
          </h1>
          {piece?.description && (
            <p className="mt-6 max-w-lg font-serif text-2xl leading-relaxed">{piece.description}</p>
          )}
          {piece && (
            <p className="caption mt-6 text-muted-foreground tracking-normal">
              Reference / {piece.reference}
            </p>
          )}
          {preview && (
            <p className="caption mt-6 text-muted-foreground tracking-normal">
              Name, reference & House Collection · not supplied
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-5 border-y py-3">
            <DepartmentLink slug={slug} className="caption tracking-normal" />
            {collection && (
              <Link
                to="/collections/$slug"
                params={{ slug: collection.slug }}
                className="caption inline-flex min-h-11 items-center tracking-normal link-quiet"
              >
                {collection.name} ↗
              </Link>
            )}
          </div>
          <section className="mt-10" aria-labelledby="piece-commercial">
            <h2 id="piece-commercial" className="eyebrow text-muted-foreground tracking-normal">
              Commercial & Access
            </h2>
            {price ? (
              <p className="mt-5 font-serif text-3xl">
                {new Intl.NumberFormat("en", {
                  style: "currency",
                  currency: price.currency,
                  currencyDisplay: "code",
                }).format(price.amount)}
              </p>
            ) : (
              <p className="mt-5 text-sm leading-7 text-muted-foreground">
                Price details awaiting confirmation.
              </p>
            )}
            <p className="caption mt-3 tracking-normal text-muted-foreground">
              Piece price is separate from any Application Fee.
            </p>
            {access && (
              <div className="mt-6 border-t pt-5">
                <p className="text-sm">{access.status} · Approved reference information</p>
                {access.information && (
                  <p className="mt-3 text-sm leading-7">{access.information}</p>
                )}
              </div>
            )}
            <p className="mt-6 text-sm leading-7">Access inactive in this design source.</p>
            <p className="caption mt-3 max-w-md tracking-normal text-muted-foreground">
              No application or fee flow is active. Commercial terms require legal review and fair
              exception / appeal handling.
            </p>
          </section>
        </header>
        <div className="min-w-0 md:col-span-6 md:col-start-1 md:row-start-1">
          <PieceGallery images={piece ? approvedGallery(piece) : []} />
        </div>
      </div>
      {(preview || piece?.story || piece?.creativeDirection) && (
        <section className="shell border-t py-16 md:py-24" aria-labelledby="piece-story">
          <p className="eyebrow text-muted-foreground tracking-normal">01 / Design Story</p>
          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <h2
              id="piece-story"
              className="max-w-[15ch] font-serif text-4xl font-light md:col-span-5 md:text-5xl"
            >
              Creative direction
            </h2>
            <div className="md:col-span-6 md:col-start-7">
              {piece?.story ? (
                <p className="font-serif text-2xl leading-relaxed">{piece.story}</p>
              ) : (
                <p className="text-sm leading-7 text-muted-foreground">
                  The design story awaits approved content.
                </p>
              )}
              {piece?.creativeDirection && (
                <div className="mt-8">
                  <VerifiedFields
                    fields={[
                      ["Design approach", piece.creativeDirection.approach],
                      ["Silhouette / form", piece.creativeDirection.form],
                      ["Inspiration / context", piece.creativeDirection.context],
                    ]}
                  />
                </div>
              )}
              {preview && (
                <p className="caption mt-6 tracking-normal text-muted-foreground">
                  No design language or cultural provenance is assigned to this preview.
                </p>
              )}
            </div>
          </div>
        </section>
      )}
      {(preview || materials.some(([, value]) => value?.trim())) && (
        <section className="tone-stone">
          <div className="shell py-16 md:py-24">
            <p className="eyebrow text-muted-foreground tracking-normal">
              02 / Material & Craftsmanship
            </p>
            <h2 className="mt-4 font-serif text-3xl font-light md:text-5xl">
              Material & craftsmanship
            </h2>
            <div className="mt-10">
              {preview ? (
                <p className="max-w-lg text-sm leading-7 text-muted-foreground">
                  Composition, lining, hardware, finishes, origin, construction, techniques and
                  quality details have not been supplied.
                </p>
              ) : (
                <VerifiedFields fields={materials} />
              )}
            </div>
          </div>
        </section>
      )}
      {(preview || use.some(([, value]) => value?.trim())) && (
        <section className="shell grid gap-8 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <p className="eyebrow text-muted-foreground tracking-normal">03 / Function & Use</p>
            <h2 className="mt-4 font-serif text-3xl font-light md:text-5xl">In use</h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            {preview ? (
              <p className="max-w-lg text-sm leading-7 text-muted-foreground">
                Function, comfort, movement and care await verified information. No performance or
                durability claims are implied.
              </p>
            ) : (
              <VerifiedFields fields={use} />
            )}
          </div>
        </section>
      )}
      <PieceSpecifications piece={piece} department={slug} />
      <section className="shell border-t py-14 md:py-20">
        <p className="eyebrow text-muted-foreground tracking-normal">05 / Edition & Ownership</p>
        <h2 className="mt-4 font-serif text-3xl font-light md:text-5xl">
          Edition is not availability.
        </h2>
        {piece?.editionNotes ? (
          <p className="mt-6 max-w-2xl text-sm leading-7">{piece.editionNotes}</p>
        ) : (
          <p className="mt-6 max-w-lg text-sm leading-7 text-muted-foreground">
            No Piece-specific edition information is supplied. No run size, serial number,
            allocation or owner count is implied.
          </p>
        )}
      </section>
      <EditionNote />
      {(related.length > 0 || stories.length > 0) && (
        <section className="shell border-t py-16">
          <h2 className="eyebrow text-muted-foreground tracking-normal">Related perspectives</h2>
          <div className="mt-8 divide-y">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/pieces/$slug"
                params={{ slug: p.slug }}
                className="block py-6 font-serif text-3xl"
              >
                {p.name} ↗
              </Link>
            ))}
            {stories.map((story) => (
              <Link
                key={story.slug}
                to="/journal/$slug"
                params={{ slug: story.slug }}
                className="block py-6 font-serif text-3xl"
              >
                {story.title} ↗
              </Link>
            ))}
          </div>
        </section>
      )}
      <nav
        aria-label="Piece navigation"
        className="shell flex flex-wrap justify-between gap-6 border-t py-10"
      >
        <DepartmentLink slug={slug} className="caption link-quiet tracking-normal">
          ← {departments[slug].label}
        </DepartmentLink>
        <Link
          to="/collections"
          className="caption link-quiet inline-flex min-h-11 items-center tracking-normal"
        >
          All Collections ↗
        </Link>
        <Link
          to="/collections/archive"
          className="caption link-quiet inline-flex min-h-11 items-center tracking-normal"
        >
          Collection Archive ↗
        </Link>
      </nav>
    </article>
  );
}
