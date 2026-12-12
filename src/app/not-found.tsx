import Link from "next/link";
import { Pokeball } from "@/shared/ui/components/pokemon-bits";
import { routes } from "@/shared/navigation/routes";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-8 text-center">
      <Pokeball size={120} className="text-outline-variant" />
      <h1 className="headline-medium">Pokemon tidak ditemukan</h1>
      <p className="text-sm text-on-surface-variant">Pokedex ini berisi 151 Pokemon pertama.</p>
      <Link href={routes.pokedex()} className="label-large h-10 content-center rounded-full bg-primary px-6 text-on-primary">
        Kembali ke Pokedex
      </Link>
    </main>
  );
}
