import { describe, expect, it } from "vitest";
import { detailId, isCurrent, routes } from "@/shared/navigation/routes";
import { POKEDEX_SIZE } from "@/shared/constants/pokedex";

describe("routes", () => {
  it("builds every address of the site", () => {
    expect(routes.pokedex()).toBe("/");
    expect(routes.detail(25)).toBe("/pokedex/25");
    expect(routes.favorites()).toBe("/favorites");
  });

  it("opens the list with a trimmed, encoded search, or plain when the search is blank", () => {
    expect(routes.pokedex(" mr mime ")).toBe("/?q=mr%20mime");
    expect(routes.pokedex("   ")).toBe("/");
  });

  it("accepts the numbers of the 151 in a detail URL, padded or not", () => {
    expect(POKEDEX_SIZE).toBe(151);
    expect(detailId("1")).toBe(1);
    expect(detailId("151")).toBe(151);
    expect(detailId("025")).toBe(25);
  });

  it("refuses any other detail URL", () => {
    for (const raw of ["0", "152", "999", "abc", "1.5", "-1", " 25", "", "1e2"]) {
      expect(detailId(raw)).toBeNull();
    }
  });

  it("knows the current page by its path, ignoring the query", () => {
    expect(isCurrent("/", routes.pokedex("pika"))).toBe(true);
    expect(isCurrent("/favorites", routes.favorites())).toBe(true);
    expect(isCurrent("/favorites", routes.pokedex())).toBe(false);
  });
});
