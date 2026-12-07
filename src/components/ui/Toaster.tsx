import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useToasts } from "@/lib/toast";

export function Toaster() {
  const toasts = useToasts();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-5 z-[100] flex flex-col items-center gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ y: -30, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className="glass flex items-center gap-2 rounded-full bg-void/70 py-2.5 pl-2.5 pr-5 text-sm font-medium text-white"
          >
            <span className="grid size-6 place-items-center rounded-full bg-cyber text-black"><Check className="size-3.5" strokeWidth={3} /></span>
            {t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
