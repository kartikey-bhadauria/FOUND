import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function GlassCard({ className, float = false, ...rest }: HTMLAttributes<HTMLDivElement> & { float?: boolean }) {
  return <div className={cn("glass rounded-[32px]", float && "animate-float", className)} {...rest} />;
}
