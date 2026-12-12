import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EmptyState, Pokeball, PokemonArtwork, TypeChip } from "@/shared/ui/components/pokemon-bits";

describe("pokemon bits", () => {
  it("draws a tinted pokeball and the official artwork", () => {
    const { container } = render(<Pokeball size={40} className="spin" style={{ opacity: 0.5 }} />);
    expect(container.firstChild).toHaveStyle({ width: "40px", height: "40px", opacity: "0.5" });
    render(<PokemonArtwork src="https://example.com/25.png" name="Pikachu" size={96} floating priority />);
    const img = screen.getByRole("img", { name: "Pikachu" });
    expect(img).toHaveAttribute("src", "https://example.com/25.png");
    expect(img).toHaveClass("floating");
    expect(img).toHaveAttribute("data-priority");
    render(<PokemonArtwork src="https://example.com/1.png" name="Bulbasaur" size={64} />);
    expect(screen.getByRole("img", { name: "Bulbasaur" })).not.toHaveClass("floating");
  });

  it("shows a type in its colour, with a dot unless compact", () => {
    const { container } = render(<TypeChip type="Fire" />);
    expect(screen.getByText("Fire")).toBeInTheDocument();
    expect(container.querySelectorAll("span span")).toHaveLength(1);
    const compact = render(<TypeChip type="Water" compact />);
    expect(compact.container.querySelectorAll("span span")).toHaveLength(0);
    expect(compact.container.firstChild).toHaveStyle({ "--seed": "#429BED" });
  });

  it("explains an empty result", () => {
    render(<EmptyState title="Kosong" subtitle="Tidak ada apa-apa" />);
    expect(screen.getByText("Kosong")).toBeInTheDocument();
    expect(screen.getByText("Tidak ada apa-apa")).toBeInTheDocument();
  });
});
