import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { departments } from "@/lib/collections";
import { primaryNav } from "@/lib/site";
import { SiteLink } from "./SiteLink";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const panelItems = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [],
      );
      const focusable = [toggleRef.current, ...panelItems].filter(
        (element): element is HTMLElement => element !== null,
      );
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="shell grid h-[var(--header-h)] grid-cols-[1fr_auto_1fr] items-center gap-4">
        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {primaryNav.map((item) => (
              <li key={item.slug} className="group relative">
                <SiteLink
                  slug={item.slug}
                  className="eyebrow link-quiet inline-flex min-h-11 items-center"
                >
                  {item.label}
                </SiteLink>
                {item.children && (
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-opacity duration-300 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul
                      aria-label="Object departments"
                      className="min-w-52 border bg-background p-4"
                    >
                      {item.children.map((slug) => (
                        <li key={slug}>
                          <SiteLink
                            slug={slug}
                            className="caption link-quiet flex min-h-10 items-center justify-between gap-6 text-muted-foreground"
                          >
                            {departments[slug].label}
                            <ArrowUpRight size={14} aria-hidden className="shrink-0" />
                          </SiteLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="xl:hidden" />
        <div className="justify-self-center" onClick={close}>
          <Wordmark />
        </div>
        <div className="flex items-center justify-end gap-2">
          <SiteLink
            slug="application-access"
            className="eyebrow hidden border border-foreground px-4 py-2.5 transition-colors hover:bg-foreground hover:text-background xl:inline-flex xl:min-h-11 xl:items-center"
          >
            Application Access
          </SiteLink>
          <button
            ref={toggleRef}
            type="button"
            className="eyebrow -mr-3 inline-flex h-11 min-w-11 items-center justify-center gap-2 px-3 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span aria-hidden className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-px bg-current transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px bg-current transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 flex flex-col overflow-y-auto bg-background xl:hidden"
        >
          <nav aria-label="Mobile primary" className="shell flex-1 pt-6">
            <ol>
              {primaryNav.map((item, index) => (
                <li
                  key={item.slug}
                  className="animate-rise border-b"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <SiteLink
                    slug={item.slug}
                    onClick={close}
                    className="flex min-h-16 items-baseline justify-between gap-4 py-4"
                  >
                    <span className="display-md">{item.label}</span>
                    <span className="caption shrink-0 text-muted-foreground">0{index + 1}</span>
                  </SiteLink>
                  {item.children && (
                    <ul
                      aria-label="Mobile object departments"
                      className="caption grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 pb-5 text-muted-foreground"
                    >
                      {item.children.map((slug) => (
                        <li key={slug} className="col-span-2">
                          <SiteLink
                            slug={slug}
                            onClick={close}
                            className="link-quiet inline-flex min-h-11 items-center gap-2"
                          >
                            {departments[slug].label}
                            <ArrowUpRight size={13} aria-hidden />
                          </SiteLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
            <ul className="caption mt-8 grid grid-cols-2 gap-y-1 text-muted-foreground">
              {(["archive", "owner-registry", "contact"] as const).map((slug) => (
                <li key={slug}>
                  <SiteLink
                    slug={slug}
                    onClick={close}
                    className="inline-flex min-h-11 items-center capitalize"
                  >
                    {slug.replace("-", " ")}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="shell pb-8 pt-6">
            <SiteLink
              slug="application-access"
              onClick={close}
              className="eyebrow flex min-h-14 w-full items-center justify-center bg-foreground text-background"
            >
              Application Access
            </SiteLink>
            <p className="caption mt-3 text-center text-muted-foreground">
              By application and invitation.
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
