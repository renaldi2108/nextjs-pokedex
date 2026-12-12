"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { FILTER_PENDING } from "@/features/pokedex/constants";
import { filterFromParams, type PokedexFilter } from "@/features/pokedex/lib/filter";

export function useUrlFilter(): PokedexFilter {
  const params = useSearchParams();
  useEffect(() => document.documentElement.removeAttribute(FILTER_PENDING), []);
  return filterFromParams(params);
}
