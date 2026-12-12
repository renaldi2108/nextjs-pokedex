"use client";

import { SiteNavBar } from "./components/site-nav-bar";
import { useSiteNavController, type ScreenSearch } from "@/shared/controllers/site-nav-controller";

export function SiteNav({ search }: { search?: ScreenSearch }) {
  const { state, onQueryChange, onSubmit } = useSiteNavController(search);
  return <SiteNavBar state={state} onQueryChange={onQueryChange} onSubmit={onSubmit} />;
}
