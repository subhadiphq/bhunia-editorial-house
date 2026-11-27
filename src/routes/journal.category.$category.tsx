import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { articlesIn, categories, isCategory } from "@/lib/journal";
import { CategoryIndex, Figure, StoryLink } from "@/components/journal/JournalParts";
import { metaFor } from "@/lib/journal-meta";

export const Route = createFileRoute("/journal/category/$category")({
  loader: ({ params }) => {
    if (!isCategory(params.category)) throw notFound();
    return {
      slug: params.category,
      ...categories[params.category],
      stories: articlesIn(params.category),
    };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? metaFor(`${loaderData.label} — BHUNIA JOURNAL`, loaderData.note)
      : metaFor("Unavailable — BHUNIA JOURNAL", "Category not found."),
  }),
  notFoundComponent: () => (
    <p className="shell py-24">
      Category not found.{" "}
      <Link to="/journal" className="underline">
        Back to Journal
      </Link>
    </p>
  ),
  errorComponent: () => (
    <p className="shell py-24">
      This page could not load.{" "}
      <Link to="/journal" className="underline">
        Back to Journal
      </Link>
    </p>
  ),
  component: Category,
});

function Category() {
  const c = Route.useLoaderData();
  return (
    <>
      <section className="shell py-16 md:py-24">
        <nav aria-label="Breadcrumb">
          <ol className="caption flex items-center gap-2 text-muted-foreground">
            <li>
              <Link to="/journal" className="link-quiet inline-flex min-h-11 items-center">
                Journal
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page">{c.label}</li>
          </ol>
        </nav>
        <h1 className="display-xl mt-8">{c.label}</h1>
        <p className="lede mt-6 max-w-lg text-muted-foreground">{c.note}</p>
        {c.stories.map((a) => (
          <div key={a.slug} className="mt-16 grid gap-10 md:grid-cols-12">
            <Link to="/journal/$slug" params={{ slug: a.slug }} className="group md:col-span-6">
              <Figure image={a.image} alt={a.imageAlt} />
            </Link>
            <StoryLink
              article={a}
              size="display-lg"
              className="self-end md:col-span-5 md:col-start-8"
            />
          </div>
        ))}
      </section>
      <section className="shell pb-24">
        <h2 className="eyebrow mb-8 text-muted-foreground">All categories</h2>
        <CategoryIndex current={c.slug} />
      </section>
    </>
  );
}
