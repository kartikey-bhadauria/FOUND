import { MapPin } from "lucide-react";

const POINTS = ["Library", "Dean's Office", "Canteen", "Hostel Warden"];

export function LogoMarquee() {
  const row = [...POINTS, ...POINTS, ...POINTS];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-void py-5" aria-label={`Drop-off points: ${POINTS.join(", ")}`}>
      <div className="flex w-max animate-marquee gap-12 motion-reduce:animate-none" aria-hidden>
        {[0, 1].map((k) => (
          <div key={k} className="flex gap-12">
            <span className="text-[10px] uppercase tracking-widest text-white/40">Drop-off points</span>
            {row.map((p, i) => (
              <span key={i} className="flex items-center gap-2 text-lg font-bold tracking-tight text-white/60">
                <MapPin className="size-4" /> {p}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
