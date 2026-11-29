import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import {
  departmentSlugs,
  departments,
  type DepartmentSlug,
  type EditorialImage,
} from "@/lib/collections";

export function DepartmentLink({
  slug,
  children,
  className = "",
}: {
  slug: DepartmentSlug;
  children?: ReactNode;
  className?: string;
}) {
  const content = children ?? departments[slug].label;
  const props = { className: `inline-flex min-h-11 items-center ${className}` };
  switch (slug) {
    case "men":
      return (
        <Link to="/collections/men" {...props}>
          {content}
        </Link>
      );
    case "women":
      return (
        <Link to="/collections/women" {...props}>
          {content}
        </Link>
      );
    case "bags":
      return (
        <Link to="/collections/bags" {...props}>
          {content}
        </Link>
      );
    case "accessories":
      return (
        <Link to="/collections/accessories" {...props}>
          {content}
        </Link>
      );
    case "footwear":
      return (
        <Link to="/collections/footwear" {...props}>
          {content}
        </Link>
      );
  }
}
export function CollectionNav() {
  return (
    <nav aria-label="Collections navigation" className="border-b">
      <div className="shell flex flex-wrap gap-x-6 gap-y-1 py-3">
        <Link
          to="/collections"
          activeOptions={{ exact: true }}
          activeProps={{ "aria-current": "page" }}
          className="caption link-quiet inline-flex min-h-11 items-center"
        >
          Overview
        </Link>
        {departmentSlugs.map((s) => (
          <DepartmentLink key={s} slug={s} className="caption link-quiet" />
        ))}
        <Link
          to="/collections/archive"
          activeProps={{ "aria-current": "page" }}
          className="caption link-quiet inline-flex min-h-11 items-center"
        >
          Collection Archive
        </Link>
      </div>
    </nav>
  );
}
export function Breadcrumb({
  current,
  department,
}: {
  current: string;
  department?: DepartmentSlug;
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="caption flex flex-wrap items-center gap-x-3 text-muted-foreground">
        <li>
          <Link to="/collections" className="link-quiet inline-flex min-h-11 items-center">
            Collections
          </Link>
        </li>
        {department && (
          <>
            <li aria-hidden>/</li>
            <li>
              <DepartmentLink slug={department} className="link-quiet" />
            </li>
          </>
        )}
        <li aria-hidden>/</li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
export function StudyFigure({
  image,
  className = "",
  eager = false,
}: {
  image: EditorialImage;
  className?: string;
  eager?: boolean;
}) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="h-auto w-full object-cover"
      />
      <figcaption className="caption mt-3 text-muted-foreground">{image.caption}</figcaption>
    </figure>
  );
}
export function EmptyState({
  title = "No pieces presented yet.",
  children,
}: {
  title?: string;
  children?: ReactNode;
}) {
  return (
    <div className="grid gap-6 border-y py-10 md:grid-cols-12 md:py-16">
      <p className="eyebrow text-muted-foreground md:col-span-3">Awaiting presentation</p>
      <div className="md:col-span-8">
        <h2 className="font-serif text-3xl font-light md:text-4xl">{title}</h2>
        <div className="mt-5 max-w-lg text-sm leading-7 text-muted-foreground">
          {children ?? (
            <p>
              No approved pieces have been published here. Names, materials, references and edition
              details will appear only when confirmed.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
export function EditionNote() {
  return (
    <section className="tone-dark">
      <div className="shell grid gap-8 py-16 md:grid-cols-12 md:py-24">
        <p className="eyebrow text-muted-foreground md:col-span-3">Edition principles</p>
        <div className="md:col-span-8">
          <h2 className="font-serif text-3xl font-light md:text-5xl">
            An exact sold-out design is never reproduced.
          </h2>
          <div className="mt-8 max-w-xl space-y-4 text-sm leading-7 text-muted-foreground">
            <p>
              Country quotas are researched for each release and frozen before applications open.
              Unused quota is not automatically transferred. The Owner Registry is anonymous by
              default.
            </p>
            <p className="caption border-t pt-5">
              Brand principles only · no editions, quotas or registry records are live here.
              Application and fee policy remains inactive, subject to legal review.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export function ContinueReading({
  story = "beyond-the-silhouette",
  label = "Beyond the Silhouette",
}: {
  story?: string;
  label?: string;
}) {
  return (
    <section className="shell grid gap-10 py-16 md:grid-cols-12 md:py-24">
      <p className="eyebrow text-muted-foreground md:col-span-3">Beyond Collections</p>
      <Link
        to="/journal/$slug"
        params={{ slug: story }}
        className="group border-t pt-6 md:col-span-5"
      >
        <p className="caption text-muted-foreground">BHUNIA JOURNAL · Issue 01</p>
        <h2 className="mt-4 flex items-start justify-between gap-4 font-serif text-3xl">
          {label}
          <ArrowUpRight size={20} aria-hidden className="mt-2 shrink-0" />
        </h2>
      </Link>
      <Link to="/the-house" className="group border-t pt-6 md:col-span-3 md:col-start-10">
        <p className="caption text-muted-foreground">Identity & perspective</p>
        <h2 className="mt-4 flex justify-between gap-4 font-serif text-3xl">
          The House
          <ArrowUpRight size={20} aria-hidden className="mt-2 shrink-0" />
        </h2>
      </Link>
    </section>
  );
}
export function Unavailable({
  piece = false,
  error = false,
}: {
  piece?: boolean;
  error?: boolean;
}) {
  return (
    <section className="shell py-20 md:py-32">
      <p className="eyebrow text-muted-foreground">
        {error ? "Presentation unavailable" : "Not presented"}
      </p>
      <h1 className="mt-8 font-serif text-4xl font-light md:text-6xl">
        {piece ? "Piece" : "Collection"} {error ? "could not load." : "not found."}
      </h1>
      <p className="mt-6 max-w-lg text-sm leading-7 text-muted-foreground">
        {error
          ? "This presentation is unavailable. Return to Collections to continue."
          : "There is no published, approved presentation at this address."}
      </p>
      <Link
        to="/collections"
        className="eyebrow link-quiet mt-8 inline-flex min-h-12 items-center border-b"
      >
        Return to Collections
      </Link>
    </section>
  );
}
