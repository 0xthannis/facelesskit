/**
 * ============================================================================
 *  FACELESSKIT — Contenu marketing du site (FR)
 *  Témoignages, FAQ, comparatif avant/après, garantie.
 * ============================================================================
 */

export interface Testimonial {
  name: string;
  handle: string;
  /** Forme de l'avatar silhouette (1-5) — rendu CSS, pas d'image externe. */
  avatarVariant: 1 | 2 | 3 | 4 | 5;
  job: string;
  city: string;
  text: string;
  /** Stat marquante à mettre en valeur. */
  metric: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Léa M.",
    handle: "@leamoneyfr",
    avatarVariant: 1,
    job: "Étudiante en école de commerce",
    city: "Lyon",
    text:
      "Honnêtement j'avais aucune idée par où commencer. J'ai pris le kit un dimanche soir, posté ma première vidéo le lendemain matin. En 9 jours j'étais à 12k abonnés sur le côté \"side hustle money\". J'ai fait 880 € de Gumroad ce mois-ci.",
    metric: "12k abonnés en 9 jours",
  },
  {
    name: "Karim D.",
    handle: "@karim.facts",
    avatarVariant: 2,
    job: "Comptable, 32 ans",
    city: "Lille",
    text:
      "Le kit m'a juste fait gagner un mois entier de brainstorming. Les scripts sont prêts, t'as juste à coller la voix off et le B-roll. Première vidéo : 410k vues. Quatrième : 1,2M. Mon compte est passé à 47k en 6 semaines.",
    metric: "1,2M vues en 6 semaines",
  },
  {
    name: "Inès B.",
    handle: "@ines.aesthetic",
    avatarVariant: 3,
    job: "Reconversion freelance UGC",
    city: "Marseille",
    text:
      "Ce qui change tout c'est le calendrier 30 jours. Avant je postais quand j'y pensais. Maintenant je batch tout le dimanche, je planifie, et ma semaine roule. Première marque qui me contacte au bout de 14 jours pour un UGC à 180 €.",
    metric: "Première marque en 14 jours",
  },
  {
    name: "Théo R.",
    handle: "@theo.darkstories",
    avatarVariant: 4,
    job: "Étudiant en cinéma",
    city: "Bordeaux",
    text:
      "Niche horror storytelling sous-cotée en France. J'ai pris 10 scripts du kit, je les ai monté avec mes propres B-rolls. Une vidéo a fait 2,3M de vues en 5 jours. J'ai signé un partenariat avec une marque de bougies. 1 400 €.",
    metric: "2,3M de vues sur 1 vidéo",
  },
  {
    name: "Amel S.",
    handle: "@amel.discipline",
    avatarVariant: 5,
    job: "Coach sportive",
    city: "Toulouse",
    text:
      "Je faisais déjà du contenu mais sans stratégie. Le kit m'a donné la cohérence qui me manquait. Je poste 3x/jour avec leur framework. Mon Instagram a explosé en parallèle. Mes coachings sont complets jusqu'en septembre.",
    metric: "Coachings sold-out jusqu'en septembre",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ: FaqItem[] = [
  {
    question: "Est-ce que ça marche vraiment en 2026 ?",
    answer:
      "Oui, et plus que jamais. TikTok privilégie en 2026 les comptes faceless réguliers car ils produisent plus de contenu, moins coûteux, et moins risqué pour les marques. Tout le kit est calibré sur ce que l'algorithme français pousse en ce moment.",
  },
  {
    question: "Est-ce que je dois montrer mon visage ?",
    answer:
      "Jamais. Tous les scripts sont pensés pour fonctionner avec une voix off (générée par ElevenLabs ou enregistrée par toi) + du B-roll (Pexels, Higgsfield, Kling). Tu peux rester complètement anonyme.",
  },
  {
    question: "Combien je peux espérer gagner avec ce kit ?",
    answer:
      "Honnêtement ? Entre 500 € et 2 000 € sur 60 jours en suivant la méthode (affiliation, UGC, Gumroad, TikTok Shop). Certains élèves ont fait beaucoup plus, mais on ne te le promet pas — ça dépend de ta régularité.",
  },
  {
    question: "J'ai besoin de quel matériel ?",
    answer:
      "Juste un téléphone et un PC/Mac. Aucune caméra, aucun micro pro nécessaire. On utilise CapCut (gratuit), ElevenLabs (gratuit jusqu'à 10 000 caractères / mois) et Pexels/Higgsfield pour les visuels.",
  },
  {
    question: "Le kit, c'est quoi exactement ?",
    answer:
      "Un fichier organisé contenant : 100 scripts complets (hook, voix off, idée visuelle, caption, hashtags), un calendrier de publication sur 30 jours minute par minute, un guide pas-à-pas pour lancer le compte en 7 jours, et 20 prompts Higgsfield/Kling bonus pour générer des visuels.",
  },
  {
    question: "Et si je débute totalement ?",
    answer:
      "C'est exactement pour toi qu'il est conçu. Le guide \"Lance ton compte en 7 jours\" est littéralement une checklist quotidienne. Tu n'as qu'à suivre dans l'ordre. Aucune expérience nécessaire.",
  },
  {
    question: "Combien de temps faut-il par jour pour gérer ça ?",
    answer:
      "Avec la méthode batch (batcher tes vidéos le dimanche), tu peux tourner ton compte avec 4 à 6 heures par semaine. Soit 45 minutes par jour en moyenne.",
  },
  {
    question: "Est-ce que je peux revendre les scripts ?",
    answer:
      "Tu peux les utiliser sur tous TES comptes, à vie, sans limite. La revente ou redistribution du fichier original est interdite (sinon tu te fais bouger par le copyright Gumroad).",
  },
  {
    question: "Si ça ne me convient pas ?",
    answer:
      "Tu as 14 jours pour te faire rembourser, sans aucune question. C'est plus long que la loi française des 7 jours pour les produits digitaux. On préfère que tu sois 100% satisfait.",
  },
  {
    question: "Comment je reçois le kit après achat ?",
    answer:
      "Instantanément. Gumroad t'envoie un email avec le lien de téléchargement dès le paiement validé. Tu peux télécharger autant de fois que tu veux, à vie.",
  },
];

export interface BeforeAfter {
  label: string;
  before: string;
  after: string;
  delta: string;
}

export const BEFORE_AFTER: BeforeAfter[] = [
  { label: "Abonnés TikTok",         before: "0",      after: "23 400",  delta: "+23 400" },
  { label: "Vues / vidéo (moyenne)", before: "180",    after: "92 000",  delta: "x511" },
  { label: "Revenu mensuel",         before: "0 €",    after: "1 240 €", delta: "+1 240 €" },
  { label: "Heures de scripting",    before: "12h/sem", after: "0h/sem", delta: "-12h" },
];
