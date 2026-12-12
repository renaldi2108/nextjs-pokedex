"use client";

import { errorMessage } from "@/shared/lib/errors";
import { Pokeball } from "@/shared/ui/components/pokemon-bits";

export default function ErrorScreen({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 p-8 text-center">
      <Pokeball size={160} className="text-primary" />
      <h1 className="display-large">Pokedex</h1>
      <p className="text-sm text-error">{errorMessage(error)}</p>
      <button
        type="button"
        onClick={() => retry()}
        className="label-large h-10 rounded-full bg-primary px-6 text-on-primary"
      >
        Coba lagi
      </button>
    </main>
  );
}
