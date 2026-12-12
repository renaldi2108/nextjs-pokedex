import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { navigation } from "@test/setup";
import { FAVORITES_KEY } from "@/shared/constants/storage";
import { SiteNav } from "@/shared/ui/site-nav";

describe("SiteNav", () => {
  it("drives the list's search when given one", async () => {
    const typed: string[] = [];
    render(<SiteNav search={{ value: "", onChange: (v) => typed.push(v) }} />);
    await userEvent.type(screen.getByRole("searchbox"), "pi");
    expect(typed).toEqual(["p", "i"]);
    await userEvent.type(screen.getByRole("searchbox"), "{enter}");
    expect(navigation.router.push).not.toHaveBeenCalled();
  });

  it("opens the list with the search from other pages", async () => {
    navigation.pathname = "/pokedex/1";
    render(<SiteNav />);
    await userEvent.type(screen.getByRole("searchbox"), " mr mime {enter}");
    expect(navigation.router.push).toHaveBeenCalledWith("/?q=mr%20mime");
    await userEvent.clear(screen.getByRole("searchbox"));
    await userEvent.type(screen.getByRole("searchbox"), "{enter}");
    expect(navigation.router.push).toHaveBeenLastCalledWith("/");
  });

  it("marks the current page and counts favourites", () => {
    navigation.pathname = "/favorites";
    localStorage.setItem(FAVORITES_KEY, "[1,4,7]");
    render(<SiteNav />);
    const favorites = screen.getByRole("link", { name: /Favorit/ });
    expect(favorites).toHaveTextContent("3");
    expect(favorites).toHaveClass("bg-primary-container");
    expect(screen.getByRole("link", { name: "Pokedex" })).not.toHaveClass("bg-primary-container");
  });

  it("shows no count without favourites", () => {
    render(<SiteNav />);
    expect(screen.getByRole("link", { name: "Favorit" })).toHaveTextContent(/^Favorit$/);
    expect(screen.getByRole("link", { name: "Pokedex" })).toHaveClass("bg-primary-container");
  });
});
