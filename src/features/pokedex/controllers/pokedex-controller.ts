"use client";

import { useMemo, useState } from "react";
import { EMPTY_FILTER } from "@/features/pokedex/constants";
import {
  clearChoices,
  filterToQuery,
  toggleType,
  withQuery,
  withSort,
  type PokedexFilter,
  type PokedexSort,
} from "@/features/pokedex/lib/filter";
import { filterOptions, pokedexUiState } from "@/features/pokedex/lib/pokedex-ui-state";
import type { PokemonSummary, PokemonType } from "@/shared/lib/pokemon";
import { useFavorites } from "@/shared/hooks/use-favorites";

export function usePokedexController(pokedex: PokemonSummary[], initial: PokedexFilter) {
  const [filter, setFilterState] = useState(initial);
  const [sheet, setSheet] = useState<{ open: boolean; draft: PokedexFilter }>({ open: false, draft: initial });
  const { ids, toggle } = useFavorites();
  const state = useMemo(() => pokedexUiState(pokedex, filter, ids), [pokedex, filter, ids]);

  function setFilter(next: PokedexFilter) {
    setFilterState(next);
    window.history.replaceState(null, "", `${window.location.pathname}${filterToQuery(next)}`);
  }
  const setDraft = (draft: PokedexFilter) => setSheet({ open: true, draft });

  return {
    state,
    sheet: { open: sheet.open, options: filterOptions(sheet.draft) },
    onSearch: (query: string) => setFilter(withQuery(filter, query)),
    onToggleType: (type: PokemonType) => setFilter(toggleType(filter, type)),
    onSort: (sort: PokedexSort) => setFilter(withSort(filter, sort)),
    onReset: () => setFilter(EMPTY_FILTER),
    onToggleFavorite: toggle,
    onOpenSheet: () => setDraft(filter),
    onCloseSheet: () => setSheet({ ...sheet, open: false }),
    onSheetSort: (sort: PokedexSort) => setDraft(withSort(sheet.draft, sort)),
    onSheetToggleType: (type: PokemonType) => setDraft(toggleType(sheet.draft, type)),
    onSheetReset: () => setDraft(clearChoices(sheet.draft)),
    onSheetApply: () => {
      setFilter(sheet.draft);
      setSheet({ ...sheet, open: false });
    },
  };
}
