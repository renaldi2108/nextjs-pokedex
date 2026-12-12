import type { EvolutionStep } from "@/shared/lib/pokemon";

export function requirementLabel(step: Pick<EvolutionStep, "trigger" | "targetLevel">): string {
  if (step.trigger === "UseItem") return "Pakai item";
  if (step.trigger === "Trade") return "Tukar";
  if (step.targetLevel > 0) return `Level ${step.targetLevel}`;
  return "Bentuk dasar";
}
