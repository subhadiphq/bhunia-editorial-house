import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { houseHeritage } from "@/lib/house";
import women from "@/assets/entry-women.jpg";
import weave from "@/assets/material-weave.jpg";
import study from "@/assets/collection-study.jpg";
import men from "@/assets/entry-men.jpg";
import objects from "@/assets/entry-objects.jpg";
import folded from "@/assets/story-overshirt.jpg";

export const Route = createFileRoute("/the-house")({
  head: () => ({
    meta: [
      { title: "The House — BHUNIA / Fashion House" },
      {
        name: "description",
        content:
          "The identity, philosophy and family clothing-trade heritage behind BHUNIA, an independent Indian fashion house with an aspirational international outlook.",
      },
      { property: "og:title", content: "The House — BHUNIA" },
      {
        property: "og:description",
        content:
          "Shaped by heritage, defined by perspective. The principles and future direction of BHUNIA Fashion House.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TheHouse,
});

function Chapter({ number, children }: { number: string; children: string }) {
  return (
    <p className="eyebrow flex items-center gap-4 text-muted-foreground">
      <span>{number}</span>
      <span aria-hidden className="h-px w-8 bg-current" />
      <span>{children}</span>
    </p>
  );
}

function TheHouse() {
  return (
    <article className="[&_h1]:tracking-normal [&_h2]:tracking-normal">
      <HouseHero />
      <Identity />
      <Philosophy />
      <Heritage />
      <CreativeApproach />
      <Collections />
      <Edition />
      <Future />
      <Closing />
    </article>
  );
}

function HouseHero() {
  return (
    <section aria-labelledby="house-title" className="tone-dark relative">
      <figure className="relative h-[82svh] min-h-[35rem] max-h-[60rem] overflow-hidden">
        <img
          src={women}
          alt="Illustrative campaign: a figure in a draped dress beside an architectural column; not an actual BHUNIA product."
          width={896}
          height={1152}
          fetchPriority="high"
          className="h-full w-full object-cover object-[58%_30%] brightness-[0.65] md:object-[50%_32%]"
        />
        <figcaption className="caption absolute bottom-5 right-5 bg-background/90 px-3 py-2 text-foreground md:bottom-8 md:right-12">
          Illustrative campaign image
        </figcaption>
      </figure>
      <div className="shell pointer-events-none absolute inset-0 flex flex-col justify-between py-8 md:py-12">
        <p className="eyebrow">BHUNIA / Fashion House</p>
        <div className="max-w-xl pb-20 md:max-w-3xl md:pb-12">
          <h1
            id="house-title"
            className="font-serif text-6xl font-light leading-[0.9] sm:text-8xl lg:text-9xl"
          >
            THE HOUSE
          </h1>
          <p className="mt-7 max-w-[25ch] font-serif text-2xl leading-tight md:text-3xl">
            An independent fashion house shaped by heritage, defined by perspective.
          </p>
          <p className="eyebrow mt-8 max-w-64 leading-loose md:max-w-none">
            Rooted in the earth. Crafted in silence.
          </p>
        </div>
      </div>
      <a
        href="#identity"
        aria-label="Continue to The Identity"
        className="absolute bottom-5 left-5 grid h-12 w-12 place-items-center border border-current md:bottom-8 md:left-12"
      >
        <ArrowDown size={20} aria-hidden />
      </a>
    </section>
  );
}

function Identity() {
  return (
    <section
      id="identity"
      aria-labelledby="identity-title"
      className="shell scroll-mt-24 py-24 md:py-36"
    >
      <Chapter number="01">The Identity</Chapter>
      <h2
        id="identity-title"
        className="mt-12 max-w-[19ch] font-serif text-5xl font-light leading-[1.02] sm:text-7xl lg:text-8xl"
      >
        Beyond the ordinary.
        <br />
        <em>Beyond the expected.</em>
      </h2>
      <div className="mt-12 grid gap-10 border-t pt-8 md:mt-20 md:grid-cols-12">
        <p className="font-serif text-2xl leading-snug md:col-span-4">
          A heritage behind it.
          <br />A distinct point of view ahead.
        </p>
        <div className="max-w-lg space-y-5 text-sm leading-7 text-muted-foreground md:col-span-5 md:col-start-8">
          <p>
            BHUNIA is an independent Indian fashion house built on family retail experience and an
            evolving vision of contemporary fashion.
          </p>
          <p>
            It brings together the restraint of quiet luxury, the expression of avant-garde design
            and the clarity of architectural form. Neither defined by convention nor confined to a
            single aesthetic, the House seeks a distinct identity shaped by intention, individuality
            and considered design.
          </p>
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="tone-dark">
      <div className="shell pt-16 md:pt-24">
        <Chapter number="02">The Philosophy</Chapter>
      </div>
      <div className="mt-10 grid md:mt-16 md:grid-cols-12">
        <figure className="min-w-0 md:col-span-7">
          <img
            src={weave}
            width={1600}
            height={1024}
            loading="lazy"
            alt="Conceptual close-up of woven fabric, illustrating texture rather than a verified BHUNIA material."
            className="aspect-[5/4] w-full object-cover md:aspect-[6/5]"
          />
          <figcaption className="caption px-5 py-4 text-muted-foreground md:px-12">
            Conceptual material study · composition and origin unverified
          </figcaption>
        </figure>
        <div className="min-w-0 px-5 pb-16 pt-12 md:col-span-5 md:flex md:flex-col md:justify-center md:px-12 md:py-16 lg:px-16">
          <h2
            id="philosophy-title"
            className="font-serif text-4xl font-light leading-tight lg:text-5xl"
          >
            Rooted in form.
            <br />
            <em>Guided by intention.</em>
          </h2>
          <p className="mt-8 max-w-sm text-sm leading-7 text-muted-foreground">
            Fashion is a language of form, proportion, material and expression. BHUNIA’s creative
            vision values thoughtful design and visual balance. Its ambition is not to follow every
            passing direction, but to build an identity with its own perspective.
          </p>
          <p className="mt-12 border-t pt-6 font-serif text-xl">
            Quiet in presence.
            <br />
            Distinct in expression.
          </p>
        </div>
      </div>
    </section>
  );
}

function Heritage() {
  return (
    <section aria-labelledby="heritage-title" className="tone-stone">
      <div className="shell py-24 md:py-36">
        <Chapter number="03">The Heritage</Chapter>
        <div className="mt-12 grid items-end gap-10 md:grid-cols-12">
          <div className="min-w-0 md:col-span-7">
            <p className="font-serif text-8xl font-light leading-none sm:text-[10rem] lg:text-[14rem]">
              {houseHeritage.familyTradeStartYear}
            </p>
            <p className="caption mt-5 max-w-xs text-muted-foreground">
              The beginning of the family clothing trade.
              <br />
              Not BHUNIA’s founding year.
            </p>
          </div>
          <h2
            id="heritage-title"
            className="max-w-[16ch] font-serif text-4xl font-light leading-tight md:col-span-5 lg:text-5xl"
          >
            An experience that became a foundation.
          </h2>
        </div>
        <div className="mt-12 grid gap-8 border-t pt-8 md:mt-16 md:grid-cols-12">
          <p className="eyebrow leading-loose text-muted-foreground md:col-span-4">
            {houseHeritage.familyTradeCategories.join(" / ")}
          </p>
          <div className="max-w-2xl space-y-5 text-sm leading-7 text-muted-foreground md:col-span-7 md:col-start-6">
            <p>
              The family’s journey in the clothing trade began in{" "}
              {houseHeritage.familyTradeStartYear}, with a business spanning{" "}
              {houseHeritage.familyTradeCategories.join(" and ")}. That experience established a
              foundation in clothing and retail.
            </p>
            <p>
              BHUNIA emerges from that foundation with a different ambition—not as an extension of
              an existing retail identity, but as an independent fashion house with its own creative
              direction, aesthetic perspective and aspirations.
            </p>
            <p className="pt-4 font-serif text-2xl leading-snug text-foreground">
              The past provides the foundation.
              <br />
              The future belongs to the identity being created.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CreativeApproach() {
  return (
    <section aria-labelledby="creative-title" className="shell py-24 md:py-36">
      <Chapter number="04">The Creative Approach</Chapter>
      <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="min-w-0 md:col-span-5 md:pt-10">
          <h2
            id="creative-title"
            className="max-w-[15ch] font-serif text-5xl font-light leading-tight lg:text-6xl"
          >
            A considered language of fashion.
          </h2>
          <p className="mt-8 max-w-sm text-sm leading-7 text-muted-foreground">
            BHUNIA approaches fashion as an expression of identity rather than a collection of
            passing trends. Its creative direction brings together architectural minimalism,
            practical luxury and restrained avant-garde expression.
          </p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
            From clothing to accessories, each category forms part of a wider creative
            language—connected by a consistent point of view rather than a uniform formula.
          </p>
          <ul
            className="eyebrow mt-10 grid grid-cols-2 gap-4 border-t pt-6 text-muted-foreground"
            aria-label="Creative vocabulary"
          >
            {["Form", "Proportion", "Material", "Expression"].map((word) => (
              <li key={word}>{word}</li>
            ))}
          </ul>
        </div>
        <figure className="min-w-0 md:col-span-6 md:col-start-7">
          <img
            src={study}
            width={1024}
            height={1408}
            loading="lazy"
            alt="Illustrative seated figure in an ivory outfit, a conceptual study in silhouette and proportion."
            className="aspect-[4/5] w-full object-cover object-top md:aspect-[3/4]"
          />
          <figcaption className="caption mt-3 text-muted-foreground">
            Illustrative silhouette study · not an available BHUNIA product
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Collections() {
  return (
    <section aria-labelledby="collections-title" className="border-t">
      <div className="shell py-24 md:py-32">
        <Chapter number="05">The Collections</Chapter>
        <div className="mt-10 flex flex-col gap-8 md:items-center md:text-center">
          <h2
            id="collections-title"
            className="font-serif text-4xl font-light leading-tight md:text-6xl"
          >
            Different expressions.
            <br />
            <em>One point of view.</em>
          </h2>
          <p className="max-w-lg text-sm leading-7 text-muted-foreground">
            BHUNIA envisions collections as distinct expressions of its creative direction. Each is
            intended to contribute something considered to the evolving identity of the House.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 items-start gap-4 md:mt-20 md:grid-cols-12 md:gap-8">
          <figure className="min-w-0 md:col-span-5">
            <img
              src={men}
              width={896}
              height={1152}
              loading="lazy"
              alt="Conceptual menswear visual: a figure in a dark collarless jacket, not a BHUNIA catalogue product."
              className="aspect-[3/4] w-full object-cover object-top"
            />
            <figcaption className="caption mt-3 text-muted-foreground">
              Silhouette · illustrative study
            </figcaption>
          </figure>
          <figure className="mt-16 min-w-0 md:col-span-3 md:mt-32">
            <img
              src={objects}
              width={896}
              height={1152}
              loading="lazy"
              alt="Conceptual object visual: a dark tote on a plinth, not an actual BHUNIA product."
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="caption mt-3 text-muted-foreground">
              Object · illustrative study
            </figcaption>
          </figure>
          <figure className="col-span-2 mx-auto mt-6 w-3/4 min-w-0 md:col-span-4 md:mt-12 md:w-full">
            <img
              src={folded}
              width={896}
              height={1152}
              loading="lazy"
              alt="Conceptual garment visual: a folded light shirt in directional light, not an available BHUNIA product."
              className="aspect-square w-full object-cover"
            />
            <figcaption className="caption mt-3 text-muted-foreground">
              Structure · illustrative study
            </figcaption>
          </figure>
        </div>
        <p className="caption mt-12 border-t pt-5 text-muted-foreground">
          Conceptual visuals only. No collection or product availability is implied.
        </p>
      </div>
    </section>
  );
}

function Edition() {
  return (
    <section aria-labelledby="edition-title" className="tone-dark">
      <div className="shell py-24 md:py-36">
        <Chapter number="06">The Edition & Ownership</Chapter>
        <h2 id="edition-title" className="mt-10 font-serif text-3xl font-light md:text-4xl">
          Defined by distinction.
        </h2>
        <p className="mt-12 max-w-[23ch] border-y py-10 font-serif text-4xl font-light leading-tight md:mt-16 md:max-w-none md:py-16 md:text-6xl lg:text-7xl">
          A sold-out design is not reproduced <em>in the same exact form.</em>
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-12">
          <p className="eyebrow text-muted-foreground md:col-span-4">An edition principle</p>
          <p className="max-w-lg text-sm leading-7 text-muted-foreground md:col-span-5 md:col-start-8">
            BHUNIA’s approach to editions values individuality and a clear identity for each
            release. Each edition is intended to hold its own place within the wider history of the
            House.
          </p>
        </div>
        <p className="caption mt-10 text-muted-foreground">
          Brand policy · not an announcement of available editions
        </p>
      </div>
    </section>
  );
}

function Future() {
  return (
    <section aria-labelledby="future-title" className="shell py-28 md:py-44">
      <Chapter number="07">The Future Direction</Chapter>
      <div className="mx-auto mt-16 max-w-3xl md:mt-24">
        <h2
          id="future-title"
          className="font-serif text-5xl font-light leading-tight sm:text-6xl lg:text-7xl"
        >
          An Indian House.
          <br />
          <em>An International Outlook.</em>
        </h2>
        <p className="eyebrow mt-8 text-muted-foreground">An ambition, not a destination reached</p>
        <p className="mt-8 max-w-lg text-sm leading-7 text-muted-foreground">
          BHUNIA aspires to establish itself as an independent Indian fashion house with a
          recognisable identity and an international outlook. The ambition is a house where design,
          presentation and experience form one coherent vision.
        </p>
        <p className="mt-12 font-serif text-2xl leading-relaxed">
          Built on experience.
          <br />
          Guided by creative independence.
          <br />
          Looking beyond boundaries.
        </p>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section aria-labelledby="closing-title" className="tone-dark relative">
      <figure className="relative h-[44rem] max-h-[85svh] min-h-[38rem] overflow-hidden md:h-[48rem]">
        <img
          src={folded}
          width={896}
          height={1152}
          loading="lazy"
          alt="Illustrative folded garment and architectural shadows; a conceptual visual, not archival imagery or a BHUNIA product."
          className="h-full w-full object-cover object-[50%_40%] brightness-[0.45] md:object-[50%_55%]"
        />
        <figcaption className="caption absolute bottom-5 right-5 left-5 text-muted-foreground md:left-auto md:right-12">
          Conceptual visual — not archival imagery
        </figcaption>
      </figure>
      <div className="shell absolute inset-0 flex flex-col justify-between py-10 pb-20 md:py-14 md:pb-24">
        <Chapter number="08">Closing / Explore</Chapter>
        <div>
          <h2
            id="closing-title"
            className="max-w-[18ch] font-serif text-5xl font-light leading-tight md:text-7xl"
          >
            A House with Its Own <em>Point of View.</em>
          </h2>
          <p className="eyebrow mt-7 max-w-72 leading-loose md:max-w-none">
            Rooted in the earth. Crafted in silence.
          </p>
          <nav
            aria-label="Explore beyond The House"
            className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:gap-10"
          >
            <Link
              to="/$section"
              params={{ section: "collections" }}
              className="eyebrow link-quiet inline-flex min-h-12 items-center gap-4 border-b border-current"
            >
              Explore Collections
              <ArrowUpRight size={18} aria-hidden className="shrink-0" />
            </Link>
            <Link
              to="/$section"
              params={{ section: "journal" }}
              className="eyebrow link-quiet inline-flex min-h-12 items-center gap-4 border-b border-current"
            >
              Enter the Journal
              <ArrowUpRight size={18} aria-hidden className="shrink-0" />
            </Link>
          </nav>
        </div>
      </div>
    </section>
  );
}
