import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

const typeBadgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest",
  {
    variants: {
      type: {
        lost: "bg-red-500/20 text-red-400 border border-red-500/30",
        found: "bg-cyber/20 text-cyber border border-cyber/30",
      },
    },
    defaultVariants: {
      type: "lost",
    },
  },
);

interface TypeBadgeProps {
  type: "lost" | "found";
  className?: string;
}

function TypeBadge({ type, className }: TypeBadgeProps) {
  return <span className={cn(typeBadgeVariants({ type }), className)}>{type.toUpperCase()}</span>;
}

export { Badge, badgeVariants, TypeBadge, typeBadgeVariants };
