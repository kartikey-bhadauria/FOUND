import { motion } from "framer-motion";
import { Check } from "lucide-react";

/** Yellow blob burst with a check, used after posting and on reunion. */
export function Burst({ label }: { label?: string }) {
  const dots = Array.from({ length: 10 }, (_, i) => (i / 10) * Math.PI * 2);
  return (
    <div className="pointer-events-none absolute inset-0 z-50 grid place-items-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.25, 1] }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative grid size-40 place-items-center rounded-[48%_52%_44%_56%/55%_45%_55%_45%] bg-cyber"
      >
        <Check className="size-16 text-black" strokeWidth={3} />
        {dots.map((a, i) => (
          <motion.span
            key={i}
            className="absolute size-5 rounded-full bg-cyber"
            initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{ x: Math.cos(a) * 140, y: Math.sin(a) * 140, opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
          />
        ))}
      </motion.div>
      {label && (
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="absolute mt-64 text-xl font-bold text-white">
          {label}
        </motion.p>
      )}
    </div>
  );
}
