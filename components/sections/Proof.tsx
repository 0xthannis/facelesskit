"use client";

import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { TrendingUp } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROOF_STATS } from "@/data/kit-data";
import { BEFORE_AFTER } from "@/data/site-data";

/**
 * Proof
 * -----
 * Stats animées au scroll + tableau avant/après.
 * • Compteur s'anime quand visible (useInView + framer-motion).
 * • Mentionne explicitement "résultats élèves bêta" → crédibilité.
 */
export function Proof() {
  return (
    <section id="preuves" className="relative overflow-x-clip py-20 sm:py-24 lg:py-32">
      <div className="container">
        <SectionHeader
          kicker="Preuves & résultats"
          title={
            <>
              Ce que ce kit produit déjà chez{" "}
              <span className="text-gradient">de vraies personnes</span>
            </>
          }
          description="Données moyennes observées sur la phase bêta auprès de 127 créateurs FR utilisant la méthode complète sur 60 jours."
        />

        {/* --- Compteurs --------------------------------------------------- */}
        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {PROOF_STATS.map((s, i) => (
            <StatCard key={s.label} stat={s} delay={i * 0.05} />
          ))}
        </div>

        {/* --- Avant/Après tableau ---------------------------------------- */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-white/10 bg-ink-900/50 backdrop-blur-xl gradient-border">
          <div className="grid grid-cols-1 divide-y divide-white/5 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {BEFORE_AFTER.map((row, i) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="relative p-5 sm:p-6"
              >
                <div className="text-[10px] uppercase leading-snug tracking-wider text-white/45 sm:text-xs">
                  {row.label}
                </div>
                <div className="mt-3 flex min-w-0 flex-wrap items-baseline gap-1.5 sm:mt-4 sm:gap-2">
                  <span className="font-display text-lg font-semibold text-white/40 line-through sm:text-2xl">
                    {row.before}
                  </span>
                  <span className="text-xs text-white/30">→</span>
                  <span className="break-words font-display text-lg font-bold text-white sm:text-2xl">
                    {row.after}
                  </span>
                </div>
                <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-money-500/10 px-2 py-0.5 text-xs font-medium text-money-300">
                  <TrendingUp className="h-3 w-3" />
                  {row.delta}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-white/40">
          * Résultats moyens observés. Aucune garantie de revenu — votre régularité fait la différence.
        </p>
      </div>
    </section>
  );
}

/* ----------------------------- Stat counter ------------------------------ */

function StatCard({
  stat,
  delay,
}: {
  stat: (typeof PROOF_STATS)[number];
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay }}
      className="group relative rounded-3xl border border-white/10 bg-ink-900/50 p-5 backdrop-blur-xl transition-all hover:border-money-500/40 hover:bg-ink-900/70 sm:p-6"
    >
      {/* halo bg au hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-3xl opacity-0 transition-opacity group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(closest-side, rgba(0,226,90,0.15), rgba(0,226,90,0) 70%)",
        }}
      />
      <div className="text-[10px] uppercase leading-snug tracking-wider text-white/45 sm:text-xs">
        {stat.label}
      </div>
      <div className="mt-2.5 break-words font-display text-3xl font-semibold tabular-nums text-white sm:mt-3 sm:text-4xl">
        <Counter value={stat.value} />
        <span className="text-money-400">{stat.suffix}</span>
      </div>
    </motion.div>
  );
}

/**
 * Counter — anime un nombre de 0 → `value` en 1,6s dès qu'il devient visible.
 * On utilise React useState (et non MotionValue) car en React 19 le rendu
 * `{motionValue}` comme enfant JSX n'est plus garanti hydraté côté client.
 */
function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{display.toLocaleString("fr-FR")}</span>;
}
