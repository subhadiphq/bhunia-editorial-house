import { createFileRoute, Link } from "@tanstack/react-router";
import { articles, categories, journal } from "@/lib/journal";
import { metaFor } from "@/lib/journal-meta";

export const Route = createFileRoute("/journal/issue-01")({
  head: () => ({
    meta: metaFor(
      "Issue 01 Contents — BHUNIA JOURNAL",
      "The six stories of BHUNIA JOURNAL Issue 01, from Beyond the Silhouette to The BHUNIA Vision.",
    ),
  }),
  component: Issue,
});

function Issue() {
  return (
    <section className="shell py-16 md:py-24">
      <p className="eyebrow text-muted-foreground">{journal.name}</p>
      <h1 className="display-xl mt-6">{journal.issue.label}</h1>
      <p className="lede mt-6 max-w-xl text-muted-foreground">
        Five independent essays, followed by an essay from the house.
      </p>
      <ol aria-label="Issue 01 contents" className="mt-16 border-t">
        {articles.map((a) => (
          <li key={a.slug} className="border-b">
            <Link
              to="/journal/$slug"
              params={{ slug: a.slug }}
              className="group grid gap-2 py-8 md:grid-cols-12 md:items-baseline"
            >
              <span className="display-md text-muted-foreground md:col-span-1">{a.number}</span>
              <span className="eyebrow text-muted-foreground md:col-span-2">
                {categories[a.category].label}
              </span>
              <span className="md:col-span-9">
                <span className="display-md block group-hover:opacity-70">{a.title}</span>
                <span className="mt-2 block text-sm text-muted-foreground">{a.subtitle}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
