import { EMPTY_FILTER, SORTS } from "@/features/pokedex/constants";
import { POKEMON_TYPES } from "@/shared/constants/pokedex";
import type { PokemonSummary, PokemonType } from "@/shared/lib/pokemon";

export type PokedexSort = (typeof SORTS)[number];

export interface PokedexFilter {
  query: string;
  types: PokemonType[];
  sort: PokedexSort;
}

export function isActive(f: PokedexFilter): boolean {
  return f.query.trim() !== "" || f.types.length > 0 || f.sort !== "Number";
}

export function toggleType(f: PokedexFilter, type: PokemonType): PokedexFilter {
  const types = f.types.includes(type) ? f.types.filter((t) => t !== type) : [...f.types, type];
  return { ...f, types };
}

export function withQuery(f: PokedexFilter, query: string): PokedexFilter {
  return { ...f, query };
}

export function withSort(f: PokedexFilter, sort: PokedexSort): PokedexFilter {
  return { ...f, sort };
}

export function clearChoices(f: PokedexFilter): PokedexFilter {
  return { ...EMPTY_FILTER, query: f.query };
}

export function filterPokedex(all: readonly PokemonSummary[], f: PokedexFilter): PokemonSummary[] {
  const query = f.query.trim().toLowerCase();
  const matched = all.filter(
    (p) =>
      (query === "" || p.name.toLowerCase().includes(query) || String(p.id).padStart(3, "0").includes(query)) &&
      (f.types.length === 0 || p.types.some((t) => f.types.includes(t))),
  );
  const sorted = [...matched];
  if (f.sort === "Name") sorted.sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
  else if (f.sort === "Strongest") sorted.sort((a, b) => b.total - a.total || a.id - b.id);
  else sorted.sort((a, b) => a.id - b.id);
  return sorted;
}

export function typeCounts(pokedex: readonly PokemonSummary[]): Record<PokemonType, number> {
  const counts = Object.fromEntries(POKEMON_TYPES.map((t) => [t, 0])) as Record<PokemonType, number>;
  for (const p of pokedex) for (const t of p.types) counts[t]++;
  return counts;
}

export function filterFromParams(params: { get(name: string): string | null }): PokedexFilter {
  const types = (params.get("types") ?? "")
    .split(",")
    .map((raw) => POKEMON_TYPES.find((t) => t.toLowerCase() === raw.trim().toLowerCase()))
    .filter((t): t is PokemonType => t !== undefined);
  const sortRaw = (params.get("sort") ?? "").toLowerCase();
  return {
    query: params.get("q") ?? "",
    types: [...new Set(types)],
    sort: SORTS.find((s) => s.toLowerCase() === sortRaw) ?? "Number",
  };
}

export function filterToQuery(f: PokedexFilter): string {
  const params = new URLSearchParams();
  if (f.query) params.set("q", f.query);
  if (f.types.length) params.set("types", f.types.map((t) => t.toLowerCase()).join(","));
  if (f.sort !== "Number") params.set("sort", f.sort.toLowerCase());
  const text = params.toString();
  return text ? `?${text}` : "";
}
