import Link from "next/link";
import type { CSSProperties } from "react";
import type { EvolutionItem, InfoRow, NeighbourItem, StatRow } from "@/features/detail/lib/detail-ui-state";
import { typeVars } from "@/shared/lib/palette";
import { Icon } from "@/shared/ui/components/icons";
import { PokemonArtwork } from "@/shared/ui/components/pokemon-bits";

function Row({ label, value }: InfoRow) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="label-large flex-1 text-on-surface-variant">{label}</span>
      <span className="title-small text-right">{value}</span>
    </div>
  );
}

export function About({ description, rows }: { description: string; rows: InfoRow[] }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="mb-2 text-base leading-6">{description}</p>
      {rows.map((row) => (
        <Row key={row.label} {...row} />
      ))}
    </div>
  );
}

export function Facts({ facts }: { facts: InfoRow[] }) {
  return (
    <dl className="mt-auto grid grid-cols-3 gap-3">
      {facts.map(({ label, value }) => (
        <div key={label} className="rounded-2xl bg-background/55 px-4 py-3">
          <dt className="label-medium opacity-70">{label}</dt>
          <dd className="title-small mt-0.5">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Stats({ stats, max, total }: { stats: StatRow[]; max: number; total: string }) {
  return (
    <div className="flex flex-col gap-3">
      {stats.map(({ key, label, value, percent }) => (
        <div key={key} className="flex items-center">
          <span className="label-medium w-[72px] text-on-surface-variant">{label}</span>
          <span className="title-small w-10">{value}</span>
          <span
            role="meter"
            aria-label={label}
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={max}
            className="h-2.5 flex-1 overflow-hidden rounded-full bg-surface-container-highest"
          >
            <span className="stat-fill block h-full rounded-full bg-seed" style={{ width: `${percent}%` }} />
          </span>
        </div>
      ))}
      <div className="mt-2">
        <Row label="Total" value={total} />
      </div>
    </div>
  );
}

export function EvolutionRow({ step }: { step: EvolutionItem }) {
  return (
    <Link
      href={step.href}
      aria-current={step.isCurrent ? "page" : undefined}
      style={typeVars(step.tint) as CSSProperties}
      className={`flex items-center gap-3 rounded-3xl p-3 transition-colors ${
        step.isCurrent ? "bg-container" : "bg-surface-container hover:bg-surface-container-high"
      }`}
      data-testid={`evolution-${step.id}`}
    >
      <PokemonArtwork src={step.artwork} name={step.name} size={64} className="rounded-[28px]" />
      <span className="flex flex-1 flex-col">
        <span className="title-medium">{step.name}</span>
        <span className="text-xs text-on-surface-variant">{step.requirement}</span>
      </span>
      <span className="label-medium text-on-surface-variant">{step.number}</span>
    </Link>
  );
}

export function Evolution({ steps }: { steps: EvolutionItem[] }) {
  if (steps.length === 0) {
    return <p className="title-medium py-2 text-on-surface-variant">Pokemon ini tidak berevolusi</p>;
  }
  return (
    <div className="flex flex-col gap-3">
      {steps.map((step) => (
        <EvolutionRow key={step.id} step={step} />
      ))}
    </div>
  );
}

export function Neighbour({ item, direction }: { item: NeighbourItem; direction: "previous" | "next" }) {
  const previous = direction === "previous";
  return (
    <Link
      href={item.href}
      rel={previous ? "prev" : "next"}
      className={`label-large flex h-10 items-center gap-2 rounded-full bg-surface-container px-4 text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-background ${
        previous ? "" : "flex-row-reverse"
      }`}
      data-testid={`neighbour-${direction}`}
    >
      <Icon name="arrowBack" size={18} className={previous ? "" : "rotate-180"} />
      <span>{item.label}</span>
    </Link>
  );
}
