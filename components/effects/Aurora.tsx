"use client";

/**
 * Aurora
 * ------
 * Halo radial vert money + accent gold subtil, fixé en fond.
 * Sert de "respiration" lumineuse derrière toutes les sections.
 */
export function Aurora() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* halo principal money — en haut au centre */}
      <div className="absolute -top-32 left-1/2 h-[800px] w-[1200px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
           style={{
             background:
               "radial-gradient(closest-side, rgba(0,226,90,0.35), rgba(0,226,90,0) 70%)",
           }}
      />
      {/* halo gold subtil — bas droite */}
      <div className="absolute bottom-[-200px] right-[-120px] h-[600px] w-[600px] rounded-full opacity-40 blur-3xl"
           style={{
             background:
               "radial-gradient(closest-side, rgba(233,194,74,0.22), rgba(233,194,74,0) 70%)",
           }}
      />
      {/* halo froid (bleu nuit) — bas gauche, ajoute de la profondeur cinéma */}
      <div className="absolute bottom-[-100px] left-[-100px] h-[500px] w-[500px] rounded-full opacity-50 blur-3xl"
           style={{
             background:
               "radial-gradient(closest-side, rgba(20,40,80,0.45), rgba(0,0,0,0) 70%)",
           }}
      />
      {/* grain noise très léger */}
      <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay bg-noise" />
    </div>
  );
}
