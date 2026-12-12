import { Icon } from "@/shared/ui/components/icons";

export function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <button
      type="button"
      aria-label="Kembali"
      onClick={onBack}
      className="grid size-12 place-items-center rounded-full text-on-seed hover:bg-on-seed/15"
      data-testid="detail-back"
    >
      <Icon name="arrowBack" />
    </button>
  );
}

export function FavoriteButton({
  isFavorite,
  label,
  onToggle,
  pill = false,
}: {
  isFavorite: boolean;
  label: string;
  onToggle: () => void;
  pill?: boolean;
}) {
  if (pill) {
    return (
      <button
        type="button"
        aria-pressed={isFavorite}
        aria-label={label}
        onClick={onToggle}
        className={`label-large inline-flex h-11 items-center gap-2 rounded-full px-5 transition-colors ${
          isFavorite ? "bg-seed text-on-seed" : "border border-on-container/30 text-on-container hover:bg-on-container/10"
        }`}
        data-testid="detail-favorite"
      >
        <Icon name={isFavorite ? "favorite" : "favoriteBorder"} size={20} />
        {isFavorite ? "Favorit" : "Tambah ke favorit"}
      </button>
    );
  }
  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      aria-label={label}
      onClick={onToggle}
      className="grid size-12 place-items-center rounded-full text-on-seed hover:bg-on-seed/15"
      data-testid="detail-favorite"
    >
      <Icon name={isFavorite ? "favorite" : "favoriteBorder"} />
    </button>
  );
}
