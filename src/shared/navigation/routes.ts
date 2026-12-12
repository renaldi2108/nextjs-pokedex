import { POKEDEX_SIZE } from "@/shared/constants/pokedex";

export const routes = {
  pokedex: (search = ""): string => {
    const q = search.trim();
    return q ? `/?q=${encodeURIComponent(q)}` : "/";
  },
  detail: (id: number): string => `/pokedex/${id}`,
  favorites: (): string => "/favorites",
} as const;

export function detailId(raw: string): number | null {
  const id = Number(raw);
  return /^\d+$/.test(raw) && id >= 1 && id <= POKEDEX_SIZE ? id : null;
}

export function isCurrent(pathname: string, route: string): boolean {
  return pathname === new URL(route, "http://x").pathname;
}
