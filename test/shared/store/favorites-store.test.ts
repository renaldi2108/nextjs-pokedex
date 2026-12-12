import { describe, expect, it, vi } from "vitest";
import { FAVORITES_KEY } from "@/shared/constants/storage";
import { favoritesStore } from "@/shared/store/favorites-store";

describe("favoritesStore", () => {
  it("reads and toggles the favourites in localStorage, telling every subscriber", () => {
    const listener = vi.fn();
    const unsubscribe = favoritesStore.subscribe(listener);
    expect(favoritesStore.read()).toEqual([]);
    favoritesStore.toggle(25);
    expect(favoritesStore.read()).toEqual([25]);
    expect(localStorage.getItem(FAVORITES_KEY)).toBe("[25]");
    expect(listener).toHaveBeenCalledTimes(1);
    unsubscribe();
    favoritesStore.toggle(25);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(favoritesStore.read()).toEqual([]);
  });

  it("returns the same list until it changes", () => {
    localStorage.setItem(FAVORITES_KEY, "[1,4]");
    expect(favoritesStore.read()).toBe(favoritesStore.read());
  });

  it("hears changes made in another tab, and only to the favourites", () => {
    const listener = vi.fn();
    const unsubscribe = favoritesStore.subscribe(listener);
    window.dispatchEvent(new StorageEvent("storage", { key: FAVORITES_KEY }));
    window.dispatchEvent(new StorageEvent("storage", { key: "something-else" }));
    expect(listener).toHaveBeenCalledTimes(1);
    unsubscribe();
    window.dispatchEvent(new StorageEvent("storage", { key: FAVORITES_KEY }));
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
