import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { primaryNav } from "@/lib/site";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="shell grid h-[var(--header-h)] grid-cols-[1fr_auto_1fr] items-center gap-4">
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {primaryNav.map((item) => (
              <li key={item.slug} className="group relative">
                {item.slug === "the-house" ? (
                  <Link to="/the-house" className="eyebrow link-quiet py-2" activeProps={{ "aria-current": "page" }}>{item.label}</Link>
                ) : item.slug === "journal" ? (
                  <Link to="/journal" className="eyebrow link-quiet py-2" activeProps={{ "aria-current": "page" }}>{item.label}</Link>
                ) : (
                  <Link to="/$section" params={{ section: item.slug }} className="eyebrow link-quiet py-2" activeProps={{ "aria-current": "page" }}>{item.label}</Link>
                )}
                {item.children && (
                  <div className="invisible absolute left-0 top-full pt-4 opacity-0 transition-opacity duration-300 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul className="min-w-44 border bg-background p-4">
                      {item.children.map((c) => (
                        <li key={c} className="caption flex justify-between gap-6 py-1.5 text-muted-foreground">
                          {c}<span className="eyebrow text-[0.55rem]">Soon</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:hidden" />
        <div className="justify-self-center"><Wordmark /></div>
        <div className="flex items-center justify-end gap-2">
          <Link to="/$section" params={{ section: "application-access" }} className="eyebrow hidden border border-foreground px-4 py-2.5 transition-colors hover:bg-foreground hover:text-background lg:inline-block">
            Application Access
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="eyebrow -mr-3 inline-flex h-11 min-w-11 items-center justify-center gap-2 px-3 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span aria-hidden className="flex w-5 flex-col gap-1.5">
              <span className={`h-px bg-current transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-px bg-current transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" ref={panelRef} role="dialog" aria-modal="true" aria-label="Site menu"
          className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 flex flex-col overflow-y-auto bg-background lg:hidden">
          <nav aria-label="Mobile primary" className="shell flex-1 pt-6">
            <ol>
              {primaryNav.map((item, i) => (
                <li key={item.slug} className="animate-rise border-b" style={{ animationDelay: `${i * 50}ms` }}>
                  {item.slug === "the-house" ? (
                    <Link to="/the-house" onClick={close} className="flex min-h-16 items-baseline justify-between py-4">
                      <span className="display-md">{item.label}</span><span className="caption text-muted-foreground">0{i + 1}</span>
                    </Link>
                  ) : item.slug === "journal" ? (
                    <Link to="/journal" onClick={close} className="flex min-h-16 items-baseline justify-between py-4">
                      <span className="display-md">{item.label}</span><span className="caption text-muted-foreground">0{i + 1}</span>
                    </Link>
                  ) : (
                    <Link to="/$section" params={{ section: item.slug }} onClick={close} className="flex min-h-16 items-baseline justify-between py-4">
                      <span className="display-md">{item.label}</span><span className="caption text-muted-foreground">0{i + 1}</span>
                    </Link>
                  )}
                  {item.children && (
                    <p className="caption -mt-2 pb-4 text-muted-foreground">{item.children.join(" · ")} — forthcoming</p>
                  )}
                </li>
              ))}
            </ol>
            <ul className="caption mt-8 grid grid-cols-2 gap-y-1 text-muted-foreground">
              {(["archive", "owner-registry", "contact"] as const).map((s) => (
                <li key={s}><Link to="/$section" params={{ section: s }} onClick={close} className="inline-flex min-h-11 items-center capitalize">{s.replace("-", " ")}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="shell pb-8 pt-6">
            <Link to="/$section" params={{ section: "application-access" }} onClick={close}
              className="eyebrow flex min-h-14 w-full items-center justify-center bg-foreground text-background">
              Application Access
            </Link>
            <p className="caption mt-3 text-center text-muted-foreground">By application and invitation.</p>
          </div>
        </div>
      )}
    </header>
  );
}
