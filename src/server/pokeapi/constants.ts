import type { PokemonStats } from "@/shared/lib/pokemon";

export const POKEAPI_ENDPOINT = "https://graphql.pokeapi.co/v1beta2";

export const POKEDEX_CACHE_LIFE = "days";

export const POKEDEX_CACHE_TAG = "pokedex";

export const STAT_KEYS: Record<number, keyof PokemonStats> = {
  1: "hp",
  2: "attack",
  3: "defense",
  4: "specialAttack",
  5: "specialDefense",
  6: "speed",
};

export const POKEDEX_QUERY = `query PokemonOriginal {
  pokemon: pokemonspecies(where: {generation_id: {_eq: 1}}, order_by: {id: asc}) {
    id
    name
    description: pokemonspeciesflavortexts(where: {version_id: {_eq: 7}, language: {iso639: {_eq: "en"}}}) {
      flavorText: flavor_text
    }
    detail: pokemons {
      types: pokemontypes { type { name } }
      stats: pokemonstats { stat { id name } baseStat: base_stat }
      height
      weight
      moves: pokemonmoves(where: {move_learn_method_id: {_eq: 1}, version_group_id: {_eq: 7}}) { id: move_id }
    }
    genderRate: gender_rate
    evolutionChain: evolutionchain {
      evolutions: pokemonspecies(order_by: {id: asc_nulls_first}) {
        id
        targetLevels: pokemonevolutions { level: min_level triggerType: evolution_trigger_id }
      }
    }
    species: pokemonspeciesnames(where: {language: {iso639: {_eq: "en"}}}) { genus }
  }
}`;
