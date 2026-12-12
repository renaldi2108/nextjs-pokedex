import { describe, expect, it } from "vitest";
import { containerBlend, luminance, mix, readableOn, typePalette, typeSeed, typeVars } from "@/shared/lib/palette";
import { POKEMON_TYPES } from "@/shared/constants/pokedex";

describe("palette", () => {
  it("gives every type a distinct seed", () => {
    expect(new Set(POKEMON_TYPES.map(typeSeed)).size).toBe(POKEMON_TYPES.length);
  });

  it("mixes fully at both ends and halfway in between", () => {
    expect(mix("#FF0000", "#FFFFFF", 0)).toBe("#FF0000");
    expect(mix("#FF0000", "#FFFFFF", 1)).toBe("#FFFFFF");
    const half = mix("#000000", "#FFFFFF", 0.5);
    expect(luminance(half)).toBeGreaterThan(0.1);
    expect(luminance(half)).toBeLessThan(0.3);
  });

  it("clamps colours that fall outside sRGB while mixing", () => {
    expect(mix("#00FF00", "#FF00FF", 0.5)).toMatch(/^#[0-9A-F]{6}$/);
  });

  it("picks ink on bright colours and white on dark ones", () => {
    expect(readableOn("#FFFFFF")).toBe("#14131A");
    expect(readableOn("#000000")).toBe("#FFFFFF");
    expect(luminance("#FFFFFF")).toBeCloseTo(1);
    expect(luminance("#000000")).toBe(0);
  });

  it("derives a palette for every type in both modes", () => {
    for (const type of POKEMON_TYPES) {
      for (const dark of [false, true]) {
        const p = typePalette(type, dark);
        expect(p.seed).toBe(typeSeed(type));
        expect(new Set([p.seed, p.container, p.onContainer, p.accent]).size).toBe(4);
      }
    }
  });

  it("keeps the light container lighter than the dark one, and onSeed readable", () => {
    for (const type of POKEMON_TYPES) {
      const light = typePalette(type, false);
      const dark = typePalette(type, true);
      expect(luminance(light.container)).toBeGreaterThan(luminance(dark.container));
      expect(Math.abs(luminance(light.seed) - luminance(light.onSeed))).toBeGreaterThan(0.1);
    }
  });

  it("asks for ink on bright types and white on dark ones", () => {
    expect(typePalette("Electric", false).onSeed).toBe("#14131A");
    expect(typePalette("Dragon", false).onSeed).toBe("#FFFFFF");
  });

  it("blends nothing into nothing, one type into itself, several with equal weight", () => {
    expect(containerBlend([], false)).toBeNull();
    expect(containerBlend(["Fire"], true)).toBe(typePalette("Fire", true).container);
    const fireWater = containerBlend(["Fire", "Water"], false);
    expect(fireWater).toBe(containerBlend(["Water", "Fire"], false));
    expect(fireWater).toBe(mix(typePalette("Fire", false).container, typePalette("Water", false).container, 0.5));
  });

  it("exposes both schemes as CSS variables", () => {
    const vars = typeVars("Grass");
    expect(vars["--seed"]).toBe("#4FC1A6");
    expect(vars["--on-seed"]).toBe(typePalette("Grass", false).onSeed);
    for (const key of ["--container", "--on-container", "--accent"]) {
      expect(vars[key]).toMatch(/^light-dark\(#[0-9A-F]{6}, #[0-9A-F]{6}\)$/);
    }
  });
});
