import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { DetailScreen } from "@/features/detail/ui/detail-screen";
import { displayId } from "@/shared/lib/format";
import { getPokemonPage } from "@/server/pokedex";
import { POKEDEX_SIZE } from "@/shared/constants/pokedex";
import { detailId, routes } from "@/shared/navigation/routes";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return Array.from({ length: POKEDEX_SIZE }, (_, i) => ({ id: String(i + 1) }));
}

export async function generateMetadata({ params }: PageProps<"/pokedex/[id]">): Promise<Metadata> {
  const id = detailId((await params).id);
  const page = id === null ? null : await getPokemonPage(id);
  if (!page) return { title: "Tidak ditemukan" };
  return { title: `${page.pokemon.name} ${displayId(page.pokemon.id)}`, description: page.pokemon.description };
}

export default async function Page({ params }: PageProps<"/pokedex/[id]">) {
  const raw = (await params).id;
  const id = detailId(raw);
  if (id === null) notFound();
  if (raw !== String(id)) permanentRedirect(routes.detail(id));
  const page = await getPokemonPage(id);
  if (!page) notFound();
  return <DetailScreen page={page} />;
}
