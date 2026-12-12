"use client";

import { useSyncExternalStore } from "react";
import { NO_FAVORITES } from "@/shared/constants/storage";
import { favoritesStore } from "@/shared/store/favorites-store";

export function useFavorites() {
  const ids = useSyncExternalStore(favoritesStore.subscribe, favoritesStore.read, () => NO_FAVORITES);
  return { ids, toggle: favoritesStore.toggle };
}
