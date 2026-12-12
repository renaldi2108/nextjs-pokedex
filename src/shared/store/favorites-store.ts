import { FAVORITES_KEY } from "@/shared/constants/storage";
import { parseFavorites, toggleFavorite } from "@/shared/lib/favorites";

const listeners = new Set<() => void>();
let cache: { raw: string | null; ids: number[] } = { raw: null, ids: [] };

export const favoritesStore = {
  read(): number[] {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (raw !== cache.raw) cache = { raw, ids: parseFavorites(raw) };
    return cache.ids;
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => e.key === FAVORITES_KEY && listener();
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },

  toggle(id: number): void {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(toggleFavorite(favoritesStore.read(), id)));
    listeners.forEach((l) => l());
  },
};
