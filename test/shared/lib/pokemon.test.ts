import { describe, expect, it } from "vitest";
import { pikachu } from "@test/fixtures";
import { primaryType, statRatio, statTotal, strongestStat, summary, typeFromName } from "@/shared/lib/pokemon";
import { MAX_BASE_STAT, POKEMON_TYPES, STAT_LABELS } from "@/shared/constants/pokedex";
import { genderLabel } from "@/shared/lib/format";

describe("pokemon", () => {
  it("names the highest base stat, taking the first of a tie in the app's order", () => {
    expect(strongestStat(pikachu.stats)).toEqual({ label: "Speed", value: 90 });
    const even = { hp: 80, attack: 80, defense: 80, specialAttack: 80, specialDefense: 80, speed: 80 };
    expect(strongestStat(even)).toEqual({ label: "HP", value: 80 });
  });

  it("lists the 18 types in the app's order", () => {
    expect(POKEMON_TYPES).toHaveLength(18);
    expect(POKEMON_TYPES[0]).toBe("Normal");
    expect(POKEMON_TYPES.at(-1)).toBe("Fairy");
  });

  it("reads types from API names and falls back to Normal", () => {
    expect(typeFromName(" FIRE ")).toBe("Fire");
    expect(typeFromName("psychic")).toBe("Psychic");
    expect(typeFromName("shadow")).toBe("Normal");
  });

  it("takes the first type as the primary one, Normal without types", () => {
    expect(primaryType({ types: ["Fire", "Flying"] })).toBe("Fire");
    expect(primaryType({ types: [] })).toBe("Normal");
  });

  it("totals stats and scales them against the highest base stat", () => {
    expect(statTotal(pikachu.stats)).toBe(320);
    expect(statRatio(MAX_BASE_STAT)).toBe(1);
    expect(statRatio(300)).toBe(1);
    expect(statRatio(-1)).toBe(0);
    expect(statRatio(51)).toBeCloseTo(0.2);
    expect(STAT_LABELS.map(([, label]) => label)).toEqual(["HP", "Attack", "Defense", "Sp. Atk", "Sp. Def", "Speed"]);
  });

  it("describes the gender split like the app, rounding the female share down", () => {
    expect(genderLabel(0)).toBe("100% male / 0% female");
    expect(genderLabel(1)).toBe("88% male / 12% female");
    expect(genderLabel(4)).toBe("50% male / 50% female");
    expect(genderLabel(8)).toBe("0% male / 100% female");
    expect(genderLabel(-1)).toBe("Tidak diketahui");
  });

  it("summarises a Pokémon for cards", () => {
    expect(summary(pikachu)).toEqual({ id: 25, name: "Pikachu", types: ["Electric"], total: 320 });
  });
});
