import { describe, expect, it } from "vitest";
import { parseFavorites, toggleFavorite } from "@/shared/lib/favorites";
import { FAVORITES_KEY } from "@/shared/constants/storage";

describe("favorites", () => {
  it("uses a namespaced storage key", () => {
    expect(FAVORITES_KEY).toBe("pokedex:favorites");
  });

  it("survives anything stored", () => {
    expect(parseFavorites(null)).toEqual([]);
    expect(parseFavorites("")).toEqual([]);
    expect(parseFavorites("not json")).toEqual([]);
    expect(parseFavorites('{"a":1}')).toEqual([]);
  });

  it("keeps whole numbers once each, in order", () => {
    expect(parseFavorites('[1, 1, 2.5, "x", 25, null]')).toEqual([1, 25]);
  });

  it("adds a missing number at the end and removes a present one", () => {
    expect(toggleFavorite([], 7)).toEqual([7]);
    expect(toggleFavorite([1], 25)).toEqual([1, 25]);
    expect(toggleFavorite([1, 25], 1)).toEqual([25]);
  });
});
