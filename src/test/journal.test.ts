import { readFileSync, readdirSync } from "node:fs";
import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { articles } from "@/lib/journal";
import { routeTree } from "@/routeTree.gen";

describe("BHUNIA JOURNAL Issue 01", () => {
  it("has the six approved slugs, titles and categories in order", () => {
    expect(articles.map((a) => [a.slug, a.title, a.category])).toEqual([
      ["beyond-the-silhouette", "Beyond the Silhouette", "fashion"],
      ["the-art-of-seeing", "The Art of Seeing", "art"],
      ["the-language-of-material", "The Language of Material", "material"],
      ["india-a-world-of-many-cultures", "India, A World of Many Cultures", "culture"],
      ["the-discipline-of-less", "The Discipline of Less", "creative"],
      ["a-new-perspective-the-bhunia-vision", "A New Perspective: The BHUNIA Vision", "the-house"],
    ]);
  });
  it("gives every article six sections with body text", () => {
    for (const a of articles) {
      expect(a.sections).toHaveLength(6);
      for (const s of a.sections) expect(s.paragraphs.join(" ").length).toBeGreaterThan(200);
    }
    expect(articles[2]?.sections.map((s) => s.heading)).toEqual(["Material Before Design", "The Surface", "Weight & Drape", "Structure & Weave", "Material and Function", "The Designer's Choice"]);
  });
  it("separates the 1998 family trade from BHUNIA's founding", () => {
    const house = JSON.stringify(articles[5]);
    expect(house).toContain("1998");
    expect(house).toContain("not the founding of BHUNIA");
    expect(JSON.stringify(articles)).not.toMatch(/founded in 1998|since 1998/i);
  });
  it("routes every Journal surface", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const [path, id] of [["/journal", "/journal/"], ["/journal/issue-01", "/journal/issue-01"], ["/journal/archive", "/journal/archive"], ["/journal/visual-notes", "/journal/visual-notes"], ["/journal/beyond-the-silhouette", "/journal/$slug"], ["/journal/category/material", "/journal/category/$category"]] as const)
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe(id);
  });
  it("contains no forms or real application flow in Journal pages", () => {
    const src = readdirSync("src/routes").filter((f) => f.startsWith("journal")).map((f) => readFileSync(`src/routes/${f}`, "utf8")).join("");
    expect(src).not.toMatch(/<form|<input|fetch\(/);
  });
});
