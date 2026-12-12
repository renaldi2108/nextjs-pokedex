import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { navigation } from "@test/setup";
import { summaries } from "@test/fixtures";
import { EMPTY_FILTER, FILTER_PENDING } from "@/features/pokedex/constants";
import { FilterChip } from "@/features/pokedex/ui/components/filter-chip";
import { PokedexScreen } from "@/features/pokedex/ui/pokedex-screen";
import { PokedexFromUrl } from "@/features/pokedex/ui/pokedex-from-url";

const names = () => screen.getAllByTestId(/^pokemon-card-/).map((c) => within(c).getByRole("link").textContent);
const grid = () => screen.getByTestId("pokedex-grid");

describe("PokedexScreen", () => {
  it("shows every Pokémon and searches as you type, keeping the search in the URL", async () => {
    render(<PokedexScreen pokedex={summaries} initial={EMPTY_FILTER} />);
    expect(within(grid()).getAllByRole("link")).toHaveLength(6);
    const [phoneSearch] = screen.getAllByRole("searchbox");
    await userEvent.type(phoneSearch, "char");
    expect(within(grid()).getAllByRole("link")).toHaveLength(2);
    expect(window.location.search).toBe("?q=char");
    await userEvent.clear(phoneSearch);
    expect(window.location.search).toBe("");
  });

  it("starts from the filter it is given", () => {
    render(<PokedexScreen pokedex={summaries} initial={{ ...EMPTY_FILTER, types: ["Fire"], sort: "Strongest" }} />);
    expect(names()[0]).toContain("Charizard");
    expect(screen.getByTestId("result-count")).toHaveTextContent("2 dari 6 Pokémon");
  });

  it("filters by type from the chips and tints the header", async () => {
    render(<PokedexScreen pokedex={summaries} initial={EMPTY_FILTER} />);
    expect(screen.getByTestId("result-count")).toHaveTextContent("6 Pokémon");
    const header = screen.getByTestId("type-filters").closest("header")!;
    expect(header.style.background).toContain("var(--background)");
    await userEvent.click(screen.getByTestId("type-chip-Water"));
    expect(within(grid()).getAllByRole("link")).toHaveLength(1);
    expect(header.style.background).toContain("light-dark(");
    expect(window.location.search).toBe("?types=water");
  });

  it("explains an empty result", async () => {
    render(<PokedexScreen pokedex={summaries} initial={{ ...EMPTY_FILTER, query: "zzz" }} />);
    expect(screen.getByText("Tidak ditemukan")).toBeInTheDocument();
    expect(screen.queryByTestId("pokedex-grid")).toBeNull();
  });

  it("filters from the sidebar at once", async () => {
    render(<PokedexScreen pokedex={summaries} initial={EMPTY_FILTER} />);
    await userEvent.click(screen.getByTestId("type-toggle-Psychic"));
    expect(names()).toEqual([expect.stringContaining("Mewtwo")]);
  });

  it("applies the sheet's filter only on Terapkan", async () => {
    render(<PokedexScreen pokedex={summaries} initial={EMPTY_FILTER} />);
    await userEvent.click(screen.getByTestId("open-filter"));
    const sheet = screen.getByTestId("filter-sheet");
    expect(sheet).toHaveAttribute("open");
    await userEvent.click(within(sheet).getByRole("button", { name: "Fire" }));
    expect(within(grid()).getAllByRole("link")).toHaveLength(6);
    await userEvent.click(within(sheet).getByRole("button", { name: "Terapkan" }));
    expect(sheet).not.toHaveAttribute("open");
    expect(within(grid()).getAllByRole("link")).toHaveLength(2);
  });

  it("keeps favourites from the cards", async () => {
    render(<PokedexScreen pokedex={summaries} initial={EMPTY_FILTER} />);
    await userEvent.click(screen.getByRole("button", { name: "Tambahkan Pikachu ke favorit" }));
    expect(screen.getByRole("button", { name: "Hapus Pikachu dari favorit" })).toBeInTheDocument();
    expect(localStorage.getItem("pokedex:favorites")).toBe("[25]");
  });

  it("drives the top bar's search too", async () => {
    render(<PokedexScreen pokedex={summaries} initial={EMPTY_FILTER} />);
    const top = screen.getAllByRole("searchbox")[1];
    await userEvent.type(top, "squ");
    expect(within(grid()).getAllByRole("link")).toHaveLength(1);
    expect(screen.getAllByRole("searchbox")[0]).toHaveValue("squ");
  });
});

