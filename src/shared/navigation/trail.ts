import { TRAIL_LIMIT } from "@/shared/constants/storage";

export function nextTrail(pages: readonly string[], pathname: string): string[] {
  if (pages.at(-1) === pathname) return [...pages];
  if (pages.at(-2) === pathname) return pages.slice(0, -1);
  return [...pages, pathname].slice(-TRAIL_LIMIT);
}

export function canGoBack(pages: readonly string[]): boolean {
  return pages.length > 1;
}
