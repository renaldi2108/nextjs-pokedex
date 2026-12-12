"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { routes } from "@/shared/navigation/routes";
import { siteNavState } from "@/shared/navigation/site-nav";
import { useFavorites } from "@/shared/hooks/use-favorites";

export interface ScreenSearch {
  value: string;
  onChange: (value: string) => void;
}

export function useSiteNavController(search?: ScreenSearch) {
  const pathname = usePathname();
  const router = useRouter();
  const { ids } = useFavorites();
  const [draft, setDraft] = useState("");
  return {
    state: siteNavState(pathname, search ? search.value : draft, ids.length),
    onQueryChange: (value: string) => (search ? search.onChange(value) : setDraft(value)),
    onSubmit: () => {
      if (!search) router.push(routes.pokedex(draft));
    },
  };
}
