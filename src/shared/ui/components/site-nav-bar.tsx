import Link from "next/link";
import type { SiteNavState } from "@/shared/navigation/site-nav";
import { Icon } from "./icons";
import { Pokeball } from "./pokemon-bits";

const link = (current: boolean) =>
  `label-large flex h-10 items-center gap-2 rounded-full px-4 transition-colors ${
    current ? "bg-primary-container text-on-primary-container" : "text-on-surface-variant hover:bg-surface-container"
  }`;

export function SiteNavBar({
  state,
  onQueryChange,
  onSubmit,
}: {
  state: SiteNavState;
  onQueryChange: (value: string) => void;
  onSubmit: () => void;
}) {
  const { favorites } = state;
  return (
    <nav className="sticky top-0 z-30 hidden border-b border-outline-variant/60 bg-background/85 backdrop-blur-md lg:block">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-8">
        <Link href={state.home} className="flex items-center gap-2" aria-label="Pokedex, beranda">
          <Pokeball size={28} className="text-primary" />
          <span className="headline-small tracking-tight">Pokedex</span>
        </Link>
        <form
          role="search"
          className="mx-auto flex h-11 w-full max-w-xl items-center gap-3 rounded-full border border-outline-variant bg-surface-container px-4 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <Icon name="search" size={20} className="shrink-0 text-on-surface-variant" />
          <input
            type="search"
            value={state.query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Cari nama atau nomor Pokemon"
            aria-label="Cari Pokemon"
            className="h-full w-full bg-transparent text-sm outline-none placeholder:text-on-surface-variant"
            data-testid="search"
          />
        </form>
        <div className="flex items-center gap-1">
          <Link href={state.pokedex.href} className={link(state.pokedex.current)}>
            Pokedex
          </Link>
          <Link href={favorites.href} className={link(favorites.current)} data-testid="open-favorites">
            <Icon name={favorites.count > 0 ? "favorite" : "favoriteBorder"} size={18} />
            Favorit
            {favorites.count > 0 && (
              <span className="label-small grid min-w-5 place-items-center rounded-full bg-primary px-1.5 text-on-primary">
                {favorites.count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
