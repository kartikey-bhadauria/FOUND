import type { Zone } from "@/lib/types";

const ZONES: { id: Zone; d: string; lx: number; ly: number }[] = [
  { id: "Library", d: "M30 40 C 60 22, 130 25, 150 45 C 165 70, 150 110, 120 118 C 80 125, 40 112, 28 88 C 20 70, 22 52, 30 40 Z", lx: 88, ly: 75 },
  { id: "Canteen", d: "M175 30 C 220 18, 275 30, 285 60 C 292 88, 270 108, 230 110 C 195 112, 170 95, 166 70 C 163 50, 166 38, 175 30 Z", lx: 228, ly: 68 },
  { id: "Labs", d: "M40 145 C 75 135, 125 140, 140 160 C 152 185, 140 215, 105 220 C 68 225, 35 210, 30 185 C 27 165, 30 152, 40 145 Z", lx: 86, ly: 182 },
  { id: "Hostel", d: "M172 138 C 205 128, 250 134, 262 155 C 272 178, 260 205, 230 210 C 198 214, 172 200, 165 178 C 160 160, 163 145, 172 138 Z", lx: 215, ly: 172 },
  { id: "Sports", d: "M280 130 C 305 122, 335 135, 338 165 C 340 200, 318 222, 293 218 C 272 214, 262 192, 265 165 C 266 148, 270 136, 280 130 Z", lx: 302, ly: 172 },
];

export function CampusMap({ value, onChange }: { value: Zone | null; onChange: (z: Zone) => void }) {
  return (
    <svg viewBox="0 0 360 240" className="w-full" role="radiogroup" aria-label="Campus map — pick where">
      <path d="M10 125 C 80 118, 140 132, 200 122 S 320 118, 352 128" stroke="currentColor" strokeOpacity="0.15" strokeWidth="10" strokeLinecap="round" fill="none" strokeDasharray="2 14" />
      {ZONES.map((z) => {
        const on = value === z.id;
        return (
          <g key={z.id} role="radio" aria-checked={on} aria-label={z.id} tabIndex={0} className="cursor-pointer outline-none [&:focus-visible>path]:stroke-cyber"
            onClick={() => onChange(z.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onChange(z.id); } }}>
            <path d={z.d} className={`transition-all duration-300 ${on ? "fill-cyber stroke-cyber" : "fill-white/5 stroke-white/40 hover:fill-white/15"}`} strokeWidth="2" strokeDasharray={on ? "0" : "5 4"} />
            <text x={z.lx} y={z.ly} textAnchor="middle" className={`pointer-events-none text-[11px] font-bold uppercase tracking-widest ${on ? "fill-black" : "fill-white"}`}>{z.id}</text>
          </g>
        );
      })}
    </svg>
  );
}
