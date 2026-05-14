"use client";

/**
 * FacelessAvatar
 * --------------
 * Avatar silhouette pour les témoignages (anonymisé volontairement).
 * 5 variantes pour différencier visuellement les utilisateurs.
 * 100% SVG inline — aucune image, zéro requête réseau.
 */
export function FacelessAvatar({
  variant = 1,
  size = 48,
}: {
  variant?: 1 | 2 | 3 | 4 | 5;
  size?: number;
}) {
  // Chaque variante = palette différente + accessoire (cap, sweat...)
  const palettes: Record<number, { bg: string; fg: string; accent: string }> = {
    1: { bg: "#0AFB66", fg: "#04060A", accent: "#0F1A14" },
    2: { bg: "#E9C24A", fg: "#1A1408", accent: "#3A2E10" },
    3: { bg: "#9aa2b1", fg: "#0a0a10", accent: "#262C3E" },
    4: { bg: "#00E25A", fg: "#04060A", accent: "#003E18" },
    5: { bg: "#86FFB6", fg: "#04060A", accent: "#005F25" },
  };
  const p = palettes[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden
      className="rounded-full shadow-card"
    >
      {/* fond circulaire */}
      <defs>
        <radialGradient id={`g-${variant}`} cx="50%" cy="30%" r="80%">
          <stop offset="0%" stopColor={p.bg} stopOpacity="0.85" />
          <stop offset="100%" stopColor={p.accent} stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="64" height="64" rx="32" fill={`url(#g-${variant})`} />
      {/* silhouette */}
      <g fill={p.fg}>
        {/* tête */}
        <circle cx="32" cy="26" r="11" />
        {/* épaules */}
        <path d="M10 60 C 10 46, 20 38, 32 38 C 44 38, 54 46, 54 60 Z" />
        {/* accessoires selon variante */}
        {variant === 1 && (
          // casquette
          <path d="M22 17 C 22 12, 42 12, 42 17 L 44 19 H 20 Z" />
        )}
        {variant === 3 && (
          // bonnet
          <path d="M22 18 C 22 12, 42 12, 42 18 L 42 22 H 22 Z" />
        )}
        {variant === 5 && (
          // hood (capuche)
          <path d="M18 30 C 18 18, 46 18, 46 30 L 46 36 L 18 36 Z" opacity="0.45" />
        )}
      </g>
    </svg>
  );
}
