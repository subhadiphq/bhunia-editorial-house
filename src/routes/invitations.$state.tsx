import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { DraftBanner } from "@/components/house/DraftPage";
import { invitationStates, pageHead, type InvitationState } from "@/lib/house-pages";

export const Route = createFileRoute("/invitations/$state")({
  loader: ({ params }) => {
    if (!(params.state in invitationStates)) throw notFound();
    return { state: params.state as InvitationState };
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData
        ? `Invitation preview: ${invitationStates[loaderData.state].label}`
        : "Invitation preview",
      "Fictional, de-identified invitation-state preview. Not a real invitation.",
      `/invitations/${loaderData?.state ?? ""}`,
      true,
    ),
  errorComponent: () => <p className="shell py-24">This preview could not be shown.</p>,
  notFoundComponent: () => (
    <div className="shell py-24">
      <h1 className="display-md">No such invitation preview.</h1>
      <Link
        to="/application-access"
        className="eyebrow link-quiet mt-8 inline-flex min-h-11 items-center"
      >
        Return to Application Access
      </Link>
    </div>
  ),
  component: InvitationPreview,
});

function InvitationPreview() {
  const { state } = Route.useLoaderData();
  const s = invitationStates[state];
  return (
    <section className="shell grid min-h-[70vh] gap-10 py-16 md:grid-cols-12 md:py-24">
      <div className="md:col-span-12">
        <DraftBanner />
      </div>
      <p className="eyebrow text-muted-foreground md:col-span-3">Fictional preview · {s.label}</p>
      <div className="min-w-0 md:col-span-8">
        <p className="caption text-muted-foreground">Addressed to: [ De-identified applicant ]</p>
        <h1 className="display-lg mt-6">{s.heading}</h1>
        <p className="lede mt-8 max-w-xl text-muted-foreground">{s.body}</p>
        <p className="caption mt-10 max-w-xl">
          No token, account or real applicant is involved. This screen is a design illustration
          only.
        </p>
        <nav
          aria-label="Other invitation states"
          className="eyebrow mt-12 flex flex-wrap gap-x-8 border-t pt-6"
        >
          {(Object.keys(invitationStates) as InvitationState[])
            .filter((k) => k !== state)
            .map((k) => (
              <Link
                key={k}
                to="/invitations/$state"
                params={{ state: k }}
                className="link-quiet inline-flex min-h-11 items-center"
              >
                {invitationStates[k].label}
              </Link>
            ))}
          <Link to="/application-access" className="link-quiet inline-flex min-h-11 items-center">
            Application Access
          </Link>
        </nav>
      </div>
    </section>
  );
}
