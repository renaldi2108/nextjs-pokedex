import { describe, expect, it } from "vitest";
import { canGoBack, nextTrail } from "@/shared/navigation/trail";
import { TRAIL_LIMIT } from "@/shared/constants/storage";

describe("navigation trail", () => {
  it("adds a new page, and counts the same page twice once", () => {
    expect(nextTrail([], "/")).toEqual(["/"]);
    expect(nextTrail(["/"], "/pokedex/25")).toEqual(["/", "/pokedex/25"]);
    expect(nextTrail(["/", "/pokedex/25"], "/pokedex/25")).toEqual(["/", "/pokedex/25"]);
  });

  it("drops the last page when going back to the one before", () => {
    expect(nextTrail(["/", "/pokedex/25"], "/")).toEqual(["/"]);
  });

  it("remembers only the latest pages", () => {
    const long = Array.from({ length: TRAIL_LIMIT }, (_, i) => `/pokedex/${i + 1}`);
    const next = nextTrail(long, "/favorites");
    expect(next).toHaveLength(TRAIL_LIMIT);
    expect(next.at(-1)).toBe("/favorites");
    expect(next[0]).toBe("/pokedex/2");
  });

  it("can go back only after a page inside the site", () => {
    expect(canGoBack([])).toBe(false);
    expect(canGoBack(["/pokedex/25"])).toBe(false);
    expect(canGoBack(["/", "/pokedex/25"])).toBe(true);
  });
});
