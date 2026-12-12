import { describe, expect, it } from "vitest";
import { summaries } from "@test/fixtures";
import { filterOptions, headerTint, pokedexUiState, resultLabel } from "@/features/pokedex/lib/pokedex-ui-state";
import { EMPTY_FILTER } from "@/features/pokedex/constants";

describe("pokedex UI state", () => {
  it("shows every card, the total and the plain background without a filter", () => {
    const state = pokedexUiState(summaries, EMPTY_FILTER, [25]);
    expect(state.cards.map((c) => c.id)).toEqual([1, 4, 6, 7, 25, 150]);
    expect(state.cards.find((c) => c.id === 25)?.isFavorite).toBe(true);
    expect(state.isEmpty).toBe(false);
    expect(state.resultLabel).toBe("6 Pokémon");
    expect(state.tint).toBe("var(--background)");
    expect(state.favoritesHref).toBe("/favorites");
    expect(state.options.canReset).toBe(false);
  });

  it("filters, counts what is shown, and tints with the chosen types", () => {
    const state = pokedexUiState(summaries, { query: "", types: ["Fire"], sort: "Strongest" }, []);
    expect(state.cards.map((c) => c.name)).toEqual(["Charizard", "Charmander"]);
    expect(state.resultLabel).toBe("2 dari 6 Pokémon");
    expect(state.tint).toMatch(/^light-dark\(/);
    expect(state.options.types.find((t) => t.type === "Fire")).toEqual({ type: "Fire", selected: true, count: 2 });
  });

  it("is empty when nothing matches", () => {
    expect(pokedexUiState(summaries, { ...EMPTY_FILTER, query: "zzz" }, []).isEmpty).toBe(true);
  });

  it("lists the sorts in Indonesian and says how many types are chosen", () => {
    const options = filterOptions({ query: "", types: ["Fire", "Water"], sort: "Name" });
    expect(options.sorts).toEqual([
      { sort: "Number", label: "Nomor", selected: false },
      { sort: "Name", label: "Nama", selected: true },
      { sort: "Strongest", label: "Terkuat", selected: false },
    ]);
    expect(options.types).toHaveLength(18);
    expect(options.types.every((t) => t.count === 0)).toBe(true);
    expect(options.selectedLabel).toBe("2 dipilih");
    expect(filterOptions(EMPTY_FILTER).selectedLabel).toBe("");
  });

  it("words the result count and the header colour", () => {
    expect(resultLabel(151, 151)).toBe("151 Pokémon");
    expect(resultLabel(3, 151)).toBe("3 dari 151 Pokémon");
    expect(headerTint([])).toBe("var(--background)");
    expect(headerTint(["Water"])).toMatch(/^light-dark\(#[0-9a-f]{6}, #[0-9a-f]{6}\)$/i);
  });
});
