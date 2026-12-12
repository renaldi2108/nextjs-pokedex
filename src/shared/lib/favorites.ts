export function parseFavorites(raw: string | null): number[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? [...new Set(value.filter((n): n is number => Number.isInteger(n)))] : [];
  } catch {
    return [];
  }
}

export function toggleFavorite(ids: readonly number[], id: number): number[] {
  return ids.includes(id) ? ids.filter((n) => n !== id) : [...ids, id];
}
