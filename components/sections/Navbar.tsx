"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { GUMROAD_PRODUCT_URL } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";

const LINKS = [
  { href: "#contenu",       label: "Le kit" },
  { href: "#preuves",       label: "Résultats" },
  { href: "#temoignages",   label: "Avis" },
  { href: "#tarif",         label: "Tarif" },
  { href: "#faq",           label: "FAQ" },
];

/**
 * Navbar
 * ------
 * Glassmorphisme + état "scrolled" qui durcit la bordure et compresse le padding.
 * CTA Gumroad toujours visible à droite.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMobile, setOpenMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Bloque le scroll du body quand le menu mobile est ouvert (évite un fond qui bouge). */
  useEffect(() => {
    if (!openMobile) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [openMobile]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        /* Zone encoche / Dynamic Island — la barre ne passe pas sous le statut système */
        "pt-[max(0.5rem,env(safe-area-inset-top))]"
      } ${scrolled ? "pb-1.5 sm:pb-2" : "pb-2 sm:pb-3"}`}
    >
      <div className="container max-w-[100vw] px-3 sm:px-4">
        <nav
          className={`relative z-50 mx-auto flex min-w-0 max-w-full items-center justify-between gap-2 rounded-2xl border px-2.5 py-2 transition-all duration-300 sm:gap-3 sm:rounded-full sm:px-4 sm:py-2.5 ${
            scrolled
              ? "border-white/10 bg-ink-900/85 backdrop-blur-xl shadow-card"
              : "border-white/5 bg-ink-900/50 backdrop-blur-md"
          }`}
        >
          {/* Logo */}
          <a
            href="#top"
            className="group flex min-w-0 flex-1 items-center gap-1.5 pr-1 sm:max-w-none sm:flex-initial sm:gap-2 sm:pr-0"
          >
            <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-money-400 to-money-700 shadow-glow-money">
              <span className="font-display text-sm font-bold text-ink-950">F</span>
            </span>
            <span className="truncate font-display text-base font-semibold tracking-tight sm:text-lg">
              FacelessKit<span className="text-money-400">.</span>fr
            </span>
          </a>

          {/* Liens centre — desktop */}
          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3 py-1.5 text-sm text-white/65 transition hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA droite */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <ButtonLink
              href={GUMROAD_PRODUCT_URL}
              data-gumroad-single-product="true"
              size="sm"
              variant="money"
              className="hidden sm:inline-flex"
              aria-label="Acheter le kit pour 29 €"
            >
              <ShoppingBag className="h-4 w-4" />
              Obtenir le Kit · 29 €
            </ButtonLink>

            <button
              type="button"
              onClick={() => setOpenMobile((v) => !v)}
              aria-expanded={openMobile}
              className="grid h-10 w-10 shrink-0 touch-manipulation place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white active:bg-white/10 md:hidden"
              aria-label={openMobile ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {openMobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Menu mobile */}
        <AnimatePresence>
          {openMobile && (
            <>
              <motion.button
                key="mobile-menu-backdrop"
                type="button"
                aria-label="Fermer le menu"
                className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] md:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setOpenMobile(false)}
              />
            <motion.div
              key="mobile-menu-panel"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="relative z-50 mt-2 max-h-[min(70vh,calc(100dvh-8rem))] overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-ink-900/97 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-4 md:hidden"
            >
              <ul className="grid gap-1">
                {LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setOpenMobile(false)}
                      className="block rounded-xl px-4 py-3 text-sm text-white/80 hover:bg-white/5"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={GUMROAD_PRODUCT_URL}
                data-gumroad-single-product="true"
                size="lg"
                className="mt-3 w-full justify-center"
                onClick={() => setOpenMobile(false)}
              >
                <ShoppingBag className="h-4 w-4" />
                Obtenir le Kit · 29 €
              </ButtonLink>
            </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
