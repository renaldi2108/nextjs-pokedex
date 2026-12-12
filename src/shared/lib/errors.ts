export function errorMessage(error: unknown): string {
  return error instanceof Error && error.message ? error.message : "Gagal memuat Pokedex";
}
