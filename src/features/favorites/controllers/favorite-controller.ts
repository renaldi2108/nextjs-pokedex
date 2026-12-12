"use client";

import { favoriteUiState } from "@/features/favorites/lib/favorite-list";
import type { PokemonSummary } from "@/shared/lib/pokemon";
import { useFavorites } from "@/shared/hooks/use-favorites";

export function useFavoriteController(pokedex: PokemonSummary[]) {
  const { ids, toggle } = useFavorites();
  return { state: favoriteUiState(pokedex, ids), onToggleFavorite: toggle };
}
