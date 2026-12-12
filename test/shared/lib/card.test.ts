import { describe, expect, it } from "vitest";
import { summaries } from "@test/fixtures";
import { cardState, cardStates, favoriteLabel } from "@/shared/lib/card";

describe("card state", () => {
  it("works out everything a card shows", () => {
    expect(cardState(summaries[2], true)).toEqual({
      id: 6,
      number: "#006",
      name: "Charizard",
      types: ["Fire", "Flying"],
      tint: "Fire",
      href: "/pokedex/6",
      artwork: expect.stringContaining("/official-artwork/6.png"),
      isFavorite: true,
      favoriteLabel: "Hapus Charizard dari favorit",
    });
  });

  it("says what the heart does", () => {
    expect(favoriteLabel("Pikachu", false)).toBe("Tambahkan Pikachu ke favorit");
    expect(favoriteLabel("Pikachu", true)).toBe("Hapus Pikachu dari favorit");
  });

  it("marks the favourites of a list", () => {
    expect(cardStates(summaries, [25]).filter((c) => c.isFavorite).map((c) => c.id)).toEqual([25]);
  });
});
