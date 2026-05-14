"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Check, Clock, ArrowRight, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { GUMROAD_PRODUCT_URL, PRICE_EUR } from "@/lib/utils";

/**
 * Pricing
 * -------
 * Section finale d'urgence + CTA + garantie.
 * Mise en page "ticket" premium avec gradient border + double colonne (inclus / bonus).
 */
export function Pricing() {
  const included = [
    "100 scripts vidéos prêts à poster",
    "Calendrier de publication 30 jours",
    "Guide 7 jours \"500-2000 € de premiers euros\"",
    "20 prompts IA Higgsfield / Kling / Sora",
    "7 catégories couvertes (money, lux, facts...)",
    "Caption + hashtags optimisés FR par script",
    "Mises à jour gratuites à vie",
    "Téléchargement instantané (Gumroad)",
  ];

  return (
    <section id="tarif" className="relative overflow-x-clip py-20 sm:py-24 lg:py-32">
      <div className="container">
        <div className="relative mx-auto max-w-3xl">
          {/* Halo "spotlight" derrière la card */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-10 -z-10 rounded-[3rem] blur-3xl opacity-60"
            style={{
              background:
                "radial-gradient(closest-side, rgba(0,226,90,0.45), rgba(0,226,90,0) 70%)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-900/70 p-5 backdrop-blur-2xl shadow-glow-money sm:rounded-[2.5rem] sm:p-8 lg:p-12"
          >
            {/* Sticker "édition limitée" */}
            <div className="absolute right-3 top-3 hidden sm:right-6 sm:top-6 sm:block">
              <Badge>
                <Clock className="h-3 w-3 text-gold-400" />
                Offre de lancement · -50%
              </Badge>
            </div>

            <div className="flex flex-col items-center text-center">
              <Badge className="sm:hidden mb-4">
                <Clock className="h-3 w-3 text-gold-400" />
                Offre de lancement -50%
              </Badge>

              <h2 className="font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl md:text-5xl">
                Tout le kit. <span className="text-gradient">Pour le prix d'un dîner.</span>
              </h2>
              <p className="mt-3 max-w-xl px-1 text-sm text-white/65 sm:px-0 sm:text-base">
                Téléchargement immédiat après paiement. Pas d'abonnement, pas
                d'upsell. C'est un achat unique, pour la vie.
              </p>

              {/* Prix */}
              <div className="mt-6 flex w-full max-w-full flex-wrap items-baseline justify-center gap-2 sm:mt-8 sm:gap-3">
                <span className="text-xl text-white/40 line-through sm:text-2xl">59 €</span>
                <span className="font-display text-5xl font-bold leading-none text-white sm:text-7xl lg:text-8xl">
                  {PRICE_EUR}
                  <span className="text-money-400">€</span>
                </span>
                <span className="self-end pb-1 text-xs text-white/55 sm:ml-1 sm:pb-2 sm:text-sm">
                  à vie
                </span>
              </div>

              {/* CTA principal */}
              <ButtonLink
                href={GUMROAD_PRODUCT_URL}
                data-gumroad-single-product="true"
                size="xl"
                className="group mt-8 w-full sm:w-auto"
                aria-label={`Acheter le kit pour ${PRICE_EUR} €`}
              >
                <Sparkles className="h-5 w-5" />
                Acheter maintenant pour {PRICE_EUR} €
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </ButtonLink>

              {/* Garantie */}
              <div className="mt-5 flex w-full max-w-md flex-col items-center gap-2 rounded-2xl border border-money-500/25 bg-money-500/10 px-3 py-3 text-center text-sm sm:mt-5 sm:flex-row sm:text-left">
                <ShieldCheck className="h-4 w-4 shrink-0 text-money-300" />
                <span className="text-white/85">
                  <strong>Satisfait ou remboursé 14 jours</strong> — zéro
                  question, juste un email
                </span>
              </div>
            </div>

            {/* Ce qui est inclus */}
            <div className="mt-8 grid gap-3 border-t border-white/10 pt-6 sm:mt-10 sm:pt-8 sm:grid-cols-2">
              {included.map((line, i) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: -6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="flex items-start gap-2.5 text-sm text-white/80"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-money-500/15">
                    <Check className="h-3 w-3 text-money-300" />
                  </span>
                  {line}
                </motion.div>
              ))}
            </div>

            {/* Ligne urgence finale */}
            <p className="mt-8 text-center text-xs text-white/50">
              Le prix repassera à 59 € quand le compteur d'acheteurs atteindra 500.
              Aujourd'hui :{" "}
              <strong className="text-white/85">327 acheteurs</strong>.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
