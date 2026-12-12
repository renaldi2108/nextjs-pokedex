import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { apiSpecies } from "@test/fixtures";

const cache = vi.hoisted(() => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));
vi.mock("next/cache", () => cache);

import { getPokedex, getPokedexSummaries, getPokemonPage } from "@/server/pokedex";

function answer(body: unknown, ok = true, status = 200) {
  return vi.fn().mockResolvedValue({ ok, status, json: async () => body });
}

const three = { data: { pokemon: [apiSpecies(24, "arbok"), apiSpecies(25, "pikachu"), apiSpecies(26, "raichu")] } };

describe("data access layer", () => {
  beforeEach(() => vi.stubGlobal("fetch", answer(three)));
  afterEach(() => vi.unstubAllGlobals());

  it("asks PokeAPI once with the query, and caches for a day under a tag", async () => {
    const all = await getPokedex();
    expect(all.map((p) => p.name)).toEqual(["Arbok", "Pikachu", "Raichu"]);
    const [url, init] = vi.mocked(fetch).mock.calls[0];
    expect(url).toBe("https://graphql.pokeapi.co/v1beta2");
    expect(init?.method).toBe("POST");
    expect(JSON.parse(String(init?.body)).query).toContain("pokemonspecies");
    expect(cache.cacheLife).toHaveBeenCalledWith("days");
    expect(cache.cacheTag).toHaveBeenCalledWith("pokedex");
  });

  it("fails with the HTTP status when PokeAPI does", async () => {
    vi.stubGlobal("fetch", answer({}, false, 503));
    await expect(getPokedex()).rejects.toThrow("Gagal memuat Pokedex (503)");
  });

  it("answers the list with card summaries only", async () => {
    const list = await getPokedexSummaries();
    expect(list[1]).toEqual({ id: 25, name: "Pikachu", types: ["Electric"], total: 320 });
    expect(Object.keys(list[0])).toEqual(["id", "name", "types", "total"]);
  });

  it("answers a page with the Pokémon, its evolutions and its neighbours", async () => {
    const page = await getPokemonPage(25);
    expect(page?.pokemon.name).toBe("Pikachu");
    expect(page?.previous).toEqual({ id: 24, name: "Arbok" });
    expect(page?.next).toEqual({ id: 26, name: "Raichu" });
    expect(page?.evolutions.map((s) => [s.pokemon.id, s.trigger])).toEqual([
      [25, "LevelUp"],
      [26, "UseItem"],
    ]);
  });

  it("has no neighbour past either end, and no page for an unknown number", async () => {
    expect((await getPokemonPage(24))?.previous).toBeNull();
    expect((await getPokemonPage(26))?.next).toBeNull();
    expect(await getPokemonPage(999)).toBeNull();
  });
});
