import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { navigation } from "@test/setup";
import { pikachu, pikachuPage } from "@test/fixtures";
import { detailUiState } from "@/features/detail/lib/detail-ui-state";
import { DetailTabs } from "@/features/detail/ui/components/detail-tabs";
import { EvolutionRow } from "@/features/detail/ui/components/detail-sections";
import { PhoneActions, WideFavorite } from "@/features/detail/ui/detail-actions";
import { DetailScreen } from "@/features/detail/ui/detail-screen";

describe("PhoneActions", () => {
  it("goes back within the site, and to the list when the page was opened directly", async () => {
    render(<PhoneActions id={25} name="Pikachu" />);
    await userEvent.click(screen.getByRole("button", { name: "Kembali" }));
    expect(navigation.router.push).toHaveBeenCalledWith("/");
    sessionStorage.setItem("pokedex:trail", JSON.stringify(["/", "/pokedex/25"]));
    await userEvent.click(screen.getByRole("button", { name: "Kembali" }));
    expect(navigation.router.back).toHaveBeenCalledTimes(1);
  });

  it("toggles the favourite as an icon", async () => {
    render(<PhoneActions id={25} name="Pikachu" />);
    await userEvent.click(screen.getByRole("button", { name: "Tambahkan Pikachu ke favorit" }));
    expect(screen.getByRole("button", { name: "Hapus Pikachu dari favorit" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("WideFavorite", () => {
  it("toggles as a labelled pill", async () => {
    render(<WideFavorite id={25} name="Pikachu" />);
    const button = screen.getByRole("button", { name: "Tambahkan Pikachu ke favorit" });
    expect(button).toHaveTextContent("Tambah ke favorit");
    await userEvent.click(button);
    expect(screen.getByRole("button", { name: "Hapus Pikachu dari favorit" })).toHaveTextContent("Favorit");
  });
});

describe("DetailTabs", () => {
  it("shows one panel at a time", async () => {
    render(<DetailTabs panels={{ About: <p>about</p>, "Base Stats": <p>stats</p>, Evolution: <p>evolution</p> }} />);
    expect(screen.getByRole("tab", { name: "About" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("about");
    await userEvent.click(screen.getByRole("tab", { name: "Evolution" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("evolution");
    expect(screen.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", "tab-Evolution");
  });
});

describe("EvolutionRow", () => {
  it("links to the step and marks the current one", () => {
    const [base, next] = detailUiState(pikachuPage).evolutions;
    render(<EvolutionRow step={base} />);
    render(<EvolutionRow step={next} />);
    const [current, other] = screen.getAllByRole("link");
    expect(current).toHaveAttribute("aria-current", "page");
    expect(current).toHaveTextContent("Bentuk dasar");
    expect(other).toHaveAttribute("href", "/pokedex/26");
    expect(other).not.toHaveAttribute("aria-current");
    expect(other).toHaveTextContent("Pakai item");
    expect(other).toHaveTextContent("#026");
  });
});

describe("DetailScreen", () => {
  it("lays the Pokémon out for a phone and for a wide screen", () => {
    render(<DetailScreen page={pikachuPage} />);
    const [phone, wide] = screen.getAllByTestId("detail-screen");
    expect(within(phone).getByRole("heading", { name: "Pikachu" })).toBeInTheDocument();
    expect(within(phone).getAllByRole("tab")).toHaveLength(3);
    expect(within(phone).getByText("0.4 m")).toBeInTheDocument();
    expect(within(wide).getByRole("heading", { name: "Pikachu" })).toBeInTheDocument();
    expect(within(wide).queryAllByRole("tab")).toHaveLength(0);
    expect(within(wide).getByText("Speed 90")).toBeInTheDocument();
    expect(within(wide).getByText("50% male / 50% female")).toBeInTheDocument();
    expect(within(wide).getByRole("meter", { name: "Speed" })).toHaveAttribute("aria-valuenow", "90");
    expect(within(wide).getByTestId("evolution-26")).toBeInTheDocument();
    expect(within(wide).getByTestId("neighbour-previous")).toHaveAttribute("href", "/pokedex/24");
    expect(within(wide).getByTestId("neighbour-next")).toHaveTextContent("#026 Raichu");
  });

  it("shows each tab's content on the phone", async () => {
    render(<DetailScreen page={pikachuPage} />);
    const phone = screen.getAllByTestId("detail-screen")[0];
    await userEvent.click(within(phone).getByRole("tab", { name: "Base Stats" }));
    expect(within(phone).getByText("Total")).toBeInTheDocument();
    await userEvent.click(within(phone).getByRole("tab", { name: "Evolution" }));
    expect(within(phone).getByTestId("evolution-25")).toHaveAttribute("aria-current", "page");
  });

  it("leaves out neighbours at the ends, says when there is no evolution, and picks the first of tied stats", async () => {
    const lone = {
      pokemon: { ...pikachu, stats: { hp: 48, attack: 48, defense: 48, specialAttack: 48, specialDefense: 48, speed: 48 } },
      evolutions: [],
      previous: null,
      next: null,
    };
    render(<DetailScreen page={lone} />);
    const [phone, wide] = screen.getAllByTestId("detail-screen");
    expect(within(wide).queryByTestId("neighbour-previous")).toBeNull();
    expect(within(wide).queryByTestId("neighbour-next")).toBeNull();
    expect(within(wide).getByText("HP 48")).toBeInTheDocument();
    expect(within(wide).getByText("Pokemon ini tidak berevolusi")).toBeInTheDocument();
    await userEvent.click(within(phone).getByRole("tab", { name: "Evolution" }));
    expect(within(phone).getByText("Pokemon ini tidak berevolusi")).toBeInTheDocument();
  });
});
