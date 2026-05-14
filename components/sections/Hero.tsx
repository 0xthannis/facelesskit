"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Star } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { PhoneMockup } from "@/components/effects/PhoneMockup";
import { GUMROAD_PRODUCT_URL, PRICE_EUR } from "@/lib/utils";

/**
 * Hero
 * ----
 * Section d'ouverture : titre massif + CTA + mockup TikTok animé à droite.
 * Optimisé pour mobile-first (stacking col on mobile, 2 cols ≥ md).
 */
export function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip pb-16 pt-[max(7rem,calc(env(safe-area-inset-top)+6rem))] sm:pb-20 sm:pt-36 lg:pt-40 lg:pb-28">
      {/* Halo radial monétaire derrière le contenu */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[800px] bg-radial-fade"
      />

      <div className="container relative grid min-w-0 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        {/* ---- COLONNE GAUCHE — Texte + CTA ---- */}
        <div className="relative min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="sm:justify-start">
              <Sparkles className="h-3 w-3 shrink-0 text-money-400" />
              <span>
                Nouveau · Édition 2026 ·{" "}
                <span className="whitespace-nowrap">327 acheteurs ce mois-ci</span>
              </span>
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:mt-6 sm:text-5xl sm:leading-[1.05] md:text-6xl lg:mt-6 lg:text-7xl text-balance"
          >
            100 vidéos prêtes à poster pour gagner tes premiers{" "}
            <span className="text-gradient">1000 €/mois</span> sur TikTok{" "}
            <span className="block text-white/90">sans montrer ta tête.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/65 text-balance sm:mt-6 sm:text-lg"
          >
            Le starter kit faceless n°1 en France. 100 scripts ultra-concrets,
            un calendrier de publication 30 jours, un guide pas-à-pas pour
            lancer ton compte en 7 jours, et 20 prompts Higgsfield bonus —
            le tout pour le prix d'un dîner.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-7 flex w-full min-w-0 flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:items-center"
          >
            <ButtonLink
              href={GUMROAD_PRODUCT_URL}
              data-gumroad-single-product="true"
              size="xl"
              className="group w-full sm:w-auto"
              aria-label={`Acheter le kit pour ${PRICE_EUR} €`}
            >
              Obtenir le Kit pour {PRICE_EUR} €
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </ButtonLink>

            <a
              href="#contenu"
              className="self-center text-sm text-white/65 underline-offset-4 hover:text-white hover:underline sm:self-start"
            >
              Voir ce qui est inclus →
            </a>
          </motion.div>

          {/* Microsignaux de confiance */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-white/55 sm:mt-8 sm:justify-start sm:gap-x-6 sm:text-sm"
          >
            <span className="inline-flex items-center gap-1.5">
              <span className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                ))}
              </span>
              <strong className="text-white/85">4,9 / 5</strong>
              <span>· 127 avis</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-money-400" />
              Satisfait ou remboursé 14 jours
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-money-400 animate-pulse" />
              Téléchargement instantané
            </span>
          </motion.div>
        </div>

        {/* ---- COLONNE DROITE — Mockup téléphone ---- */}
        <div className="relative flex min-w-0 justify-center lg:justify-end">
          <PhoneMockup />
        </div>
      </div>

      {/* Marquee discret en bas (preuves sociales) */}
      <div className="container mt-14 sm:mt-20">
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-ink-900/40 py-2.5 backdrop-blur sm:py-3">
          <div className="flex animate-marquee gap-8 whitespace-nowrap text-[10px] font-medium uppercase tracking-wider text-white/40 sm:gap-12 sm:text-xs sm:tracking-widest">
            {Array.from({ length: 2 }).flatMap((_, j) =>
              [
                "↳ +12k abonnés en 9 jours",
                "↳ 880 € sur Gumroad le 1ᵉʳ mois",
                "↳ 1,2M de vues sur 1 vidéo",
                "↳ 47k abonnés en 6 semaines",
                "↳ première marque en 14 jours",
                "↳ 2,3M de vues sur 5 jours",
                "↳ coaching sold-out jusqu'en septembre",
                "↳ 23 400 abonnés en 90 jours",
              ].map((t, i) => (
                <span key={`${j}-${i}`}>{t}</span>
              )),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
