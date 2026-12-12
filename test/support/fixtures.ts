import type { ApiSpecies } from "@/server/pokeapi/schema";
import type { Pokemon, PokemonPage, PokemonSummary } from "@/shared/lib/pokemon";

export function apiSpecies(id: number, name: string, extra: Partial<ApiSpecies> = {}): ApiSpecies {
  return {
    id,
    name,
    description: [{ flavorText: `${name.toUpperCase()} stores\nelectricity.\fPOKéMON` }],
    detail: [
      {
        types: [{ type: { name: "electric" } }, { type: null }],
        stats: [
          { stat: { id: 1 }, baseStat: 35 },
          { stat: { id: 2 }, baseStat: 55 },
          { stat: { id: 3 }, baseStat: 40 },
          { stat: { id: 4 }, baseStat: 50 },
          { stat: { id: 5 }, baseStat: 50 },
          { stat: { id: 6 }, baseStat: 90 },
          { stat: { id: 7 }, baseStat: 1 },
          { stat: null, baseStat: 9 },
        ],
        height: 4,
        weight: 60,
        moves: [{ id: 1 }, { id: null }, { id: 2 }],
      },
    ],
    genderRate: 4,
    evolutionChain: {
      evolutions: [
        { id: 172, targetLevels: [{ level: null, triggerType: 1 }] },
        { id: 25, targetLevels: [{ level: null, triggerType: 1 }] },
        { id: 26, targetLevels: [{ level: null, triggerType: 3 }] },
      ],
    },
    species: [{ genus: "Mouse Pokémon" }],
    ...extra,
  };
}

export const pikachu: Pokemon = {
  id: 25,
  name: "Pikachu",
  description: "Pikachu stores electricity.",
  types: ["Electric"],
  category: "Mouse Pokémon",
  height: 0.4,
  weight: 6,
  genderRate: 4,
  stats: { hp: 35, attack: 55, defense: 40, specialAttack: 50, specialDefense: 50, speed: 90 },
  evolutionChain: [
    { id: 25, targetLevel: -1, trigger: "LevelUp" },
    { id: 26, targetLevel: -1, trigger: "UseItem" },
  ],
  moveCount: 11,
};

export const summaries: PokemonSummary[] = [
  { id: 1, name: "Bulbasaur", types: ["Grass", "Poison"], total: 318 },
  { id: 4, name: "Charmander", types: ["Fire"], total: 309 },
  { id: 6, name: "Charizard", types: ["Fire", "Flying"], total: 534 },
  { id: 7, name: "Squirtle", types: ["Water"], total: 314 },
  { id: 25, name: "Pikachu", types: ["Electric"], total: 320 },
  { id: 150, name: "Mewtwo", types: ["Psychic"], total: 680 },
];

export const pikachuPage: PokemonPage = {
  pokemon: pikachu,
  evolutions: [
    { pokemon: { id: 25, name: "Pikachu", types: ["Electric"], total: 320 }, trigger: "LevelUp", targetLevel: -1 },
    { pokemon: { id: 26, name: "Raichu", types: ["Electric"], total: 485 }, trigger: "UseItem", targetLevel: -1 },
  ],
  previous: { id: 24, name: "Arbok" },
  next: { id: 26, name: "Raichu" },
};
