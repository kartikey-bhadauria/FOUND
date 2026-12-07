import { motion } from "framer-motion";
import type { Item } from "@/lib/types";
import { ago } from "@/lib/format";
import { TypeBadge } from "@/components/ui/Badge";

export function ItemCard({ item, index, onOpen, fresh }: { item: Item; index: number; onOpen: (i: Item) => void; fresh?: boolean }) {
  return (
    <motion.div
      className="mb-5 break-inside-avoid"
      initial={fresh ? { y: -220, opacity: 0, scale: 0.8 } : { y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={fresh ? { type: "spring", stiffness: 260, damping: 14 } : { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.06 }}
    >
      <button
        onClick={() => onOpen(item)}
        style={{ animationDelay: `${(index % 7) * -0.9}s` }}
        className={`glass group block w-full animate-float overflow-hidden rounded-[32px] text-left transition-transform duration-500 ease-elastic hover:scale-[1.02] ${fresh ? "ring-2 ring-cyber" : ""}`}
        aria-label={`${item.type} — ${item.title}`}
      >
        <div className="relative">
          <img src={item.photoUrl} alt={item.title} loading="lazy" className="w-full object-cover" style={{ aspectRatio: index % 3 === 0 ? "3/4" : index % 3 === 1 ? "1/1" : "4/5" }} />
          <TypeBadge type={item.type} className="absolute left-4 top-4" />
          {item.status === "pending" && <span className="absolute right-4 top-4 rounded-full bg-black/70 px-2.5 py-1 text-[10px] uppercase tracking-widest text-white">Claim pending</span>}
        </div>
        <div className="p-5">
          <h3 className="font-semibold leading-snug text-white">{item.title}</h3>
          <p className="mt-2 text-[10px] uppercase tracking-widest text-white/50">{item.location} · {ago(item.date)}</p>
        </div>
      </button>
    </motion.div>
  );
}

export function SkeletonCard({ i }: { i: number }) {
  return (
    <div className="glass mb-5 break-inside-avoid overflow-hidden rounded-[32px]">
      <div className="animate-pulse bg-white/10" style={{ aspectRatio: i % 2 ? "1/1" : "3/4" }} />
      <div className="space-y-2 p-5"><div className="h-4 w-3/4 rounded-full bg-white/10" /><div className="h-2.5 w-1/2 rounded-full bg-white/10" /></div>
    </div>
  );
}
