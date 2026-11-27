import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory()
      ? files(p)
      : /\.tsx?$/.test(f) && !p.includes("test")
        ? [p]
        : [];
  });
}

describe("business-model guardrails", () => {
  it("has no public purchase controls (cart, add to cart, buy now, checkout)", () => {
    const src = files("src")
      .filter((f) => !f.endsWith("routeTree.gen.ts"))
      .map((f) => readFileSync(f, "utf8"))
      .join("\n");
    expect(src).not.toMatch(/add to (cart|bag)|buy now|checkout|\bbasket\b|(?<!open-)\bcart\b/i);
  });
});
