import { Suspense } from "react";
import { PokedexScreen } from "@/features/pokedex/ui/pokedex-screen";
import { PokedexFromUrl } from "@/features/pokedex/ui/pokedex-from-url";
import { EMPTY_FILTER, FILTER_PENDING_SCRIPT } from "@/features/pokedex/constants";
import { getPokedexSummaries } from "@/server/pokedex";

export default async function Page() {
  const pokedex = await getPokedexSummaries();
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: FILTER_PENDING_SCRIPT }} />
      <Suspense fallback={<PokedexScreen pokedex={pokedex} initial={EMPTY_FILTER} />}>
        <PokedexFromUrl pokedex={pokedex} />
      </Suspense>
    </>
  );
}
