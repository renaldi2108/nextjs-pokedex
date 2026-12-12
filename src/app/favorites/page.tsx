import type { Metadata } from "next";
import { FavoriteScreen } from "@/features/favorites/ui/favorite-screen";
import { getPokedexSummaries } from "@/server/pokedex";

export const metadata: Metadata = { title: "Favorit" };

export default async function Page() {
  return <FavoriteScreen pokedex={await getPokedexSummaries()} />;
}
