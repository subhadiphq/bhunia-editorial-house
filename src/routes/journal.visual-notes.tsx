import { createFileRoute, Link } from "@tanstack/react-router";
import { articles } from "@/lib/journal";
import { Figure } from "@/components/journal/JournalParts";
import { metaFor } from "@/lib/journal-meta";

export const Route = createFileRoute("/journal/visual-notes")({
  head: () => ({
    meta: metaFor(
      "Visual Notes — BHUNIA JOURNAL",
      "An image-led sequence from Issue 01. All images are conceptual and illustrative.",
    ),
  }),
  component: Visual,
});

function Visual() {
  return (
    <section className="shell py-16 md:py-24">
      <h1 className="display-lg">Visual Notes</h1>
      <p className="caption mt-4 max-w-md text-muted-foreground">
        All images are conceptual and illustrative. None depict BHUNIA products, archives, artisans
        or documented scenes.
      </p>
      <div className="mt-16 grid gap-16 md:grid-cols-12">
        {articles.map((a, i) => (
          <Link
            key={a.slug}
            to="/journal/$slug"
            params={{ slug: a.slug }}
            className={`group ${i % 3 === 0 ? "md:col-span-7" : i % 3 === 1 ? "md:col-span-4 md:col-start-9 md:mt-40" : "md:col-span-6 md:col-start-4"}`}
          >
            <Figure
              image={a.breakImage}
              alt={a.breakAlt}
              ratio={i % 3 === 2 ? "aspect-[16/10]" : "aspect-[4/5]"}
              caption={`${a.number} · ${a.title} · Conceptual illustration; not a BHUNIA product or documentary record.`}
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
