import type { PokemonStats } from "@/shared/lib/pokemon";

export const POKEDEX_SIZE = 151;

export const POKEMON_TYPES = [
  "Normal",
  "Fire",
  "Fighting",
  "Water",
  "Flying",
  "Grass",
  "Poison",
  "Electric",
  "Ground",
  "Psychic",
  "Rock",
  "Ice",
  "Bug",
  "Dragon",
  "Ghost",
  "Dark",
  "Steel",
  "Fairy",
] as const;

export const MAX_BASE_STAT = 255;

export const STAT_LABELS: ReadonlyArray<[keyof PokemonStats, string]> = [
  ["hp", "HP"],
  ["attack", "Attack"],
  ["defense", "Defense"],
  ["specialAttack", "Sp. Atk"],
  ["specialDefense", "Sp. Def"],
  ["speed", "Speed"],
];
