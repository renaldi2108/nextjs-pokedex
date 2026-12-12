import { afterEach, describe, expect, it, vi } from "vitest";
import { FILTER_PENDING, FILTER_PENDING_SCRIPT } from "@/features/pokedex/constants";

function runScript(search: string) {
  window.history.replaceState(null, "", `/${search}`);
  new Function(FILTER_PENDING_SCRIPT)();
}

describe("filter pending script", () => {
  afterEach(() => vi.useRealTimers());

  it("marks the page when the URL carries a filter", () => {
    for (const search of ["?q=char", "?types=fire", "?a=1&sort=name"]) {
      document.documentElement.removeAttribute(FILTER_PENDING);
      runScript(search);
      expect(document.documentElement.hasAttribute(FILTER_PENDING)).toBe(true);
    }
  });

  it("leaves the page alone without a filter", () => {
    runScript("");
    expect(document.documentElement.hasAttribute(FILTER_PENDING)).toBe(false);
    runScript("?utm_source=x");
    expect(document.documentElement.hasAttribute(FILTER_PENDING)).toBe(false);
  });

  it("removes the mark after three seconds if nothing else did", () => {
    vi.useFakeTimers();
    runScript("?q=a");
    vi.advanceTimersByTime(2999);
    expect(document.documentElement.hasAttribute(FILTER_PENDING)).toBe(true);
    vi.advanceTimersByTime(1);
    expect(document.documentElement.hasAttribute(FILTER_PENDING)).toBe(false);
  });
});
