import Link from "next/link";
import type { CSSProperties } from "react";
import type { FilterOptions } from "@/features/pokedex/lib/pokedex-ui-state";
import { typeVars } from "@/shared/lib/palette";
import type { PokemonType } from "@/shared/lib/pokemon";
import { Icon } from "@/shared/ui/components/icons";
import { FilterChip } from "./filter-chip";

export function PokedexHeader({
  tint,
  query,
  options,
  favoritesHref,
  onSearch,
  onToggleType,
  onOpenSheet,
}: {
  tint: string;
  query: string;
  options: FilterOptions;
  favoritesHref: string;
  onSearch: (query: string) => void;
  onToggleType: (type: PokemonType) => void;
  onOpenSheet: () => void;
}) {
  return (
    <header
      className="transition-[background] duration-300 lg:hidden"
      style={{ background: `linear-gradient(${tint}, ${tint}, var(--background))` }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 pt-4 pb-3">
        <div className="flex items-center">
          <h1 className="display-large flex-1">Pokedex</h1>
          <Link
            href={favoritesHref}
            aria-label="Favorit"
            className="grid size-12 place-items-center rounded-full hover:bg-on-background/10"
            data-testid="open-favorites"
          >
            <Icon name="favoriteBorder" />
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <label className="flex h-14 flex-1 items-center gap-3 rounded-[28px] border border-outline-variant bg-surface-container px-4 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
            <Icon name="search" className="shrink-0 text-on-surface-variant" />
            <input
              type="search"
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Cari Pokemon"
              aria-label="Cari Pokemon"
              className="h-full w-full bg-transparent text-base outline-none placeholder:text-on-surface-variant"
              data-testid="search"
            />
          </label>
          <button
            type="button"
            onClick={onOpenSheet}
            aria-label="Filter"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-on-primary hover:opacity-90"
            data-testid="open-filter"
          >
            <Icon name="tune" />
          </button>
        </div>
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5" data-testid="type-filters">
          {options.types.map(({ type, selected }) => (
            <FilterChip
              key={type}
              label={type}
              selected={selected}
              onClick={() => onToggleType(type)}
              style={typeVars(type) as CSSProperties}
              testId={`type-chip-${type}`}
            />
          ))}
        </div>
      </div>
    </header>
  );
}

export function PokedexTitle({ tint, resultLabel }: { tint: string; resultLabel: string }) {
  return (
    <section
      className="hidden transition-[background] duration-300 lg:block"
      style={{ background: `linear-gradient(${tint}, var(--background))` }}
    >
      <div className="mx-auto flex max-w-7xl items-end justify-between px-8 pt-10 pb-8">
        <div>
          <h1 className="display-large">Pokedex</h1>
          <p className="mt-2 text-on-surface-variant">151 Pokémon generasi pertama, dari Bulbasaur sampai Mew.</p>
        </div>
        <p className="title-medium text-on-surface-variant" data-testid="result-count">
          {resultLabel}
        </p>
      </div>
    </section>
  );
}
