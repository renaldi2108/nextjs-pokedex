import { act, renderHook } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { FAVORITES_KEY } from "@/shared/constants/storage";
import { useFavorites } from "@/shared/hooks/use-favorites";

describe("useFavorites", () => {
  it("starts empty, toggles and keeps the choice in localStorage", () => {
    const { result } = renderHook(() => useFavorites());
    expect(result.current.ids).toEqual([]);
    act(() => result.current.toggle(25));
    expect(result.current.ids).toEqual([25]);
    expect(localStorage.getItem(FAVORITES_KEY)).toBe("[25]");
    act(() => result.current.toggle(25));
    expect(result.current.ids).toEqual([]);
  });

  it("renders no favourites on the server, where there is no localStorage", () => {
    function Count() {
      return <span>{useFavorites().ids.length}</span>;
    }
    localStorage.setItem(FAVORITES_KEY, "[1,2]");
    expect(renderToString(<Count />)).toBe("<span>0</span>");
  });

  it("shares one list between components and follows other tabs", () => {
    const a = renderHook(() => useFavorites());
    const b = renderHook(() => useFavorites());
    act(() => a.result.current.toggle(1));
    expect(b.result.current.ids).toEqual([1]);
    act(() => {
      localStorage.setItem(FAVORITES_KEY, "[1,7]");
      window.dispatchEvent(new StorageEvent("storage", { key: FAVORITES_KEY }));
    });
    expect(a.result.current.ids).toEqual([1, 7]);
    act(() => {
      localStorage.setItem(FAVORITES_KEY, "[9]");
      window.dispatchEvent(new StorageEvent("storage", { key: "something-else" }));
    });
    expect(a.result.current.ids).toEqual([1, 7]);
    a.unmount();
    b.unmount();
  });
});

