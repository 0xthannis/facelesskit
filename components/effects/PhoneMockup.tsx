"use client";

import { motion } from "framer-motion";
import { Heart, MessageCircle, Bookmark, Share2, Music2 } from "lucide-react";

/**
 * PhoneMockup
 * -----------
 * Mockup d'iPhone 15 affichant une "TikTok faceless" en boucle.
 * • 100% CSS — pas de vidéo MP4 lourde à charger.
 * • Le contenu affiché tourne avec un loop infini (bullets sous-titres).
 * • Sert d'élément visuel hero, en compagnie d'une fausse vidéo Higgsfield.
 */
export function PhoneMockup() {
  const captions = [
    "100 vidéos prêtes à poster",
    "Sans montrer ton visage",
    "+1240€ moyen / mois",
    "Calendrier 30 jours inclus",
    "Lance ton compte en 7 jours",
  ];

  return (
    <div className="relative mx-auto w-full max-w-[min(100%,280px)] px-1 sm:max-w-[290px] sm:px-0">
      {/* Halo derrière le téléphone */}
      <div
        aria-hidden
        className="absolute -inset-10 -z-10 rounded-[60px] blur-2xl opacity-60"
        style={{
          background:
            "radial-gradient(closest-side, rgba(0,226,90,0.55), rgba(0,226,90,0) 70%)",
        }}
      />

      <motion.div
        initial={{ y: 20, opacity: 0, rotate: -3 }}
        animate={{ y: 0, opacity: 1, rotate: -3 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-[42px] border border-white/10 bg-ink-900 p-[6px] shadow-glow-money"
      >
        {/* Cadre + écran */}
        <div className="relative mx-auto h-[min(520px,78svh)] max-h-[520px] overflow-hidden rounded-[36px] bg-black sm:h-[560px]">
          {/* Notch */}
          <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-black/95 ring-1 ring-white/10" />

          {/* "Vidéo" simulée — dégradé animé + grain */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                "radial-gradient(120% 80% at 50% 40%, rgba(0,226,90,0.35), rgba(0,0,0,0.95) 70%)",
                "radial-gradient(120% 80% at 30% 60%, rgba(233,194,74,0.30), rgba(0,0,0,0.95) 70%)",
                "radial-gradient(120% 80% at 70% 30%, rgba(0,226,90,0.30), rgba(0,0,0,0.95) 70%)",
                "radial-gradient(120% 80% at 50% 40%, rgba(0,226,90,0.35), rgba(0,0,0,0.95) 70%)",
              ],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
          />
          <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />

          {/* Hashtag caché en arrière-plan */}
          <div className="absolute inset-x-0 top-14 z-10 flex justify-center text-[min(28vw,7.5rem)] font-display font-bold leading-none text-white/[0.04] select-none sm:text-[140px]">
            FK
          </div>

          {/* Caption rotative (sous-titre TikTok style) */}
          <div className="absolute inset-x-4 bottom-28 z-20 flex justify-center">
            <CaptionRotator items={captions} />
          </div>

          {/* Barre du bas style TikTok */}
          <div className="absolute inset-x-3 bottom-3 z-20 flex items-end justify-between">
            <div className="max-w-[170px] text-white">
              <div className="text-[13px] font-semibold">@facelesskit.fr</div>
              <div className="mt-1 text-[11px] opacity-80">
                100 vidéos faceless prêtes #sidehustle #fr
              </div>
              <div className="mt-2 flex items-center gap-1 text-[11px] opacity-80">
                <Music2 className="h-3 w-3" />
                <span>son original — facelesskit</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3 text-white/90">
              <Action icon={<Heart className="h-5 w-5" />} value="312k" />
              <Action icon={<MessageCircle className="h-5 w-5" />} value="4 188" />
              <Action icon={<Bookmark className="h-5 w-5" />} value="22k" />
              <Action icon={<Share2 className="h-5 w-5" />} value="11k" />
            </div>
          </div>

          {/* Progress bar lecture (style TikTok) */}
          <motion.div
            className="absolute inset-x-0 bottom-0 h-[2px] bg-money-500/80"
            initial={{ scaleX: 0, transformOrigin: "left" }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </motion.div>
    </div>
  );
}

/* --- sous-composants --------------------------------------------------- */

function Action({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <div className="grid h-9 w-9 place-items-center rounded-full bg-white/5 ring-1 ring-white/10">
        {icon}
      </div>
      <span className="text-[10px] font-medium">{value}</span>
    </div>
  );
}

function CaptionRotator({ items }: { items: string[] }) {
  return (
    <div className="relative h-12 w-full overflow-hidden">
      {items.map((text, i) => (
        <motion.div
          key={text}
          className="absolute inset-0 flex items-center justify-center"
          initial={{ y: 30, opacity: 0 }}
          animate={{
            y: [30, 0, 0, -30],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: items.length * 2.4,
            times: [0, 0.05, 0.9, 1],
            delay: i * 2.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <span className="rounded-md bg-black/55 px-2 py-1 text-center text-xs font-semibold text-white sm:text-sm">
            {text}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
