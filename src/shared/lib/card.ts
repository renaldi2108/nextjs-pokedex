import { artworkUrl, displayId } from "@/shared/lib/format";
import { primaryType, type PokemonSummary, type PokemonType } from "@/shared/lib/pokemon";
import { routes } from "@/shared/navigation/routes";

export interface CardState {
  id: number;
  number: string;
  name: string;
  types: PokemonType[];
  tint: PokemonType;
  href: string;
  artwork: string;
  isFavorite: boolean;
  favoriteLabel: string;
}

export function favoriteLabel(name: string, isFavorite: boolean): string {
  return isFavorite ? `Hapus ${name} dari favorit` : `Tambahkan ${name} ke favorit`;
}

export function cardState(pokemon: PokemonSummary, isFavorite: boolean): CardState {
  return {
    id: pokemon.id,
    number: displayId(pokemon.id),
    name: pokemon.name,
    types: pokemon.types,
    tint: primaryType(pokemon),
    href: routes.detail(pokemon.id),
    artwork: artworkUrl(pokemon.id),
    isFavorite,
    favoriteLabel: favoriteLabel(pokemon.name, isFavorite),
  };
}

export function cardStates(pokedex: readonly PokemonSummary[], favorites: readonly number[]): CardState[] {
  const saved = new Set(favorites);
  return pokedex.map((p) => cardState(p, saved.has(p.id)));
}
