import { createFileRoute, Link } from "@tanstack/react-router";
import { journal } from "@/lib/journal";
import { metaFor } from "@/lib/journal-meta";

export const Route = createFileRoute("/journal/archive")({
  head: () => ({
    meta: metaFor(
      "Journal Archive — BHUNIA JOURNAL",
      "Every issue of BHUNIA JOURNAL. The Journal publishes occasionally; Issue 01 is the first.",
    ),
  }),
  component: Archive,
});

function Archive() {
  return (
    <section className="shell grid gap-10 py-16 md:grid-cols-12 md:py-24">
      <h1 className="display-lg md:col-span-5">Archive</h1>
      <div className="md:col-span-6 md:col-start-7">
        <p className="lede text-muted-foreground">
          The Journal publishes occasionally. No further issues are scheduled.
        </p>
        <Link
          to="/journal/issue-01"
          className="group mt-12 flex items-baseline justify-between border-y py-6"
        >
          <span className="display-md group-hover:opacity-70">{journal.issue.label}</span>
          <span className="caption text-muted-foreground">Six stories</span>
        </Link>
      </div>
    </section>
  );
}
