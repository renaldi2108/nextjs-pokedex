import type { CSSProperties } from "react";

export function FilterChip({
  label,
  selected,
  onClick,
  style,
  testId,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
  style?: CSSProperties;
  testId?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      style={style}
      data-testid={testId}
      className={`label-large h-8 shrink-0 rounded-2xl px-4 transition-colors ${
        selected
          ? style
            ? "bg-seed text-on-seed"
            : "bg-primary-container text-on-primary-container"
          : "border border-outline-variant text-on-surface-variant hover:bg-surface-container"
      }`}
    >
      {label}
    </button>
  );
}
