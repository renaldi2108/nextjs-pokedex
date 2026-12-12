import Image from "next/image";
import type { CSSProperties } from "react";
import { typeVars } from "@/shared/lib/palette";
import type { PokemonType } from "@/shared/lib/pokemon";

export function Pokeball({ size, className = "", style }: { size: number; className?: string; style?: CSSProperties }) {
  return <span aria-hidden="true" className={`pokeball ${className}`} style={{ width: size, height: size, ...style }} />;
}

export function PokemonArtwork({
  src,
  name,
  size,
  floating = false,
  priority = false,
  className = "",
}: {
  src: string;
  name: string;
  size: number;
  floating?: boolean;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={name}
      width={size}
      height={size}
      sizes={`${size}px`}
      priority={priority}
      className={`object-contain ${floating ? "floating" : ""} ${className}`}
    />
  );
}

export function TypeChip({ type, compact = false }: { type: PokemonType; compact?: boolean }) {
  return (
    <span
      style={typeVars(type) as CSSProperties}
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-seed text-on-seed ${
        compact ? "label-small px-2 py-1" : "label-medium px-3 py-1"
      }`}
    >
      {!compact && <span className="size-2 rounded-full bg-on-seed opacity-80" />}
      {type}
    </span>
  );
}

export function EmptyState({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex flex-col items-center gap-2 p-8 text-center">
      <p className="headline-small">{title}</p>
      <p className="text-sm text-on-surface-variant">{subtitle}</p>
    </div>
  );
}
