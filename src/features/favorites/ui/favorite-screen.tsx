"use client";

import { Suspense } from "react";
import { useFavoriteController } from "@/features/favorites/controllers/favorite-controller";
import { useBrowserOnly } from "@/shared/hooks/use-browser-only";
import type { PokemonSummary } from "@/shared/lib/pokemon";
import { routes } from "@/shared/navigation/routes";
import { EmptyState } from "@/shared/ui/components/pokemon-bits";
import { CardGrid } from "@/shared/ui/components/pokemon-card";
import { SiteNav } from "@/shared/ui/site-nav";
import { FavoriteHeader } from "./components/favorite-header";

export function FavoriteScreen({ pokedex }: { pokedex: PokemonSummary[] }) {
  return (
    <>
      <SiteNav />
      <FavoriteHeader backHref={routes.pokedex()} />
      <main className="mx-auto min-h-[60vh] max-w-6xl px-5 pt-5 pb-8 lg:max-w-7xl lg:px-8 lg:pt-0">
        <Suspense fallback={null}>
          <FavoriteList pokedex={pokedex} />
        </Suspense>
      </main>
    </>
  );
}

function FavoriteList({ pokedex }: { pokedex: PokemonSummary[] }) {
  useBrowserOnly("Favourites are stored in localStorage.");
  const { state, onToggleFavorite } = useFavoriteController(pokedex);
  if (state.isEmpty) {
    return (
      <EmptyState title="Belum ada favorit" subtitle="Tekan ikon hati pada kartu Pokemon untuk menyimpannya di sini." />
    );
  }
  return <CardGrid cards={state.cards} eager={0} wide onToggleFavorite={onToggleFavorite} testId="favorite-grid" />;
}
