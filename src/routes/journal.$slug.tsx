import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  articles,
  categories,
  getArticle,
  neighbours,
  readingMinutes,
  type Article,
} from "@/lib/journal";
import { Figure, Kicker, StoryLink } from "@/components/journal/JournalParts";
import { metaFor } from "@/lib/journal-meta";

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const a = getArticle(params.slug);
    if (!a) throw notFound();
    return a;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? metaFor(`${loaderData.title} — BHUNIA JOURNAL`, loaderData.subtitle, "article")
      : metaFor("Unavailable — BHUNIA JOURNAL", "Story not found."),
  }),
  notFoundComponent: () => (
    <p className="shell py-24">
      Story not found.{" "}
      <Link to="/journal" className="underline">
        Back to Journal
      </Link>
    </p>
  ),
  errorComponent: () => (
    <p className="shell py-24">
      This story could not load.{" "}
      <Link to="/journal" className="underline">
        Back to Journal
      </Link>
    </p>
  ),
  component: ArticlePage,
});

function Hero({ a }: { a: Article }) {
  const head = (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="caption flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground">
          <li>
            <Link to="/journal" className="link-quiet inline-flex min-h-11 items-center">
              Journal
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link
              to="/journal/category/$category"
              params={{ category: a.category }}
              className="link-quiet inline-flex min-h-11 items-center"
            >
              {categories[a.category].label}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page">{a.number}</li>
        </ol>
      </nav>
      <div className="mt-8">
        <Kicker article={a} />
      </div>
      <h1 className="display-xl mt-6">{a.title}</h1>
      <p className="lede mt-6 max-w-xl opacity-80">{a.subtitle}</p>
    </>
  );
  if (a.variant === "portrait")
    return (
      <header className="shell grid gap-10 py-14 md:grid-cols-12 md:py-20">
        <div className="self-end md:col-span-6">{head}</div>
        <Figure image={a.image} alt={a.imageAlt} eager className="md:col-span-5 md:col-start-8" />
      </header>
    );
  if (a.variant === "full")
    return (
      <header>
        <Figure
          image={a.image}
          alt={a.imageAlt}
          eager
          ratio="aspect-[4/5] md:aspect-[21/9]"
          className="[&_figcaption]:shell"
        />
        <div className="shell py-14 md:py-20">{head}</div>
      </header>
    );
  if (a.variant === "house")
    return (
      <header className="tone-dark">
        <div className="shell grid gap-10 py-16 md:grid-cols-12 md:py-24">
          <div className="self-end md:col-span-7">{head}</div>
          <Figure
            image={a.image}
            alt={a.imageAlt}
            eager
            ratio="aspect-square"
            className="md:col-span-4 md:col-start-9"
          />
        </div>
      </header>
    );
  return <header className="shell border-b py-20 md:py-32">{head}</header>;
}

function EditorialParagraph({ text }: { text: string }) {
  const bold = text.match(/^\*\*(.+)\*\*$/);
  if (bold?.[1] && text.length < 50) return <h3 className="pt-3 font-medium">{bold[1]}</h3>;
  if (bold?.[1])
    return (
      <p>
        <strong className="font-medium">{bold[1]}</strong>
      </p>
    );
  return <p>{text}</p>;
}

function ArticlePage() {
  const a = Route.useLoaderData();
  const { prev, next } = neighbours(a.slug);
  const index = articles.findIndex((article) => article.slug === a.slug);
  const related = [...articles.slice(index + 1), ...articles.slice(0, index)].slice(0, 2);
  return (
    <article>
      <Hero a={a} />
      <div className="shell grid gap-6 border-b py-12 md:grid-cols-12">
        <p className="caption text-muted-foreground md:col-span-3">
          Approx. {readingMinutes(a)} min read · Issue 01
        </p>
        <div className="space-y-5 md:col-span-8">
          {a.standfirst.map((paragraph, i) => (
            <p
              key={paragraph.slice(0, 32)}
              className={i === 0 ? "lede" : "max-w-[62ch] leading-relaxed"}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
      {a.sections.map((s, i) => (
        <div key={s.heading}>
          <section className="shell grid gap-6 py-14 md:grid-cols-12 md:py-20">
            <h2 className="md:col-span-3">
              <span className="caption block text-muted-foreground">0{i + 1}</span>
              <span className="display-md mt-2 block">{s.heading}</span>
            </h2>
            <div className="max-w-[62ch] space-y-6 text-[1.0625rem] leading-[1.75] md:col-span-7 md:col-start-5">
              {s.paragraphs.map((p) => (
                <EditorialParagraph key={p.slice(0, 32)} text={p} />
              ))}
            </div>
          </section>
          {i === 2 && (
            <div className="shell pb-10">
              <Figure image={a.breakImage} alt={a.breakAlt} ratio="aspect-[4/5] md:aspect-[16/7]" />
            </div>
          )}
          {i === 3 && (
            <blockquote className="tone-stone">
              <p className="shell display-lg py-20 md:py-28 md:pl-[20%]">“{a.pullQuote}”</p>
            </blockquote>
          )}
        </div>
      ))}
      {a.references && (
        <section className="shell grid gap-6 border-t py-14 md:grid-cols-12">
          <h2 className="eyebrow text-muted-foreground md:col-span-3">Further reading</h2>
          <ul className="space-y-2 md:col-span-7 md:col-start-5">
            {a.references.map((r) => (
              <li key={r.href}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-quiet inline-flex min-h-11 items-center text-sm"
                >
                  {r.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <nav aria-label="Issue navigation" className="shell grid gap-6 border-t py-12 md:grid-cols-2">
        {prev ? (
          <Link to="/journal/$slug" params={{ slug: prev.slug }} className="group">
            <p className="eyebrow text-muted-foreground">Previous</p>
            <p className="display-md mt-3 group-hover:opacity-70">{prev.title}</p>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to="/journal/$slug" params={{ slug: next.slug }} className="group md:text-right">
            <p className="eyebrow text-muted-foreground">Next</p>
            <p className="display-md mt-3 group-hover:opacity-70">{next.title}</p>
          </Link>
        )}
      </nav>
      <section className="tone-stone">
        <div className="shell grid gap-12 py-16 md:grid-cols-12">
          <h2 className="eyebrow md:col-span-3">Related stories</h2>
          {related.map((r) => (
            <StoryLink key={r.slug} article={r} className="md:col-span-4" />
          ))}
        </div>
      </section>
      <div className="shell py-12">
        <Link to="/journal" className="eyebrow link-quiet inline-flex min-h-11 items-center">
          ← Back to Journal
        </Link>
      </div>
    </article>
  );
}
