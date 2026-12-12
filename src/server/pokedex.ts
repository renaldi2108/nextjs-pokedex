import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { resolveEvolutions } from "@/shared/lib/evolutions";
import { summary, type Pokemon, type PokemonPage, type PokemonSummary } from "@/shared/lib/pokemon";
import { toPokedex } from "./pokeapi/mapper";
import { POKEAPI_ENDPOINT, POKEDEX_CACHE_LIFE, POKEDEX_CACHE_TAG, POKEDEX_QUERY } from "./pokeapi/constants";

export async function getPokedex(): Promise<Pokemon[]> {
  "use cache";
  cacheLife(POKEDEX_CACHE_LIFE);
  cacheTag(POKEDEX_CACHE_TAG);
  const response = await fetch(POKEAPI_ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ query: POKEDEX_QUERY }),
  });
  if (!response.ok) throw new Error(`Gagal memuat Pokedex (${response.status})`);
  return toPokedex(await response.json());
}

export async function getPokedexSummaries(): Promise<PokemonSummary[]> {
  return (await getPokedex()).map(summary);
}

export async function getPokemonPage(id: number): Promise<PokemonPage | null> {
  const all = await getPokedex();
  const index = all.findIndex((p) => p.id === id);
  if (index < 0) return null;
  const link = (p: Pokemon | undefined) => (p ? { id: p.id, name: p.name } : null);
  return {
    pokemon: all[index],
    evolutions: resolveEvolutions(all[index], all),
    previous: link(all[index - 1]),
    next: link(all[index + 1]),
  };
}
