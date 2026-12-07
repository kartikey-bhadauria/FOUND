import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { BadgeCheck, MapPin, Clock, Palette, X } from "lucide-react";
import type { Item } from "@/lib/types";
import { ago } from "@/lib/format";
import { TypeBadge } from "@/components/ui/Badge";
import { pillClass } from "@/components/ui/PillButton";

export function DetailDrawer({ item, onClose }: { item: Item | null; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div className="fixed inset-0 z-50 bg-void/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.aside
            role="dialog" aria-modal="true" aria-label={item.title}
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass absolute inset-y-3 right-3 flex w-[calc(100%-1.5rem)] max-w-md flex-col overflow-y-auto rounded-[32px] bg-charcoal/60"
          >
            <div className="relative p-3">
              <img src={item.photoUrl} alt={item.title} className="aspect-[4/5] w-full rounded-[28px] object-cover" />
              <button onClick={onClose} aria-label="Close" autoFocus className="glass absolute right-6 top-6 grid size-10 place-items-center rounded-full text-white transition-transform hover:scale-105 active:scale-95"><X className="size-5" /></button>
            </div>
            <div className="flex flex-1 flex-col gap-5 p-6 pt-3">
              <div className="flex items-center gap-2"><TypeBadge type={item.type} />{item.reporterTag === "verified-finder" && <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] uppercase tracking-widest"><BadgeCheck className="size-3 text-cyber" />Verified finder</span>}</div>
              <h2 className="text-3xl font-bold tracking-tight">{item.title}</h2>
              <dl className="grid grid-cols-3 gap-2 text-sm">
                {[[MapPin, "Where", item.location], [Clock, "When", ago(item.date)], [Palette, "Color", item.color]].map(([Icon, l, v]) => {
                  const I = Icon as typeof MapPin;
                  return <div key={String(l)} className="rounded-[24px] bg-white/5 p-3"><I className="size-4 text-cyber" /><dt className="mt-2 text-[10px] uppercase tracking-widest text-white/50">{String(l)}</dt><dd className="mt-0.5 font-medium">{String(v)}</dd></div>;
                })}
              </dl>
              <div className="mt-auto flex flex-col gap-2">
                <p className="text-xl font-medium opacity-80">Is this yours?</p>
                <Link to="/item/$id" params={{ id: item.id }} search={{ claim: true }} className={pillClass("cyber", "w-full")}>Yes — start my claim</Link>
                <Link to="/item/$id" params={{ id: item.id }} className={pillClass("ghost", "w-full")}>View full details</Link>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
