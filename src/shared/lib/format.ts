import { ARTWORK_BASE } from "@/shared/constants/assets";

export function paddedId(id: number): string {
  return String(id).padStart(3, "0");
}

export function displayId(id: number): string {
  return `#${paddedId(id)}`;
}

export function artworkUrl(id: number): string {
  return `${ARTWORK_BASE}/${id}.png`;
}

export function displayName(raw: string): string {
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function oneDecimal(value: number): string {
  const scaled = Math.trunc(Math.round(value * 1000) / 100);
  return `${Math.trunc(scaled / 10)}.${scaled % 10}`;
}

export function height(meters: number): string {
  return `${oneDecimal(meters)} m`;
}

export function weight(kilograms: number): string {
  return `${oneDecimal(kilograms)} kg`;
}

export function flavorText(text: string, pokemonName = ""): string {
  const cleaned = text.replace(/[\n\f]/g, " ").replace(/POKéMON/g, "pokemon");
  if (pokemonName.trim() === "") return cleaned;
  return cleaned.split(pokemonName.toUpperCase()).join(displayName(pokemonName));
}

export function genderLabel(genderRate: number): string {
  if (genderRate < 0) return "Tidak diketahui";
  const female = Math.trunc((genderRate / 8) * 100);
  return `${100 - female}% male / ${female}% female`;
}
