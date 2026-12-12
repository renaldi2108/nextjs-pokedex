"use client";

import { BackButton, FavoriteButton } from "./components/detail-buttons";
import { useDetailController } from "@/features/detail/controllers/detail-controller";

export function PhoneActions({ id, name }: { id: number; name: string }) {
  const controller = useDetailController(id, name);
  return (
    <div className="flex items-center justify-between">
      <BackButton onBack={controller.onBack} />
      <FavoriteButton isFavorite={controller.isFavorite} label={controller.favoriteLabel} onToggle={controller.onToggleFavorite} />
    </div>
  );
}

export function WideFavorite({ id, name }: { id: number; name: string }) {
  const controller = useDetailController(id, name);
  return (
    <FavoriteButton isFavorite={controller.isFavorite} label={controller.favoriteLabel} onToggle={controller.onToggleFavorite} pill />
  );
}
