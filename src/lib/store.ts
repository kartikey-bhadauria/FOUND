/**
 * Supabase data access layer - replaces IndexedDB store
 * Swapping storage backend means rewriting this file only.
 */
import { supabase } from "./supabase";
import { buildSeed } from "./seed";
import type { Item, ItemFilters, Stats } from "./types";

const BASE_REUNITED = 309;
const SEED_DONE_KEY = "found_seed_done";

async function ensureSeed(): Promise<void> {
  // Check if seed was already done in this session
  if (sessionStorage.getItem(SEED_DONE_KEY)) return;

  // Check if table has any data
  const { count } = await supabase.from("items").select("*", { count: "exact", head: true });
  
  if (!count || count === 0) {
    const seedItems = buildSeed(Date.now());
    const { error } = await supabase.from("items").insert(seedItems);
    if (error) console.error("Seed error:", error);
  }
  
  sessionStorage.setItem(SEED_DONE_KEY, "true");
}

function mapRow(row: Record<string, unknown>): Item {
  return {
    id: row.id as string,
    type: row.type as "lost" | "found",
    title: row.title as string,
    category: row.category as Item["category"],
    color: row.color as string,
    location: row.location as string,
    date: row.date as string,
    photoUrl: row.photo_url as string,
    status: row.status as Item["status"],
    secretHint: row.secret_hint as string,
    reporterTag: row.reporter_tag as "verified-finder" | "student",
  };
}

async function all(): Promise<Item[]> {
  await ensureSeed();
  
  const { data, error } = await supabase
    .from("items")
    .select("*")
    .order("date", { ascending: false });
  
  if (error) throw error;
  return (data ?? []).map(mapRow);
}

export async function getItems(filters: ItemFilters = {}): Promise<Item[]> {
  await ensureSeed();
  
  let query = supabase.from("items").select("*").order("date", { ascending: false });
  
  if (!filters.includeClosed) {
    query = query.in("status", ["open", "pending"]);
  }
  if (filters.type) {
    query = query.eq("type", filters.type);
  }
  if (filters.category && filters.category !== "all") {
    query = query.eq("category", filters.category);
  }
  
  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []).map(mapRow);
}

export async function getItem(id: string): Promise<Item | null> {
  await ensureSeed();
  
  const { data, error } = await supabase.from("items").select("*").eq("id", id).single();
  if (error) {
    if (error.code === "PGRST116") return null; // Not found
    throw error;
  }
  return mapRow(data);
}

export async function addItem(input: Omit<Item, "id" | "status">): Promise<Item> {
  await ensureSeed();
  
  const item: Item = { 
    ...input, 
    id: `it-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`, 
    status: "open" 
  };
  
  const { error } = await supabase.from("items").insert({
    ...item,
    photo_url: item.photoUrl,
    secret_hint: item.secretHint,
    reporter_tag: item.reporterTag,
  });
  
  if (error) throw error;
  return item;
}

async function setStatus(id: string, status: Item["status"]): Promise<Item | null> {
  await ensureSeed();
  
  const { data, error } = await supabase
    .from("items")
    .update({ status })
    .eq("id", id)
    .select()
    .single();
  
  if (error) {
    if (error.code === "PGRST116") return null;
    throw error;
  }
  return mapRow(data);
}

export async function claimItem(id: string, proof: { answer: string; photo?: string }): Promise<Item | null> {
  void proof;
  return setStatus(id, "pending");
}

export async function confirmReunion(id: string): Promise<Item | null> {
  return setStatus(id, "reunited");
}

export async function getMatches(itemId: string): Promise<Item[]> {
  await ensureSeed();
  
  const item = await getItem(itemId);
  if (!item) return [];
  
  const { data, error } = await supabase
    .from("items")
    .select("*")
    .neq("id", item.id)
    .neq("type", item.type)
    .eq("category", item.category)
    .limit(6);
  
  if (error) throw error;
  return (data ?? []).map(mapRow);
}

export async function getStats(): Promise<Stats> {
  await ensureSeed();
  
  const items = await all();
  const open = items.filter((i) => i.status === "open");
  return {
    reunited: BASE_REUNITED + items.filter((i) => i.status === "reunited").length,
    open: open.length,
    lost: open.filter((i) => i.type === "lost").length,
    found: open.filter((i) => i.type === "found").length,
  };
}
