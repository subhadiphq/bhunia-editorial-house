import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/house-pages";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact",
      "Correspondence with BHUNIA. The contact channel is to be announced.",
      "/contact",
    ),
  component: Contact,
});

function Contact() {
  return (
    <section className="shell grid min-h-[75vh] content-center gap-12 py-24 md:grid-cols-12">
      <p className="eyebrow text-muted-foreground md:col-span-3">Correspondence</p>
      <div className="min-w-0 md:col-span-8">
        <h1 className="display-xl">Contact</h1>
        <p className="lede mt-10 max-w-xl">
          The House's correspondence channel is to be announced.
        </p>
        <p className="mt-6 max-w-xl text-sm leading-7 text-muted-foreground">
          No email address, telephone number, studio address or form is published yet. Nothing sent
          through this preview would reach anyone, so there is nothing here to send.
        </p>
        <nav aria-label="Meanwhile" className="eyebrow mt-14 flex flex-wrap gap-x-8 border-t pt-6">
          <Link to="/faq" className="link-quiet inline-flex min-h-11 items-center">
            FAQ
          </Link>
          <Link to="/the-house" className="link-quiet inline-flex min-h-11 items-center">
            The House
          </Link>
          <Link to="/journal" className="link-quiet inline-flex min-h-11 items-center">
            Journal
          </Link>
        </nav>
      </div>
    </section>
  );
}
