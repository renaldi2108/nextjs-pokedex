import Link from "next/link";
import type { ReactNode } from "react";
import type { DetailUiState } from "@/features/detail/lib/detail-ui-state";
import { Pokeball, PokemonArtwork, TypeChip } from "@/shared/ui/components/pokemon-bits";
import { About, Evolution, Facts, Neighbour, Stats } from "./detail-sections";
import { DetailTabs } from "./detail-tabs";

function Types({ state }: { state: DetailUiState }) {
  return state.types.map((t) => <TypeChip key={t} type={t} />);
}

export function PhoneDetail({ state, actions }: { state: DetailUiState; actions: ReactNode }) {
  return (
    <div
      style={{ background: "linear-gradient(var(--seed), var(--container) 55%, var(--background))" }}
      className="flex min-h-dvh flex-col lg:hidden"
      data-testid="detail-screen"
    >
      <header className="relative overflow-hidden">
        <Pokeball size={240} className="spin-slow absolute -top-6 -right-10 text-on-seed opacity-[0.12]" />
        <div className="relative mx-auto max-w-3xl px-5 pt-3 pb-2">
          {actions}
          <h1 className="display-medium truncate text-on-seed">{state.name}</h1>
          <p className="title-medium mt-1 text-on-seed opacity-75">{state.number}</p>
          <div className="flex items-end">
            <div className="flex flex-1 flex-wrap gap-1 pb-4">
              <Types state={state} />
            </div>
            <PokemonArtwork src={state.artwork} name={state.name} size={176} floating priority />
          </div>
        </div>
      </header>
      <section className="flex-1 rounded-t-[32px] bg-background">
        <div className="mx-auto max-w-3xl p-5">
          <DetailTabs
            panels={{
              About: <About description={state.description} rows={state.about} />,
              "Base Stats": <Stats stats={state.stats} max={state.maxStat} total={state.total} />,
              Evolution: <Evolution steps={state.evolutions} />,
            }}
          />
        </div>
      </section>
    </div>
  );
}

export function WideDetail({ state, favorite }: { state: DetailUiState; favorite: ReactNode }) {
  return (
    <main className="mx-auto hidden max-w-7xl px-8 pt-6 pb-12 lg:block" data-testid="detail-screen">
      <div className="mb-5 flex items-center justify-between">
        <nav aria-label="Breadcrumb" className="label-large flex items-center gap-2 text-on-surface-variant">
          <Link href={state.listHref} className="hover:text-on-background">
            Pokedex
          </Link>
          <span aria-hidden="true">›</span>
          <span className="text-on-background" aria-current="page">
            {state.name}
          </span>
        </nav>
        <div className="flex gap-2">
          {state.previous && <Neighbour item={state.previous} direction="previous" />}
          {state.next && <Neighbour item={state.next} direction="next" />}
        </div>
      </div>
      <section className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] overflow-hidden rounded-[40px] bg-container text-on-container">
        <div
          className="relative grid min-h-[440px] place-items-center overflow-hidden"
          style={{ background: "linear-gradient(160deg, var(--seed), var(--container))" }}
        >
          <Pokeball size={420} className="spin-slow absolute text-on-seed opacity-[0.14]" />
          <PokemonArtwork src={state.artwork} name={state.name} size={340} floating priority className="relative" />
        </div>
        <div className="flex flex-col gap-5 p-10">
          <div>
            <p className="title-medium opacity-70">{state.number}</p>
            <h1 className="display-large mt-1">{state.name}</h1>
            <p className="title-medium mt-1 opacity-80">{state.category}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Types state={state} />
          </div>
          <p className="max-w-prose text-base leading-7">{state.description}</p>
          <div>{favorite}</div>
          <Facts facts={state.facts} />
        </div>
      </section>
      <div className="mt-8 grid grid-cols-2 gap-8">
        <section className="rounded-[32px] bg-surface-container p-8">
          <h2 className="headline-small mb-5">Base Stats</h2>
          <Stats stats={state.stats} max={state.maxStat} total={state.total} />
        </section>
        <section className="rounded-[32px] bg-surface-container p-8">
          <h2 className="headline-small mb-5">Evolution</h2>
          <Evolution steps={state.evolutions} />
        </section>
      </div>
    </main>
  );
}
