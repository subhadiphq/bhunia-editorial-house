import { createFileRoute, Link } from "@tanstack/react-router";
import { articles, journal } from "@/lib/journal";
import { CategoryIndex, Figure, Kicker, StoryLink } from "@/components/journal/JournalParts";
import { metaFor } from "@/lib/journal-meta";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: metaFor(
      "BHUNIA JOURNAL — A Study of Fashion, Form & Culture",
      "An independent digital fashion magazine from BHUNIA. Issue 01: six essays on fashion, art, material, culture, creative practice and the house.",
    ),
  }),
  component: JournalHome,
});

function JournalHome() {
  const [featured, ...rest] = articles;
  const latest = rest.slice(0, 5);
  return (
    <>
      <section className="shell grid gap-10 pb-16 pt-14 md:grid-cols-12 md:pb-24 md:pt-24">
        <p className="eyebrow text-muted-foreground md:col-span-3">
          {journal.issue.label} · Six stories
        </p>
        <div className="md:col-span-9">
          <h1 className="display-xl">
            BHUNIA
            <br />
            Journal
          </h1>
          <p className="lede mt-8 max-w-xl text-muted-foreground">{journal.tagline}</p>
          <Link
            to="/journal/issue-01"
            className="eyebrow mt-10 inline-flex min-h-12 items-center border-b border-foreground"
          >
            Read the contents
          </Link>
        </div>
      </section>
      {featured && (
        <section aria-label="Featured story" className="border-t">
          <div className="shell grid gap-10 py-16 md:grid-cols-12 md:py-24">
            <Link
              to="/journal/$slug"
              params={{ slug: featured.slug }}
              className="group md:col-span-7"
            >
              <Figure
                image={featured.image}
                alt={featured.imageAlt}
                eager
                ratio="aspect-[4/5] md:aspect-[5/4]"
              />
            </Link>
            <div className="flex flex-col justify-end md:col-span-4 md:col-start-9">
              <p className="eyebrow mb-6 text-muted-foreground">Featured story</p>
              <Kicker article={featured} />
              <h2 className="display-lg mt-4">{featured.title}</h2>
              <p className="lede mt-6 text-muted-foreground">{featured.subtitle}</p>
              <Link
                to="/journal/$slug"
                params={{ slug: featured.slug }}
                className="eyebrow link-quiet mt-8 inline-flex min-h-11 items-center self-start"
              >
                Read the essay
              </Link>
            </div>
          </div>
        </section>
      )}
      <section aria-labelledby="latest" className="tone-stone">
        <div className="shell py-20 md:py-28">
          <h2 id="latest" className="eyebrow">
            Latest editorials
          </h2>
          <div className="mt-12 grid gap-14 md:grid-cols-12 md:gap-y-24">
            {latest.map((a, i) => (
              <StoryLink
                key={a.slug}
                article={a}
                className={
                  [
                    "md:col-span-6",
                    "md:col-span-4 md:col-start-9 md:mt-32",
                    "md:col-span-5 md:col-start-2",
                    "md:col-span-5 md:col-start-8 md:-mt-16",
                    "md:col-span-4 md:col-start-5",
                  ][i] ?? ""
                }
              />
            ))}
          </div>
        </div>
      </section>
      <section aria-labelledby="cats" className="shell py-20 md:py-28">
        <h2 id="cats" className="eyebrow mb-10 text-muted-foreground">
          Explore by category
        </h2>
        <CategoryIndex />
      </section>
      <section aria-labelledby="visual" className="tone-dark">
        <div className="shell py-20 md:py-28">
          <div className="flex items-end justify-between gap-6">
            <h2 id="visual" className="display-md">
              Visual Journal
            </h2>
            <Link
              to="/journal/visual-notes"
              className="eyebrow link-quiet inline-flex min-h-11 items-center"
            >
              All visual notes
            </Link>
          </div>
          <ul className="mt-10 flex snap-x gap-4 overflow-x-auto pb-4">
            {articles.map((a) => (
              <li key={a.slug} className="w-[72vw] shrink-0 snap-start sm:w-[34vw] lg:w-[22vw]">
                <Link to="/journal/$slug" params={{ slug: a.slug }} className="group block">
                  <Figure
                    image={a.image}
                    alt={a.imageAlt}
                    ratio="aspect-[3/4]"
                    caption={`${a.number} · ${a.title} · Conceptual illustration; not a BHUNIA product or documentary record.`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="shell grid gap-8 py-20 md:grid-cols-2 md:py-28">
        <Link to="/the-house" className="group border-t pt-6">
          <p className="eyebrow text-muted-foreground">Continue</p>
          <p className="display-md mt-4 group-hover:opacity-70">The House</p>
        </Link>
        <Link to="/$section" params={{ section: "collections" }} className="group border-t pt-6">
          <p className="eyebrow text-muted-foreground">Continue</p>
          <p className="display-md mt-4 group-hover:opacity-70">Collections</p>
        </Link>
      </section>
    </>
  );
}
