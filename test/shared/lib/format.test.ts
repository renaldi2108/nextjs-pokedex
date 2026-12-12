import { describe, expect, it } from "vitest";
import { artworkUrl, displayId, displayName, flavorText, height, paddedId, weight } from "@/shared/lib/format";

describe("format", () => {
  it("pads ids to three digits and leaves longer ids alone", () => {
    expect(paddedId(1)).toBe("001");
    expect(paddedId(25)).toBe("025");
    expect(paddedId(151)).toBe("151");
    expect(paddedId(1024)).toBe("1024");
  });

  it("prefixes display ids with a hash", () => {
    expect(displayId(25)).toBe("#025");
  });

  it("points artwork at the official image mirrored by PokeAPI", () => {
    expect(artworkUrl(25)).toBe(
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    );
  });

  it("capitalises the first character only", () => {
    expect(displayName("pikachu")).toBe("Pikachu");
    expect(displayName("Pikachu")).toBe("Pikachu");
    expect(displayName("mr-mime")).toBe("Mr-mime");
    expect(displayName("")).toBe("");
  });

  it("renders height and weight with one truncated decimal and a unit", () => {
    expect(height(0.4)).toBe("0.4 m");
    expect(height(0)).toBe("0.0 m");
    expect(weight(30)).toBe("30.0 kg");
    expect(weight(6.9)).toBe("6.9 kg");
    expect(weight(0.69)).toBe("0.6 kg");
    expect(weight(460)).toBe("460.0 kg");
  });

  it("flattens line and page breaks and rewrites the franchise name", () => {
    expect(flavorText("a\nb\fc")).toBe("a b c");
    expect(flavorText("a POKéMON b")).toBe("a pokemon b");
  });

  it("writes a shouted Pokémon name normally, everywhere it appears", () => {
    expect(flavorText("PIKACHU is quick. PIKACHU is yellow.", "pikachu")).toBe("Pikachu is quick. Pikachu is yellow.");
  });

  it("leaves the text alone when the name is blank", () => {
    expect(flavorText("PIKACHU is quick", "  ")).toBe("PIKACHU is quick");
    expect(flavorText("PIKACHU is quick")).toBe("PIKACHU is quick");
  });
});
