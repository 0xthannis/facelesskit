"use client";

import { useEffect, useMemo, useState } from "react";

/**
 * MoneyRain
 * ---------
 * Pluie ultra-légère de symboles "money" qui tombent à vitesse variable.
 * • 100% CSS (aucun canvas) pour rester < 1s LCP.
 * • Génère N particules une seule fois côté client (post-hydration) pour
 *   éviter la mismatch SSR sur Math.random().
 */
export function MoneyRain({ count = 22 }: { count?: number }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 12 + Math.random() * 14,
        size: 12 + Math.random() * 14,
        opacity: 0.18 + Math.random() * 0.35,
        char: ["€", "$", "$", "€", "•"][Math.floor(Math.random() * 5)],
      })),
    [count],
  );

  if (!mounted) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 select-none animate-fall text-money-400"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            opacity: p.opacity,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            textShadow: "0 0 12px rgba(0,226,90,0.55)",
            filter: "blur(0.4px)",
          }}
        >
          {p.char}
        </span>
      ))}
    </div>
  );
}
