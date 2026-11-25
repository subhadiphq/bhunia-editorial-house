import { createFileRoute, Link } from "@tanstack/react-router";
import { ConceptLabel } from "@/components/site/ConceptLabel";
import hero from "@/assets/hero-campaign.jpg";
import study from "@/assets/collection-study.jpg";
import weave from "@/assets/material-weave.jpg";
import men from "@/assets/entry-men.jpg";
import women from "@/assets/entry-women.jpg";
import objects from "@/assets/entry-objects.jpg";
import journal from "@/assets/journal-hands.jpg";
import overshirt from "@/assets/story-overshirt.jpg";
import footwear from "@/assets/story-footwear.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BHUNIA — Fashion House · Rooted in the earth. Crafted in silence." },
      { name: "description", content: "An independent fashion house of architectural, practical luxury. Collections are released by application and invitation." },
      { property: "og:title", content: "BHUNIA — Fashion House" },
      { property: "og:description", content: "Rooted in the earth. Crafted in silence." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <BrandEntry />
      <CollectionStudy />
      <Entries />
      <Stories />
      <Material />
      <JournalArchive />
      <Access />
    </>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      <figure className="relative h-[calc(100svh-var(--header-h))] min-h-[32rem] overflow-hidden">
        <img src={hero} width={1920} height={1152} alt="A figure in a long charcoal wool coat stands alone in a bare concrete room in low daylight."
          className="h-full w-full object-cover object-[48%_30%]" fetchPriority="high" />
        <figcaption className="caption absolute right-5 top-5 tone-dark px-2 py-1 opacity-80 md:bottom-8 md:right-8 md:top-auto">Illustrative campaign image</figcaption>
      </figure>
      <div className="shell pointer-events-none absolute inset-x-0 top-0 flex h-full flex-col justify-between py-8 md:py-12">
        <p className="eyebrow animate-rise text-ivory">Campaign · Study 01</p>
        <h1 id="hero-title" className="display-xl animate-rise max-w-[11ch] text-ivory" style={{ animationDelay: "150ms" }}>
          Rooted in the earth.<br /><em className="font-light">Crafted in silence.</em>
        </h1>
      </div>
    </section>
  );
}

function BrandEntry() {
  return (
    <section aria-label="The house" className="shell grid gap-10 py-28 md:grid-cols-12 md:py-44">
      <p className="eyebrow text-muted-foreground md:col-span-3">BHUNIA / Fashion House</p>
      <div className="md:col-span-7 md:col-start-5">
        <p className="display-md max-w-[22ch]">Garments built like rooms: measured, quiet, made to be lived in.</p>
        <Link to="/$section" params={{ section: "the-house" }} className="eyebrow link-quiet mt-10 inline-flex min-h-11 items-center">Enter the house</Link>
      </div>
    </section>
  );
}

function CollectionStudy() {
  return (
    <section aria-labelledby="study-title" className="tone-stone">
      <div className="shell grid items-end gap-10 py-20 md:grid-cols-12 md:py-32">
        <figure className="md:col-span-6 md:col-start-1">
          <img src={study} width={1024} height={1408} loading="lazy" alt="Model seated on a stone block in an ivory shirt and wide stone-coloured trousers."
            className="aspect-[4/5] w-full object-cover object-top" />
          <figcaption className="caption mt-3 flex justify-between text-muted-foreground"><span>Look study, illustrative</span><span>Fig. 01</span></figcaption>
        </figure>
        <div className="md:col-span-5 md:col-start-8 md:pb-10">
          <ConceptLabel />
          <p className="eyebrow mt-10 text-muted-foreground">Current collection study</p>
          <h2 id="study-title" className="display-lg mt-4">The Everyday<br /><em>Form</em></h2>
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A study in daily structure. Not a confirmed release — pieces, materials and timing are not yet decided.
          </p>
          <Link to="/$section" params={{ section: "collections" }} className="eyebrow mt-10 inline-flex min-h-12 items-center border-b border-foreground">View the study</Link>
        </div>
      </div>
    </section>
  );
}

const entries = [
  { slug: "men" as const, label: "Men", img: men, alt: "Man in a collarless charcoal jacket against a pale plaster wall.", note: "" },
  { slug: "women" as const, label: "Women", img: women, alt: "Woman in a long draped stone-coloured dress walking past a concrete column.", note: "" },
  { slug: "objects" as const, label: "Objects", img: objects, alt: "A dark leather tote resting on a stone plinth.", note: "Bags · Accessories · Footwear" },
];

function Entries() {
  return (
    <section aria-labelledby="entries-title" className="shell py-24 md:py-36">
      <h2 id="entries-title" className="sr-only">Enter by line</h2>
      <div className="grid gap-x-6 gap-y-14 md:grid-cols-12">
        {entries.map((e, i) => (
          <Link key={e.slug} to="/$section" params={{ section: e.slug }}
            className={`group block ${i === 0 ? "md:col-span-5" : i === 1 ? "md:col-span-4 md:mt-40" : "md:col-span-3 md:mt-16"}`}>
            <div className="overflow-hidden">
              <img src={e.img} width={896} height={1152} loading="lazy" alt={e.alt} className="img-reveal aspect-[7/9] w-full object-cover" />
            </div>
            <div className="mt-4 flex items-baseline justify-between border-t pt-4">
              <span className="display-md">{e.label}</span>
              <span className="caption text-muted-foreground">0{i + 1}</span>
            </div>
            {e.note && <p className="caption mt-1 text-muted-foreground">{e.note} — forthcoming</p>}
          </Link>
        ))}
      </div>
    </section>
  );
}

