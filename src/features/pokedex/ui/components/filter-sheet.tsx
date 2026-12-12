"use client";

import type { CSSProperties } from "react";
import { useModalDialog } from "@/shared/hooks/use-modal-dialog";
import type { FilterOptions } from "@/features/pokedex/lib/pokedex-ui-state";
import type { PokedexSort } from "@/features/pokedex/lib/filter";
import { typeVars } from "@/shared/lib/palette";
import type { PokemonType } from "@/shared/lib/pokemon";
import { FilterChip } from "./filter-chip";

export function FilterSheet({
  open,
  options,
  onSort,
  onToggleType,
  onReset,
  onApply,
  onClose,
}: {
  open: boolean;
  options: FilterOptions;
  onSort: (sort: PokedexSort) => void;
  onToggleType: (type: PokemonType) => void;
  onReset: () => void;
  onApply: () => void;
  onClose: () => void;
}) {
  const dialog = useModalDialog(open);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      aria-labelledby="filter-title"
      className="sheet mx-auto mt-auto mb-0 w-full max-w-2xl rounded-t-[32px] bg-background p-0 text-on-background"
      data-testid="filter-sheet"
    >
      <div className="flex flex-col gap-3 p-6 pb-[max(24px,env(safe-area-inset-bottom))]">
        <h2 id="filter-title" className="headline-medium">
          Filter
        </h2>
        <h3 className="title-medium py-2 text-on-surface-variant">Urutkan</h3>
        <div className="flex flex-wrap gap-2">
          {options.sorts.map(({ sort, selected }) => (
            <FilterChip key={sort} label={sort} selected={selected} onClick={() => onSort(sort)} testId={`sort-${sort}`} />
          ))}
        </div>
        <h3 className="title-medium py-2 text-on-surface-variant">Tipe</h3>
        <div className="flex flex-wrap gap-2">
          {options.types.map(({ type, selected }) => (
            <FilterChip
              key={type}
              label={type}
              selected={selected}
              onClick={() => onToggleType(type)}
              style={typeVars(type) as CSSProperties}
            />
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            onClick={onReset}
            className="label-large h-10 rounded-full px-4 text-primary hover:bg-primary/10"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onApply}
            className="label-large h-10 flex-1 rounded-full bg-primary text-on-primary hover:opacity-90"
          >
            Terapkan
          </button>
        </div>
      </div>
    </dialog>
  );
}
