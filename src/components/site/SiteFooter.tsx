import type { SiteLinkSlug } from "./SiteLink";
import { SiteLink } from "./SiteLink";

const columns: { heading: string; links: [SiteLinkSlug, string][] }[] = [
  {
    heading: "Explore",
    links: [
      ["collections", "Collections"],
      ["men", "Men"],
      ["women", "Women"],
      ["bags", "Bags"],
      ["accessories", "Accessories"],
      ["footwear", "Footwear"],
      ["objects", "Objects overview"],
    ],
  },
  {
    heading: "The House",
    links: [
      ["the-house", "The House"],
      ["journal", "Journal"],
      ["archive", "Collection Archive"],
      ["owner-registry", "Owner Registry"],
    ],
  },
  {
    heading: "Access",
    links: [
      ["application-access", "Application Access"],
      ["application-terms", "Application Terms (draft)"],
      ["contact", "Contact"],
    ],
  },
  {
    heading: "Policies",
    links: [
      ["privacy", "Privacy"],
      ["terms", "Terms of Use"],
      ["shipping-returns", "Shipping & Returns"],
      ["faq", "FAQ"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="tone-dark">
      <div className="shell pb-10 pt-20 md:pt-28">
        <p className="eyebrow text-muted-foreground">Rooted in the earth. Crafted in silence.</p>
        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="min-w-0 overflow-hidden md:col-span-5">
            <p className="whitespace-nowrap font-serif text-[clamp(3.5rem,8vw,6.5rem)] font-light leading-[0.85] tracking-[0.04em]">
              BHUNIA
            </p>
            <p className="eyebrow mt-4">Fashion House</p>
          </div>
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 md:col-span-7"
          >
            {columns.map((column) => (
              <div key={column.heading}>
                <h2 className="eyebrow text-muted-foreground">{column.heading}</h2>
                <ul className="mt-5 space-y-1">
                  {column.links.map(([slug, label]) => (
                    <li key={slug}>
                      <SiteLink
                        slug={slug}
                        className="link-quiet inline-flex min-h-10 items-center text-sm"
                      >
                        {label}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="caption mt-20 flex flex-col gap-3 border-t pt-6 text-muted-foreground md:flex-row md:justify-between">
          <p>
            Design source · Prototype. Imagery is illustrative and does not depict available
            products.
          </p>
          <p>No public sales. Acquisition by application and invitation.</p>
        </div>
      </div>
    </footer>
  );
}
