import { cardStates, type CardState } from "@/shared/lib/card";
import type { PokemonSummary } from "@/shared/lib/pokemon";

export function favoriteList(pokedex: readonly PokemonSummary[], ids: readonly number[]): PokemonSummary[] {
  const saved = new Set(ids);
  return pokedex.filter((p) => saved.has(p.id));
}

export interface FavoriteUiState {
  cards: CardState[];
  isEmpty: boolean;
}

export function favoriteUiState(pokedex: readonly PokemonSummary[], ids: readonly number[]): FavoriteUiState {
  const cards = cardStates(favoriteList(pokedex, ids), ids);
  return { cards, isEmpty: cards.length === 0 };
}