function Stories() {
  return (
    <section aria-labelledby="stories-title" className="border-t">
      <div className="shell py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="stories-title" className="display-lg">Product<br />stories</h2>
          <ConceptLabel>Illustrative · Not available</ConceptLabel>
        </div>
        <div className="mt-16 grid gap-14 md:grid-cols-12">
          <article className="md:col-span-7">
            <img src={overshirt} width={896} height={1152} loading="lazy" alt="A folded ivory overshirt on a concrete shelf in raking light." className="aspect-[4/3] w-full object-cover" />
            <div className="mt-5 grid grid-cols-[auto_1fr] gap-6">
              <span className="caption text-muted-foreground">I.</span>
              <div><h3 className="font-serif text-2xl">The folded overshirt</h3><p className="caption mt-2 max-w-sm text-muted-foreground">A study of a shirt that behaves like a jacket. Material and details to be confirmed.</p></div>
            </div>
          </article>
          <article className="md:col-span-4 md:col-start-9 md:mt-48">
            <img src={footwear} width={1024} height={1024} loading="lazy" alt="A pair of dark leather loafers on a pale stone floor." className="aspect-square w-full object-cover" />
            <div className="mt-5 grid grid-cols-[auto_1fr] gap-6">
              <span className="caption text-muted-foreground">II.</span>
              <div><h3 className="font-serif text-2xl">A quiet loafer</h3><p className="caption mt-2 text-muted-foreground">Footwear concept for Objects. No release planned.</p></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Material() {
  return (
    <section aria-labelledby="material-title" className="tone-dark relative">
      <img src={weave} width={1600} height={1024} loading="lazy" alt="Close view of an undyed, loosely woven textile with frayed threads." className="h-[80svh] min-h-[28rem] w-full object-cover opacity-90" />
      <div className="shell grid gap-6 py-16 md:grid-cols-12 md:py-20">
        <p className="eyebrow text-muted-foreground md:col-span-3">Material &amp; craft</p>
        <h2 id="material-title" className="display-md md:col-span-6">The thread before the form.</h2>
        <p className="caption text-muted-foreground md:col-span-3">Illustrative material study. Composition and origin are not stated until verified.</p>
      </div>
    </section>
  );
}

function JournalArchive() {
  return (
    <section aria-label="Journal and archive" className="shell grid gap-16 py-24 md:grid-cols-12 md:py-36">
      <article className="md:col-span-8">
        <p className="eyebrow text-muted-foreground">Journal</p>
        <Link to="/$section" params={{ section: "journal" }} className="group mt-6 block">
          <div className="overflow-hidden"><img src={journal} width={1408} height={1024} loading="lazy" alt="Hands holding folded dark cloth in a dim workshop." className="img-reveal aspect-[16/10] w-full object-cover" /></div>
          <h2 className="display-md mt-6 max-w-[20ch]">On working slowly, and what it leaves behind.</h2>
          <p className="caption mt-3 text-muted-foreground">Draft entry · Placeholder</p>
        </Link>
      </article>
      <aside className="flex flex-col justify-end border-t pt-8 md:col-span-3 md:col-start-10 md:border-l md:border-t-0 md:pl-8 md:pt-0">
        <p className="eyebrow text-muted-foreground">Archive &amp; Editions</p>
        <p className="mt-6 font-serif text-xl leading-snug">Every edition closes once. A sold-out design is never made again in the same form.</p>
        <ul className="caption mt-8 divide-y border-y text-muted-foreground">
          <li className="flex justify-between py-3"><span>Edition —</span><span>Not yet opened</span></li>
          <li className="flex justify-between py-3"><span>Owner Registry</span><span>Anonymous</span></li>
        </ul>
        <div className="mt-6 flex flex-col">
          <Link to="/$section" params={{ section: "archive" }} className="eyebrow link-quiet inline-flex min-h-11 items-center self-start">The archive</Link>
          <Link to="/$section" params={{ section: "owner-registry" }} className="eyebrow link-quiet inline-flex min-h-11 items-center self-start">Owner Registry</Link>
        </div>
      </aside>
    </section>
  );
}

function Access() {
  return (
    <section aria-labelledby="access-title" className="border-t">
      <div className="shell grid gap-10 py-24 text-center md:py-32">
        <p className="eyebrow text-muted-foreground">Application Access</p>
        <h2 id="access-title" className="display-lg mx-auto max-w-[16ch]">Pieces are released by application, then invitation.</h2>
        <p className="caption mx-auto max-w-md text-muted-foreground">
          Applying does not guarantee selection. Full terms, including any application fee, are in preparation and not yet in effect.
        </p>
        <Link to="/$section" params={{ section: "application-access" }} className="eyebrow mx-auto inline-flex min-h-12 items-center border border-foreground px-8 transition-colors hover:bg-foreground hover:text-background">
          How access works
        </Link>
      </div>
    </section>
  );
}
