import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { SearchX } from "lucide-react";
import { itemsQuery } from "@/lib/queries";
import { justPosted } from "@/lib/toast";
import type { Category, Item } from "@/lib/types";
import { CategoryPills } from "./CategoryPills";
import { ItemCard, SkeletonCard } from "./ItemCard";
import { DetailDrawer } from "@/components/item/DetailDrawer";

export function FeedGrid() {
  const [cat, setCat] = useState<Category | "all">("all");
  const [type, setType] = useState<"all" | Item["type"]>("all");
  const [open, setOpen] = useState<Item | null>(null);
  const { data, isPending } = useQuery(itemsQuery({ category: cat }));
  const items = (data ?? []).filter((i) => type === "all" || i.type === type);

  return (
    <section className="mx-auto max-w-7xl px-6 pb-36 pt-24 md:px-16">
      <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-white/50">Live feed</span>
          <h2 className="mt-2 text-4xl font-bold tracking-tight md:text-6xl">On the lost table</h2>
        </div>
        <div className="flex gap-1 self-start rounded-full bg-graphite p-1" role="radiogroup" aria-label="Type">
          {(["all", "found", "lost"] as const).map((t) => (
            <button key={t} role="radio" aria-checked={type === t} onClick={() => setType(t)} className={`rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-widest transition-colors ${type === t ? "bg-white text-black" : "text-white/60"}`}>{t}</button>
          ))}
        </div>
      </div>
      <CategoryPills value={cat} onChange={setCat} />
      <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
        {isPending && Array.from({ length: 8 }, (_, i) => <SkeletonCard key={i} i={i} />)}
        {items.map((it, i) => <ItemCard key={it.id} item={it} index={i} onOpen={setOpen} fresh={it.id === justPosted.id} />)}
      </div>
      {!isPending && items.length === 0 && (
        <div className="glass mx-auto mt-4 max-w-md rounded-[32px] p-10 text-center">
          <SearchX className="mx-auto size-8 text-cyber" />
          <p className="mt-4 font-semibold">Nothing here right now</p>
          <p className="mt-1 text-sm leading-relaxed text-white/60">No open items in this category. Check back soon or try another one.</p>
        </div>
      )}
      <DetailDrawer item={open} onClose={() => setOpen(null)} />
    </section>
  );
}
