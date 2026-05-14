"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "money" | "gold" | "ghost";
type Size = "sm" | "md" | "lg" | "xl";

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-5 py-3 text-base sm:px-6 sm:py-3.5",
  xl: "min-h-[3rem] w-full max-w-full justify-center whitespace-normal px-4 py-3.5 text-center text-base leading-tight sm:w-auto sm:max-w-none sm:min-h-0 sm:px-8 sm:py-4 sm:text-lg sm:whitespace-nowrap",
};

const variantClasses: Record<Variant, string> = {
  money: "btn-money",
  gold:  "btn-gold",
  ghost: "text-white/80 hover:text-white hover:bg-white/5 rounded-full",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

/**
 * Button — composant CTA réutilisable.
 * • Variante "money" = bouton vert néon premium (CTA principal).
 * • Variante "gold"  = accent secondaire.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "money", size = "lg", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(variantClasses[variant], sizeClasses[size], className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

/**
 * ButtonLink — version <a> du bouton (pour le lien Gumroad qui utilise data-gumroad-overlay).
 */
export const ButtonLink = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    variant?: Variant;
    size?: Size;
  }
>(({ className, variant = "money", size = "lg", ...props }, ref) => {
  return (
    <a
      ref={ref}
      className={cn(variantClasses[variant], sizeClasses[size], className)}
      {...props}
    />
  );
});
ButtonLink.displayName = "ButtonLink";
