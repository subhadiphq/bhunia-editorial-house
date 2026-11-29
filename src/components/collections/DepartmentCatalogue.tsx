import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { departments, publishedPieces, type DepartmentSlug } from "@/lib/collections";
import { EmptyState } from "./CollectionParts";

export function DepartmentCatalogue({ slug }: { slug: DepartmentSlug }) {
  const [category, setCategory] = useState<string>("All categories");
  const department = departments[slug];
  const visible = publishedPieces().filter(
    (piece) =>
      piece.department === slug && (category === "All categories" || piece.category === category),
  );
  return (
    <section className="shell py-16 md:py-24" aria-labelledby="category-title">
      <div className="flex flex-wrap items-baseline justify-between gap-5">
        <h2 id="category-title" className="eyebrow">
          Category scope
        </h2>
        <p className="caption text-muted-foreground">
          A department scope, not an available catalogue
        </p>
      </div>
      <div
        role="group"
        aria-label={`${department.label} category filter`}
        className="my-8 flex flex-wrap gap-x-2 gap-y-3"
      >
        {["All categories", ...department.categories].map((name) => (
          <Button
            key={name}
            variant="ghost"
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
            className={`caption h-auto min-h-11 max-w-full whitespace-normal rounded-none border-b px-3 py-2 text-left shadow-none ${category === name ? "border-foreground bg-secondary text-foreground" : "border-transparent text-muted-foreground"}`}
          >
            {name}
          </Button>
        ))}
      </div>
      <div aria-live="polite">
        {visible.length ? (
          <ol className="divide-y border-y">
            {visible.map((piece) => (
              <li key={piece.slug}>
                <Link
                  to="/pieces/$slug"
                  params={{ slug: piece.slug }}
                  className="flex min-h-20 flex-wrap items-baseline justify-between gap-4 py-5"
                >
                  <span className="font-serif text-3xl">{piece.name}</span>
                  <span className="caption text-muted-foreground">
                    {piece.category} / {piece.reference} ↗
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <EmptyState
            title={
              category === "All categories"
                ? "No pieces presented yet."
                : `${category}: no pieces presented.`
            }
          />
        )}
      </div>
      <div className="mt-10 flex flex-wrap justify-between gap-6">
        <Link
          to="/pieces/$slug"
          params={{ slug: "preview" }}
          search={{ department: slug }}
          className="caption link-quiet inline-flex min-h-11 items-center"
        >
          View Piece presentation · unpopulated design preview ↗
        </Link>
        <Link
          to="/collections/archive"
          className="caption link-quiet inline-flex min-h-11 items-center"
        >
          Collection Archive ↗
        </Link>
      </div>
    </section>
  );
}
