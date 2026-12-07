import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import { QRCodeSVG } from "qrcode.react";
import { Camera, Copy, Mail, MessageCircle, X } from "lucide-react";
import type { Item } from "@/lib/types";
import { claimItem, confirmReunion } from "@/lib/store";
import { fileToDataUrl, compressImage } from "@/lib/image";
import { toast } from "@/lib/toast";
import { PillButton, pillClass } from "@/components/ui/PillButton";
import { Burst } from "@/components/ui/Burst";

type Phase = "ask" | "qr" | "verifying" | "done";

export function ClaimModal({ item, open, onClose }: { item: Item; open: boolean; onClose: () => void }) {
  const qc = useQueryClient();
  const [phase, setPhase] = useState<Phase>("ask");
  const [answer, setAnswer] = useState("");
  const [proof, setProof] = useState<string | null>(null);
  const msg = encodeURIComponent(`Hi! I think the "${item.title}" posted on FOUND. (ref ${item.id}) is mine. When can I pick it up?`);

  const submit = async () => {
    await claimItem(item.id, proof ? { answer, photo: proof } : { answer });
    await qc.invalidateQueries();
    toast("Claimed!");
    setPhase("qr");
  };
  const verify = async () => {
    setPhase("verifying");
    await new Promise((r) => setTimeout(r, 3000));
    await confirmReunion(item.id);
    await qc.invalidateQueries();
    setPhase("done");
  };
  const close = () => { onClose(); setTimeout(() => setPhase("ask"), 300); };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60] flex items-end justify-center bg-void/80 p-3 md:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} onKeyDown={(e) => e.key === "Escape" && close()}>
          <motion.div role="dialog" aria-modal="true" aria-label="Claim this item" onClick={(e) => e.stopPropagation()}
            initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass relative w-full max-w-md overflow-hidden rounded-[32px] bg-charcoal/80 p-7">
            <button onClick={close} aria-label="Close" className="absolute right-5 top-5 grid size-10 place-items-center rounded-full bg-white/10 hover:scale-105 active:scale-95"><X className="size-5" /></button>
            {phase === "ask" && (
              <div className="flex flex-col gap-5">
                <span className="text-[10px] uppercase tracking-widest text-white/50">Step 1 of 2 · Prove it</span>
                <h2 className="pr-10 text-3xl font-bold tracking-tight">Tell us something only the owner would know</h2>
                <label className="flex flex-col gap-2">
                  <span className="text-[10px] uppercase tracking-widest text-white/60">Your answer</span>
                  <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} rows={3} placeholder="e.g. the sticker on the back, the wallpaper…" className="resize-none rounded-[24px] bg-white/10 p-4 text-sm text-white outline-none placeholder:text-white/30 focus:ring-2 focus:ring-cyber" />
                </label>
                <label className={pillClass("ghost", "cursor-pointer")}>
                  <Camera className="size-4" /> {proof ? "Proof photo added" : "Add proof photo (optional)"}
                  <input type="file" accept="image/*" className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setProof(await fileToDataUrl(await compressImage(f))); }} />
                </label>
                <PillButton disabled={answer.trim().length < 3} onClick={submit}>Submit claim</PillButton>
              </div>
            )}
            {(phase === "qr" || phase === "verifying") && (
              <div className="flex flex-col items-center gap-5 text-center">
                <span className="text-[10px] uppercase tracking-widest text-white/50">Step 2 of 2 · Pick up</span>
                <div className="rounded-[32px] bg-white p-5"><QRCodeSVG value={`found://item/${item.id}`} size={180} /></div>
                <p className="text-xl font-medium opacity-80">Show this at the drop-off desk.</p>
                <div className="flex w-full flex-wrap justify-center gap-2">
                  <PillButton variant="ghost" onClick={() => { void navigator.clipboard?.writeText(item.id); toast("Copied QR"); }}><Copy className="size-4" />Copy code</PillButton>
                  <a href={`https://wa.me/?text=${msg}`} target="_blank" rel="noreferrer" className={pillClass("ghost")}><MessageCircle className="size-4" />WhatsApp</a>
                  <a href={`mailto:lostandfound@campus.edu?subject=${encodeURIComponent("Claim: " + item.title)}&body=${msg}`} className={pillClass("ghost")}><Mail className="size-4" />Email</a>
                </div>
                <PillButton className="w-full" onClick={verify} disabled={phase === "verifying"}>
                  {phase === "verifying" ? <><span className="size-4 animate-pulse rounded-full bg-black" />Desk is verifying…</> : "I'm at the desk — verify me"}
                </PillButton>
              </div>
            )}
            {phase === "done" && (
              <div className="relative flex h-80 flex-col items-center justify-end gap-4 text-center">
                <Burst />
                <p className="relative z-[60] text-2xl font-bold">Reunited!</p>
                <PillButton className="relative z-[60]" onClick={close}>Done</PillButton>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
