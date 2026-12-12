"use client";

import { useRouter } from "next/navigation";
import { favoriteLabel } from "@/shared/lib/card";
import { routes } from "@/shared/navigation/routes";
import { useFavorites } from "@/shared/hooks/use-favorites";
import { trailStore } from "@/shared/store/trail-store";

export function useDetailController(id: number, name: string) {
  const router = useRouter();
  const { ids, toggle } = useFavorites();
  const isFavorite = ids.includes(id);
  return {
    isFavorite,
    favoriteLabel: favoriteLabel(name, isFavorite),
    onToggleFavorite: () => toggle(id),
    onBack: () => (trailStore.canGoBack() ? router.back() : router.push(routes.pokedex())),
  };
}
