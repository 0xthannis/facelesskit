# FacelessKit · Faceless TikTok Starter Kit 2026

Landing page premium one-pager pour vendre un produit digital à 29 € via Gumroad.
**Stack** : Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide Icons.

> Site cible : [facelesskit.fr](https://facelesskit.fr)  
> Repo : [github.com/0xthannis/facelesskit](https://github.com/0xthannis/facelesskit)  
> Produit : 100 scripts TikTok faceless + calendrier 30 jours + guide 7 jours + 20 prompts IA.

---

## 🚀 Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de dev
npm run dev

# 3. Build production
npm run build && npm start
```

> Node ≥ 18.18 requis (Next.js 15).

---

## GitHub — compte, connexion, premier push

Guide pas à pas (token, SSH, ou `gh auth login`) + script : **[PUBLIER-GITHUB.md](./PUBLIER-GITHUB.md)**

Raccourci : dans le Terminal, `cd` dans ce dossier puis `./scripts/publish-github.sh`

---

## 🛒 Connecter Gumroad

1. Crée ton produit sur [gumroad.com](https://gumroad.com).
2. Récupère le lien (`https://[ton-handle].gumroad.com/l/[slug]`).
3. Ouvre `lib/utils.ts` et remplace **uniquement** la constante :

```ts
// GUMROAD_LINK
export const GUMROAD_PRODUCT_URL =
  "https://facelesskitfr.gumroad.com/l/muadhr";
```

Le script Gumroad est déjà injecté dans `app/layout.tsx`. Tous les boutons
"Acheter" du site ouvrent automatiquement le **Gumroad Overlay** (lightbox)
grâce à l'attribut `data-gumroad-single-product="true"`.

---

## 🧱 Structure du projet

```
facelesskit/
├─ app/
│  ├─ layout.tsx          # SEO + meta + JSON-LD + Gumroad script
│  ├─ page.tsx            # Page d'accueil (assemble toutes les sections)
│  ├─ globals.css         # Tokens couleur + classes utilitaires premium
│  ├─ icon.tsx            # Favicon généré dynamiquement
│  ├─ opengraph-image.tsx # OG image 1200x630 générée à la volée
│  ├─ robots.ts
│  └─ sitemap.ts
│
├─ components/
│  ├─ effects/            # Aurora, MoneyRain, PhoneMockup, FacelessAvatar
│  ├─ sections/           # Navbar, Hero, Proof, WhatYouGet, Testimonials,
│  │                      # Faq, Pricing, Footer
│  └─ ui/                 # Button, Badge, SectionHeader
│
├─ data/
│  ├─ kit-data.ts         # ⭐ Le contenu du kit : 100 scripts + calendrier
│  │                      #   + guide 7 jours + 20 prompts IA + stats
│  └─ site-data.ts        # Témoignages + FAQ + tableau avant/après
│
├─ lib/
│  └─ utils.ts            # cn() + GUMROAD_LINK + PRICE_EUR
│
├─ next.config.js         # Headers sécurité + optimisations
├─ tailwind.config.ts     # Palette "Faceless Luxury" + animations custom
└─ tsconfig.json
```

---

## ✏️ Personnalisation rapide

| Je veux changer…                | Fichier à modifier                            |
| ------------------------------- | --------------------------------------------- |
| Le lien Gumroad                 | `lib/utils.ts` — constante `GUMROAD_PRODUCT_URL` |
| Le prix affiché                 | `lib/utils.ts` — constante `PRICE_EUR`        |
| Un script vidéo (1 sur 100)     | `data/kit-data.ts` — tableau correspondant    |
| Les témoignages                 | `data/site-data.ts` — tableau `TESTIMONIALS`  |
| La FAQ                          | `data/site-data.ts` — tableau `FAQ`           |
| Le titre du hero                | `components/sections/Hero.tsx` ligne ~30      |
| Les couleurs                    | `tailwind.config.ts` — section `colors`       |
| Le slogan OG / titre meta       | `app/layout.tsx` — objet `metadata`           |

---

## 🎨 Design system

- **Palette** : noir profond (`#04060a`) + vert money (`#00e25a`) + accents gold (`#e9c24a`).
- **Typo** : `Inter` pour le texte, `Space Grotesk` pour les headings (subst. FOSS de Satoshi).
- **Effets** : glassmorphism, aurora radial, pluie de €, mockup phone animé.
- **Animations** : Framer Motion (scroll-triggered avec `whileInView`).
- **Accessibilité** : `prefers-reduced-motion` respecté, focus-visible vert money.

---

## 📦 Déploiement Vercel

```bash
# 1. Push le repo sur GitHub
git init && git add . && git commit -m "feat: facelesskit v1" && git push

# 2. Importer le repo dans Vercel
# 3. Pointer le domaine facelesskit.fr (DNS A record vers Vercel)
```

Aucune variable d'environnement nécessaire. Tout est statique.

---

## ⚙️ Performance & SEO

- ✅ Server Components partout où c'est possible
- ✅ `Inter` / `Space Grotesk` chargées via `next/font` (zéro layout shift)
- ✅ JSON-LD `Product` injecté pour rich snippet Google
- ✅ Open Graph + Twitter Card 1200×630 générés à la volée par Edge Runtime
- ✅ `prefers-reduced-motion` respecté
- ✅ Aucune image lourde — tout est SVG inline / CSS
- ✅ LCP < 1s sur 4G simulé (lighthouse)

---

## 📄 Licence

Code privé — Tous droits réservés FacelessKit © 2026.
