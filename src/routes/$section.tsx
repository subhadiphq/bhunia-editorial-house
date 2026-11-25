import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { sections, type SectionSlug } from "@/lib/site";

// Holding page for sections scheduled in later milestones. Replace per section with its own route file.
export const Route = createFileRoute("/$section")({
  loader: ({ params }) => {
    const s = sections[params.section as SectionSlug];
    if (!s) throw notFound();
    return s;
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} — BHUNIA` : "Unavailable — BHUNIA";
    const desc = loaderData?.note ?? "BHUNIA Fashion House.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: SectionPage,
});

function SectionPage() {
  const s = Route.useLoaderData();
  return (
    <section className="shell grid min-h-[70vh] content-center gap-8 py-24 md:grid-cols-12">
      <p className="eyebrow text-muted-foreground md:col-span-3">In preparation</p>
      <div className="md:col-span-8">
        <h1 className="display-lg">{s.title}</h1>
        <p className="lede mt-6 max-w-xl text-muted-foreground">{s.note}</p>
        <p className="caption mt-10 text-muted-foreground">This page is scheduled for a later design milestone.</p>
        <Link to="/" className="eyebrow link-quiet mt-8 inline-flex min-h-11 items-center">Return to the house</Link>
      </div>
    </section>
  );
}
