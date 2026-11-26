import { Link } from "@tanstack/react-router";
import type { SectionSlug } from "@/lib/site";

const cols: { heading: string; links: [SectionSlug, string][] }[] = [
  { heading: "Explore", links: [["collections", "Collections"], ["men", "Men"], ["women", "Women"], ["objects", "Objects"]] },
  { heading: "The House", links: [["the-house", "The House"], ["journal", "Journal"], ["archive", "Archive & Editions"], ["owner-registry", "Owner Registry"]] },
  { heading: "Access", links: [["application-access", "Application Access"], ["application-terms", "Application Terms (draft)"], ["contact", "Contact"]] },
  { heading: "Policies", links: [["privacy", "Privacy"], ["terms", "Terms of Use"]] },
];

export function SiteFooter() {
  return (
    <footer className="tone-dark">
      <div className="shell pt-20 pb-10 md:pt-28">
        <p className="eyebrow text-muted-foreground">Rooted in the earth. Crafted in silence.</p>
        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="min-w-0 overflow-hidden md:col-span-5">
            <p className="font-serif text-[clamp(3.5rem,8vw,6.5rem)] font-light leading-[0.85] tracking-[0.04em] whitespace-nowrap">BHUNIA</p>
            <p className="eyebrow mt-4">Fashion House</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 md:col-span-7">
            {cols.map((c) => (
              <div key={c.heading}>
                <h2 className="eyebrow text-muted-foreground">{c.heading}</h2>
                <ul className="mt-5 space-y-1">
                  {c.links.map(([slug, label]) => (
                    <li key={slug}>
                      {slug === "the-house" ? (
                        <Link to="/the-house" className="link-quiet inline-flex min-h-10 items-center text-sm">{label}</Link>
                      ) : slug === "journal" ? (
                        <Link to="/journal" className="link-quiet inline-flex min-h-10 items-center text-sm">{label}</Link>
                      ) : (
                        <Link to="/$section" params={{ section: slug }} className="link-quiet inline-flex min-h-10 items-center text-sm">{label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="caption mt-20 flex flex-col gap-3 border-t pt-6 text-muted-foreground md:flex-row md:justify-between">
          <p>Design source · Prototype. Imagery is illustrative and does not depict available products.</p>
          <p>No public sales. Acquisition by application and invitation.</p>
        </div>
      </div>
    </footer>
  );
}
