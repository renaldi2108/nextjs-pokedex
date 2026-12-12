import Link from "next/link";
import { Icon } from "@/shared/ui/components/icons";

export function FavoriteHeader({ backHref }: { backHref: string }) {
  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center px-2 pt-2 sm:px-3 lg:hidden">
        <Link href={backHref} aria-label="Kembali" className="grid size-12 place-items-center rounded-full hover:bg-on-background/10">
          <Icon name="arrowBack" />
        </Link>
        <h1 className="display-small pl-2">Favorit</h1>
      </header>
      <div className="mx-auto hidden max-w-7xl px-8 pt-10 pb-6 lg:block">
        <h1 className="display-large">Favorit</h1>
        <p className="mt-2 min-h-6 text-on-surface-variant">Pokémon yang Anda tandai, tersimpan di browser ini.</p>
      </div>
    </>
  );
}
