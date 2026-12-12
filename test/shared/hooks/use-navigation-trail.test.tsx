import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { navigation } from "@test/setup";
import { trailStore } from "@/shared/store/trail-store";
import { NavigationTracker } from "@/shared/ui/navigation-tracker";

describe("navigation trail", () => {
  it("knows whether the previous page is part of the site", () => {
    expect(trailStore.canGoBack()).toBe(false);
    const { rerender } = render(<NavigationTracker />);
    expect(trailStore.canGoBack()).toBe(false);
    navigation.pathname = "/pokedex/25";
    rerender(<NavigationTracker />);
    expect(trailStore.canGoBack()).toBe(true);
    rerender(<NavigationTracker />);
    expect(JSON.parse(sessionStorage.getItem("pokedex:trail")!)).toEqual(["/", "/pokedex/25"]);
    navigation.pathname = "/";
    rerender(<NavigationTracker />);
    expect(trailStore.canGoBack()).toBe(false);
  });

  it("does not count a reload of the same page as a visit", () => {
    sessionStorage.setItem("pokedex:trail", JSON.stringify(["/pokedex/1", "/"]));
    render(<NavigationTracker />);
    expect(JSON.parse(sessionStorage.getItem("pokedex:trail")!)).toEqual(["/pokedex/1", "/"]);
  });

  it("starts over when the stored trail is broken, and keeps it short", () => {
    sessionStorage.setItem("pokedex:trail", "{broken");
    expect(trailStore.canGoBack()).toBe(false);
    sessionStorage.setItem("pokedex:trail", JSON.stringify(Array.from({ length: 60 }, (_, i) => `/p${i}`)));
    render(<NavigationTracker />);
    const trail = JSON.parse(sessionStorage.getItem("pokedex:trail")!);
    expect(trail).toHaveLength(50);
    expect(trail.at(-1)).toBe("/");
  });
});

