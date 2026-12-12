import { describe, expect, it } from "vitest";
import { favoriteList, favoriteUiState } from "@/features/favorites/lib/favorite-list";
import { summaries } from "@test/fixtures";

describe("favoriteList", () => {
  it("keeps Pokédex order, whatever order they were saved in", () => {
    const [first, second] = summaries;
    expect(favoriteList(summaries, [second.id, first.id]).map((p) => p.id)).toEqual([first.id, second.id]);
  });

  it("leaves out ids that name no Pokémon, and is empty without favourites", () => {
    expect(favoriteList(summaries, [9999])).toEqual([]);
    expect(favoriteList(summaries, [])).toEqual([]);
  });

  it("is ready to render: cards marked as favourites, or empty", () => {
    const state = favoriteUiState(summaries, [150, 4]);
    expect(state.cards.map((c) => [c.id, c.isFavorite])).toEqual([
      [4, true],
      [150, true],
    ]);
    expect(state.isEmpty).toBe(false);
    expect(favoriteUiState(summaries, []).isEmpty).toBe(true);
  });
});
