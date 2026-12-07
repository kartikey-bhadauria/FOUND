import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { CornerDownLeft, Search } from "lucide-react";
import { itemsQuery } from "@/lib/queries";
import { createSearch } from "@/lib/search";
import { TypeBadge } from "./Badge";

const EVT = "found:palette";
export const openPalette = () => window.dispatchEvent(new Event(EVT));

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { data = [] } = useQuery({ ...itemsQuery({ includeClosed: true }), enabled: open });
  const fuse = useMemo(() => createSearch(data), [data]);
  const results = useMemo(() => (q.trim() ? fuse.search(q).map((r) => r.item) : data).slice(0, 8), [q, fuse, data]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
    };
    const ev = () => setOpen(true);
    window.addEventListener("keydown", key);
    window.addEventListener(EVT, ev);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener(EVT, ev); };
  }, []);
  useEffect(() => { if (open) { setQ(""); setActive(0); setTimeout(() => inputRef.current?.focus(), 30); } }, [open]);
  useEffect(() => setActive(0), [q]);

  const go = (id: string) => { setOpen(false); void navigate({ to: "/item/$id", params: { id } }); };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] flex items-start justify-center bg-void/70 px-4 pt-[14vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div
            role="dialog" aria-modal="true" aria-label="Search items"
            initial={{ y: 24, scale: 0.96, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass w-full max-w-xl overflow-hidden rounded-[32px] bg-charcoal/70"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
              if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
              if (e.key === "Enter") { const r = results[active]; if (r) go(r.id); }
            }}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">
              <Search className="size-5 text-white/50" />
              <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search phones, keys, Library 3F…" aria-label="Search" className="w-full bg-transparent text-lg text-white outline-none placeholder:text-white/30" />
              <kbd className="rounded-full bg-graphite px-2.5 py-1 text-[10px] uppercase tracking-widest text-white/60">esc</kbd>
            </div>
            <ul role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-4 py-10 text-center text-sm text-white/50">Nothing matches “{q}”. Try a place or a color.</li>}
              {results.map((r, i) => (
                <li key={r.id} role="option" aria-selected={i === active}>
                  <button onMouseEnter={() => setActive(i)} onClick={() => go(r.id)} className={`flex w-full items-center gap-4 rounded-full px-3 py-2.5 text-left transition-colors ${i === active ? "bg-white/15" : ""}`}>
                    <img src={r.photoUrl} alt="" className="size-10 rounded-full object-cover" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-white">{r.title}</span>
                      <span className="text-[10px] uppercase tracking-widest text-white/50">{r.location} · {r.status}</span>
                    </span>
                    <TypeBadge type={r.type} />
                    {i === active && <CornerDownLeft className="size-4 text-white/50" />}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
