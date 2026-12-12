import type { CSSProperties } from "react";
import type { PokedexSort } from "@/features/pokedex/lib/filter";
import type { FilterOptions } from "@/features/pokedex/lib/pokedex-ui-state";
import { typeVars } from "@/shared/lib/palette";
import type { PokemonType } from "@/shared/lib/pokemon";

export function FilterPanel({
  options,
  onSort,
  onToggleType,
  onReset,
}: {
  options: FilterOptions;
  onSort: (sort: PokedexSort) => void;
  onToggleType: (type: PokemonType) => void;
  onReset: () => void;
}) {
  return (
    <div className="flex flex-col gap-6" data-testid="filter-panel">
      <section>
        <h2 className="label-large mb-2 text-on-surface-variant uppercase tracking-wider">Urutkan</h2>
        <div role="radiogroup" aria-label="Urutkan" className="flex rounded-full bg-surface-container p-1">
          {options.sorts.map(({ sort, label, selected }) => (
            <button
              key={sort}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onSort(sort)}
              className={`label-large h-9 flex-1 rounded-full transition-colors ${
                selected ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-background"
              }`}
              data-testid={`sort-${sort}`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>
      <section>
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="label-large text-on-surface-variant uppercase tracking-wider">Tipe</h2>
          {options.selectedLabel && <span className="text-xs text-on-surface-variant">{options.selectedLabel}</span>}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {options.types.map(({ type, selected, count }) => (
            <button
              key={type}
              type="button"
              aria-pressed={selected}
              onClick={() => onToggleType(type)}
              style={typeVars(type) as CSSProperties}
              className={`label-medium flex h-9 items-center gap-2 rounded-xl px-2.5 text-left transition-colors ${
                selected ? "bg-seed text-on-seed" : "bg-surface-container hover:bg-surface-container-high"
              }`}
              data-testid={`type-toggle-${type}`}
            >
              <span className={`size-2.5 shrink-0 rounded-full ${selected ? "bg-on-seed" : "bg-seed"}`} />
              <span className="flex-1">{type}</span>
              <span className={selected ? "opacity-80" : "text-on-surface-variant"}>{count}</span>
            </button>
          ))}
        </div>
      </section>
      <button
        type="button"
        disabled={!options.canReset}
        onClick={onReset}
        className="label-large h-10 rounded-full border border-outline-variant text-primary transition-colors hover:bg-primary/10 disabled:opacity-40 disabled:hover:bg-transparent"
      >
        Reset filter
      </button>
    </div>
  );
}
