import { cardStates, type CardState } from "@/shared/lib/card";
import { containerBlend } from "@/shared/lib/palette";
import { routes } from "@/shared/navigation/routes";
import { POKEMON_TYPES } from "@/shared/constants/pokedex";
import type { PokemonSummary, PokemonType } from "@/shared/lib/pokemon";
import { SORTS, SORT_LABELS } from "@/features/pokedex/constants";
import { filterPokedex, isActive, typeCounts, type PokedexFilter, type PokedexSort } from "./filter";

export interface SortOption {
  sort: PokedexSort;
  label: string;
  selected: boolean;
}

export interface TypeOption {
  type: PokemonType;
  selected: boolean;
  count: number;
}

export interface FilterOptions {
  sorts: SortOption[];
  types: TypeOption[];
  selectedLabel: string;
  canReset: boolean;
}

export interface PokedexUiState {
  query: string;
  cards: CardState[];
  isEmpty: boolean;
  resultLabel: string;
  tint: string;
  options: FilterOptions;
  favoritesHref: string;
}

export function filterOptions(filter: PokedexFilter, counts?: Record<PokemonType, number>): FilterOptions {
  return {
    sorts: SORTS.map((sort) => ({ sort, label: SORT_LABELS[sort], selected: filter.sort === sort })),
    types: POKEMON_TYPES.map((type) => ({ type, selected: filter.types.includes(type), count: counts?.[type] ?? 0 })),
    selectedLabel: filter.types.length > 0 ? `${filter.types.length} dipilih` : "",
    canReset: isActive(filter),
  };
}

export function headerTint(types: readonly PokemonType[]): string {
  const light = containerBlend(types, false);
  const dark = containerBlend(types, true);
  return light && dark ? `light-dark(${light}, ${dark})` : "var(--background)";
}

export function resultLabel(shown: number, total: number): string {
  return shown === total ? `${total} Pokémon` : `${shown} dari ${total} Pokémon`;
}

export function pokedexUiState(
  pokedex: readonly PokemonSummary[],
  filter: PokedexFilter,
  favorites: readonly number[],
): PokedexUiState {
  const shown = filterPokedex(pokedex, filter);
  return {
    query: filter.query,
    cards: cardStates(shown, favorites),
    isEmpty: shown.length === 0,
    resultLabel: resultLabel(shown.length, pokedex.length),
    tint: headerTint(filter.types),
    options: filterOptions(filter, typeCounts(pokedex)),
    favoritesHref: routes.favorites(),
  };
}
