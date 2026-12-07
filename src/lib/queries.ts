import { queryOptions, type QueryClient } from "@tanstack/react-query";
import { getItem, getItems, getMatches, getStats } from "./store";
import type { ItemFilters } from "./types";

export const itemsQuery = (f: ItemFilters = {}) => queryOptions({ queryKey: ["items", f], queryFn: () => getItems(f) });
export const itemQuery = (id: string) => queryOptions({ queryKey: ["item", id], queryFn: () => getItem(id) });
export const matchesQuery = (id: string) => queryOptions({ queryKey: ["matches", id], queryFn: () => getMatches(id) });
export const statsQuery = () => queryOptions({ queryKey: ["stats"], queryFn: getStats });
export const invalidateAll = (qc: QueryClient) => qc.invalidateQueries();
