import type { CSSProperties } from "react";
import { detailUiState } from "@/features/detail/lib/detail-ui-state";
import { typeVars } from "@/shared/lib/palette";
import type { PokemonPage } from "@/shared/lib/pokemon";
import { SiteNav } from "@/shared/ui/site-nav";
import { PhoneDetail, WideDetail } from "./components/detail-layouts";
import { PhoneActions, WideFavorite } from "./detail-actions";

export function DetailScreen({ page }: { page: PokemonPage }) {
  const state = detailUiState(page);
  return (
    <div style={typeVars(state.tint) as CSSProperties}>
      <SiteNav />
      <PhoneDetail state={state} actions={<PhoneActions id={state.id} name={state.name} />} />
      <WideDetail state={state} favorite={<WideFavorite id={state.id} name={state.name} />} />
    </div>
  );
}
