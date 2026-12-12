import { describe, expect, it } from "vitest";
import { pikachu } from "@test/fixtures";
import { resolveEvolutions } from "@/shared/lib/evolutions";

describe("resolveEvolutions", () => {
  it("resolves only the chain members it knows, by number", () => {
    const raichu = { ...pikachu, id: 26, name: "Raichu" };
    const steps = resolveEvolutions(pikachu, [raichu, pikachu]);
    expect(steps.map((s) => s.pokemon.id)).toEqual([25, 26]);
    expect(steps[1].pokemon).toEqual({ id: 26, name: "Raichu", types: ["Electric"], total: 320 });
    expect(resolveEvolutions({ ...pikachu, evolutionChain: [] }, [pikachu])).toEqual([]);
  });
});
