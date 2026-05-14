"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Files,
  Sparkles,
  Wand2,
  BookOpen,
  Check,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CATEGORIES, VIDEO_SCRIPTS } from "@/data/kit-data";

/**
 * WhatYouGet
 * ----------
 * Détail complet du contenu :
 *  1. Grid 4 grosses cards "le kit complet"
 *  2. Liste des 7 catégories
 *  3. Preview des 3 premiers scripts comme teasing
 */
export function WhatYouGet() {
  return (
    <section id="contenu" className="relative overflow-x-clip py-20 sm:py-24 lg:py-32">
      <div className="container">
        <SectionHeader
          kicker="Tu reçois quoi exactement ?"
          title={
            <>
              Tout pour <span className="text-gradient">lancer & scaler</span>{" "}
              ton compte faceless
            </>
          }
          description="Un seul fichier, organisé proprement, qui contient ce que les agences vendent 1000 € sous le manteau."
        />

        {/* ------- 4 grosses cards principales --------------------------- */}
        <div className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          <Pillar
            icon={<Files className="h-5 w-5" />}
            title="100 scripts prêts à poster"
            desc="Hook, voix off, idée visuelle, caption + hashtags. Tu copies, tu colles, tu postes."
            highlight="100 vidéos"
          />
          <Pillar
            icon={<CalendarDays className="h-5 w-5" />}
            title="Calendrier 30 jours"
            desc="Ce que tu postes, à quelle heure, dans quel ordre. Optimisé pour l'algo TikTok FR 2026."
            highlight="90 créneaux"
          />
          <Pillar
            icon={<BookOpen className="h-5 w-5" />}
            title="Guide 7 jours pour lancer"
            desc="Pas-à-pas : setup compte, batch tournage, premiers euros via affiliation & Gumroad."
            highlight="500-2000 €"
          />
          <Pillar
            icon={<Wand2 className="h-5 w-5" />}
            title="20 prompts IA bonus"
            desc="Prompts Higgsfield / Kling / Sora taillés pour chaque catégorie. Visuels cinématiques."
            highlight="Bonus offert"
          />
        </div>

        {/* ------- Catégories --------------------------------------------- */}
        <div className="mt-16">
          <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
            Les 7 catégories couvertes
          </h3>
          <p className="mt-2 text-sm text-white/55">
            Tu peux mixer ou te spécialiser sur une seule niche pour growth-hacker l'algo.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c, i) => (
              <motion.li
                key={c.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="group relative rounded-2xl border border-white/10 bg-ink-900/50 p-5 backdrop-blur transition-all hover:border-money-500/40 hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-2xl">
                    {c.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <h4 className="min-w-0 break-words font-display text-[15px] font-semibold leading-snug text-white sm:text-base">
                        {c.name}
                      </h4>
                      <span className="rounded-full bg-money-500/10 px-2 py-0.5 text-[10px] font-semibold text-money-300">
                        {c.count} scripts
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-white/55">{c.description}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* ------- Preview de 3 scripts ----------------------------------- */}
        <div className="mt-16">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <h3 className="font-display text-lg font-semibold leading-snug text-white sm:text-2xl">
                Aperçu — 3 scripts choisis au hasard
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-white/55">
                Aucun fluff. Aucun copywriting bidon. Voici exactement le
                format de chacun des 100 scripts à l'intérieur.
              </p>
            </div>
            <span className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/60 sm:px-3 sm:text-xs">
              <Sparkles className="h-3 w-3 text-money-400" />
              97 autres scripts dans le kit
            </span>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {[VIDEO_SCRIPTS[0], VIDEO_SCRIPTS[30], VIDEO_SCRIPTS[73]].map((s, i) => (
              <ScriptPreview key={s.id} script={s} delay={i * 0.07} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- sous-composants ----------------------------- */

function Pillar({
  icon,
  title,
  desc,
  highlight,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  highlight: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4, rotateX: -1.5, rotateY: 1.5 }}
      style={{ transformStyle: "preserve-3d" }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900/50 p-5 backdrop-blur-xl sm:p-6"
    >
      {/* halo hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 left-1/2 -z-10 h-60 w-60 -translate-x-1/2 rounded-full bg-money-500/30 opacity-0 blur-3xl transition-opacity group-hover:opacity-100"
      />
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-money-500/15 text-money-300 ring-1 ring-money-500/30">
        {icon}
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-white">
        {title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-white/60">{desc}</p>
      <span className="mt-4 inline-block rounded-full border border-money-500/30 bg-money-500/10 px-2.5 py-0.5 text-xs font-semibold text-money-300">
        {highlight}
      </span>
    </motion.div>
  );
}

function ScriptPreview({
  script,
  delay,
}: {
  script: (typeof VIDEO_SCRIPTS)[number];
  delay: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay }}
      className="rounded-3xl border border-white/10 bg-ink-900/60 p-4 backdrop-blur-xl shadow-card sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <span className="max-w-[85%] break-words text-[10px] uppercase tracking-wider text-money-300/90 sm:max-w-none sm:text-xs sm:tracking-widest">
          {script.category}
        </span>
        <span className="text-xs text-white/40">#{script.id}/100</span>
      </div>
      <h4 className="mt-3 font-display text-lg font-semibold leading-snug text-white text-balance sm:text-xl">
        “{script.hook}”
      </h4>

      <ul className="mt-4 space-y-2.5 text-sm break-words">
        <Row label="Voix off">
          {script.voiceover.slice(0, 110).trim()}…
        </Row>
        <Row label="Visuel">{script.visual}</Row>
        <Row label="Hashtags">{script.hashtags.slice(0, 4).join(" ")}</Row>
      </ul>
    </motion.article>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-2">
      <Check className="mt-0.5 h-4 w-4 shrink-0 text-money-400" />
      <span className="text-white/75">
        <strong className="font-medium text-white/95">{label} : </strong>
        {children}
      </span>
    </li>
  );
}
