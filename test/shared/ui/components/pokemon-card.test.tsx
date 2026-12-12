import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { summaries } from "@test/fixtures";
import { GRID, GRID_WIDE } from "@/shared/constants/layout";
import { cardState } from "@/shared/lib/card";
import { CardGrid, CardSkeleton, PokemonCard } from "@/shared/ui/components/pokemon-card";

describe("PokemonCard", () => {
  it("links to the detail page and toggles the favourite", async () => {
    let toggled = 0;
    render(<PokemonCard card={cardState(summaries[2], false)} onToggleFavorite={() => toggled++} priority />);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/pokedex/6");
    expect(screen.getByText("#006")).toBeInTheDocument();
    expect(screen.getByText("Flying")).toBeInTheDocument();
    const heart = screen.getByRole("button", { name: "Tambahkan Charizard ke favorit" });
    expect(heart).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(heart);
    expect(toggled).toBe(1);
  });

  it("says when it is a favourite", () => {
    render(<PokemonCard card={cardState(summaries[0], true)} onToggleFavorite={() => {}} />);
    expect(screen.getByRole("button", { name: "Hapus Bulbasaur dari favorit" })).toHaveAttribute("aria-pressed", "true");
  });

  it("lays cards out in a grid, the first ones loading at once, and hands back which heart was pressed", async () => {
    const toggled: number[] = [];
    const cards = summaries.map((p) => cardState(p, false));
    const { rerender } = render(<CardGrid cards={cards} eager={2} onToggleFavorite={(id) => toggled.push(id)} testId="grid" hideWhilePending />);
    const grid = screen.getByTestId("grid");
    expect(grid).toHaveClass("lg:grid-cols-3");
    expect(grid).toHaveAttribute("data-pokedex-grid");
    const images = screen.getAllByRole("img");
    expect(images[1]).toHaveAttribute("data-priority");
    expect(images[2]).not.toHaveAttribute("data-priority");
    await userEvent.click(screen.getByRole("button", { name: "Tambahkan Pikachu ke favorit" }));
    expect(toggled).toEqual([25]);
    rerender(<CardGrid cards={cards} eager={0} wide onToggleFavorite={() => {}} testId="grid" />);
    expect(screen.getByTestId("grid")).toHaveClass("xl:grid-cols-5");
    expect(screen.getByTestId("grid")).not.toHaveAttribute("data-pokedex-grid");
  });

  it("has a skeleton and grids for two widths", () => {
    const { container } = render(<CardSkeleton />);
    expect(container.firstChild).toHaveClass("animate-pulse");
    expect(GRID).toContain("grid-cols-2");
    expect(GRID_WIDE).toContain("xl:grid-cols-5");
  });
});
