"use client";

import { useState } from "react";
import { DETAIL_TABS } from "@/features/detail/constants";

export type DetailTab = (typeof DETAIL_TABS)[number];

export function useDetailTabs() {
  const [tab, setTab] = useState<DetailTab>(DETAIL_TABS[0]);
  return { tabs: DETAIL_TABS, tab, onSelect: setTab };
}
