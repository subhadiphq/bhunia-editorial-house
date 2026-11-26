import { Link } from "@tanstack/react-router";
import { categories, conceptCaption, journal, type Article, type ImageKey } from "@/lib/journal";
import { journalImages } from "./images";

export function Figure({ image, alt, className = "", ratio = "aspect-[4/5]", caption = conceptCaption, eager = false }: {
  image: ImageKey; alt: string; className?: string; ratio?: string; caption?: string; eager?: boolean;
}) {
  return (
    <figure className={className}>
      <div className="overflow-hidden">
        <img src={journalImages[image]} alt={alt} loading={eager ? "eager" : "lazy"} className={`img-reveal w-full object-cover ${ratio}`} />
      </div>
      <figcaption className="caption mt-3 text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

export function Kicker({ article }: { article: Article }) {
  return (
    <p className="eyebrow flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground">
      <span>{article.number}</span>
      <span aria-hidden className="h-px w-8 bg-current" />
      <span>{categories[article.category].label}</span>
    </p>
  );
}

export function StoryLink({ article, className = "", size = "display-md" }: { article: Article; className?: string; size?: string }) {
  return (
    <Link to="/journal/$slug" params={{ slug: article.slug }} className={`group block ${className}`}>
      <Kicker article={article} />
      <h3 className={`${size} mt-4 transition-opacity group-hover:opacity-70`}>{article.title}</h3>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{article.subtitle}</p>
    </Link>
  );
}

const subnav = [
  { to: "/journal", label: "Journal" },
  { to: "/journal/issue-01", label: journal.issue.label },
  { to: "/journal/visual-notes", label: "Visual Notes" },
  { to: "/journal/archive", label: "Archive" },
] as const;

export function JournalSubnav() {
  return (
    <nav aria-label="Journal" className="border-b">
      <div className="shell flex items-center justify-between gap-6">
        <Link to="/journal" className="eyebrow hidden py-4 sm:block">{journal.name}</Link>
        <ul className="-mx-3 flex overflow-x-auto sm:mx-0">
          {subnav.map((s) => (
            <li key={s.to} className="shrink-0">
              <Link to={s.to} activeOptions={{ exact: true }} activeProps={{ "aria-current": "page", className: "text-foreground" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="caption inline-flex min-h-12 items-center px-3 hover:text-foreground">{s.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export function CategoryIndex({ current }: { current?: string }) {
  return (
    <ul className="border-t">
      {(Object.keys(categories) as (keyof typeof categories)[]).map((c, i) => (
        <li key={c} className="border-b">
          <Link to="/journal/category/$category" params={{ category: c }}
            aria-current={current === c ? "page" : undefined}
            className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 py-5 md:grid-cols-[4rem_1fr_1fr] md:py-6">
            <span className="caption text-muted-foreground">0{i + 1}</span>
            <span className={`display-md transition-opacity group-hover:opacity-60 ${current === c ? "italic" : ""}`}>{categories[c].label}</span>
            <span className="col-start-2 mt-1 text-sm text-muted-foreground md:col-start-3 md:mt-0">{categories[c].note}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function metaFor(title: string, description: string, type = "website") {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
