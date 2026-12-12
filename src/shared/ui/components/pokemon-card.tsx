import Link from "next/link";
import type { CSSProperties } from "react";
import { GRID, GRID_WIDE } from "@/shared/constants/layout";
import type { CardState } from "@/shared/lib/card";
import { typeVars } from "@/shared/lib/palette";
import { Icon } from "./icons";
import { Pokeball, PokemonArtwork, TypeChip } from "./pokemon-bits";

export function PokemonCard({
  card,
  onToggleFavorite,
  priority = false,
}: {
  card: CardState;
  onToggleFavorite: () => void;
  priority?: boolean;
}) {
  return (
    <div
      style={typeVars(card.tint) as CSSProperties}
      className="relative overflow-hidden rounded-3xl bg-container text-on-container transition-[background-color,translate,box-shadow] duration-300 lg:hover:-translate-y-1 lg:hover:shadow-[0_12px_28px_-12px_var(--seed)]"
      data-testid={`pokemon-card-${card.id}`}
    >
      <Pokeball size={96} className="absolute right-0 bottom-0 text-seed opacity-[0.22]" />
      <Link
        href={card.href}
        className="relative flex flex-col p-4 outline-offset-[-4px] focus-visible:outline-2 focus-visible:outline-on-container"
      >
        <span className="label-medium pr-10 opacity-70">{card.number}</span>
        <PokemonArtwork src={card.artwork} name={card.name} size={96} priority={priority} className="mx-auto mt-1" />
        <span className="title-large mt-2 truncate">{card.name}</span>
        <span className="mt-1 flex gap-1">
          {card.types.map((t) => (
            <TypeChip key={t} type={t} compact />
          ))}
        </span>
      </Link>
      <button
        type="button"
        onClick={onToggleFavorite}
        aria-pressed={card.isFavorite}
        aria-label={card.favoriteLabel}
        className="absolute top-2 right-2 grid size-10 place-items-center rounded-full text-accent transition hover:bg-on-container/10"
      >
        <Icon name={card.isFavorite ? "favorite" : "favoriteBorder"} />
      </button>
    </div>
  );
}

export function CardGrid({
  cards,
  eager,
  wide = false,
  onToggleFavorite,
  testId,
  hideWhilePending = false,
}: {
  cards: CardState[];
  eager: number;
  wide?: boolean;
  onToggleFavorite: (id: number) => void;
  testId: string;
  hideWhilePending?: boolean;
}) {
  return (
    <div className={wide ? GRID_WIDE : GRID} data-testid={testId} data-pokedex-grid={hideWhilePending ? "" : undefined}>
      {cards.map((card, i) => (
        <PokemonCard key={card.id} card={card} onToggleFavorite={() => onToggleFavorite(card.id)} priority={i < eager} />
      ))}
    </div>
  );
}

export function CardSkeleton() {
  return <div className="h-[196px] animate-pulse rounded-3xl bg-surface-container" />;
}
