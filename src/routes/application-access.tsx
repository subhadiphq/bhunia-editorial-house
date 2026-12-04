import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { DraftBanner, PageIntro } from "@/components/house/DraftPage";
import { departmentSlugs, departments } from "@/lib/collections";
import { invitationStates, pageHead, type InvitationState } from "@/lib/house-pages";

export const Route = createFileRoute("/application-access")({
  head: () =>
    pageHead(
      "Application Access (preview)",
      "How application-led access to BHUNIA is intended to work. A non-submitting design preview.",
      "/application-access",
    ),
  component: ApplicationAccess,
});

const disclosures = [
  "Applying does not guarantee selection. An application may be declined.",
  "The Application Fee does not buy priority. Paying more cannot improve selection.",
  "Fee amount, currency and charging terms are not decided.",
  "A proposed non-refundable fee and forfeiture/reapplication rule is under consideration only. It is not in effect and requires qualified legal review with fair exceptions and appeals.",
];

const steps = ["Disclosures", "Interest", "Review"] as const;

function ApplicationAccess() {
  const [step, setStep] = useState(0);
  const [acknowledged, setAcknowledged] = useState(false);
  const [interest, setInterest] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // Keep keyboard focus in the walkthrough when a step replaces the focused button.
  useEffect(() => {
    if (moved.current) panel.current?.focus();
    moved.current = true;
  }, [step]);

  const restart = () => {
    setStep(0);
    setAcknowledged(false);
    setInterest(null);
  };

  return (
    <>
      <div className="shell pt-8">
        <DraftBanner />
      </div>
      <PageIntro
        eyebrow="Access · By application and invitation"
        title={
          <>
            Application <em>Access</em>
          </>
        }
      >
        <p>
          BHUNIA has no public sales. Access to a Piece is planned to be by application, review and
          invitation. Nothing on this page is live.
        </p>
      </PageIntro>

      <section aria-labelledby="before" className="tone-dark">
        <div className="shell grid gap-10 py-20 md:grid-cols-12">
          <h2 id="before" className="display-md md:col-span-4">
            Before applying
          </h2>
          <ol className="space-y-6 md:col-span-7 md:col-start-6">
            {disclosures.map((d, i) => (
              <li key={d} className="grid grid-cols-[2.5rem_minmax(0,1fr)] border-t pt-4">
                <span className="caption text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="leading-7">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="walkthrough" className="shell py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 id="walkthrough" className="display-md">
              A walkthrough, not an application
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              This preview asks for no personal details and sends nothing. Your choices stay on this
              screen and vanish when you leave.
            </p>
          </div>
          <div
            ref={panel}
            tabIndex={-1}
            aria-label="Walkthrough preview"
            className="min-w-0 border p-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:col-span-7 md:col-start-6 md:p-10"
          >
            <ol
              aria-label="Preview steps"
              className="eyebrow flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground"
            >
              {steps.map((s, i) => (
                <li
                  key={s}
                  aria-current={i === step ? "step" : undefined}
                  className={i === step ? "text-foreground" : ""}
                >
                  {i + 1}. {s}
                </li>
              ))}
            </ol>

            {step === 0 && (
              <div className="mt-8">
                <label className="flex min-h-11 items-start gap-3 text-sm leading-6">
                  <input
                    type="checkbox"
                    className="mt-1 size-5 shrink-0 accent-current"
                    checked={acknowledged}
                    onChange={(e) => setAcknowledged(e.target.checked)}
                  />
                  I have read that selection is not guaranteed and that the fee buys no priority.
                </label>
                <Button
                  className="mt-8 min-h-11 rounded-none"
                  disabled={!acknowledged}
                  onClick={() => setStep(1)}
                >
                  Continue preview
                </Button>
              </div>
            )}

            {step === 1 && (
              <fieldset className="mt-8">
                <legend className="text-sm">Department of interest (preview only)</legend>
                <div className="mt-4 grid gap-1 sm:grid-cols-2">
                  {departmentSlugs.map((slug) => (
                    <label key={slug} className="flex min-h-11 items-center gap-3 border-b text-sm">
                      <input
                        type="radio"
                        name="interest"
                        className="size-4 accent-current"
                        checked={interest === slug}
                        onChange={() => setInterest(slug)}
                      />
                      {departments[slug].label}
                    </label>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button
                    variant="outline"
                    className="min-h-11 rounded-none"
                    onClick={() => setStep(0)}
                  >
                    Back
                  </Button>
                  <Button
                    className="min-h-11 rounded-none"
                    disabled={!interest}
                    onClick={() => setStep(2)}
                  >
                    Review preview
                  </Button>
                </div>
              </fieldset>
            )}

            {step === 2 && (
              <div className="mt-8" aria-live="polite">
                <p className="text-sm">
                  Interest:{" "}
                  <strong>
                    {interest ? departments[interest as keyof typeof departments].label : "—"}
                  </strong>
                </p>
                <p className="mt-6 border-l-2 border-foreground pl-4 leading-7">
                  Submission is not available in this design source. Nothing has been sent, stored
                  or reviewed, and no application exists.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button
                    variant="outline"
                    className="min-h-11 rounded-none"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </Button>
                  <Button variant="outline" className="min-h-11 rounded-none" onClick={restart}>
                    Restart preview
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="states" className="tone-stone">
        <div className="shell py-20">
          <h2 id="states" className="display-md">
            Invitation states
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7">
            Fictional, de-identified screens showing how each status might read. No real invitation
            exists.
          </p>
          <ul className="mt-10 grid gap-px border-t sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(invitationStates) as InvitationState[]).map((s) => (
              <li key={s} className="border-b py-4">
                <Link
                  to="/invitations/$state"
                  params={{ state: s }}
                  className="link-quiet inline-flex min-h-11 items-center font-serif text-2xl"
                >
                  {invitationStates[s].label} →
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/application-terms"
            className="eyebrow link-quiet mt-10 inline-flex min-h-11 items-center"
          >
            Read the draft Application Terms
          </Link>
        </div>
      </section>
    </>
  );
}
