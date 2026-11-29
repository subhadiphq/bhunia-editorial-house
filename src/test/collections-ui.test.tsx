import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";

function testRouter(path: string) {
  return createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [path] }),
  });
}

async function renderRoute(path: string) {
  const router = testRouter(path);
  await router.load();
  render(<RouterProvider router={router} />);
  return router;
}

afterEach(cleanup);

describe("Collections pages and navigation", () => {
  it.each([
    ["/collections", "Collections"],
    ["/collections/men", "Men"],
    ["/collections/women", "Women"],
    ["/collections/bags", "Bags"],
    ["/collections/accessories", "Accessories"],
    ["/collections/footwear", "Footwear"],
    ["/collections/archive", "Collection Archive"],
    ["/collections/preview", "Collection presentation"],
    ["/pieces/preview?department=women&category=Dresses", "Piece presentation"],
    ["/objects", "Objects"],
  ])("renders %s with its editorial heading", async (path, heading) => {
    if (!path || !heading) throw new Error("A route and heading are required.");
    await renderRoute(path);
    expect(await screen.findByRole("heading", { level: 1, name: heading })).toBeInTheDocument();
  });

  it("renders every department link in Collections navigation", async () => {
    await renderRoute("/collections");
    const navigation = screen.getByRole("navigation", { name: "Collections navigation" });
    const expected: [string, string][] = [
      ["Overview", "/collections"],
      ["Men", "/collections/men"],
      ["Women", "/collections/women"],
      ["Bags", "/collections/bags"],
      ["Accessories", "/collections/accessories"],
      ["Footwear", "/collections/footwear"],
      ["Collection Archive", "/collections/archive"],
    ];
    for (const [name, href] of expected) {
      expect(within(navigation).getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  it("opens the mobile menu, exposes all object departments and supports Escape", async () => {
    await renderRoute("/collections");
    const toggle = screen.getByRole("button", { name: "Menu" });
    fireEvent.click(toggle);

    const dialog = screen.getByRole("dialog", { name: "Site menu" });
    for (const department of ["Bags", "Accessories", "Footwear"]) {
      expect(within(dialog).getByRole("link", { name: department })).toHaveAttribute(
        "href",
        `/collections/${department.toLowerCase()}`,
      );
    }

    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(toggle).toHaveFocus();
  });

  it("closes the mobile menu after department navigation", async () => {
    await renderRoute("/collections");
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    const dialog = screen.getByRole("dialog", { name: "Site menu" });
    fireEvent.click(within(dialog).getByRole("link", { name: "Bags" }));

    expect(await screen.findByRole("heading", { level: 1, name: "Bags" })).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("filters a department by its real category scope without inventing results", async () => {
    await renderRoute("/collections/men");
    fireEvent.click(screen.getByRole("button", { name: "Shirts" }));
    expect(
      screen.getByRole("heading", { name: "Shirts: no pieces presented." }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Shirts" })).toHaveAttribute("aria-pressed", "true");
  });

  it("labels both unpopulated templates and supplies neutral imagery states", async () => {
    await renderRoute("/collections/preview");
    expect(screen.getByText("Unpopulated design-source preview")).toBeInTheDocument();
    expect(screen.getByText("No verified imagery has been supplied.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Access / Not live" })).toBeInTheDocument();
    cleanup();

    await renderRoute("/pieces/preview?department=women&category=Dresses");
    expect(screen.getByText("Piece / Dresses")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Fit & sizing" })).toBeInTheDocument();
    expect(screen.getByText("No verified imagery has been supplied.")).toBeInTheDocument();
  });
});
