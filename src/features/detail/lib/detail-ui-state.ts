import { requirementLabel } from "@/features/detail/lib/evolution";
import { MAX_BASE_STAT, STAT_LABELS } from "@/shared/constants/pokedex";
import { artworkUrl, displayId, genderLabel, height, weight } from "@/shared/lib/format";
import {
  primaryType,
  statRatio,
  statTotal,
  strongestStat,
  type PokemonLink,
  type PokemonPage,
  type PokemonStats,
  type PokemonType,
} from "@/shared/lib/pokemon";
import { routes } from "@/shared/navigation/routes";

export interface InfoRow {
  label: string;
  value: string;
}

export interface StatRow {
  key: keyof PokemonStats;
  label: string;
  value: number;
  percent: number;
}

export interface EvolutionItem {
  id: number;
  name: string;
  number: string;
  requirement: string;
  href: string;
  artwork: string;
  tint: PokemonType;
  isCurrent: boolean;
}

export interface NeighbourItem {
  href: string;
  label: string;
}

export interface DetailUiState {
  id: number;
  name: string;
  number: string;
  category: string;
  description: string;
  types: PokemonType[];
  tint: PokemonType;
  artwork: string;
  about: InfoRow[];
  facts: InfoRow[];
  stats: StatRow[];
  maxStat: number;
  total: string;
  evolutions: EvolutionItem[];
  previous: NeighbourItem | null;
  next: NeighbourItem | null;
  listHref: string;
}

function neighbour(link: PokemonLink | null): NeighbourItem | null {
  return link && { href: routes.detail(link.id), label: `${displayId(link.id)} ${link.name}` };
}

export function detailUiState({ pokemon, evolutions, previous, next }: PokemonPage): DetailUiState {
  const total = String(statTotal(pokemon.stats));
  const strongest = strongestStat(pokemon.stats);
  const measures: InfoRow[] = [
    { label: "Tinggi", value: height(pokemon.height) },
    { label: "Berat", value: weight(pokemon.weight) },
    { label: "Gender", value: genderLabel(pokemon.genderRate) },
    { label: "Total stat", value: total },
    { label: "Jumlah move", value: String(pokemon.moveCount) },
  ];
  return {
    id: pokemon.id,
    name: pokemon.name,
    number: displayId(pokemon.id),
    category: pokemon.category,
    description: pokemon.description,
    types: pokemon.types,
    tint: primaryType(pokemon),
    artwork: artworkUrl(pokemon.id),
    about: [{ label: "Kategori", value: pokemon.category }, ...measures],
    facts: [...measures, { label: "Stat tertinggi", value: `${strongest.label} ${strongest.value}` }],
    stats: STAT_LABELS.map(([key, label]) => ({
      key,
      label,
      value: pokemon.stats[key],
      percent: statRatio(pokemon.stats[key]) * 100,
    })),
    maxStat: MAX_BASE_STAT,
    total,
    evolutions: evolutions.map((step) => ({
      id: step.pokemon.id,
      name: step.pokemon.name,
      number: displayId(step.pokemon.id),
      requirement: requirementLabel(step),
      href: routes.detail(step.pokemon.id),
      artwork: artworkUrl(step.pokemon.id),
      tint: primaryType(step.pokemon),
      isCurrent: step.pokemon.id === pokemon.id,
    })),
    previous: neighbour(previous),
    next: neighbour(next),
    listHref: routes.pokedex(),
  };
}
