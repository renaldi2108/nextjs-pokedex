import type { PokedexFilter, PokedexSort } from "@/features/pokedex/lib/filter";

export const SORTS = ["Number", "Name", "Strongest"] as const;

export const SORT_LABELS: Record<PokedexSort, string> = { Number: "Nomor", Name: "Nama", Strongest: "Terkuat" };

export const EMPTY_FILTER: PokedexFilter = { query: "", types: [], sort: "Number" };

export const FILTER_PENDING = "data-filter-pending";

export const FILTER_PENDING_SCRIPT =
  `(function(){var d=document.documentElement;` +
  `if(/[?&](q|types|sort)=/.test(location.search)){d.setAttribute("${FILTER_PENDING}","");` +
  `setTimeout(function(){d.removeAttribute("${FILTER_PENDING}")},3000)}})()`;
