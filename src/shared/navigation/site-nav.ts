import { isCurrent, routes } from "@/shared/navigation/routes";

export interface NavLink {
  href: string;
  current: boolean;
}

export interface SiteNavState {
  query: string;
  home: string;
  pokedex: NavLink;
  favorites: NavLink & { count: number };
}

export function siteNavState(pathname: string, query: string, favoritesCount: number): SiteNavState {
  return {
    query,
    home: routes.pokedex(),
    pokedex: { href: routes.pokedex(), current: isCurrent(pathname, routes.pokedex()) },
    favorites: { href: routes.favorites(), current: isCurrent(pathname, routes.favorites()), count: favoritesCount },
  };
}
