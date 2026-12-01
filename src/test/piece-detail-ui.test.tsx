import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { PieceGallery } from "@/components/collections/PieceGallery";
import { PieceSpecifications } from "@/components/collections/PieceSpecifications";
import type { Piece } from "@/lib/collections";

afterEach(cleanup);
async function renderPreview(search: string) {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [`/pieces/preview${search}`] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
  return router;
}

describe("Piece preview and gallery behaviour", () => {
  it.each([
    ["men", "Shirts"],
    ["women", "Dresses"],
    ["bags", "Backpacks"],
    ["accessories", "Belts"],
    ["footwear", "Sandals"],
  ])("keeps the %s preview unpopulated and navigable", async (department, category) => {
    const router = await renderPreview(`?department=${department}&category=${category}`);
    const main = screen.getByRole("main");
    expect(within(main).getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(within(main).queryByRole("img")).not.toBeInTheDocument();
    expect(within(main).queryByRole("table")).not.toBeInTheDocument();
    expect(within(main).queryByRole("group", { name: "Measurement unit" })).not.toBeInTheDocument();
    expect(within(main).queryByRole("button", { name: /apply/i })).not.toBeInTheDocument();
    expect(main.querySelectorAll("input, form, textarea")).toHaveLength(0);
    expect(
      within(screen.getByRole("navigation", { name: "Breadcrumb" })).getByRole("link", {
        name: new RegExp(`^${department}$`, "i"),
      }),
    ).toHaveAttribute("href", `/collections/${department}`);
    expect(router.state.matches.at(-1)?.search).toMatchObject({ department, category });
    expect(screen.getAllByText("Not supplied").length).toBeGreaterThan(3);
  });
  it("rejects unknown query departments and out-of-scope footwear categories", async () => {
    const router = await renderPreview("?department=footwear&category=Boots");
    expect(router.state.matches.at(-1)?.search).toEqual({ department: "footwear" });
    cleanup();
    const fallback = await renderPreview("?department=unknown&category=Boots");
    expect(fallback.state.matches.at(-1)?.search).toEqual({ department: "men" });
  });
  it("uses centimetre/inch controls only with real supplied measurement values", () => {
    const piece: Piece = {
      slug: "test",
      name: "Test only",
      reference: "TEST",
      collectionSlug: "test",
      department: "bags",
      category: "Backpacks",
      approved: true,
      published: true,
      story: "Test only",
      images: [],
      specifications: { department: "bags", measurements: [{ label: "Width", cm: 25.4 }] },
    };
    render(<PieceSpecifications piece={piece} department="bags" />);
    expect(screen.getByRole("cell", { name: "25.4" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "inch" }));
    expect(screen.getByRole("cell", { name: "10" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "inch" })).toHaveAttribute("aria-pressed", "true");
  });
  it("supports gallery thumbnails, arrow keys, enlargement, Escape and focus restoration", async () => {
    const images = [
      {
        src: "/test-front.jpg",
        alt: "Test front view",
        caption: "Front test fixture",
        width: 400,
        height: 500,
      },
      {
        src: "/test-back.jpg",
        alt: "Test back view",
        caption: "Back test fixture",
        width: 400,
        height: 500,
      },
    ];
    render(<PieceGallery images={images} />);
    fireEvent.click(screen.getByRole("button", { name: "Show image 2: Test back view" }));
    expect(screen.getByRole("img", { name: "Test back view" })).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("region"), { key: "ArrowLeft" });
    expect(screen.getByRole("img", { name: "Test front view" })).toBeInTheDocument();
    const enlarge = screen.getByRole("button", { name: "Enlarge image" });
    enlarge.focus();
    fireEvent.click(enlarge);
    const dialog = await screen.findByRole("dialog", { name: "Piece imagery" });
    expect(within(dialog).getByRole("img", { name: "Test front view" })).toBeInTheDocument();
    fireEvent.keyDown(dialog, { key: "ArrowRight" });
    expect(within(dialog).getByRole("img", { name: "Test back view" })).toBeInTheDocument();
    fireEvent.keyDown(dialog, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(enlarge).toHaveFocus();
  });
});
