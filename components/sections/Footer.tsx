"use client";

import { Mail, Instagram } from "lucide-react";

/**
 * Footer
 * ------
 * Footer minimaliste premium. Légalement clair (mentions, CGV, contact).
 */
export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-money-400 to-money-700 shadow-glow-money">
                <span className="font-display text-sm font-bold text-ink-950">F</span>
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">
                FacelessKit<span className="text-money-400">.</span>fr
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm text-white/55">
              Le starter kit français n°1 pour lancer un compte TikTok faceless
              en 2026. Conçu à Paris, livré dans tout le monde francophone.
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <li>
              <a
                href="mailto:hello@facelesskit.fr"
                className="inline-flex items-center gap-1.5 text-white/65 hover:text-white"
              >
                <Mail className="h-4 w-4" />
                hello@facelesskit.fr
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/facelesskit"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-white/65 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
                @facelesskit
              </a>
            </li>
            <li>
              <a href="#faq" className="text-white/65 hover:text-white">
                Mentions légales
              </a>
            </li>
            <li>
              <a href="#faq" className="text-white/65 hover:text-white">
                CGV
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/5 pt-6 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} FacelessKit — Tous droits réservés.
            Aucune affiliation avec TikTok, Inc.
          </p>
          <p className="text-white/40">
            Fait avec 🖤 en France · Paiement sécurisé par Gumroad
          </p>
        </div>
      </div>
    </footer>
  );
}
