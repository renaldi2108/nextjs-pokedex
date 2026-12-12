"use client";

import { useUrlFilter } from "@/features/pokedex/hooks/use-url-filter";
import type { PokemonSummary } from "@/shared/lib/pokemon";
import { PokedexScreen } from "./pokedex-screen";

export function PokedexFromUrl({ pokedex }: { pokedex: PokemonSummary[] }) {
  return <PokedexScreen pokedex={pokedex} initial={useUrlFilter()} />;
}
