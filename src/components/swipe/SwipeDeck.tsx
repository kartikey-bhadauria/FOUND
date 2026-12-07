import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo } from "framer-motion";
import { useNavigate, Link } from "@tanstack/react-router";
import { Heart, X, PartyPopper } from "lucide-react";
import type { Item } from "@/lib/types";
import { ago } from "@/lib/format";
import { colorSwatch } from "@/lib/image";
import { pillClass } from "@/components/ui/PillButton";

function SwipeCard({ item, onSwipe, depth }: { item: Item; onSwipe: (dir: "left" | "right") => void; depth: number }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 240], [-14, 14]);
  const yes = useTransform(x, [40, 140], [0, 1]);
  const no = useTransform(x, [-140, -40], [1, 0]);
  const end = (_: unknown, info: PanInfo) => {
    if (info.offset.x > 120 || info.velocity.x > 600) onSwipe("right");
    else if (info.offset.x < -120 || info.velocity.x < -600) onSwipe("left");
  };
  const top = depth === 0;
  return (
    <motion.div
      className="absolute inset-0"
      style={top ? { x, rotate, zIndex: 10 } : { zIndex: 10 - depth }}
      initial={{ scale: 0.9, y: 30, opacity: 0 }}
      animate={{ scale: 1 - depth * 0.05, y: depth * 18, opacity: depth > 2 ? 0 : 1 }}
      exit={{ x: x.get() >= 0 ? 600 : -600, rotate: x.get() >= 0 ? 20 : -20, opacity: 0, transition: { duration: 0.4 } }}
      drag={top ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      dragTransition={{ bounceStiffness: 500, bounceDamping: 12 }}
      onDragEnd={end}
    >
      <div className="glass relative h-full overflow-hidden rounded-[32px]">
        <div className="absolute inset-0 opacity-30 blur-3xl" style={{ background: colorSwatch(item.color) }} />
        <div className="relative flex h-full flex-col p-3">
          <img src={item.photoUrl} alt={item.title} draggable={false} className="min-h-0 flex-1 rounded-[26px] object-cover" />
          <div className="p-4">
            <span className="inline-flex rounded-full bg-cyber px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black">Found {ago(item.date)} · {item.location}</span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight">{item.title}</h2>
          </div>
        </div>
        {top && <>
          <motion.span style={{ opacity: yes }} className="absolute left-6 top-6 rotate-[-10deg] rounded-full bg-cyber px-4 py-2 text-sm font-bold text-black">THAT'S MINE</motion.span>
          <motion.span style={{ opacity: no }} className="absolute right-6 top-6 rotate-[10deg] rounded-full bg-white px-4 py-2 text-sm font-bold text-black">NOT MINE</motion.span>
        </>}
      </div>
    </motion.div>
  );
}

export function SwipeDeck({ items }: { items: Item[] }) {
  const [idx, setIdx] = useState(0);
  const navigate = useNavigate();
  const rest = items.slice(idx, idx + 5);
  const swipe = (dir: "left" | "right") => {
    const cur = items[idx];
    if (!cur) return;
    setIdx((i) => i + 1);
    if (dir === "right") void navigate({ to: "/item/$id", params: { id: cur.id }, search: { claim: true } });
  };

  if (rest.length === 0) {
    return (
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass mx-auto flex aspect-[3/4] w-full max-w-sm flex-col items-center justify-center gap-4 rounded-[32px] p-8 text-center">
        <PartyPopper className="size-10 text-cyber" />
        <h2 className="text-3xl font-bold tracking-tight">You're all caught up</h2>
        <p className="text-sm leading-relaxed text-white/60">No more found items nearby. We'll keep looking — or report what you lost.</p>
        <div className="flex gap-2"><button onClick={() => setIdx(0)} className={pillClass("ghost")}>Start over</button><Link to="/report" search={{ type: "lost" }} className={pillClass("cyber")}>Report lost</Link></div>
      </motion.div>
    );
  }
  return (
    <div className="mx-auto w-full max-w-sm">
      <p className="mb-4 text-center text-[10px] uppercase tracking-widest text-white/50">{idx + 1} of {items.length} nearby</p>
      <div className="relative aspect-[3/4] w-full">
        <AnimatePresence>
          {rest.map((it, d) => <SwipeCard key={it.id} item={it} depth={d} onSwipe={swipe} />).reverse()}
        </AnimatePresence>
      </div>
      <div className="mt-8 flex justify-center gap-5">
        <button onClick={() => swipe("left")} aria-label="Not mine" className="glass grid size-16 place-items-center rounded-full text-white transition-transform duration-300 ease-elastic hover:scale-105 active:scale-95"><X className="size-7" /></button>
        <button onClick={() => swipe("right")} aria-label="That's mine" className="grid size-16 place-items-center rounded-full bg-cyber text-black transition-transform duration-300 ease-elastic hover:scale-105 active:scale-95"><Heart className="size-7" /></button>
      </div>
    </div>
  );
}
