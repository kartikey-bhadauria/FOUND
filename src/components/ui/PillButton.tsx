import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type PillVariant = "cyber" | "black" | "outline" | "glass" | "ghost";

const VARIANTS: Record<PillVariant, string> = {
  cyber: "bg-cyber text-black",
  black: "bg-black text-white",
  outline: "border-2 border-black/20 text-black",
  glass: "glass text-white",
  ghost: "bg-graphite text-white hover:bg-white/15",
};

export function pillClass(variant: PillVariant = "cyber", extra?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-transform duration-300 ease-elastic hover:scale-105 active:scale-95 disabled:pointer-events-none disabled:opacity-40",
    VARIANTS[variant],
    extra,
  );
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: PillVariant };

export const PillButton = forwardRef<HTMLButtonElement, Props>(function PillButton(
  { variant = "cyber", className, type = "button", ...rest },
  ref,
) {
  return <button ref={ref} type={type} className={pillClass(variant, className)} {...rest} />;
});
