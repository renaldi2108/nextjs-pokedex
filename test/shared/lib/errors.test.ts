import { describe, expect, it } from "vitest";
import { errorMessage } from "@/shared/lib/errors";

describe("errorMessage", () => {
  it("shows the error's own message, or a general one", () => {
    expect(errorMessage(new Error("Gagal memuat Pokedex (503)"))).toBe("Gagal memuat Pokedex (503)");
    expect(errorMessage(new Error(""))).toBe("Gagal memuat Pokedex");
    expect(errorMessage("boom")).toBe("Gagal memuat Pokedex");
  });
});
