import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Sparkles } from "lucide-react";
import { statsQuery } from "@/lib/queries";
import { pillClass } from "@/components/ui/PillButton";

const ease = [0.22, 1, 0.36, 1] as const;
const up = (d: number) => ({ initial: { y: 40, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { duration: 0.9, ease, delay: d } });

export function Hero() {
  const { data } = useQuery(statsQuery());
  return (
    <section className="relative min-h-[85vh] rounded-b-[120px] rounded-bl-[40px] bg-cyber px-6 pb-24 pt-24 text-black md:px-16 md:pt-32">
      <div className="mx-auto flex max-w-7xl flex-col">
        <motion.span {...up(0)} className="text-[10px] font-semibold uppercase tracking-widest">Campus Recovery Network · Est. 2026</motion.span>
        <motion.h1 {...up(0.08)} className="mt-6 text-6xl font-bold leading-[0.85] tracking-tight md:text-8xl lg:text-[11rem]">
          LOST<br />/ FOUND
        </motion.h1>
        <motion.p {...up(0.16)} className="mt-8 max-w-sm text-sm leading-relaxed">Report it in 15 seconds. Get it back in days.</motion.p>
        <motion.div {...up(0.24)} className="mt-8 flex flex-wrap gap-3">
          <Link to="/report" search={{ type: "lost" }} className={pillClass("black")}>I lost something</Link>
          <Link to="/report" search={{ type: "found" }} className={pillClass("outline")}>I found something</Link>
        </motion.div>
      </div>
      <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, ease, delay: 0.4 }} className="absolute -bottom-10 right-6 md:bottom-16 md:right-16">
        <div className="animate-float rounded-[32px] border border-white/40 bg-black/80 p-6 text-white shadow-2xl backdrop-blur-2xl md:w-72">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cyber px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-black"><Sparkles className="size-3" /> This semester</span>
          <p className="mt-4 text-5xl font-bold tracking-tight">{data?.reunited ?? 312}</p>
          <p className="mt-1 text-sm opacity-80">items reunited with their owners</p>
        </div>
      </motion.div>
    </section>
  );
}
