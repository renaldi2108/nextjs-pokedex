"use client";

import { usePokedexController } from "@/features/pokedex/controllers/pokedex-controller";
import type { PokedexFilter } from "@/features/pokedex/lib/filter";
import { EAGER_CARDS } from "@/shared/constants/layout";
import type { PokemonSummary } from "@/shared/lib/pokemon";
import { EmptyState } from "@/shared/ui/components/pokemon-bits";
import { CardGrid } from "@/shared/ui/components/pokemon-card";
import { SiteNav } from "@/shared/ui/site-nav";
import { FilterPanel } from "./components/filter-panel";
import { FilterSheet } from "./components/filter-sheet";
import { PokedexHeader, PokedexTitle } from "./components/pokedex-header";

export function PokedexScreen({ pokedex, initial }: { pokedex: PokemonSummary[]; initial: PokedexFilter }) {
  const controller = usePokedexController(pokedex, initial);
  const { state, sheet } = controller;

  return (
    <>
      <SiteNav search={{ value: state.query, onChange: controller.onSearch }} />
      <PokedexHeader
        tint={state.tint}
        query={state.query}
        options={state.options}
        favoritesHref={state.favoritesHref}
        onSearch={controller.onSearch}
        onToggleType={controller.onToggleType}
        onOpenSheet={controller.onOpenSheet}
      />
      <PokedexTitle tint={state.tint} resultLabel={state.resultLabel} />
      <div className="mx-auto max-w-7xl lg:flex lg:gap-8 lg:px-8">
        <aside className="hidden w-72 shrink-0 self-start lg:sticky lg:top-24 lg:block lg:pb-8">
          <FilterPanel
            options={state.options}
            onSort={controller.onSort}
            onToggleType={controller.onToggleType}
            onReset={controller.onReset}
          />
        </aside>
        <main className="mx-auto max-w-6xl px-5 pt-5 pb-8 lg:mx-0 lg:max-w-none lg:flex-1 lg:px-0 lg:pt-0">
          {state.isEmpty ? (
            <EmptyState title="Tidak ditemukan" subtitle="Coba ubah kata kunci atau filter tipe." />
          ) : (
            <CardGrid
              cards={state.cards}
              eager={EAGER_CARDS}
              onToggleFavorite={controller.onToggleFavorite}
              testId="pokedex-grid"
              hideWhilePending
            />
          )}
        </main>
      </div>
      <FilterSheet
        open={sheet.open}
        options={sheet.options}
        onSort={controller.onSheetSort}
        onToggleType={controller.onSheetToggleType}
        onReset={controller.onSheetReset}
        onApply={controller.onSheetApply}
        onClose={controller.onCloseSheet}
      />
    </>
  );
}
