import { TRAIL_KEY } from "@/shared/constants/storage";
import { canGoBack, nextTrail } from "@/shared/navigation/trail";

function readTrail(): string[] {
  try {
    return JSON.parse(sessionStorage.getItem(TRAIL_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

export const trailStore = {
  visit(pathname: string): void {
    sessionStorage.setItem(TRAIL_KEY, JSON.stringify(nextTrail(readTrail(), pathname)));
  },

  canGoBack(): boolean {
    return canGoBack(readTrail());
  },
};