describe("PokedexFromUrl", () => {
  it("applies the URL's filter and lets the grid show", () => {
    document.documentElement.setAttribute(FILTER_PENDING, "");
    navigation.search = "types=fire&sort=strongest";
    render(<PokedexFromUrl pokedex={summaries} />);
    expect(names()[0]).toContain("Charizard");
    expect(within(grid()).getAllByRole("link")).toHaveLength(2);
    expect(document.documentElement.hasAttribute(FILTER_PENDING)).toBe(false);
  });
});

describe("filter sheet", () => {
  const sheet = () => screen.getByTestId("filter-sheet");

  it("works on a draft: sort, types, reset keeps the search, and only Terapkan applies", async () => {
    render(<PokedexScreen pokedex={summaries} initial={{ query: "char", types: ["Water"], sort: "Name" }} />);
    await userEvent.click(screen.getByTestId("open-filter"));
    expect(within(sheet()).getByTestId("sort-Name")).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(within(sheet()).getByTestId("sort-Strongest"));
    await userEvent.click(within(sheet()).getByRole("button", { name: "Fire" }));
    await userEvent.click(within(sheet()).getByRole("button", { name: "Water" }));
    expect(window.location.search).toBe("");
    await userEvent.click(within(sheet()).getByRole("button", { name: "Terapkan" }));
    expect(window.location.search).toBe("?q=char&types=fire&sort=strongest");
    await userEvent.click(screen.getByTestId("open-filter"));
    await userEvent.click(within(sheet()).getByRole("button", { name: "Reset" }));
    await userEvent.click(within(sheet()).getByRole("button", { name: "Terapkan" }));
    expect(window.location.search).toBe("?q=char");
  });

  it("closes on the backdrop without applying, and starts each opening from the current filter", async () => {
    render(<PokedexScreen pokedex={summaries} initial={EMPTY_FILTER} />);
    expect(sheet()).not.toHaveAttribute("open");
    await userEvent.click(screen.getByTestId("open-filter"));
    await userEvent.click(within(sheet()).getByRole("button", { name: "Fire" }));
    await userEvent.click(within(sheet()).getByRole("heading", { name: "Filter" }));
    expect(sheet()).toHaveAttribute("open");
    await userEvent.click(sheet());
    expect(sheet()).not.toHaveAttribute("open");
    expect(within(grid()).getAllByRole("link")).toHaveLength(6);
    await userEvent.click(screen.getByTestId("open-filter"));
    expect(within(sheet()).getByRole("button", { name: "Fire" })).toHaveAttribute("aria-pressed", "false");
  });

  it("closes when the browser closes the dialog (Escape)", async () => {
    render(<PokedexScreen pokedex={summaries} initial={EMPTY_FILTER} />);
    await userEvent.click(screen.getByTestId("open-filter"));
    act(() => {
      sheet().dispatchEvent(new Event("close"));
    });
    await userEvent.click(screen.getByTestId("open-filter"));
    expect(sheet()).toHaveAttribute("open");
  });
});

describe("FilterChip", () => {
  it("styles chips: type colour, primary for sorts, outline when off", () => {
    const { rerender } = render(<FilterChip label="Nama" selected onClick={() => {}} testId="chip" />);
    expect(screen.getByTestId("chip")).toHaveClass("bg-primary-container");
    rerender(<FilterChip label="Fire" selected onClick={() => {}} style={{ color: "red" }} testId="chip" />);
    expect(screen.getByTestId("chip")).toHaveClass("bg-seed");
    rerender(<FilterChip label="Fire" selected={false} onClick={() => {}} testId="chip" />);
    expect(screen.getByTestId("chip")).toHaveClass("border");
  });
});

describe("filter sidebar", () => {
  it("sorts, toggles types with their counts, and resets", async () => {
    render(<PokedexScreen pokedex={summaries} initial={EMPTY_FILTER} />);
    expect(screen.getByTestId("type-toggle-Fire")).toHaveTextContent("2");
    expect(screen.getByTestId("type-toggle-Dark")).toHaveTextContent("0");
    expect(screen.getByRole("button", { name: "Reset filter" })).toBeDisabled();
    await userEvent.click(within(screen.getByTestId("filter-panel")).getByTestId("sort-Name"));
    expect(screen.getByRole("radio", { name: "Nama" })).toHaveAttribute("aria-checked", "true");
    expect(names()[0]).toContain("Bulbasaur");
    await userEvent.click(screen.getByTestId("type-toggle-Fire"));
    expect(screen.getByTestId("type-toggle-Fire")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("1 dipilih")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Reset filter" }));
    expect(window.location.search).toBe("");
    expect(screen.queryByText("1 dipilih")).toBeNull();
  });
});
