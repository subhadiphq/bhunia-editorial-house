import { createFileRoute, Link } from "@tanstack/react-router";
import { DraftBanner } from "@/components/house/DraftPage";
import { pageHead } from "@/lib/house-pages";

export const Route = createFileRoute("/owner-registry")({
  head: () =>
    pageHead(
      "Owner Registry",
      "An intended anonymous record of BHUNIA editions. No entries exist.",
      "/owner-registry",
    ),
  component: OwnerRegistry,
});

const principles = [
  ["Anonymous by default", "An owner's identity is never shown publicly."],
  [
    "Edition, not person",
    "The record is intended to follow the Piece and its edition, not the individual.",
  ],
  ["Future intention", "The registry does not yet exist. No records, serials or owners are held."],
] as const;

function OwnerRegistry() {
  return (
    <>
      <div className="shell pt-8">
        <DraftBanner />
      </div>
      <header className="tone-dark mt-8">
        <div className="shell py-24 md:py-32">
          <p className="eyebrow text-muted-foreground">Archive · Editions</p>
          <h1 className="display-xl mt-8">
            Owner
            <br />
            <em>Registry</em>
          </h1>
          <p className="lede mt-10 max-w-xl text-muted-foreground">
            A record of where a Piece belongs, written without naming who holds it.
          </p>
        </div>
      </header>
      <section aria-labelledby="principles" className="shell py-20">
        <h2 id="principles" className="sr-only">
          Principles
        </h2>
        <ol className="grid gap-12 md:grid-cols-3">
          {principles.map(([t, b], i) => (
            <li key={t} className="border-t pt-6">
              <span className="caption text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="display-md mt-4">{t}</h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{b}</p>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="records" className="shell pb-24">
        <h2 id="records" className="eyebrow text-muted-foreground">
          Registry entries
        </h2>
        <div className="mt-6 border border-dashed p-10 text-center md:p-16">
          <p className="font-serif text-3xl">No entries.</p>
          <p className="mt-4 text-sm text-muted-foreground">
            No Piece has been acquired. Nothing is recorded, and nothing is invented here.
          </p>
        </div>
        <div className="eyebrow mt-10 flex flex-wrap gap-x-8">
          <Link to="/collections/archive" className="link-quiet inline-flex min-h-11 items-center">
            Collection Archive
          </Link>
          <Link to="/privacy" className="link-quiet inline-flex min-h-11 items-center">
            Privacy (draft)
          </Link>
        </div>
      </section>
    </>
  );
}
