import { MAX_BASE_STAT, POKEMON_TYPES, STAT_LABELS } from "@/shared/constants/pokedex";

export type PokemonType = (typeof POKEMON_TYPES)[number];

export function typeFromName(raw: string): PokemonType {
  const name = raw.trim().toLowerCase();
  return POKEMON_TYPES.find((t) => t.toLowerCase() === name) ?? "Normal";
}

export type EvolutionTrigger = "LevelUp" | "UseItem" | "Trade";

export interface Evolution {
  id: number;
  targetLevel: number;
  trigger: EvolutionTrigger;
}

export interface PokemonStats {
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
}

export interface Pokemon {
  id: number;
  name: string;
  description: string;
  types: PokemonType[];
  category: string;
  height: number;
  weight: number;
  genderRate: number;
  stats: PokemonStats;
  evolutionChain: Evolution[];
  moveCount: number;
}

export interface PokemonSummary {
  id: number;
  name: string;
  types: PokemonType[];
  total: number;
}

export function primaryType(p: { types: PokemonType[] }): PokemonType {
  return p.types[0] ?? "Normal";
}

export function statTotal(s: PokemonStats): number {
  return s.hp + s.attack + s.defense + s.specialAttack + s.specialDefense + s.speed;
}

export function strongestStat(s: PokemonStats): { label: string; value: number } {
  const [key, label] = STAT_LABELS.reduce((best, entry) => (s[entry[0]] > s[best[0]] ? entry : best));
  return { label, value: s[key] };
}

export function statRatio(value: number): number {
  return Math.min(1, Math.max(0, value / MAX_BASE_STAT));
}

export function summary(p: Pokemon): PokemonSummary {
  return { id: p.id, name: p.name, types: p.types, total: statTotal(p.stats) };
}

export interface PokemonLink {
  id: number;
  name: string;
}

export interface EvolutionStep {
  pokemon: PokemonSummary;
  trigger: EvolutionTrigger;
  targetLevel: number;
}

export interface PokemonPage {
  pokemon: Pokemon;
  evolutions: EvolutionStep[];
  previous: PokemonLink | null;
  next: PokemonLink | null;
}
