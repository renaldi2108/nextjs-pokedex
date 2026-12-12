import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { summaries } from "@test/fixtures";
import { FavoriteScreen } from "@/features/favorites/ui/favorite-screen";

describe("FavoriteScreen", () => {
  it("explains how to add favourites when there are none", async () => {
    render(<FavoriteScreen pokedex={summaries} />);
    expect(await screen.findByText("Belum ada favorit")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { name: "Favorit" })).toHaveLength(2);
  });

  it("lists the favourites in Pokédex order and drops one when its heart is pressed", async () => {
    localStorage.setItem("pokedex:favorites", "[150,4]");
    render(<FavoriteScreen pokedex={summaries} />);
    const grid = await screen.findByTestId("favorite-grid");
    expect(within(grid).getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual(["/pokedex/4", "/pokedex/150"]);
    await userEvent.click(within(grid).getByRole("button", { name: "Hapus Mewtwo dari favorit" }));
    expect(within(grid).getAllByRole("link")).toHaveLength(1);
    expect(localStorage.getItem("pokedex:favorites")).toBe("[4]");
  });
});
