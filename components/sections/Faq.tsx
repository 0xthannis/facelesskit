"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FAQ } from "@/data/site-data";

/**
 * Faq
 * ---
 * Accordéon contrôlé (un seul item ouvert à la fois pour calmer la lecture).
 * Animations layout fluides via Framer Motion.
 */
export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-x-clip py-20 sm:py-24 lg:py-32">
      <div className="container">
        <SectionHeader
          kicker="Questions fréquentes"
          title={
            <>
              On répond à <span className="text-gradient">toutes tes objections</span> avant l'achat.
            </>
          }
          description="Et si une réponse manque, écris-nous à hello@facelesskit.fr — on répond sous 24h."
        />

        <ul className="mx-auto mt-10 max-w-3xl divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/10 bg-ink-900/50 backdrop-blur-xl sm:mt-12 sm:rounded-3xl">
          {FAQ.map((item, i) => {
            const open = openIdx === i;
            return (
              <li key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-start justify-between gap-3 px-4 py-4 text-left transition-colors hover:bg-white/[0.02] sm:items-center sm:gap-4 sm:px-6 sm:py-5"
                >
                  <span className="min-w-0 pr-2 font-display text-[15px] font-medium leading-snug text-white sm:text-base md:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors ${
                      open
                        ? "border-money-500/50 bg-money-500/10 text-money-300"
                        : "border-white/10 bg-white/[0.03] text-white/70"
                    }`}
                  >
                    {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-4 text-sm leading-relaxed text-white/65 sm:px-6 sm:pb-5 sm:text-[15px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
