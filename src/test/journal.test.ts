import { readFileSync, readdirSync } from "node:fs";
import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { articles, categories, getArticle, isCategory, type CategorySlug } from "@/lib/journal";
import { routeTree } from "@/routeTree.gen";

const expectedSections = [
  [
    "The Human Form",
    "Beyond Appearance",
    "The Language of Silhouette",
    "Fashion and Identity",
    "The Power of Expression",
    "A Changing Perspective",
  ],
  [
    "The Act of Seeing",
    "Perspective Changes Everything",
    "The Language of Space",
    "Light, Shadow and Perception",
    "Art Beyond the Object",
    "A Different Way Forward",
  ],
  [
    "Material Before Design",
    "The Surface",
    "Weight & Drape",
    "Structure & Weave",
    "Material and Function",
    "The Designer's Choice",
  ],
  [
    "A Civilization of Many Worlds",
    "The Geography of Culture",
    "The Diversity of Identity",
    "Traditions That Continue to Live",
    "The Cultural Language of India",
    "Tradition in a Modern India",
  ],
  [
    "The Power of Reduction",
    "Purpose Before Decoration",
    "The Language of Proportion",
    "Space as a Creative Element",
    "Restraint Across Design",
    "When Simplicity Becomes Distinction",
  ],
  [
    "The Beginning of a Perspective",
    "Experience & Continuity",
    "A Design Philosophy",
    "Beyond Conventional Fashion",
    "The Meaning of an Edition",
    "A Direction, Not a Destination",
  ],
];

const expectedParagraphCounts = [
  [3, 4, 4, 3, 3, 3],
  [3, 4, 4, 4, 3, 4],
  [4, 4, 4, 5, 4, 4],
  [3, 4, 4, 4, 4, 5],
  [4, 4, 4, 4, 4, 5],
  [5, 5, 12, 6, 6, 7],
];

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

  it("retains every approved section heading and complete manuscript paragraph", () => {
    expect(articles.map((a) => a.standfirst.length)).toEqual([2, 3, 3, 3, 2, 4]);
    articles.forEach((article, articleIndex) => {
      expect(article.sections.map((section) => section.heading)).toEqual(
        expectedSections[articleIndex],
      );
      expect(article.sections.map((section) => section.paragraphs.length)).toEqual(
        expectedParagraphCounts[articleIndex],
      );
      for (const section of article.sections) {
        for (const paragraph of section.paragraphs) expect(paragraph.length).toBeGreaterThan(10);
      }
    });
    expect(articles[5]?.sections.at(-1)?.paragraphs.at(-1)).toBe(
      "**A direction, not a destination. A perspective, continually taking form.**",
    );
  });

  it("keeps all sixteen supplied references and no invented citation URLs", () => {
    const references = articles.flatMap((article) => article.references ?? []);
    expect(articles.map((article) => article.references?.length)).toEqual([2, 2, 3, 2, 4, 3]);
    expect(references).toHaveLength(16);
    expect(references.every((reference) => reference.href.startsWith("https://"))).toBe(true);
  });

  it("separates the 1998 family trade from BHUNIA's founding", () => {
    const house = JSON.stringify(articles[5]);
    expect(house).toContain("1998");
    expect(house).toContain("fabrics and ready-made garments");
    expect(house).toContain("not presented as BHUNIA’s founding year");
    expect(JSON.stringify(articles)).not.toMatch(/founded in 1998|since 1998/i);
  });

  it("routes the index, supporting pages, all six stories and all six categories", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const fixedRoutes = [
      ["/journal", "/journal/"],
      ["/journal/", "/journal/"],
      ["/journal/issue-01", "/journal/issue-01"],
      ["/journal/archive", "/journal/archive"],
      ["/journal/visual-notes", "/journal/visual-notes"],
    ] as const;
    for (const [path, id] of fixedRoutes) expect(router.matchRoutes(path).at(-1)?.routeId).toBe(id);
    for (const article of articles) {
      expect(router.matchRoutes(`/journal/${article.slug}`).at(-1)?.routeId).toBe("/journal/$slug");
      expect(getArticle(article.slug)?.title).toBe(article.title);
    }
    for (const category of Object.keys(categories) as CategorySlug[]) {
      expect(router.matchRoutes(`/journal/category/${category}`).at(-1)?.routeId).toBe(
        "/journal/category/$category",
      );
      expect(isCategory(category)).toBe(true);
    }
    expect(getArticle("not-a-story")).toBeUndefined();
    expect(isCategory("not-a-category")).toBe(false);
  });

  it("contains no forms, persistence, commerce or real application flow in Journal pages", () => {
    const src = readdirSync("src/routes")
      .filter((f) => f.startsWith("journal"))
      .map((f) => readFileSync(`src/routes/${f}`, "utf8"))
      .join("");
    expect(src).not.toMatch(
      /<form|<input|fetch\(|localStorage|sessionStorage|checkout|add to cart|buy now/i,
    );
    expect(JSON.stringify(articles)).not.toMatch(/\bATELIER\b/);
  });
});
