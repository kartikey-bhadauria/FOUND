/**
 * The only data-access module. Every component goes through these functions,
 * so swapping IndexedDB for Supabase later means rewriting this file only.
 */
import { openDB, type IDBPDatabase } from "idb";
import { buildSeed } from "./seed";
import type { Item, ItemFilters, Stats } from "./types";

const DB_NAME = "found-db";
const STORE = "items";
const BASE_REUNITED = 309; // reunions this semester before the app's local history

let dbPromise: Promise<IDBPDatabase> | null = null;

function db(): Promise<IDBPDatabase> {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, 1, {
      upgrade(d) {
        d.createObjectStore(STORE, { keyPath: "id" });
      },
    }).then(async (d) => {
      if ((await d.count(STORE)) === 0) {
        const tx = d.transaction(STORE, "readwrite");
        await Promise.all([...buildSeed(Date.now()).map((it) => tx.store.put(it)), tx.done]);
      }
      return d;
    });
  }
  return dbPromise;
}

async function all(): Promise<Item[]> {
  const items = (await (await db()).getAll(STORE)) as Item[];
  return items.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getItems(filters: ItemFilters = {}): Promise<Item[]> {
  return (await all()).filter((it) => {
    if (!filters.includeClosed && it.status !== "open" && it.status !== "pending") return false;
    if (filters.type && it.type !== filters.type) return false;
    if (filters.category && filters.category !== "all" && it.category !== filters.category) return false;
    return true;
  });
}

export async function getItem(id: string): Promise<Item | null> {
  return ((await (await db()).get(STORE, id)) as Item | undefined) ?? null;
}

export async function addItem(input: Omit<Item, "id" | "status">): Promise<Item> {
  const item: Item = { ...input, id: `it-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`, status: "open" };
  await (await db()).put(STORE, item);
  return item;
}

async function setStatus(id: string, status: Item["status"]): Promise<Item | null> {
  const item = await getItem(id);
  if (!item) return null;
  const next = { ...item, status };
  await (await db()).put(STORE, next);
  return next;
}

/** Records a claim and marks it pending. Verification is simulated in demo mode. */
export async function claimItem(id: string, proof: { answer: string; photo?: string }): Promise<Item | null> {
  void proof;
  return setStatus(id, "pending");
}

/** Demo-mode stand-in for the desk confirming the hand-over. */
export async function confirmReunion(id: string): Promise<Item | null> {
  return setStatus(id, "reunited");
}

export async function getMatches(itemId: string): Promise<Item[]> {
  const item = await getItem(itemId);
  if (!item) return [];
  return (await getItems()).filter((o) => o.id !== item.id && o.type !== item.type && o.category === item.category).slice(0, 6);
}

export async function getStats(): Promise<Stats> {
  const items = await all();
  const open = items.filter((i) => i.status === "open");
  return {
    reunited: BASE_REUNITED + items.filter((i) => i.status === "reunited").length,
    open: open.length,
    lost: open.filter((i) => i.type === "lost").length,
    found: open.filter((i) => i.type === "found").length,
  };
}
