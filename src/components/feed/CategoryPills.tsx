import { CATEGORIES, type Category } from "@/lib/types";

export function CategoryPills({ value, onChange }: { value: Category | "all"; onChange: (c: Category | "all") => void }) {
  return (
    <div role="tablist" aria-label="Categories" className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-2">
      {CATEGORIES.map((c) => {
        const on = c.id === value;
        return (
          <button key={c.id} role="tab" aria-selected={on} onClick={() => onChange(c.id)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ease-elastic hover:scale-105 active:scale-95 ${on ? "bg-cyber text-black" : "bg-graphite text-white/80"}`}>
            {c.label}
          </button>
        );
      })}
    </div>
  );
}
