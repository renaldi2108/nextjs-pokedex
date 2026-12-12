import { describe, expect, it } from "vitest";
import { TRAIL_KEY } from "@/shared/constants/storage";
import { trailStore } from "@/shared/store/trail-store";

describe("trailStore", () => {
  it("records visits in sessionStorage and knows when the previous page is in the site", () => {
    expect(trailStore.canGoBack()).toBe(false);
    trailStore.visit("/");
    expect(trailStore.canGoBack()).toBe(false);
    trailStore.visit("/pokedex/25");
    expect(trailStore.canGoBack()).toBe(true);
    expect(JSON.parse(sessionStorage.getItem(TRAIL_KEY)!)).toEqual(["/", "/pokedex/25"]);
  });

  it("treats a broken trail as empty", () => {
    sessionStorage.setItem(TRAIL_KEY, "{broken");
    expect(trailStore.canGoBack()).toBe(false);
    trailStore.visit("/");
    expect(JSON.parse(sessionStorage.getItem(TRAIL_KEY)!)).toEqual(["/"]);
  });
});
