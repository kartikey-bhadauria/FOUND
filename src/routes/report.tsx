import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Camera, ImagePlus, X } from "lucide-react";
import { addItem } from "@/lib/store";
import { compressImage, dominantColor, fileToDataUrl } from "@/lib/image";
import { justPosted, toast } from "@/lib/toast";
import { CATEGORIES, type Category, type Zone } from "@/lib/types";
import { PillButton } from "@/components/ui/PillButton";
import { CampusMap } from "@/components/report/CampusMap";
import { Burst } from "@/components/ui/Burst";

export const Route = createFileRoute("/report")({
  validateSearch: (s: Record<string, unknown>): { type?: "lost" | "found" } => (s["type"] === "lost" || s["type"] === "found" ? { type: s["type"] } : {}),
  head: () => ({
    meta: [
      { title: "Report an item — FOUND." },
      { name: "description", content: "Report a lost or found item on campus in three quick steps." },
      { property: "og:title", content: "Report an item — FOUND." },
      { property: "og:description", content: "Three quick steps: photo, details, secret." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Report,
});

const ease = [0.22, 1, 0.36, 1] as const;

function Report() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [step, setStep] = useState(0);
  const [type, setType] = useState<"lost" | "found">(search.type ?? "found");
  const [photo, setPhoto] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [color, setColor] = useState<{ name: string; hex: string } | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("phone");
  const [zone, setZone] = useState<Zone | null>(null);
  const [date, setDate] = useState("");
  const [secret, setSecret] = useState("");
  const [extra, setExtra] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); setDate(d.toISOString().slice(0, 16)); }, []);

  const takeFile = async (f: File | undefined) => {
    if (!f) return;
    setBusy(true);
    try {
      const url = await fileToDataUrl(await compressImage(f));
      setPhoto(url);
      setColor(await dominantColor(url));
    } finally { setBusy(false); }
  };

  const submit = async () => {
    const item = await addItem({
      type, title: title.trim(), category, color: color?.name ?? "Gray", location: zone ?? "Campus",
      date: new Date(date || Date.now()).toISOString(),
      photoUrl: photo ?? `https://picsum.photos/seed/${encodeURIComponent(title)}/600/800`,
      secretHint: secret.trim(), reporterTag: "student",
    });
    justPosted.id = item.id;
    await qc.invalidateQueries();
    setDone(true);
    toast("Posted!");
    setTimeout(() => void navigate({ to: "/" }), 1300);
  };

  const canNext = [!!photo && !busy, title.trim().length > 1 && !!zone, secret.trim().length > 2][step] ?? false;

  return (
    <main className="fixed inset-0 z-30 flex items-end justify-center bg-void/90">
      <button onClick={() => void navigate({ to: "/" })} aria-label="Cancel" className="glass absolute left-6 top-6 grid size-11 place-items-center rounded-full text-white hover:scale-105 active:scale-95"><X className="size-5" /></button>
      <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease }}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[120px] rounded-tl-[40px] bg-charcoal px-6 pb-32 pt-10 md:px-12 md:pb-12">
        {done && <Burst label="It's on the feed" />}
        <div className="flex gap-2" aria-label={`Step ${step + 1} of 3`}>
          {[0, 1, 2].map((i) => <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-cyber" : "bg-graphite"}`} />)}
        </div>
        <div className="mt-6 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-widest text-white/50">Step {step + 1} of 3</span>
          <div className="flex gap-1 rounded-full bg-graphite p-1">
            {(["found", "lost"] as const).map((t) => (
              <button key={t} onClick={() => setType(t)} aria-pressed={type === t} className={`rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest ${type === t ? "bg-cyber text-black" : "text-white/60"}`}>I {t} it</button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: 0.45, ease }} className="mt-6">
            {step === 0 && (
              <div>
                <h1 className="text-4xl font-bold tracking-tight">Snap a photo</h1>
                <p className="mt-2 text-xl font-medium opacity-80">We'll shrink it and pick out its color.</p>
                <label onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
                  onDrop={(e) => { e.preventDefault(); setDrag(false); void takeFile(e.dataTransfer.files[0]); }}
                  className={`mt-6 flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded-[32px] border-2 border-dashed transition-colors ${drag ? "border-cyber bg-cyber/10" : "border-white/20 bg-white/5"}`}>
                  {photo ? <img src={photo} alt="Your upload" className="size-full object-cover" /> : busy ? <span className="h-3 w-24 animate-pulse rounded-full bg-white/20" /> : <>
                    <Camera className="size-10 text-cyber" /><span className="text-sm font-medium">Drop a photo or tap to use your camera</span></>}
                  <input type="file" accept="image/*" capture="environment" className="sr-only" onChange={(e) => void takeFile(e.target.files?.[0])} />
                </label>
                {color && <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-graphite py-1.5 pl-1.5 pr-4 text-sm"><span className="size-6 rounded-full border border-white/20" style={{ background: color.hex }} />Dominant color: <b>{color.name}</b></div>}
              </div>
            )}
            {step === 1 && (
              <div className="flex flex-col gap-6">
                <h1 className="text-4xl font-bold tracking-tight">What & where?</h1>
                <label className="flex flex-col gap-2"><span className="text-[10px] uppercase tracking-widest text-white/60">Short title</span>
                  <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Blue Hydro Flask" className="rounded-full bg-white/10 px-5 py-3.5 text-sm outline-none placeholder:text-white/30 focus:ring-2 focus:ring-cyber" /></label>
                <div><span className="text-[10px] uppercase tracking-widest text-white/60">Category</span>
                  <div className="mt-2 flex flex-wrap gap-2">{CATEGORIES.filter((c) => c.id !== "all").map((c) => (
                    <button key={c.id} aria-pressed={category === c.id} onClick={() => setCategory(c.id as Category)} className={`rounded-full px-4 py-2 text-sm transition-transform duration-300 ease-elastic hover:scale-105 active:scale-95 ${category === c.id ? "bg-cyber text-black" : "bg-graphite"}`}>{c.label}</button>))}</div></div>
                <div><span className="text-[10px] uppercase tracking-widest text-white/60">Where on campus {zone && <b className="text-cyber">· {zone}</b>}</span>
                  <div className="mt-2 rounded-[32px] bg-void/60 p-4"><CampusMap value={zone} onChange={setZone} /></div></div>
                <label className="flex flex-col gap-2"><span className="text-[10px] uppercase tracking-widest text-white/60">When</span>
                  <input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-full bg-white/10 px-5 py-3.5 text-sm outline-none [color-scheme:dark] focus:ring-2 focus:ring-cyber" /></label>
              </div>
            )}
            {step === 2 && (
              <div className="flex flex-col gap-6">
                <h1 className="text-4xl font-bold tracking-tight">The secret detail</h1>
                <p className="-mt-3 text-xl font-medium opacity-80">Kept private. Used to check the real owner.</p>
                <label className="flex flex-col gap-2"><span className="text-[10px] uppercase tracking-widest text-white/60">Something only the owner would know</span>
                  <textarea rows={3} value={secret} onChange={(e) => setSecret(e.target.value)} placeholder="A sticker, a scratch, what's inside…" className="resize-none rounded-[32px] bg-white/10 p-5 text-sm outline-none placeholder:text-white/30 focus:ring-2 focus:ring-cyber" /></label>
                <label className="flex cursor-pointer items-center gap-3 rounded-full bg-graphite p-2 pr-5 text-sm">
                  <span className="grid size-10 place-items-center overflow-hidden rounded-full bg-white/10">{extra ? <img src={extra} alt="" className="size-full object-cover" /> : <ImagePlus className="size-4" />}</span>
                  {extra ? "Second photo added" : "Add a second photo (optional)"}
                  <input type="file" accept="image/*" className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setExtra(await fileToDataUrl(await compressImage(f))); }} />
                </label>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex gap-3">
          {step > 0 && <PillButton variant="ghost" onClick={() => setStep((s) => s - 1)} aria-label="Back"><ArrowLeft className="size-4" /></PillButton>}
          {step < 2 ? <PillButton className="flex-1" disabled={!canNext} onClick={() => setStep((s) => s + 1)}>Continue</PillButton>
            : <PillButton className="flex-1" disabled={!canNext || done} onClick={submit}>Post it</PillButton>}
        </div>
        {step === 0 && !photo && <button onClick={() => setStep(1)} className="mt-4 w-full text-center text-[10px] uppercase tracking-widest text-white/40 hover:text-white">Skip photo</button>}
      </motion.div>
    </main>
  );
}
