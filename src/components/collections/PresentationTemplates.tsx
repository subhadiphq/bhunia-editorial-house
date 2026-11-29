import { Link } from "@tanstack/react-router";
import { getArticle } from "@/lib/journal";
import {
  departments,
  getCollection,
  publishedPieces,
  visibleStatus,
  type DepartmentSlug,
  type HouseCollection,
  type Piece,
} from "@/lib/collections";
import {
  Breadcrumb,
  ContinueReading,
  DepartmentLink,
  EmptyState,
  StudyFigure,
} from "./CollectionParts";

function PreviewNotice({ piece = false }: { piece?: boolean }) {
  return (
    <aside className="tone-stone border-b">
      <div className="shell py-5">
        <p className="eyebrow">Unpopulated design-source preview</p>
        <p className="caption mt-2 max-w-2xl">
          This is a {piece ? "Piece" : "House Collection"} presentation template, not an original
          design or an approved release. No name, reference, material, edition or availability is
          asserted.
        </p>
      </div>
    </aside>
  );
}
function EditorialSection({
  label,
  value,
  preview = false,
}: {
  label: string;
  value?: string;
  preview?: boolean;
}) {
  if (!value && !preview) return null;
  return (
    <section className="shell grid gap-6 border-t py-12 md:grid-cols-12 md:py-16">
      <h2 className="eyebrow text-muted-foreground md:col-span-3">{label}</h2>
      <p
        className={`max-w-2xl md:col-span-8 ${value ? "font-serif text-2xl leading-relaxed" : "caption text-muted-foreground"}`}
      >
        {value ?? "Not supplied. This section is shown only as part of the unpopulated preview."}
      </p>
    </section>
  );
}
function NoImagery({ piece = false }: { piece?: boolean }) {
  return (
    <div className="tone-stone">
      <div className="shell grid min-h-64 content-center gap-5 py-14 md:min-h-96 md:py-20">
        <p className="eyebrow text-muted-foreground">
          {piece ? "Piece" : "House Collection"} / Imagery
        </p>
        <p className="max-w-[24ch] font-serif text-3xl font-light md:text-5xl">
          No verified imagery has been supplied.
        </p>
        <p className="caption max-w-lg text-muted-foreground">
          An editorial space left intentionally unpopulated. No conceptual image is substituted for
          an original BHUNIA design.
        </p>
      </div>
    </div>
  );
}
export function CollectionPresentation({ collection }: { collection: HouseCollection | null }) {
  const preview = collection === null;
  const selected = collection
    ? publishedPieces().filter((p) => p.collectionSlug === collection.slug)
    : [];
  const status = collection ? visibleStatus(collection) : undefined;
  const related =
    collection?.journalSlugs.flatMap((slug) => {
      const story = getArticle(slug);
      return story ? [story] : [];
    }) ?? [];
  return (
    <article>
      {preview && <PreviewNotice />}
      <header className="shell pt-8 pb-16 md:pb-24">
        <Breadcrumb current={collection?.name ?? "Collection presentation"} />
        <p className="eyebrow mt-10 text-muted-foreground">
          House Collection{status ? ` / ${status}` : ""}
        </p>
        <h1 className="mt-6 max-w-[18ch] font-serif text-5xl font-light leading-tight sm:text-7xl lg:text-8xl">
          {collection?.name ?? "Collection presentation"}
        </h1>
        {collection && (
          <p className="mt-8 max-w-2xl font-serif text-2xl leading-relaxed">{collection.concept}</p>
        )}
        {preview && (
          <p className="caption mt-8 text-muted-foreground">
            Collection name & concept · awaiting approval
          </p>
        )}
      </header>
      {collection?.images.length ? (
        <div className="shell space-y-12 pb-16">
          {collection.images.map((image, i) => (
            <StudyFigure key={image.src} image={image} eager={i === 0} />
          ))}
        </div>
      ) : preview ? (
        <NoImagery />
      ) : null}
      <EditorialSection
        label="Concept"
        {...(collection ? { value: collection.concept } : {})}
        preview={preview}
      />
      <EditorialSection
        label="Research context"
        {...(collection?.researchContext ? { value: collection.researchContext } : {})}
        preview={preview}
      />
      <EditorialSection
        label="Design language"
        {...(collection?.designLanguage ? { value: collection.designLanguage } : {})}
        preview={preview}
      />
      <section className="shell grid gap-8 border-t py-12 md:grid-cols-12 md:py-16">
        <h2 className="eyebrow text-muted-foreground md:col-span-3">Included departments</h2>
        <div className="flex flex-wrap gap-8 md:col-span-8">
          {collection?.departments.length ? (
            collection.departments.map((s) => (
              <DepartmentLink key={s} slug={s} className="font-serif text-3xl border-b" />
            ))
          ) : (
            <p className="caption text-muted-foreground">
              Not confirmed. This preview does not assign departments to a House Collection.
            </p>
          )}
        </div>
      </section>
      <section className="shell pb-16">
        <p className="eyebrow mb-8 text-muted-foreground">Selected pieces</p>
        {selected.length ? (
          <ol className="divide-y border-y">
            {selected.map((p) => (
              <li key={p.slug}>
                <Link
                  to="/pieces/$slug"
                  params={{ slug: p.slug }}
                  className="flex flex-wrap items-center justify-between gap-5 py-8"
                >
                  <span className="font-serif text-3xl">{p.name}</span>
                  <span className="caption text-muted-foreground">{p.reference} ↗</span>
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <EmptyState />
        )}
        {preview && (
          <Link
            to="/pieces/$slug"
            params={{ slug: "preview" }}
            className="caption link-quiet mt-6 inline-flex min-h-11 items-center"
          >
            Explore the unpopulated Piece presentation ↗
          </Link>
        )}
      </section>
      <EditorialSection
        label="Verified materials & construction"
        {...(collection?.verifiedConstruction ? { value: collection.verifiedConstruction } : {})}
        preview={preview}
      />
      <EditorialSection
        label="Edition philosophy"
        {...(collection?.editionNotes ? { value: collection.editionNotes } : {})}
        preview={preview}
      />
      {collection?.legallyReady && collection.accessInformation && (
        <EditorialSection label="Access information" value={collection.accessInformation} />
      )}
      {preview && (
        <section className="shell grid gap-6 border-t py-12 md:grid-cols-12">
          <h2 className="eyebrow text-muted-foreground md:col-span-3">Access / Not live</h2>
          <p className="caption max-w-lg text-muted-foreground md:col-span-8">
            Application and fee policy requires legal review. No application, invitation or fee flow
            is active in this presentation.
          </p>
        </section>
      )}
      {related.length ? (
        <section className="shell border-t py-16">
          <h2 className="eyebrow text-muted-foreground">Related Journal stories</h2>
          <div className="mt-8 space-y-6">
            {related.map((a) => (
              <Link
                key={a.slug}
                to="/journal/$slug"
                params={{ slug: a.slug }}
                className="block font-serif text-3xl"
              >
                {a.title} ↗
              </Link>
            ))}
          </div>
        </section>
      ) : preview ? (
        <ContinueReading />
      ) : null}
      <nav
        aria-label="Collection navigation"
        className="shell flex flex-wrap justify-between gap-5 border-t py-10"
      >
        <Link to="/collections" className="caption link-quiet inline-flex min-h-11 items-center">
          ← All Collections
        </Link>
        <Link
          to="/collections/archive"
          className="caption link-quiet inline-flex min-h-11 items-center"
        >
          Collection Archive ↗
        </Link>
      </nav>
    </article>
  );
}
export function PiecePresentation({
  piece,
  department = "men",
  category,
}: {
  piece: Piece | null;
  department?: DepartmentSlug;
  category?: string;
}) {
  const preview = piece === null;
  const slug = piece?.department ?? department;
  const collection = piece ? getCollection(piece.collectionSlug) : undefined;
  const sizeLabel =
    slug === "men" || slug === "women"
      ? "Fit & sizing"
      : slug === "footwear"
        ? "Fit & footwear sizing"
        : "Dimensions";
  return (
    <article className="[&_h1]:tracking-normal [&_h2]:tracking-normal">
      {preview && <PreviewNotice piece />}
      <header className="shell pt-8 pb-16 md:pb-24">
        <Breadcrumb current={piece?.name ?? "Piece presentation"} department={slug} />
        <p className="eyebrow mt-10 text-muted-foreground">
          Piece / {piece?.category ?? category ?? departments[slug].label}
        </p>
        <h1 className="mt-6 max-w-[18ch] font-serif text-5xl font-light leading-tight sm:text-7xl lg:text-8xl">
          {piece?.name ?? "Piece presentation"}
        </h1>
        {piece && (
          <p className="caption mt-6 text-muted-foreground">Reference / {piece.reference}</p>
        )}
        <div className="mt-8 flex flex-wrap gap-6">
          <DepartmentLink slug={slug} className="caption border-b" />
          {collection && (
            <Link
              to="/collections/$slug"
              params={{ slug: collection.slug }}
              className="caption inline-flex min-h-11 items-center border-b"
            >
              {collection.name}
            </Link>
          )}
        </div>
        {preview && (
          <p className="caption mt-6 text-muted-foreground">
            Name, reference & House Collection · not supplied
          </p>
        )}
      </header>
      {piece?.images.length ? (
        <div className="shell grid gap-10 pb-16 md:grid-cols-2">
          {piece.images.map((image, i) => (
            <StudyFigure key={image.src} image={image} eager={i === 0} />
          ))}
        </div>
      ) : preview ? (
        <NoImagery piece />
      ) : null}
      <EditorialSection
        label="The Piece story"
        {...(piece ? { value: piece.story } : {})}
        preview={preview}
      />
      <EditorialSection
        label="Verified material"
        {...(piece?.verifiedMaterial ? { value: piece.verifiedMaterial } : {})}
        preview={preview}
      />
      <EditorialSection
        label="Verified construction"
        {...(piece?.verifiedConstruction ? { value: piece.verifiedConstruction } : {})}
        preview={preview}
      />
      <EditorialSection
        label={sizeLabel}
        {...(piece?.fitOrDimensions ? { value: piece.fitOrDimensions } : {})}
        preview={preview}
      />
      <EditorialSection
        label="Function"
        {...(piece?.functionNotes ? { value: piece.functionNotes } : {})}
        preview={preview}
      />
      <EditorialSection
        label="Care"
        {...(piece?.care ? { value: piece.care } : {})}
        preview={preview}
      />
      <EditorialSection
        label="Edition"
        {...(piece?.editionNotes ? { value: piece.editionNotes } : {})}
        preview={preview}
      />
      {collection?.legallyReady && piece?.accessInformation && (
        <EditorialSection label="Access information" value={piece.accessInformation} />
      )}
      {preview && (
        <div className="shell border-t py-10">
          <p className="caption text-muted-foreground">
            No live availability, application or fee policy. All access information requires
            confirmation and legal review.
          </p>
        </div>
      )}
      <nav
        aria-label="Piece navigation"
        className="shell flex flex-wrap justify-between gap-6 border-t py-10"
      >
        <DepartmentLink slug={slug} className="caption link-quiet">
          ← {departments[slug].label}
        </DepartmentLink>
        <Link to="/collections" className="caption link-quiet inline-flex min-h-11 items-center">
          All Collections ↗
        </Link>
        <Link
          to="/collections/archive"
          className="caption link-quiet inline-flex min-h-11 items-center"
        >
          Collection Archive ↗
        </Link>
      </nav>
    </article>
  );
}
