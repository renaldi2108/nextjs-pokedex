import { describe, expect, it } from "vitest";
import { pikachu, pikachuPage } from "@test/fixtures";
import { detailUiState } from "@/features/detail/lib/detail-ui-state";

describe("detail UI state", () => {
  const state = detailUiState(pikachuPage);

  it("works out the hero and the texts", () => {
    expect(state).toMatchObject({
      id: 25,
      name: "Pikachu",
      number: "#025",
      category: "Mouse Pokémon",
      types: ["Electric"],
      tint: "Electric",
      artwork: expect.stringContaining("/official-artwork/25.png"),
      total: "320",
      maxStat: 255,
      listHref: "/",
    });
  });

  it("lists About's rows and the wide screen's facts", () => {
    expect(state.about.map((r) => r.label)).toEqual(["Kategori", "Tinggi", "Berat", "Gender", "Total stat", "Jumlah move"]);
    expect(state.about[1]).toEqual({ label: "Tinggi", value: "0.4 m" });
    expect(state.facts.at(-1)).toEqual({ label: "Stat tertinggi", value: "Speed 90" });
    expect(state.facts).toContainEqual({ label: "Gender", value: "50% male / 50% female" });
  });

  it("gives each stat its bar length", () => {
    expect(state.stats).toHaveLength(6);
    expect(state.stats.at(-1)).toEqual({ key: "speed", label: "Speed", value: 90, percent: (90 / 255) * 100 });
  });

  it("describes the evolutions, marking this Pokémon", () => {
    expect(state.evolutions.map((e) => [e.name, e.requirement, e.isCurrent, e.href])).toEqual([
      ["Pikachu", "Bentuk dasar", true, "/pokedex/25"],
      ["Raichu", "Pakai item", false, "/pokedex/26"],
    ]);
    expect(state.evolutions[1].number).toBe("#026");
  });

  it("links the neighbours, or none at the ends", () => {
    expect(state.previous).toEqual({ href: "/pokedex/24", label: "#024 Arbok" });
    expect(state.next).toEqual({ href: "/pokedex/26", label: "#026 Raichu" });
    const lone = detailUiState({ pokemon: pikachu, evolutions: [], previous: null, next: null });
    expect(lone.previous).toBeNull();
    expect(lone.next).toBeNull();
    expect(lone.evolutions).toEqual([]);
  });
});
