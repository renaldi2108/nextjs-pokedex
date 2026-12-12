import { BLACK, DARK_MIX, INK, LIGHT_MIX, LUMINANCE_PIVOT, TYPE_SEEDS, WHITE } from "@/shared/constants/palette";
import type { PokemonType } from "./pokemon";

export interface TypePalette {
  seed: string;
  container: string;
  onContainer: string;
  accent: string;
  onSeed: string;
}

type Rgb = [number, number, number];

function parse(hex: string): Rgb {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => c / 255) as Rgb;
}

function hex(rgb: Rgb): string {
  return (
    "#" +
    rgb
      .map((c) =>
        Math.round(Math.min(1, Math.max(0, c)) * 255)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
      .toUpperCase()
  );
}

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const fromLinear = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function toOklab([r, g, b]: Rgb): Rgb {
  const [lr, lg, lb] = [toLinear(r), toLinear(g), toLinear(b)];
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function fromOklab([lightness, a, b]: Rgb): Rgb {
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    fromLinear(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    fromLinear(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    fromLinear(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

export function mix(from: string, to: string, fraction: number): string {
  const a = toOklab(parse(from));
  const b = toOklab(parse(to));
  return hex(fromOklab(a.map((v, i) => v + (b[i] - v) * fraction) as Rgb));
}

export function luminance(color: string): number {
  const [r, g, b] = parse(color).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function readableOn(color: string): string {
  return luminance(color) > LUMINANCE_PIVOT ? INK : WHITE;
}

export function typeSeed(type: PokemonType): string {
  return TYPE_SEEDS[type];
}

export function typePalette(type: PokemonType, dark: boolean): TypePalette {
  const seed = TYPE_SEEDS[type];
  const k = dark ? DARK_MIX : LIGHT_MIX;
  const deep = dark ? BLACK : WHITE;
  const far = dark ? WHITE : BLACK;
  return {
    seed,
    container: mix(seed, deep, k.container),
    onContainer: mix(seed, far, k.onContainer),
    accent: mix(seed, far, k.accent),
    onSeed: readableOn(seed),
  };
}

export function containerBlend(types: readonly PokemonType[], dark: boolean): string | null {
  if (types.length === 0) return null;
  return types
    .map((t) => typePalette(t, dark).container)
    .reduce((blended, next, index) => mix(blended, next, 1 / (index + 1)));
}

export function typeVars(type: PokemonType): Record<string, string> {
  const light = typePalette(type, false);
  const dark = typePalette(type, true);
  return {
    "--seed": light.seed,
    "--container": `light-dark(${light.container}, ${dark.container})`,
    "--on-container": `light-dark(${light.onContainer}, ${dark.onContainer})`,
    "--accent": `light-dark(${light.accent}, ${dark.accent})`,
    "--on-seed": light.onSeed,
  };
}
