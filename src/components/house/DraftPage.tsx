import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { DRAFT_MARKER, type PolicyPage } from "@/lib/house-pages";

export function DraftBanner() {
  return (
    <p role="note" className="eyebrow border border-foreground px-4 py-3 text-center">
      {DRAFT_MARKER}
    </p>
  );
}

export function Undecided({ items }: { items: string[] }) {
  return (
    <dl className="mt-6 divide-y border-y">
      {items.map((item) => (
        <div
          key={item}
          className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6"
        >
          <dt className="min-w-0 text-sm">{item}</dt>
          <dd className="caption text-muted-foreground">[ To be confirmed ]</dd>
        </div>
      ))}
    </dl>
  );
}

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="shell pb-14 pt-16 md:pb-20 md:pt-24">
      <p className="eyebrow text-muted-foreground">{eyebrow}</p>
      <h1 className="display-lg mt-6 max-w-4xl">{title}</h1>
      {children ? (
        <div className="lede mt-8 max-w-2xl text-muted-foreground">{children}</div>
      ) : null}
    </header>
  );
}

export function PolicyDocument({ policy }: { policy: PolicyPage }) {
  return (
    <>
      <div className="shell pt-8">
        <DraftBanner />
      </div>
      <PageIntro eyebrow="House policy · Draft" title={policy.title}>
        <p>{policy.summary}</p>
      </PageIntro>
      <article className="shell grid gap-10 pb-24 md:grid-cols-12">
        <nav aria-label={`${policy.title} contents`} className="md:col-span-3">
          <ol className="caption space-y-2 text-muted-foreground md:sticky md:top-28">
            {policy.sections.map((s, i) => (
              <li key={s.heading}>
                <a href={`#s-${i + 1}`} className="link-quiet inline-flex min-h-10 items-center">
                  {String(i + 1).padStart(2, "0")} {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="min-w-0 space-y-14 md:col-span-8 md:col-start-5">
          {policy.sections.map((s, i) => (
            <section key={s.heading} id={`s-${i + 1}`} className="scroll-mt-28 border-t pt-6">
              <h2 className="display-md">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="mt-4 max-w-prose leading-7">
                  {p}
                </p>
              ))}
              {s.undecided ? <Undecided items={s.undecided} /> : null}
            </section>
          ))}
          <PolicyLinks />
        </div>
      </article>
    </>
  );
}

export function PolicyLinks() {
  const cls = "link-quiet inline-flex min-h-11 items-center";
  return (
    <nav aria-label="Related policies" className="eyebrow flex flex-wrap gap-x-8 border-t pt-6">
      <Link to="/privacy" className={cls}>
        Privacy
      </Link>
      <Link to="/terms" className={cls}>
        Terms of Use
      </Link>
      <Link to="/shipping-returns" className={cls}>
        Shipping & Returns
      </Link>
      <Link to="/application-terms" className={cls}>
        Application Terms
      </Link>
      <Link to="/faq" className={cls}>
        FAQ
      </Link>
    </nav>
  );
}
