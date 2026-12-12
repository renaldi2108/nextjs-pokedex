"use client";

import type { ReactNode } from "react";
import { useDetailTabs, type DetailTab } from "@/features/detail/hooks/use-detail-tabs";

export function DetailTabs({ panels }: { panels: Record<DetailTab, ReactNode> }) {
  const { tabs, tab, onSelect } = useDetailTabs();
  return (
    <>
      <div role="tablist" className="flex border-b border-outline-variant">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            id={`tab-${t}`}
            aria-selected={tab === t}
            aria-controls={`panel-${t}`}
            onClick={() => onSelect(t)}
            className={`title-small relative h-12 flex-1 transition-colors ${
              tab === t ? "text-primary" : "text-on-surface-variant hover:text-on-background"
            }`}
          >
            {t}
            {tab === t && <span className="absolute inset-x-6 bottom-0 h-[3px] rounded-t-full bg-primary" />}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="pt-4" key={tab}>
        {panels[tab]}
      </div>
    </>
  );
}
