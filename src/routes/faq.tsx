import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, PolicyLinks } from "@/components/house/DraftPage";
import { faq, pageHead } from "@/lib/house-pages";

export const Route = createFileRoute("/faq")({
  head: () => pageHead("FAQ", "Answers limited to facts the House has confirmed.", "/faq"),
  component: Faq,
});

function Faq() {
  return (
    <>
      <PageIntro
        eyebrow="Questions"
        title={
          <>
            Asked, <em>answered</em>
          </>
        }
      >
        <p>Only what the House has confirmed. Where something is undecided, it says so.</p>
      </PageIntro>
      <section className="shell pb-24">
        <div className="divide-y border-y">
          {faq.map((item) => (
            <details key={item.q} className="group py-2">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 font-serif text-xl md:text-2xl">
                <span className="min-w-0">{item.q}</span>
                <span aria-hidden className="shrink-0 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 leading-7 text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12">
          <PolicyLinks />
        </div>
      </section>
    </>
  );
}
