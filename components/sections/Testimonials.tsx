"use client";

import { motion } from "framer-motion";
import { Quote, Star, TrendingUp } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TESTIMONIALS } from "@/data/site-data";
import { FacelessAvatar } from "@/components/effects/FacelessAvatar";

/**
 * Testimonials
 * ------------
 * Témoignages avec avatars silhouettes (faceless = cohérent avec le produit).
 * Cards en colonne masonry pour rythme visuel.
 */
export function Testimonials() {
  return (
    <section id="temoignages" className="relative overflow-x-clip py-20 sm:py-24 lg:py-32">
      <div className="container">
        <SectionHeader
          kicker="Témoignages"
          title={
            <>
              5 personnes. <span className="text-gradient">5 victoires.</span>{" "}
              Aucun visage à exposer.
            </>
          }
          description="Tous les comptes sont anonymisés — comme le produit. Les chiffres, eux, sont réels."
        />

        <div className="mt-12 grid min-w-0 gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.handle}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/55 p-5 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-money-500/40 sm:p-6 ${
                i === 0 ? "lg:row-span-2" : ""
              }`}
            >
              <Quote className="absolute -top-3 left-6 h-7 w-7 text-money-500" />

              <div className="flex items-center gap-2 text-gold-500">
                {Array.from({ length: 5 }).map((_, i2) => (
                  <Star key={i2} className="h-4 w-4 fill-gold-500" />
                ))}
              </div>

              <blockquote className="mt-4 text-[15px] leading-relaxed text-white/85">
                {t.text}
              </blockquote>

              {/* metric en évidence */}
              <div className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-money-500/10 px-3 py-1 text-xs font-semibold text-money-300 ring-1 ring-money-500/30">
                <TrendingUp className="h-3 w-3" />
                {t.metric}
              </div>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/5 pt-4">
                <FacelessAvatar variant={t.avatarVariant} size={42} />
                <div className="min-w-0">
                  <div className="truncate font-medium text-white">{t.name}</div>
                  <div className="truncate text-xs text-white/50">
                    {t.handle} · {t.job} · {t.city}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
