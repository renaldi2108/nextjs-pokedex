import { displayName, flavorText } from "@/shared/lib/format";
import { typeFromName, type Evolution, type Pokemon, type PokemonStats } from "@/shared/lib/pokemon";
import { STAT_KEYS } from "./constants";
import { pokedexResponse, type ApiSpecies } from "./schema";

function trigger(type: number | null): Evolution["trigger"] {
  if (type === 3) return "UseItem";
  if (type === 2) return "Trade";
  return "LevelUp";
}

export function toPokemon(s: ApiSpecies): Pokemon {
  const detail = s.detail[0];
  const stats: PokemonStats = { hp: 0, attack: 0, defense: 0, specialAttack: 0, specialDefense: 0, speed: 0 };
  for (const entry of detail?.stats ?? []) {
    const key = entry.stat ? STAT_KEYS[entry.stat.id] : undefined;
    if (key) stats[key] = entry.baseStat;
  }
  return {
    id: s.id,
    name: displayName(s.name),
    description: s.description[0] ? flavorText(s.description[0].flavorText, s.name) : "",
    types: (detail?.types ?? []).flatMap((t) => (t.type ? [typeFromName(t.type.name)] : [])),
    category: s.species[0]?.genus ?? "",
    height: (detail?.height ?? 0) / 10,
    weight: (detail?.weight ?? 0) / 10,
    genderRate: s.genderRate ?? -1,
    stats,
    evolutionChain: (s.evolutionChain?.evolutions ?? []).map((e) => {
      const target = e.targetLevels[0];
      return { id: e.id, targetLevel: target?.level ?? -1, trigger: trigger(target?.triggerType ?? null) };
    }),
    moveCount: (detail?.moves ?? []).filter((m) => m.id !== null).length,
  };
}

export function toPokedex(json: unknown): Pokemon[] {
  const parsed = pokedexResponse.safeParse(json);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    throw new Error(`Jawaban PokeAPI tidak sesuai format (${issue.path.join(".")}: ${issue.message})`);
  }
  const { data, errors } = parsed.data;
  if (errors?.length) throw new Error(errors.map((e) => e.message).join("; "));
  if (!data) throw new Error("Gagal memuat Pokedex");
  return data.pokemon.map(toPokemon);
}
