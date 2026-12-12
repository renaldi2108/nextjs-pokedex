import { describe, expect, it } from "vitest";
import { apiSpecies } from "@test/fixtures";
import { statTotal } from "@/shared/lib/pokemon";
import { toPokedex, toPokemon } from "@/server/pokeapi/mapper";
import { POKEDEX_QUERY } from "@/server/pokeapi/constants";

describe("mapper", () => {
  it("maps a species the way the app does", () => {
    const p = toPokemon(apiSpecies(25, "pikachu"));
    expect(p.name).toBe("Pikachu");
    expect(p.description).toBe("Pikachu stores electricity. pokemon");
    expect(p.types).toEqual(["Electric"]);
    expect(p.category).toBe("Mouse Pokémon");
    expect([p.height, p.weight]).toEqual([0.4, 6]);
    expect(p.genderRate).toBe(4);
    expect(statTotal(p.stats)).toBe(320);
    expect(p.stats.speed).toBe(90);
    expect(p.moveCount).toBe(2);
  });

  it("reads evolution triggers: level up, trade, use item", () => {
    const p = toPokemon(
      apiSpecies(1, "x", {
        evolutionChain: {
          evolutions: [
            { id: 1, targetLevels: [] },
            { id: 2, targetLevels: [{ level: 16, triggerType: 1 }] },
            { id: 3, targetLevels: [{ level: null, triggerType: 2 }] },
            { id: 4, targetLevels: [{ level: null, triggerType: 3 }] },
            { id: 5, targetLevels: [{ level: 30, triggerType: null }] },
          ],
        },
      }),
    );
    expect(p.evolutionChain).toEqual([
      { id: 1, targetLevel: -1, trigger: "LevelUp" },
      { id: 2, targetLevel: 16, trigger: "LevelUp" },
      { id: 3, targetLevel: -1, trigger: "Trade" },
      { id: 4, targetLevel: -1, trigger: "UseItem" },
      { id: 5, targetLevel: 30, trigger: "LevelUp" },
    ]);
  });

  it("fills every gap with the app's defaults", () => {
    const bare = toPokemon(
      apiSpecies(132, "ditto", { description: [], detail: [], genderRate: null, evolutionChain: null, species: [] }),
    );
    expect(bare).toMatchObject({ description: "", types: [], category: "", height: 0, weight: 0, genderRate: -1 });
    expect(bare.evolutionChain).toEqual([]);
    expect(bare.moveCount).toBe(0);
    expect(statTotal(bare.stats)).toBe(0);
    const sparse = toPokemon(apiSpecies(1, "x", { detail: [{ types: [], stats: [], height: null, weight: null, moves: [] }] }));
    expect([sparse.height, sparse.weight, sparse.types]).toEqual([0, 0, []]);
  });

  it("reads a whole answer", () => {
    expect(toPokedex({ data: { pokemon: [apiSpecies(25, "pikachu"), apiSpecies(26, "raichu")] } })).toHaveLength(2);
  });

  it("raises GraphQL errors and empty answers", () => {
    expect(() => toPokedex({ errors: [{ message: "boom" }, { message: "bang" }] })).toThrow("boom; bang");
    expect(() => toPokedex({})).toThrow("Gagal memuat Pokedex");
  });

  it("refuses an answer in another shape, naming the field", () => {
    expect(() => toPokedex({ data: { pokemon: [{ id: "25" }] } })).toThrow(/tidak sesuai format \(data\.pokemon\.0\.id: /);
    expect(() => toPokedex("nope")).toThrow(/tidak sesuai format \(: /);
  });

  it("asks for English descriptions", () => {
    expect(POKEDEX_QUERY).toContain('version_id: {_eq: 7}, language: {iso639: {_eq: "en"}}');
    expect(POKEDEX_QUERY).toContain("generation_id: {_eq: 1}");
  });
});
