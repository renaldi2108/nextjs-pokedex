import { describe, expect, it } from "vitest";
import { summaries } from "@test/fixtures";
import { filterFromParams, filterPokedex, filterToQuery, isActive, toggleType, typeCounts, withQuery, withSort, clearChoices } from "@/features/pokedex/lib/filter";
import { EMPTY_FILTER, SORTS } from "@/features/pokedex/constants";
import { POKEMON_TYPES } from "@/shared/constants/pokedex";

const ids = (f = EMPTY_FILTER) => filterPokedex(summaries, f).map((p) => p.id);

describe("filter", () => {
  it("keeps the whole list in number order without a filter", () => {
    expect(ids()).toEqual([1, 4, 6, 7, 25, 150]);
    expect(isActive(EMPTY_FILTER)).toBe(false);
    expect(SORTS).toEqual(["Number", "Name", "Strongest"]);
  });

  it("searches names regardless of case and spaces", () => {
    expect(ids({ ...EMPTY_FILTER, query: " CHAR " })).toEqual([4, 6]);
    expect(isActive({ ...EMPTY_FILTER, query: "x" })).toBe(true);
    expect(isActive({ ...EMPTY_FILTER, query: "   " })).toBe(false);
  });

  it("searches padded numbers", () => {
    expect(ids({ ...EMPTY_FILTER, query: "007" })).toEqual([7]);
    expect(ids({ ...EMPTY_FILTER, query: "15" })).toEqual([150]);
  });

  it("finds nothing for an unknown name", () => {
    expect(ids({ ...EMPTY_FILTER, query: "zzz" })).toEqual([]);
  });

  it("matches any of the chosen types", () => {
    const f = toggleType(toggleType(EMPTY_FILTER, "Water"), "Flying");
    expect(ids(f)).toEqual([6, 7]);
    expect(isActive(f)).toBe(true);
  });

  it("toggles a type off again, keeping the order of the others", () => {
    const f = toggleType(toggleType(toggleType(EMPTY_FILTER, "Fire"), "Water"), "Grass");
    expect(toggleType(f, "Water").types).toEqual(["Fire", "Grass"]);
  });

  it("combines search and types", () => {
    expect(ids({ ...EMPTY_FILTER, query: "char", types: ["Flying"] })).toEqual([6]);
  });

  it("sorts by name and by strength, strongest first, ties by number", () => {
    expect(filterPokedex(summaries, { ...EMPTY_FILTER, sort: "Name" }).map((p) => p.name)).toEqual([
      "Bulbasaur",
      "Charizard",
      "Charmander",
      "Mewtwo",
      "Pikachu",
      "Squirtle",
    ]);
    expect(ids({ ...EMPTY_FILTER, sort: "Strongest" })).toEqual([150, 6, 25, 1, 7, 4]);
    const tie = [summaries[4], { ...summaries[4], id: 2 }];
    expect(filterPokedex(tie, { ...EMPTY_FILTER, sort: "Strongest" }).map((p) => p.id)).toEqual([2, 25]);
    expect(isActive({ ...EMPTY_FILTER, sort: "Name" })).toBe(true);
  });

  it("does not change the list it was given", () => {
    const copy = [...summaries].reverse();
    filterPokedex(copy, { ...EMPTY_FILTER, sort: "Name" });
    expect(copy[0].id).toBe(150);
  });

  it("writes only what differs from the default into the URL", () => {
    expect(filterToQuery(EMPTY_FILTER)).toBe("");
    expect(filterToQuery({ query: "pi", types: ["Fire", "Water"], sort: "Strongest" })).toBe(
      "?q=pi&types=fire%2Cwater&sort=strongest",
    );
    expect(filterToQuery({ ...EMPTY_FILTER, sort: "Name" })).toBe("?sort=name");
  });

  it("reads the URL back, ignoring unknown types and sorts and repeated types", () => {
    expect(filterFromParams(new URLSearchParams("q=pi&types=fire%2Cwater&sort=strongest"))).toEqual({
      query: "pi",
      types: ["Fire", "Water"],
      sort: "Strongest",
    });
    expect(filterFromParams(new URLSearchParams("types=fire,moat,FIRE&sort=weird"))).toEqual({
      query: "",
      types: ["Fire"],
      sort: "Number",
    });
    expect(filterFromParams(new URLSearchParams(""))).toEqual(EMPTY_FILTER);
  });

  it("counts the Pokémon of every type, a dual type counting for both, and zero for the rest", () => {
    const counts = typeCounts(summaries);
    expect(Object.keys(counts)).toEqual([...POKEMON_TYPES]);
    for (const type of POKEMON_TYPES) {
      expect(counts[type]).toBe(summaries.filter((p) => p.types.includes(type)).length);
    }
    expect(typeCounts([])).toEqual(Object.fromEntries(POKEMON_TYPES.map((t) => [t, 0])));
  });

  it("changes one part of the filter at a time", () => {
    const f = { query: "pi", types: ["Fire" as const], sort: "Name" as const };
    expect(withQuery(f, "ch")).toEqual({ ...f, query: "ch" });
    expect(withSort(f, "Strongest")).toEqual({ ...f, sort: "Strongest" });
    expect(clearChoices(f)).toEqual({ ...EMPTY_FILTER, query: "pi" });
  });
});
