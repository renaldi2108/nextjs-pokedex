import { describe, expect, it } from "vitest";
import { siteNavState } from "@/shared/navigation/site-nav";

describe("site nav state", () => {
  it("links both pages, marks the current one, and counts favourites", () => {
    expect(siteNavState("/favorites", "pi", 3)).toEqual({
      query: "pi",
      home: "/",
      pokedex: { href: "/", current: false },
      favorites: { href: "/favorites", current: true, count: 3 },
    });
    expect(siteNavState("/", "", 0).pokedex.current).toBe(true);
    expect(siteNavState("/pokedex/25", "", 0).pokedex.current).toBe(false);
  });
});
