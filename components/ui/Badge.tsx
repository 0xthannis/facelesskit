import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Badge — étiquette discrète, utilisée pour les "kickers" (mots clés au-dessus
 * des titres de section : "Nouveau", "2026", "Conversion x12").
 */
export function Badge({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-left text-[11px] font-medium leading-snug text-white/80 backdrop-blur sm:px-3 sm:text-xs",
        className,
      )}
      {...props}
    >
      <span className="relative grid h-1.5 w-1.5 place-items-center">
        <span className="absolute inset-0 rounded-full bg-money-500 animate-pulse-ring" />
        <span className="h-1.5 w-1.5 rounded-full bg-money-400" />
      </span>
      {children}
    </div>
  );
}
