"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trailStore } from "@/shared/store/trail-store";

export function useNavigationTrail() {
  const pathname = usePathname();
  useEffect(() => trailStore.visit(pathname), [pathname]);
}
