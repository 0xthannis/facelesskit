import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge des classes Tailwind avec déduplication intelligente. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Lien Gumroad — REMPLACER par le lien réel du produit. */
// GUMROAD_LINK
export const GUMROAD_PRODUCT_URL =
  "https://facelesskitfr.gumroad.com/l/muadhr";

/** Prix affiché (one-time). */
export const PRICE_EUR = 29;
