import { summary, type EvolutionStep, type Pokemon } from "@/shared/lib/pokemon";

export function resolveEvolutions(pokemon: Pokemon, all: readonly Pokemon[]): EvolutionStep[] {
  const byId = new Map(all.map((p) => [p.id, p]));
  return pokemon.evolutionChain
    .flatMap((e) => {
      const resolved = byId.get(e.id);
      return resolved ? [{ pokemon: summary(resolved), trigger: e.trigger, targetLevel: e.targetLevel }] : [];
    })
    .sort((a, b) => a.pokemon.id - b.pokemon.id);
}
