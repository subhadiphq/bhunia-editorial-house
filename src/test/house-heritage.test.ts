import { describe, expect, it } from "vitest";
import { houseHeritage } from "../lib/house";

describe("The House heritage facts", () => {
  it("dates the family clothing trade to 1998", () => {
    expect(houseHeritage.familyTradeStartYear).toBe(1998);
  });

  it("keeps BHUNIA's founding year unknown rather than inheriting the family date", () => {
    expect(houseHeritage.houseFoundingYear).toBeNull();
  });

  it("identifies the family trade as fabrics and ready-made garments", () => {
    expect(houseHeritage.familyTradeCategories).toEqual(["fabrics", "ready-made garments"]);
  });
});
