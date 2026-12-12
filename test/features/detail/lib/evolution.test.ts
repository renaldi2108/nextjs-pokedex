import { describe, expect, it } from "vitest";
import { requirementLabel } from "@/features/detail/lib/evolution";

describe("evolution requirement", () => {
  it("names items and trades whatever the level", () => {
    expect(requirementLabel({ trigger: "UseItem", targetLevel: 20 })).toBe("Pakai item");
    expect(requirementLabel({ trigger: "Trade", targetLevel: -1 })).toBe("Tukar");
  });

  it("names the level of a levelled evolution, and the base form otherwise", () => {
    expect(requirementLabel({ trigger: "LevelUp", targetLevel: 16 })).toBe("Level 16");
    expect(requirementLabel({ trigger: "LevelUp", targetLevel: -1 })).toBe("Bentuk dasar");
    expect(requirementLabel({ trigger: "LevelUp", targetLevel: 0 })).toBe("Bentuk dasar");
  });
});
