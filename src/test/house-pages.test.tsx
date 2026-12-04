import { readFileSync } from "node:fs";
import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { DRAFT_MARKER, invitationStates, pageHead, policies } from "@/lib/house-pages";

async function renderRoute(path: string) {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
  return router;
}

const read = (f: string) => readFileSync(f, "utf8");
const stage57 = [
  "src/routes/application-access.tsx",
  "src/routes/invitations.$state.tsx",
  "src/routes/owner-registry.tsx",
  "src/routes/contact.tsx",
  "src/routes/faq.tsx",
  "src/lib/house-pages.ts",
  "src/components/house/DraftPage.tsx",
];

afterEach(cleanup);

describe("Stage 5–7 routes", () => {
  it.each([
    ["/application-access", "Application Access"],
    ["/owner-registry", "Owner Registry"],
    ["/contact", "Contact"],
    ["/faq", "Asked, answered"],
    ["/privacy", "Privacy"],
    ["/terms", "Terms of Use"],
    ["/shipping-returns", "Shipping & Returns"],
    ["/application-terms", "Application Terms"],
    ["/invitations/invited", invitationStates.invited.heading],
  ])("renders %s with one h1", async (path, heading) => {
    await renderRoute(path);
    expect(await screen.findByRole("heading", { level: 1, name: heading })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("redirects /archive to the Collection Archive", async () => {
    const router = await renderRoute("/archive");
    expect(router.state.location.pathname).toBe("/collections/archive");
  });

  it("shows an unknown invitation state as not found", async () => {
    await renderRoute("/invitations/accepted");
    expect(await screen.findByText("No such invitation preview.")).toBeInTheDocument();
  });
});

describe("Draft labelling and policy safety", () => {
  it.each(Object.values(policies))("$title is a labelled, non-effective draft", async (policy) => {
    await renderRoute(policy.path);
    expect(await screen.findByText(DRAFT_MARKER)).toBeInTheDocument();
    expect(screen.getByText(/It is not in effect/)).toBeInTheDocument();
    expect(screen.getAllByText("[ To be confirmed ]").length).toBeGreaterThan(0);
  });

  it("never states the proposed fee rule as effective", () => {
    const text = JSON.stringify(policies["application-terms"]);
    expect(text).toMatch(/Neither proposal is in effect/);
    expect(text).not.toMatch(/\bis non-refundable\b|\bshall\b|legally binding/i);
  });
});

describe("Invitation previews", () => {
  it.each(Object.keys(invitationStates))("%s is fictional and de-identified", async (state) => {
    await renderRoute(`/invitations/${state}`);
    expect(await screen.findByText(DRAFT_MARKER)).toBeInTheDocument();
    expect(screen.getByText(/De-identified applicant/)).toBeInTheDocument();
    expect(screen.getByText(/No token, account or real applicant/)).toBeInTheDocument();
  });

  it("is excluded from search indexing", () => {
    const head = pageHead("Invitation preview", "x", "/invitations/invited", true);
    expect(head.meta).toContainEqual({ name: "robots", content: "noindex, nofollow" });
    expect(read("src/routes/invitations.$state.tsx")).toMatch(/,\s*true,\s*\)/);
  });
});

describe("Application Access preview", () => {
  it("walks through without submitting, storing or showing success", async () => {
    await renderRoute("/application-access");
    fireEvent.click(await screen.findByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Continue preview" }));
    fireEvent.click(screen.getByRole("radio", { name: "Men" }));
    fireEvent.click(screen.getByRole("button", { name: "Review preview" }));
    expect(
      screen.getByText(/Submission is not available in this design source/),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /submit|apply|pay/i })).toBeNull();
    expect(screen.queryByText(/application id|success|received|confirmed/i)).toBeNull();
    expect(screen.queryByRole("textbox")).toBeNull();
  });

  it("discloses that selection is not guaranteed before the walkthrough", async () => {
    await renderRoute("/application-access");
    expect(await screen.findByText(/does not guarantee selection/)).toBeInTheDocument();
  });

  it("Stage 5–7 sources have no forms, persistence, network or payment code", () => {
    const src = stage57.map(read).join("\n");
    expect(src).not.toMatch(
      /<form|onSubmit|type="(email|tel|text)"|<textarea|localStorage|sessionStorage|indexedDB|fetch\(|supabase|stripe|createServerFn/i,
    );
  });
});

describe("Owner Registry", () => {
  it("is anonymous with a truthful empty state", async () => {
    await renderRoute("/owner-registry");
    expect(await screen.findByText("No entries.")).toBeInTheDocument();
    expect(screen.getByText(/never shown publicly/)).toBeInTheDocument();
    expect(screen.queryAllByRole("table")).toHaveLength(0);
    const src = read("src/routes/owner-registry.tsx");
    expect(src).not.toMatch(/serial(Number)?:|owner(Name)?:|BH-\d|#\d{3,}/i);
  });
});

describe("Collection Archive template", () => {
  it("labels the entry template as a preview with no filled values", async () => {
    await renderRoute("/collections/archive");
    expect(await screen.findByText("Preview · Entry template · Not a record")).toBeInTheDocument();
    expect(screen.getAllByText("[ Awaiting verified record ]")).toHaveLength(6);
  });
});
