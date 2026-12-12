import type { PokemonType } from "@/shared/lib/pokemon";

export const TYPE_SEEDS: Record<PokemonType, string> = {
  Normal: "#AAAA99",
  Fire: "#FF4422",
  Fighting: "#BB5544",
  Water: "#429BED",
  Flying: "#8899FF",
  Grass: "#4FC1A6",
  Poison: "#AA5599",
  Electric: "#F0C03E",
  Ground: "#CC9966",
  Psychic: "#FF5599",
  Rock: "#BBAA66",
  Ice: "#66CCFF",
  Bug: "#AABB22",
  Dragon: "#7766EE",
  Ghost: "#9F5BBA",
  Dark: "#775544",
  Steel: "#8899AA",
  Fairy: "#EE99EE",
};

export const LIGHT_MIX = { container: 0.82, onContainer: 0.62, accent: 0.24 };
export const DARK_MIX = { container: 0.68, onContainer: 0.74, accent: 0.3 };

export const LUMINANCE_PIVOT = 0.42;

export const INK = "#14131A";
export const WHITE = "#FFFFFF";
export const BLACK = "#000000";
