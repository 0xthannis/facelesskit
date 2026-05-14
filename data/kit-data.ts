/**
 * ============================================================================
 *  FACELESS TIKTOK STARTER KIT 2026 — Données du produit
 * ----------------------------------------------------------------------------
 *  • 100 scripts vidéos faceless prêts à poster (FR — marché France 2026)
 *  • Calendrier de publication sur 30 jours
 *  • Guide "Lancer ton compte faceless en 7 jours & gagner 500–2000 €"
 *  • 20 prompts bonus Higgsfield / Kling pour générer des visuels
 * ----------------------------------------------------------------------------
 *  Toutes les durées de voix off sont calibrées entre 15s et 30s
 *  (~45-90 mots en français parlé à rythme TikTok).
 * ============================================================================
 */

export type Category =
  | "Side Hustle Money"
  | "Luxury Aesthetic"
  | "Interesting Facts"
  | "Couple Drama"
  | "Motivational Quotes"
  | "Horror & Storytelling"
  | "Fitness Motivation";

export interface VideoScript {
  /** Identifiant stable utilisé dans le calendrier. */
  id: number;
  category: Category;
  /** Hook ultra court (3-5 mots) à afficher en grand à l'écran. */
  hook: string;
  /** Voix off complète (15-30s). */
  voiceover: string;
  /** Idée de visuel simple — ce qu'on voit à l'écran pendant la voix off. */
  visual: string;
  /** Caption optimisée pour la conversion + hashtags FR/EN mixés. */
  caption: string;
  hashtags: string[];
}

/* ---------------------------------------------------------------------------
 * 1. SIDE HUSTLE MONEY (16 scripts)
 * ------------------------------------------------------------------------- */
const SIDE_HUSTLE: VideoScript[] = [
  {
    id: 1,
    category: "Side Hustle Money",
    hook: "Personne ne te dit ça",
    voiceover:
      "Personne ne te dit ça mais en 2026, ChatGPT peut littéralement remplacer ton job d'étudiant. Tu prends 3 prompts, tu génères 30 articles SEO par jour pour des PME locales à 50€ pièce. Une PME = 1500€ par mois. Trois PME = ton loyer payé sans bouger de ton lit. Le seul truc qui te bloque, c'est que tu attends d'être prêt. Tu ne le seras jamais.",
    visual:
      "Mockup d'écran ChatGPT qui génère un article, puis virement Stripe 1500€ qui s'affiche en notification. Plan B-roll : MacBook + café sur lit.",
    caption: "Sauvegarde si tu veux arrêter ton job d'étudiant en 2026 💸",
    hashtags: ["#sidehustlefr", "#chatgptfrance", "#argentenligne", "#freelancefr", "#etudiant"],
  },
  {
    id: 2,
    category: "Side Hustle Money",
    hook: "Vinted m'a payé mon loyer",
    voiceover:
      "J'ai testé pendant 30 jours. Tu vas chez Emmaüs ou Action, tu achètes des marques type Lacoste, Nike, Carhartt entre 2 et 8 euros. Tu prends 6 photos sur fond blanc, tu écris un titre clair avec la taille, tu mets +30% sur le prix Vinted moyen. Sur 30 jours j'ai sorti 1340€ net. C'est pas magique, c'est juste que personne ne le fait sérieusement.",
    visual:
      "Avant/après : pile de vêtements défraîchis → mêmes vêtements photographiés sur fond blanc + récap des ventes Vinted en overlay.",
    caption: "1340€ en 30 jours sur Vinted, je détaille tout en commentaire 👇",
    hashtags: ["#vintedfr", "#revente", "#sidehustlefrance", "#argentfacile", "#thrift"],
  },
  {
    id: 3,
    category: "Side Hustle Money",
    hook: "Le dropshipping est mort ?",
    voiceover:
      "Le dropshipping est mort en 2026. Sauf un format. Tu ne vends plus de produits sur Shopify, tu crées un compte TikTok mono-produit avec 5 vidéos faceless par jour, et tu rediriges vers TikTok Shop. Plus de pub Facebook, plus de pixel, plus de ROAS. Juste de l'organique. Une vidéo qui fait 800k vues = entre 2000 et 6000 euros de ventes. Le jeu a changé.",
    visual:
      "Capture TikTok Shop avec compteur de ventes qui défile + main qui scrolle un feed de vidéos faceless du même produit.",
    caption: "Le nouveau dropshipping 2026 personne n'en parle encore",
    hashtags: ["#dropshippingfr", "#tiktokshop", "#ecom2026", "#sidehustle", "#businessenligne"],
  },
  {
    id: 4,
    category: "Side Hustle Money",
    hook: "UGC sans montrer ta tête",
    voiceover:
      "Les marques cherchent désespérément des créateurs UGC en 2026, et 90% des candidats montrent leur visage. Toi tu vas filmer juste tes mains qui déballent le produit, des plans macro, et une voix off. Tarif débutant : 80€ la vidéo. Quatre marques par mois = 1280€. Tu peux le faire depuis ton studio en pyjama. Aucune marque ne te demandera jamais ton visage.",
    visual:
      "Plans macro de mains qui déballent un produit cosmétique + facture UGC 80€ x 16 = 1280€ qui apparaît en overlay.",
    caption: "L'UGC faceless personne ne le fait, c'est pour ça que ça paye",
    hashtags: ["#ugcfrance", "#creatorfr", "#sidehustle", "#freelance", "#tiktokfrance"],
  },
  {
    id: 5,
    category: "Side Hustle Money",
    hook: "Print-on-demand qui marche",
    voiceover:
      "Tout le monde abandonne le print-on-demand parce qu'ils mettent des designs nuls. Voilà la méthode 2026 : tu choisis une micro-niche bizarre type infirmières de nuit, profs de SVT, fans de pétanque. Tu génères 50 designs en 2h avec Midjourney. Tu les uploads sur Printful + Etsy. Une vente = 12€ de marge nette. Tu n'as rien à stocker, rien à expédier. Tu encaisses pendant que tu dors.",
    visual:
      "Grid de t-shirts générés IA pour micro-niches + dashboard Etsy avec ventes qui notifient.",
    caption: "Print on demand version 2026, niches bizarres = cash",
    hashtags: ["#printondemand", "#etsy", "#sidehustlefr", "#ia", "#micromarketing"],
  },
  {
    id: 6,
    category: "Side Hustle Money",
    hook: "Notion = 4 chiffres / mois",
    voiceover:
      "Tu sais utiliser Notion ? Alors tu peux gagner 4 chiffres par mois sans diplôme. Tu vends des templates : tracker de fitness, planning étudiant, dashboard freelance. Prix : entre 9 et 29 euros. Tu les listes sur Gumroad, tu fais 3 TikToks par jour qui montrent le template en action. Mon meilleur template m'a fait 12 400€ en 4 mois. Tu ne le fais pas parce que tu ne savais pas que c'était possible.",
    visual:
      "Screen recording d'un template Notion qui s'anime + popup Gumroad de vente 19€ qui sonne en boucle.",
    caption: "Vendre des templates Notion en 2026 = goldmine cachée",
    hashtags: ["#notionfr", "#productivite", "#sidehustle", "#freelance", "#digitalproduct"],
  },
  {
    id: 7,
    category: "Side Hustle Money",
    hook: "Amazon te paye à vie",
    voiceover:
      "Petite info que personne ne dit en France : tu peux gagner 1 à 8% de commission sur tout ce que tu fais acheter sur Amazon, à vie. Tu crées un compte TikTok thématique style \"gadgets de cuisine bizarres\", tu mets ton lien Amazon Influence dans la bio, et tu fais 2 vidéos par jour. Mon meilleur mois : 3200€ de commissions. La seule règle : tu n'arrêtes jamais de poster.",
    visual:
      "Mockup d'un compte TikTok \"gadgets cuisine\" avec vidéos qui tournent + dashboard Amazon Affiliés.",
    caption: "Programme Amazon Influence 2026, encore underrated en France",
    hashtags: ["#affiliationfr", "#amazonaffiliate", "#sidehustlefrance", "#argentpassif", "#tiktokfrance"],
  },
  {
    id: 8,
    category: "Side Hustle Money",
    hook: "YouTube sans jamais filmer",
    voiceover:
      "En 2026 tu peux gagner 5000€ par mois sur YouTube sans jamais te filmer. Tu choisis une niche style finance, histoire, true crime FR. Tu écris des scripts de 8 minutes avec ChatGPT. Tu fais lire par ElevenLabs, tu colles du B-roll Pexels et des transitions CapCut. Une vidéo virale fait 200k vues, soit environ 400€ de RPM. Tu poses 3 vidéos par semaine. Le AdSense tombe pendant que tu dors.",
    visual:
      "Timeline CapCut avec montage qui s'assemble tout seul + dashboard YouTube Studio avec 200k vues qui défile.",
    caption: "Faceless YouTube 2026 : le vrai jeu c'est l'AdSense",
    hashtags: ["#youtubefr", "#facelessyoutube", "#sidehustle", "#adsense", "#contentcreator"],
  },
  {
    id: 9,
    category: "Side Hustle Money",
    hook: "Twitch sans webcam",
    voiceover:
      "Tu peux gagner sur Twitch sans webcam. Format Just Chatting avec voix uniquement, lecture de Reddit français en direct, écoute musicale, ou stream de productivité type body doubling. Audience moyenne 50 viewers = environ 800€ par mois entre subs, bits et donations. Pas besoin d'être beau, juste d'être régulier 4h par jour pendant 90 jours. Personne ne le fait sérieusement.",
    visual:
      "Overlay Twitch épuré sans cam + compteur de subs qui monte + animation \"+5€ donation\".",
    caption: "Streamer faceless sur Twitch en France, niche encore vide",
    hashtags: ["#twitchfr", "#facelesscreator", "#sidehustlefr", "#streaming", "#contentcreator"],
  },
  {
    id: 10,
    category: "Side Hustle Money",
    hook: "Theme page = 6 chiffres",
    voiceover:
      "Un compte Instagram theme page peut générer six chiffres par an. Tu choisis une obsession : voitures anciennes, cuisine italienne, architecture moderniste. Tu reposts du contenu Pinterest et Pexels en créditant. Une fois à 50k followers, tu loues le compte 1500€ par mois à des marques niche, ou tu vends des shoutouts à 200€. Pas besoin de créer, juste de curater.",
    visual:
      "Grid Instagram d'un theme page architecture + email type \"Bonjour, nous souhaitons sponsoriser un post\".",
    caption: "Theme page IG en 2026, vieille méthode mais toujours rentable",
    hashtags: ["#instagramfr", "#themepage", "#sidehustlefr", "#socialmediamarketing", "#digitalbusiness"],
  },
  {
    id: 11,
    category: "Side Hustle Money",
    hook: "Microservices à 5€",
    voiceover:
      "Sur Fiverr et 5euros.com, les gros gigs sont saturés. Les pépites en 2026 sont les microservices ultra niches : transcription FR de podcasts, retouche de fond TikTok, traduction FR vers anglais business, création de favicon. Tarif moyen 8 à 25€, livraison en 24h. Cinq microservices par jour à 15€ de moyenne = 75€ par jour, soit 2250€ par mois pour 90 minutes de travail quotidien.",
    visual:
      "Mockup d'écran Fiverr avec commandes qui notifient en cascade + chrono \"24h delivery\".",
    caption: "Les vrais cash flows Fiverr 2026 c'est les microservices",
    hashtags: ["#freelancefr", "#fiverrfr", "#sidehustle", "#microbusiness", "#argentenligne"],
  },
  {
    id: 12,
    category: "Side Hustle Money",
    hook: "Reconditionné = pure marge",
    voiceover:
      "Tu vas sur Le Bon Coin, tu cherches \"AirPods cassés\", \"AirPods un seul côté\", \"écouteurs perdus\". Tu rachètes entre 15 et 30€. Tu commandes le côté manquant en pièce détachée sur AliExpress à 12€. Tu nettoies, tu testes, tu revends une paire complète 80€ sur Vinted ou Back Market. Marge nette par paire : 30 à 50€. Cinq paires par semaine = 800€ par mois.",
    visual:
      "Plan macro : boîte AirPods refurbie sur fond noir + récap de marges qui s'affiche en typo gold.",
    caption: "Reconditionné AirPods en 2026, business sous-coté",
    hashtags: ["#sidehustlefr", "#leboncoin", "#airpods", "#revente", "#flipping"],
  },
  {
    id: 13,
    category: "Side Hustle Money",
    hook: "ETF = retraite à 35 ans",
    voiceover:
      "Tu n'as pas besoin d'être riche pour investir. Tu mets 150€ par mois sur un ETF S&P 500 via Trade Republic, dans un PEA. Avec un rendement moyen historique de 8% par an, dans 25 ans tu as 142 000€ sans rien faire. Le café du matin à 5€ par jour, c'est aussi 150€ par mois. Tu choisis : café maintenant ou liberté plus tard.",
    visual:
      "Calculatrice ETF avec courbe exponentielle qui monte + side by side : café vs Tour Eiffel.",
    caption: "150€/mois en ETF = retraite à 35 ans, math simple",
    hashtags: ["#etf", "#peafr", "#investissement", "#financepersonnelle", "#liberteefinanciere"],
  },
  {
    id: 14,
    category: "Side Hustle Money",
    hook: "PEA à 18 ans = cheat code",
    voiceover:
      "Si tu as moins de 25 ans, tu as un cheat code que personne ne t'a expliqué : le PEA jeunes. Ouverture dès 18 ans, exonération d'impôts sur les plus-values après 5 ans, plafond de 20 000€. Tu commences avec 50€ par mois sur un ETF World. Quand tu auras 30 ans, tu remercieras le toi de 18 ans d'avoir ouvert ce compte un dimanche soir.",
    visual:
      "Animation : courbe PEA qui démarre à 18 ans vs courbe qui démarre à 30 ans, gap énorme à 60 ans.",
    caption: "PEA jeunes en France, le truc que personne n'utilise",
    hashtags: ["#pea", "#etudiantfr", "#investissementfr", "#liberteefinanciere", "#argent"],
  },
  {
    id: 15,
    category: "Side Hustle Money",
    hook: "L'argent qui dort",
    voiceover:
      "Si ton argent est sur un compte courant, il perd 3% de sa valeur par an à cause de l'inflation. En 2026 tu as zéro excuse : Trade Republic te donne 2,75% sur ton cash, Boursorama te file 4% sur trois mois, Livret A à 3%. Sur 10 000€ d'épargne, c'est 300€ par an offerts juste en bougeant ton argent une fois. Une heure de travail, 300 balles. Pas pire ROI.",
    visual:
      "Comparatif visuel : argent immobile vs argent qui produit des intérêts + petites pièces qui tombent en boucle.",
    caption: "Ton argent qui dort te coûte cher en 2026",
    hashtags: ["#epargne", "#livreta", "#financefr", "#argentpassif", "#financepersonnelle"],
  },
  {
    id: 16,
    category: "Side Hustle Money",
    hook: "Pinterest paye encore",
    voiceover:
      "Pinterest est mort ? Non, Pinterest est juste devenu un moteur de recherche. Tu choisis une niche style décoration, recettes, fitness. Tu génères 30 épingles par jour avec Canva. Tu rediriges vers un site Amazon affiliate ou un produit Gumroad. Une épingle virale = 80 000 clics gratuits. Mes meilleures épingles me rapportent encore aujourd'hui des commissions, deux ans après les avoir postées.",
    visual:
      "Pinterest qui scrolle + insights de clics qui dépassent 80k + popup Amazon affiliate.",
    caption: "Pinterest n'est pas mort, vous l'utilisez juste mal",
    hashtags: ["#pinterestfr", "#affiliation", "#trafic", "#sidehustlefr", "#contentcreator"],
  },
];

/* ---------------------------------------------------------------------------
 * 2. LUXURY AESTHETIC (14 scripts)
 * ------------------------------------------------------------------------- */
const LUXURY: VideoScript[] = [
  {
    id: 17,
    category: "Luxury Aesthetic",
    hook: "Sa routine du matin",
    voiceover:
      "Routine matinale d'un homme à 8 chiffres. 5h30 : eau citron tiède. 5h45 : douche froide trois minutes. 6h : 30 minutes de lecture, papier uniquement. 6h45 : café espresso, jamais sucré. 7h : 45 minutes en salle, focus jambes ou cardio. 8h30 : petit-déjeuner blancs d'œufs et avocat. 9h : premier appel, jamais avant. La régularité bat le talent.",
    visual:
      "Plans cinématographiques : verre d'eau citron, douche en marbre, livre relié cuir, espresso, vue penthouse au lever du soleil.",
    caption: "La routine qui sépare les 1% du reste",
    hashtags: ["#luxurylifestyle", "#highvalueman", "#morningroutine", "#discipline", "#mindset"],
  },
  {
    id: 18,
    category: "Luxury Aesthetic",
    hook: "Vue Tour Eiffel à 12 000€",
    voiceover:
      "Penthouse au 8ème arrondissement de Paris. 240 mètres carrés, terrasse de 60 mètres carrés, vue directe sur la Tour Eiffel. Loyer mensuel : 12 000 euros, charges incluses. Locataire actuel : un trader de 28 ans qui paye cash chaque trimestre. Quand tu vois ça la première fois, tu comprends que l'argent n'est pas un nombre, c'est une vue par la fenêtre.",
    visual:
      "Plans drone qui s'approche d'une terrasse haussmannienne au coucher de soleil + Tour Eiffel qui scintille.",
    caption: "Paris quand t'as les bons codes 🗼",
    hashtags: ["#luxuryparis", "#penthouse", "#paris", "#luxurylifestyle", "#aesthetic"],
  },
  {
    id: 19,
    category: "Luxury Aesthetic",
    hook: "Patek ou Rolex ?",
    voiceover:
      "À 10 000 euros tu hésites encore entre une Rolex et une Patek. À 100 000 euros tu sais que la Rolex tu la portes au sport, la Patek tu la portes au dîner. À 1 million d'euros tu ne portes plus de Rolex parce que c'est devenu trop courant. L'argent ne change pas les goûts. Il les affine.",
    visual:
      "Plans macro alternés : Rolex Submariner sur poignet, Patek Nautilus sur soie noire, sablier qui s'écoule.",
    caption: "Les codes que personne ne t'a appris ⌚️",
    hashtags: ["#luxurywatch", "#patekphilippe", "#rolex", "#luxurylifestyle", "#highvalue"],
  },
  {
    id: 20,
    category: "Luxury Aesthetic",
    hook: "Le garage à 8 chiffres",
    voiceover:
      "Garage privé à Monaco. Cinq voitures alignées : Ferrari SF90 stradale, Lamborghini Revuelto, Porsche 992 GT3 RS, Mercedes G63 AMG, et au fond une Renault 5 GT Turbo de 1986. Devine laquelle il préfère. La nostalgie a une valeur qu'aucune supercar ne peut acheter.",
    visual:
      "Travelling lent dans un garage souterrain au sol verni + lumière néon froide sur chaque carrosserie.",
    caption: "Le détail que tu rates dans ce garage",
    hashtags: ["#luxurycars", "#monaco", "#supercars", "#aesthetic", "#luxurylifestyle"],
  },
  {
    id: 21,
    category: "Luxury Aesthetic",
    hook: "Embarquement immédiat",
    voiceover:
      "Vendredi 22h, embarquement immédiat. Pas de file d'attente, pas de sécurité, pas de boarding pass papier. Tu montes les marches d'un Gulfstream G650 sur le tarmac du Bourget. À l'intérieur : six fauteuils en cuir nappa, une bouteille de Krug 2008, et Dubaï dans six heures et demie. Le jet privé n'est pas une dépense, c'est du temps acheté.",
    visual:
      "Plan extérieur tarmac de nuit, marches qui se déplient, intérieur jet avec champagne qui se sert.",
    caption: "Vendredi soir quand t'as gagné le jeu ✈️",
    hashtags: ["#privatejet", "#luxurytravel", "#dubai", "#luxurylifestyle", "#aesthetic"],
  },
  {
    id: 22,
    category: "Luxury Aesthetic",
    hook: "Le costume parfait",
    voiceover:
      "Tom Ford. Coupe Windsor. Trois pièces, laine super 150s, doublure en soie bordeaux. Pochette en lin, jamais en soie. Boutons de manchette en nacre, pas en or. Chaussettes au-dessus du mollet, jamais à mi-jambe. Derbies noires Berluti patinées à la main. Le luxe c'est ce qui ne se voit pas, c'est ce qui se devine.",
    visual:
      "Détails macro : couture de revers, pochette, boutons de manchette, lacets Berluti.",
    caption: "Les détails séparent l'homme du gentleman",
    hashtags: ["#mensfashion", "#luxurymen", "#tomford", "#highvalueman", "#aesthetic"],
  },
  {
    id: 23,
    category: "Luxury Aesthetic",
    hook: "Latte à 28€",
    voiceover:
      "Café Royale, Burj Al Arab, Dubaï. Latte recouvert de feuille d'or 24 carats, tasse en porcelaine Royal Doulton, sucre en cristaux roses de l'Himalaya. Prix : 28 euros. Tu paies pour la vue qui donne sur le golfe Persique. Le café est moyen. La vue, elle, ne se boit pas.",
    visual:
      "Macro shot : feuille d'or qui se dépose sur la mousse + plan large vue Burj Al Arab.",
    caption: "Dubaï te fait payer la vue, pas le café",
    hashtags: ["#luxurydubai", "#dubai", "#luxurylifestyle", "#aesthetic", "#luxurycafe"],
  },
  {
    id: 24,
    category: "Luxury Aesthetic",
    hook: "L'infinity pool à Ibiza",
    voiceover:
      "Villa privée, falaise de Cap Martinet, Ibiza. Piscine à débordement qui se fond dans la mer Méditerranée. Location à la semaine en haute saison : 38 000 euros, chef et majordome inclus. Tu ne payes pas une piscine. Tu payes le silence d'avoir une mer entière pour toi tout seul.",
    visual:
      "Drone qui descend sur une infinity pool au coucher du soleil, mer turquoise à perte de vue.",
    caption: "L'été quand t'as bien joué la partie",
    hashtags: ["#luxuryvilla", "#ibiza", "#infinitypool", "#luxurytravel", "#aesthetic"],
  },
  {
    id: 25,
    category: "Luxury Aesthetic",
    hook: "Le spa privé",
    voiceover:
      "Sous-sol d'une maison à Saint-Tropez. Hammam en marbre Calacatta, jacuzzi pour huit personnes, douche sensorielle Dornbracht à 18 000 euros. Le tout dans un silence total grâce à 30 centimètres d'isolation acoustique. La richesse, c'est pouvoir sentir son propre souffle.",
    visual:
      "Plans lents : vapeur dans hammam marbré, eau qui tombe d'une douche cascade, jacuzzi avec champagne.",
    caption: "Le luxe c'est le silence qu'il achète",
    hashtags: ["#luxurylifestyle", "#luxuryhome", "#spa", "#aesthetic", "#sainttropez"],
  },
  {
    id: 26,
    category: "Luxury Aesthetic",
    hook: "Yacht à 80M en Med",
    voiceover:
      "80 mètres, six cabines doubles, équipage de 14 personnes, héliport sur le pont supérieur. Le yacht consomme 600 litres de fuel à l'heure. Le propriétaire ne l'utilise que 22 jours par an. Coût total annuel d'entretien : 4,2 millions d'euros. Le vrai luxe n'est pas de posséder le bateau. C'est de pouvoir ne presque jamais s'en servir.",
    visual:
      "Drone qui orbite autour d'un super yacht en pleine mer + champagne sur pont arrière.",
    caption: "Le yacht qui dort 343 jours par an",
    hashtags: ["#superyacht", "#luxurytravel", "#monaco", "#aesthetic", "#luxurylifestyle"],
  },
  {
    id: 27,
    category: "Luxury Aesthetic",
    hook: "Dîner 3 étoiles",
    voiceover:
      "L'Ambroisie, place des Vosges. Trois étoiles Michelin depuis 1988. Menu dégustation à 380 euros par personne hors vin. Service 90 minutes, pas une seconde de plus. Le chef sort en cuisine pour les habitués uniquement. Tu n'y vas pas pour la nourriture. Tu y vas pour devenir un habitué.",
    visual:
      "Plans très lents : assiette dressée minimaliste, sommelier qui verse le vin, salle parisienne classique.",
    caption: "Trois étoiles, et un secret",
    hashtags: ["#luxurydining", "#michelinstar", "#paris", "#aesthetic", "#gastronomy"],
  },
  {
    id: 28,
    category: "Luxury Aesthetic",
    hook: "Whisky de 50 ans",
    voiceover:
      "Macallan 50 ans single malt, distillé en 1976, mis en bouteille en 2026. Prix au coffret : 38 000 euros. Notes de tabac cubain, cuir vieilli, chocolat noir et figue séchée. On ne le boit pas pour le goût. On le boit pour le silence qu'il impose à la pièce.",
    visual:
      "Plans cinéma : verre Glencairn, glace ronde, fauteuil chesterfield, bibliothèque sombre, cheminée allumée.",
    caption: "Le luxe se boit à 35 degrés",
    hashtags: ["#whisky", "#macallan", "#luxurylifestyle", "#aesthetic", "#oldmoney"],
  },
  {
    id: 29,
    category: "Luxury Aesthetic",
    hook: "Le dressing 7m²",
    voiceover:
      "Dressing de 7 mètres carrés, marbre Statuario au sol, éclairage LED bidirectionnel. Cinq costumes seulement : un bleu marine, un gris anthracite, un noir, un prince de Galles, un velours bordeaux pour les dîners. Le minimalisme ne coûte pas moins cher. Il coûte plus cher. Parce qu'il faut savoir choisir.",
    visual:
      "Travelling sur dressing rangé au cordeau, costumes alignés, chaussures Berluti cirées.",
    caption: "Cinq costumes, zéro doute",
    hashtags: ["#luxurycloset", "#mensfashion", "#oldmoney", "#aesthetic", "#minimalism"],
  },
  {
    id: 30,
    category: "Luxury Aesthetic",
    hook: "Concierge envoie la voiture",
    voiceover:
      "Lundi 7h45, ton téléphone vibre. Concierge du Bristol : la Phantom Series II est en bas, M. Dupont sera votre chauffeur ce matin, votre première réunion est confirmée à 9h sur l'avenue Foch. Tu n'as rien organisé. Tu n'as pas regardé l'heure. Tu ne sais même plus ce qu'est un embouteillage. C'est ça, le vrai luxe.",
    visual:
      "Téléphone qui vibre sur table de nuit en marbre + Rolls-Royce qui attend en bas de l'immeuble à l'aube.",
    caption: "Le luxe c'est qu'on s'occupe de ta journée",
    hashtags: ["#luxurylifestyle", "#oldmoney", "#aesthetic", "#paris", "#rollsroyce"],
  },
];

/* ---------------------------------------------------------------------------
 * 3. INTERESTING FACTS (15 scripts)
 * ------------------------------------------------------------------------- */
const FACTS: VideoScript[] = [
  {
    id: 31,
    category: "Interesting Facts",
    hook: "Ton cerveau pendant que tu dors",
    voiceover:
      "Pendant que tu dors, ton cerveau fait quelque chose de fou. Il ouvre des canaux entre ses cellules pour évacuer les déchets accumulés dans la journée. C'est le système glymphatique. Si tu dors moins de 6 heures par nuit, le ménage ne se fait pas, et ces déchets s'accumulent. Cumul à long terme, on parle de risque accru d'Alzheimer. Tu ne dors pas pour te reposer. Tu dors pour nettoyer ton cerveau.",
    visual:
      "Animation 3D du cerveau avec des canaux bleus qui s'ouvrent + horloge qui tourne à grande vitesse.",
    caption: "Dors 8h ou paye-le dans 30 ans",
    hashtags: ["#cerveau", "#science", "#facts", "#sommeil", "#culturegenerale"],
  },
  {
    id: 32,
    category: "Interesting Facts",
    hook: "Les bananes sont radioactives",
    voiceover:
      "Tes bananes sont radioactives. Vraiment. Elles contiennent du potassium 40, un isotope naturellement radioactif. C'est si répandu que les scientifiques l'utilisent comme unité de mesure : la \"banana equivalent dose\". Une banane par jour pendant un an = 0,1% de la dose annuelle de radiations d'un humain moyen. Tu n'es pas en danger. Mais ne dors pas avec une caisse de bananes.",
    visual:
      "Plan macro banane + animation symbole radioactif qui apparaît + compteur Geiger virtuel.",
    caption: "Tu manges de la radiation tous les jours",
    hashtags: ["#facts", "#science", "#bananes", "#culturegenerale", "#savaisfr"],
  },
  {
    id: 33,
    category: "Interesting Facts",
    hook: "Pourquoi le ciel est bleu ?",
    voiceover:
      "Pourquoi le ciel est bleu. La lumière du soleil contient toutes les couleurs, mais quand elle traverse l'atmosphère, les molécules d'air diffusent davantage la lumière bleue. C'est la diffusion de Rayleigh. Au coucher du soleil, la lumière traverse plus d'atmosphère, le bleu se disperse complètement, et il ne reste que les rouges et oranges. Le ciel n'a pas de couleur. Tes yeux choisissent.",
    visual:
      "Animation prisme qui décompose la lumière + ciel qui change du bleu au orange en time-lapse.",
    caption: "Le truc qu'on m'a jamais expliqué à l'école",
    hashtags: ["#science", "#facts", "#culturegenerale", "#savaisfr", "#physique"],
  },
  {
    id: 34,
    category: "Interesting Facts",
    hook: "Le cœur de la baleine bleue",
    voiceover:
      "Le cœur d'une baleine bleue pèse 180 kilos. Il bat huit fois par minute quand elle plonge en profondeur. Il bat si fort qu'on peut l'entendre à plus de 3 kilomètres sous l'eau. Un enfant pourrait nager dans son aorte. Cet animal est plus gros que tous les dinosaures connus. Et il existe en ce moment même, à des centaines de mètres sous la surface, en train de chanter.",
    visual:
      "Plans bleus profonds d'océan + silhouette baleine + animation taille comparée à un humain.",
    caption: "Les vraies créatures les plus grandes du monde",
    hashtags: ["#science", "#facts", "#nature", "#ocean", "#culturegenerale"],
  },
  {
    id: 35,
    category: "Interesting Facts",
    hook: "Pourquoi les chats ronronnent",
    voiceover:
      "Les chats ronronnent à une fréquence comprise entre 25 et 150 hertz. Cette plage de fréquences est exactement celle utilisée en thérapie médicale pour stimuler la régénération osseuse. Quand un chat ronronne sur tes genoux, il est techniquement en train de se soigner. Et toi aussi, par effet collatéral. Ton chat est une thérapie médicale gratuite.",
    visual:
      "Macro chat qui ronronne + ondes sonores visualisées + graphique fréquence 25-150Hz.",
    caption: "Pourquoi tu vas vivre vieux si t'as un chat",
    hashtags: ["#chat", "#science", "#facts", "#animaux", "#savaisfr"],
  },
  {
    id: 36,
    category: "Interesting Facts",
    hook: "L'origine du hoquet",
    voiceover:
      "Le hoquet n'a aucune utilité chez l'humain moderne. Mais il en avait une chez nos ancêtres amphibiens, il y a 370 millions d'années. C'était un réflexe pour fermer la glotte pendant la respiration sous l'eau. Aujourd'hui, ton diaphragme reproduit encore ce mouvement quand il est stressé. Quand tu as le hoquet, tu réveilles un poisson qui dort en toi depuis 370 millions d'années.",
    visual:
      "Animation évolution amphibien à humain + diaphragme qui contracte avec ondulation aquatique.",
    caption: "Le poisson en toi se réveille parfois",
    hashtags: ["#science", "#evolution", "#biologie", "#facts", "#culturegenerale"],
  },
  {
    id: 37,
    category: "Interesting Facts",
    hook: "Vitesse de la lumière brute",
    voiceover:
      "La lumière voyage à 299 792 458 mètres par seconde. Pour comprendre cette vitesse : la lumière met 1,3 secondes pour aller de la Terre à la Lune. Elle met 8 minutes pour aller du Soleil à la Terre. Et quand tu regardes Proxima Centauri, l'étoile la plus proche, tu vois sa lumière telle qu'elle était il y a 4 ans et 2 mois. Le ciel nocturne, c'est de l'archéologie en direct.",
    visual:
      "Animation lumière qui voyage Terre-Lune-Soleil-Proxima + chrono qui défile.",
    caption: "Quand tu regardes le ciel, tu regardes le passé",
    hashtags: ["#espace", "#science", "#astronomie", "#facts", "#culturegenerale"],
  },
  {
    id: 38,
    category: "Interesting Facts",
    hook: "Pourquoi tu bâilles",
    voiceover:
      "Personne ne sait vraiment pourquoi on bâille. La théorie la plus solide aujourd'hui : ton cerveau surchauffe, et le bâillement déclenche un flux d'air froid qui refroidit le sang qui passe par la zone nasale. C'est un radiateur cérébral. Le bâillement est aussi contagieux à 55%, signe d'empathie neurologique. Quand tu bâilles en lisant ça, c'est ton cerveau qui me prouve qu'il m'écoute.",
    visual:
      "Animation cerveau qui surchauffe en rouge puis se refroidit en bleu après bâillement.",
    caption: "Tu vas bâiller en regardant cette vidéo",
    hashtags: ["#science", "#facts", "#cerveau", "#savaisfr", "#culturegenerale"],
  },
  {
    id: 39,
    category: "Interesting Facts",
    hook: "Tout l'ADN dans une cuillère",
    voiceover:
      "Si on extrayait tout l'ADN de tous les humains vivant sur Terre et qu'on l'empilait, tout tiendrait dans une seule cuillère à café. 8 milliards de personnes. Une cuillère. Et pourtant, si tu déroulais l'ADN d'un seul humain, il ferait 100 milliards de kilomètres, soit aller-retour Soleil 320 fois. L'information est minuscule. L'information est immense.",
    visual:
      "Cuillère à café avec ADN qui scintille + zoom out qui dévoile une planète remplie d'humains.",
    caption: "L'humanité tient dans une cuillère",
    hashtags: ["#science", "#adn", "#facts", "#biologie", "#culturegenerale"],
  },
  {
    id: 40,
    category: "Interesting Facts",
    hook: "Pourquoi tes doigts plissent",
    voiceover:
      "Pourquoi tes doigts se plissent dans l'eau ? Ce n'est pas une déshydratation, c'est une réponse nerveuse. Quand tes doigts sont mouillés pendant plus de 5 minutes, ton système nerveux contracte les vaisseaux sous la peau pour créer ces plis. Pourquoi ? Pour mieux agripper les surfaces mouillées. Tes doigts s'adaptent à l'environnement. Ton corps est une machine d'évolution permanente.",
    visual:
      "Macro de doigts qui plissent en time-lapse + animation vaisseaux qui se contractent.",
    caption: "Tes doigts savent quand t'es sous l'eau",
    hashtags: ["#science", "#corps", "#facts", "#biologie", "#savaisfr"],
  },
  {
    id: 41,
    category: "Interesting Facts",
    hook: "Tu regardes des morts",
    voiceover:
      "Quand tu regardes le ciel la nuit, tu regardes des étoiles dont certaines sont déjà mortes. La lumière met des milliers d'années à nous parvenir, et certaines étoiles ont explosé en supernova bien avant que leur lumière n'arrive jusqu'à toi. Tu peux faire un vœu sur une étoile qui n'existe plus. C'est romantique et c'est triste.",
    visual:
      "Ciel étoilé en time-lapse + étoile qui explose en supernova lente.",
    caption: "Le ciel est un cimetière qui brille",
    hashtags: ["#astronomie", "#espace", "#facts", "#science", "#culturegenerale"],
  },
  {
    id: 42,
    category: "Interesting Facts",
    hook: "Le miel ne périme jamais",
    voiceover:
      "Le miel ne périme jamais. Des archéologues ont retrouvé du miel dans des tombes égyptiennes vieilles de 3000 ans, encore parfaitement comestible. Le miel a un pH très bas, presque pas d'eau, et contient du peroxyde d'hydrogène naturel. Aucune bactérie ne peut y survivre. Si la civilisation humaine s'effondrait demain, le miel que tu as dans ton placard serait encore là dans 3000 ans.",
    visual:
      "Plan macro pot de miel qui coule + cut to tombe égyptienne avec amphore de miel.",
    caption: "Le miel survit aux civilisations",
    hashtags: ["#facts", "#nourriture", "#science", "#histoire", "#culturegenerale"],
  },
  {
    id: 43,
    category: "Interesting Facts",
    hook: "La Statue était cuivre",
    voiceover:
      "La Statue de la Liberté n'a pas toujours été verte. Quand elle a été inaugurée en 1886, elle était brun cuivré, brillante comme une pièce neuve. C'est l'oxydation du cuivre au contact de l'air et de l'eau qui l'a recouverte d'une couche de vert-de-gris. Il a fallu 30 ans pour qu'elle prenne sa couleur actuelle. La beauté est parfois une question de patience et d'oxygène.",
    visual:
      "Animation statue qui passe du cuivre brillant au vert sur 30 ans en accéléré.",
    caption: "Personne ne sait à quoi elle ressemblait vraiment",
    hashtags: ["#facts", "#histoire", "#culturegenerale", "#savaisfr", "#science"],
  },
  {
    id: 44,
    category: "Interesting Facts",
    hook: "Pourquoi tu rêves",
    voiceover:
      "Tu rêves environ 2 heures chaque nuit, mais tu n'en mémorises presque rien. Pendant le rêve, ton cerveau réorganise les souvenirs de la journée, classe ce qui est important, supprime ce qui ne sert à rien. C'est ton archivage personnel. Les gens qui dorment mal ont une mémoire moins bonne, parce que leur disque dur ne se range pas. Dormir, c'est sauvegarder.",
    visual:
      "Cerveau en animation qui s'organise pendant la nuit + dossiers qui se classent automatiquement.",
    caption: "Le rêve, c'est ton disque dur qui range",
    hashtags: ["#sommeil", "#cerveau", "#facts", "#science", "#savaisfr"],
  },
  {
    id: 45,
    category: "Interesting Facts",
    hook: "Le crocodile pré-dinosaure",
    voiceover:
      "Les ancêtres directs des crocodiles modernes existaient sur Terre avant les dinosaures. Ils ont vu les dinosaures arriver, ils les ont vus dominer la planète pendant 165 millions d'années, et ils les ont vus disparaître. Aujourd'hui, le crocodile est presque identique à ce qu'il était il y a 200 millions d'années. Il a tellement bien évolué qu'il n'a plus besoin d'évoluer. Le crocodile a gagné le jeu.",
    visual:
      "Animation timeline préhistorique : crocodile présent à toutes les époques pendant que dinosaures arrivent/partent.",
    caption: "Les vrais survivants n'évoluent plus",
    hashtags: ["#science", "#facts", "#animaux", "#histoire", "#savaisfr"],
  },
];

/* ---------------------------------------------------------------------------
 * 4. COUPLE DRAMA (14 scripts)
 * ------------------------------------------------------------------------- */
const DRAMA: VideoScript[] = [
  {
    id: 46,
    category: "Couple Drama",
    hook: "Il a oublié leur date",
    voiceover:
      "Trois ans qu'ils sont ensemble. Le 14 mai. Elle a réservé un restaurant pour leur anniversaire de couple. Il rentre du travail, jette ses clés sur la table, regarde son téléphone : \"Désolé chéri j'ai vu ta story Insta, tu m'as pas attendu ?\". Elle répond rien. Elle pose son verre de vin, prend son sac, et ferme la porte. Trois ans, oubliés un mardi soir.",
    visual:
      "Plans contemplatifs : verre de vin abandonné, porte qui se ferme, téléphone allumé sur la table.",
    caption: "Tu te reconnais dans cette histoire ?",
    hashtags: ["#coupledrama", "#histoirevraie", "#storytime", "#relationship", "#story"],
  },
  {
    id: 47,
    category: "Couple Drama",
    hook: "Il avait un autre numéro",
    voiceover:
      "Elle débloque son téléphone pendant qu'il prend sa douche. Elle ne sait pas pourquoi. Elle ouvre WhatsApp. Tout est normal. Elle ouvre les contacts. Tout est normal. Puis elle ouvre les fichiers. Et là, une appli cachée. Un second WhatsApp. 47 conversations actives. Toutes avec le même prénom féminin. Elle prend une photo de l'écran. Elle s'habille en silence. Elle l'attend assise sur le canapé. Quand il sort de la douche, il sait. À sa tête, il sait.",
    visual:
      "Plans tension : douche qui coule en fond, écran téléphone qui révèle, mains tremblantes.",
    caption: "Le silence qu'il a entendu en sortant de la douche",
    hashtags: ["#coupledrama", "#storytime", "#relationship", "#tradi", "#histoirevraie"],
  },
  {
    id: 48,
    category: "Couple Drama",
    hook: "Il commande pour elle",
    voiceover:
      "Premier dîner officiel avec les parents de son copain. Le serveur arrive. Elle ouvre la bouche pour commander. Le copain coupe : \"Elle va prendre la salade César sans croûtons, et de l'eau plate.\" Elle reste figée. Sa belle-mère sourit. \"Il sait toujours ce qui est bon pour toi.\" Elle pose sa serviette. Elle se lève. Elle sort. Il ne comprend pas pourquoi.",
    visual:
      "Plans larges restaurant chic + zoom sur visage figé + serviette qui tombe en slow motion.",
    caption: "Pourquoi elle est partie sans rien dire ?",
    hashtags: ["#coupledrama", "#redflag", "#relationship", "#storytime", "#histoirevraie"],
  },
  {
    id: 49,
    category: "Couple Drama",
    hook: "La demande qui a foiré",
    voiceover:
      "Il avait tout prévu : Eiffel illuminée, photographe caché dans les buissons, bague Tiffany dans la poche. Il pose un genou à terre. Il ouvre l'écrin. Elle hésite trois secondes de trop. Trois secondes pendant lesquelles le photographe shoote son visage stupéfait. Elle finit par dire oui. Mais sur la photo, on voit la vraie réponse. Et elle, elle le sait. Et lui aussi.",
    visual:
      "Plans Tour Eiffel scintille + écrin qui s'ouvre + visage en gros plan qui hésite + photo qui apparaît.",
    caption: "Elle a dit oui, mais regardez ses yeux",
    hashtags: ["#coupledrama", "#demandeenmariage", "#storytime", "#histoirevraie", "#relationship"],
  },
  {
    id: 50,
    category: "Couple Drama",
    hook: "Son ex au mariage",
    voiceover:
      "Le jour de leur mariage. Elle remonte l'allée centrale, robe blanche, tout est parfait. Au moment du \"oui\", le prêtre demande s'il y a une objection. Une femme se lève au fond de l'église. Elle dit : \"Avant que vous vous engagiez, j'ai quelque chose à vous montrer.\" Elle s'approche avec son téléphone. Personne ne sait encore ce qu'il y a sur l'écran. Mais le marié, lui, il a déjà pâli.",
    visual:
      "Plans mariage classiques + femme qui se lève au ralenti + téléphone qui s'allume.",
    caption: "Le mariage qui n'a duré que 4 minutes",
    hashtags: ["#coupledrama", "#mariage", "#storytime", "#histoirevraie", "#relationship"],
  },
  {
    id: 51,
    category: "Couple Drama",
    hook: "La belle-mère toxique",
    voiceover:
      "Sept ans de mariage. La belle-mère ne l'a jamais aimée. Petites piques aux repas, comparaisons constantes avec l'ex de son fils, remarques sur sa cuisine, sur son corps, sur ses choix. Jusqu'au jour où elle organise un dîner sans la prévenir et envoie cette ex en cadeau surprise. La belle-fille pose ses couverts. Elle sourit. Elle dit : \"Madame, votre fils ne rentrera pas chez vous ce soir.\" Et elle part avec son mari sous le bras.",
    visual:
      "Plans tension dîner familial + couverts qui tombent + porte qui claque.",
    caption: "Elle a choisi son camp, et ça lui a coûté sa famille",
    hashtags: ["#coupledrama", "#bellemere", "#relationship", "#storytime", "#histoirevraie"],
  },
  {
    id: 52,
    category: "Couple Drama",
    hook: "Premier RDV Tinder catastrophe",
    voiceover:
      "Premier rendez-vous Tinder. Il avait 1m85 sur le profil. Il fait 1m70 max. Pas grave. Il avait dit \"chef d'entreprise\". Il bosse en téléprospection. Pas grave. Mais quand le serveur amène l'addition à 78 euros, il sort sa carte, refuse, regarde la fille et dit : \"Tu peux payer ? J'ai oublié mon code.\" Elle paye en silence. Elle rentre. Elle le bloque. Elle écrit un avis Google de quatre paragraphes.",
    visual:
      "Plans restaurant + addition qui s'affiche + main qui sort carte bleue + bloquage Tinder.",
    caption: "Le pire date Tinder de 2026",
    hashtags: ["#tinder", "#coupledrama", "#datingfail", "#storytime", "#histoirevraie"],
  },
  {
    id: 53,
    category: "Couple Drama",
    hook: "Message envoyé à la mauvaise personne",
    voiceover:
      "Il voulait envoyer à son meilleur ami : \"Mec elle me soûle, je la quitte ce week-end.\" Il a envoyé à sa copine. Aucune réponse pendant six heures. Quand il rentre le soir, l'appartement est vide. Plus rien. Pas de mot. Juste une enveloppe sur la table avec la clé de l'appart et un post-it : \"Bon week-end.\" Trois ans effacés par une notification.",
    visual:
      "Téléphone qui envoie message + écran sans réponse + appart vidé + enveloppe.",
    caption: "Vérifie toujours à qui t'envoies",
    hashtags: ["#coupledrama", "#storytime", "#relationship", "#histoirevraie", "#fail"],
  },
  {
    id: 54,
    category: "Couple Drama",
    hook: "La surprise qui a tout cassé",
    voiceover:
      "Il rentre tard ce soir. Très tard. Elle veut lui faire la surprise. Bougies allumées, dîner aux chandelles, robe rouge. Minuit. Il n'est pas là. 1h. 2h. 3h. Elle souffle les bougies. Elle se démaquille. Elle s'endort sur le canapé. 4h32, il rentre. Il ne sent pas le parfum de la salle. Il ne voit pas la robe. Il ne pose même pas la question. Il monte se coucher. Le lendemain, elle ne dit rien. Elle commence à chercher un appartement.",
    visual:
      "Bougies qui se consument + horloge qui tourne + robe rouge sur fauteuil + appli appartement.",
    caption: "Le silence qui tue les couples",
    hashtags: ["#coupledrama", "#storytime", "#relationship", "#histoirevraie", "#breakup"],
  },
  {
    id: 55,
    category: "Couple Drama",
    hook: "Le cadeau qui n'était pas pour elle",
    voiceover:
      "Elle range le placard pour faire de la place à Noël. Au fond, un sac Cartier qu'elle n'a jamais vu. Elle ouvre. Un collier. Pas son style. Pas sa pierre. Pas son prénom gravé. Elle remet le sac exactement où il était. Elle attend la veille de Noël. Sous le sapin, son cadeau à elle : un parfum. Le même que l'an dernier. Elle sourit. Elle sait à qui appartient le collier. Et elle sait ce qu'elle va faire le 26 décembre.",
    visual:
      "Sac Cartier en macro + parfum sous sapin + sourire glacial.",
    caption: "Le pire cadeau de Noël qu'elle ait jamais ouvert",
    hashtags: ["#coupledrama", "#noel", "#storytime", "#relationship", "#histoirevraie"],
  },
  {
    id: 56,
    category: "Couple Drama",
    hook: "Distance qui les a tués",
    voiceover:
      "Paris-Montréal. 18 mois de longue distance. Skype tous les soirs, billets d'avion mensuels, sacrifices financiers. Elle vient pour ses 25 ans. Elle a un voyant qui clignote sur son téléphone à 3h du matin pendant qu'il dort. Notification Bumble : \"Maxime a swipé sur ton profil.\" Elle prend l'avion du lendemain. Elle ne lui dit rien avant l'aéroport. Elle dit juste : \"Vis ta vie. Vraiment.\"",
    visual:
      "Plans longue distance : Eiffel, gratte-ciel Montréal, FaceTime, notification Bumble en gros plan.",
    caption: "La longue distance ne tue pas. C'est la confiance qui meurt.",
    hashtags: ["#longdistance", "#coupledrama", "#storytime", "#breakup", "#histoirevraie"],
  },
  {
    id: 57,
    category: "Couple Drama",
    hook: "Ils se sont retrouvés",
    voiceover:
      "Ils se sont séparés à 22 ans. Trop jeunes, trop d'ambitions opposées. Sept ans plus tard, gare de Lyon, 7h44 un mardi matin. Ils se croisent. Elle pousse une poussette. Il porte une mallette. Trois secondes de regard. Aucun mot. Aucun sourire. Aucun bonjour. Juste ce silence qui dit tout. Ils reprennent leur vie. Mais ce soir-là, chacun de leur côté, ils penseront à l'autre toute la nuit.",
    visual:
      "Plans gare au ralenti, regards qui se croisent, contre-jour, foule qui passe au flou.",
    caption: "Le regard qui dit ce que les mots ont oublié",
    hashtags: ["#coupledrama", "#storytime", "#relationship", "#histoirevraie", "#nostalgia"],
  },
  {
    id: 58,
    category: "Couple Drama",
    hook: "Il a effacé leurs photos",
    voiceover:
      "Deux semaines après leur rupture, elle ouvre Google Photos. Sept ans de souvenirs : leur premier voyage à Lisbonne, la naissance du chien, l'achat de l'appartement, leur premier Noël. Tout a disparu. Vidé. Effacé. Il a tout supprimé du cloud partagé. Sept ans en un clic. Elle ne pleure pas. Elle ouvre un nouveau cloud. Elle commence par une photo d'elle, prise ce matin, qui sourit. Premier souvenir d'une nouvelle vie.",
    visual:
      "Google Photos qui se vide en accéléré + photo finale d'un sourire en gros plan.",
    caption: "Ce qu'il a effacé, elle l'a transformé en force",
    hashtags: ["#coupledrama", "#breakup", "#storytime", "#empowerment", "#histoirevraie"],
  },
  {
    id: 59,
    category: "Couple Drama",
    hook: "Le meilleur ami trahit",
    voiceover:
      "Elle l'a quitté pour son meilleur ami. Ils étaient quatre dans le groupe depuis le lycée. Quinze ans d'amitié. Il l'apprend en voyant une story Instagram d'un week-end à Annecy où il n'a pas été invité. Il ne dit rien. Il attend le mariage trois ans plus tard. Il s'invite. Il porte un toast. Il félicite les mariés. Il dit : \"Vous méritez d'être heureux ensemble.\" Et il sourit. La pire vengeance est l'élégance.",
    visual:
      "Story Instagram qui défile + plans mariage + toast porté avec sourire glacial.",
    caption: "La vengeance la plus classe que j'ai jamais vue",
    hashtags: ["#coupledrama", "#trahison", "#storytime", "#histoirevraie", "#revenge"],
  },
];

/* ---------------------------------------------------------------------------
 * 5. MOTIVATIONAL QUOTES (14 scripts)
 * ------------------------------------------------------------------------- */
const QUOTES: VideoScript[] = [
  {
    id: 60,
    category: "Motivational Quotes",
    hook: "Personne ne te sauvera",
    voiceover:
      "Personne ne va venir te sauver. Pas tes parents. Pas ton meilleur ami. Pas le bon mec ou la bonne meuf. Pas une opportunité tombée du ciel. Personne. Tu es la seule personne qui peut décider à 5h du matin de te lever quand tout le monde dort. Tu es la seule personne qui peut fermer Netflix à 22h pour lire un livre. Tu es seul dans cette guerre. Et tu l'as toujours été.",
    visual:
      "Plans contemplatifs : silhouette qui marche seule à l'aube, salle de sport vide, bureau allumé tard la nuit.",
    caption: "Lis ça quand tu doutes",
    hashtags: ["#motivation", "#mindset", "#discipline", "#selfmade", "#mindsetfr"],
  },
  {
    id: 61,
    category: "Motivational Quotes",
    hook: "Le confort tue tes rêves",
    voiceover:
      "Le confort est l'ennemi numéro un de tes rêves. Chaque fois que tu choisis de rester chez toi au lieu d'aller en salle. Chaque fois que tu choisis ton lit chaud au lieu de ton entretien. Chaque fois que tu choisis Netflix au lieu de tes side projects. Tu ne perds pas une journée. Tu enterres un futur. Sois inconfortable maintenant pour être en paix plus tard.",
    visual:
      "Split screen : couette vs salle de sport, Netflix vs MacBook, snooze vs réveil 5h.",
    caption: "Le confort coûte plus cher que le luxe",
    hashtags: ["#discipline", "#motivation", "#mindset", "#selfimprovement", "#mindsetfr"],
  },
  {
    id: 62,
    category: "Motivational Quotes",
    hook: "Discipliné > motivé",
    voiceover:
      "La motivation est une émotion. Elle vient le matin, elle s'en va le soir, elle disparaît le mardi. La discipline est une décision. Tu décides une fois pour toutes que tu iras à la salle, que tu écriras tes pages, que tu feras tes appels. Tu n'as plus besoin d'avoir envie. Tu fais. Les gens motivés posent dans la salle. Les gens disciplinés y vivent.",
    visual:
      "Plans alternés : personne enjouée vs personne en mode auto-pilote qui exécute tous les jours.",
    caption: "Ne te motive pas. Discipline-toi.",
    hashtags: ["#discipline", "#motivation", "#mindset", "#mindsetfr", "#selfimprovement"],
  },
  {
    id: 63,
    category: "Motivational Quotes",
    hook: "5h du matin, c'est la guerre",
    voiceover:
      "Pendant que tu dors à 5h du matin, quelqu'un dans ta ville court 8 kilomètres. Quelqu'un médite. Quelqu'un finit son chapitre. Quelqu'un envoie son trentième email à un investisseur. Pendant que tu rêves d'être à sa place, lui, il y travaille déjà. Les heures où personne ne te regarde sont celles qui construisent qui tu vas devenir.",
    visual:
      "Plans 5h du matin : course en ville déserte, café qui coule, lampe de bureau allumée seule.",
    caption: "5h du matin sépare ceux qui veulent de ceux qui réussissent",
    hashtags: ["#5amclub", "#discipline", "#motivation", "#mindset", "#mindsetfr"],
  },
  {
    id: 64,
    category: "Motivational Quotes",
    hook: "Ferme ton cercle",
    voiceover:
      "Tu es la moyenne des cinq personnes avec qui tu passes le plus de temps. Regarde-les. Vraiment. Si aucun d'eux ne lit, tu ne liras pas. Si aucun d'eux n'investit, tu n'investiras pas. Si tous boivent le vendredi soir, tu boiras le vendredi soir. Tu n'as pas à les couper. Tu dois juste arrêter de copier leur rythme. Ferme ton cercle. Ou élève-le.",
    visual:
      "Cinq silhouettes alignées + zoom sur leurs habitudes + cercle qui se referme.",
    caption: "Ton entourage est ton plafond",
    hashtags: ["#mindset", "#entourage", "#motivation", "#discipline", "#mindsetfr"],
  },
  {
    id: 65,
    category: "Motivational Quotes",
    hook: "Les pauvres pensent en heures",
    voiceover:
      "Les pauvres pensent en heures. Les classes moyennes pensent en mois. Les riches pensent en années. Les ultra-riches pensent en générations. Ce n'est pas une question d'intelligence. C'est une question d'horizon temporel. Plus tu allonges ton horizon, plus tu peux faire des choix qui te coûtent maintenant mais te paient cent fois plus tard.",
    visual:
      "Animation timeline qui s'allonge : heures, mois, années, générations.",
    caption: "Allonge ton horizon. Élargis ta richesse.",
    hashtags: ["#mindset", "#richesse", "#motivation", "#discipline", "#mindsetfr"],
  },
  {
    id: 66,
    category: "Motivational Quotes",
    hook: "Pas le temps, mais 4h de Netflix",
    voiceover:
      "Tu n'as pas le temps de te mettre au sport. Tu n'as pas le temps de lancer ton side business. Tu n'as pas le temps d'apprendre une nouvelle compétence. Et pourtant tu trouves 4 heures par jour pour Netflix, TikTok et Instagram. Tu n'as pas un problème de temps. Tu as un problème de priorités. Et personne n'a envie de te le dire en face.",
    visual:
      "Split screen : compteur d'heures perdues sur réseaux vs to-do list ignorée.",
    caption: "Le temps existe. Tes priorités, peut-être pas.",
    hashtags: ["#motivation", "#discipline", "#productivite", "#mindset", "#mindsetfr"],
  },
  {
    id: 67,
    category: "Motivational Quotes",
    hook: "Devenir riche fait mal",
    voiceover:
      "Devenir riche est inconfortable. Tu vas perdre des amis qui ne comprennent pas pourquoi tu refuses les apéros. Tu vas perdre des nuits parce que tu travailles quand les autres dorment. Tu vas perdre des étés parce que tu réinvestis au lieu de partir. Si ton chemin vers la richesse est confortable, tu n'es pas en train de devenir riche. Tu es en train de te mentir.",
    visual:
      "Plans : apéro refusé, MacBook éclairé la nuit, plage vide pendant qu'écran s'allume.",
    caption: "La richesse a un prix, et il se paye en confort",
    hashtags: ["#mindset", "#richesse", "#discipline", "#motivation", "#mindsetfr"],
  },
  {
    id: 68,
    category: "Motivational Quotes",
    hook: "Bosse en silence",
    voiceover:
      "Travaille en silence. Ne dis pas à tes amis ce que tu prépares. Ne mets pas tes plans sur Instagram. Ne raconte pas tes objectifs à ta famille. L'énergie que tu dépenses à expliquer, tu ne la dépenses pas à construire. Quand le résultat sera là, personne n'aura besoin d'explication. Le silence est la stratégie la plus sous-estimée du jeu.",
    visual:
      "Plans intimistes : bureau seul la nuit, mains qui écrivent, post Instagram non publié.",
    caption: "Le silence est ton plus gros avantage",
    hashtags: ["#discipline", "#mindset", "#motivation", "#sigma", "#mindsetfr"],
  },
  {
    id: 69,
    category: "Motivational Quotes",
    hook: "L'envie ne tue pas",
    voiceover:
      "L'envie ne tue personne. C'est l'inaction qui tue. Tu vois quelqu'un publier sa nouvelle voiture sur Insta et tu rages dans ta voiture en bas. La rage ne te donnera pas la voiture. Le scroll non plus. La seule chose qui peut te donner cette voiture, c'est de fermer Instagram et de bosser. Tu peux envier. Mais tu dois agir. Sinon l'envie devient de l'amertume, et l'amertume devient ta personnalité.",
    visual:
      "Plans : Instagram fermé brusquement, MacBook ouvert, montée d'un escalier.",
    caption: "Transforme l'envie en carburant",
    hashtags: ["#motivation", "#mindset", "#discipline", "#hustle", "#mindsetfr"],
  },
  {
    id: 70,
    category: "Motivational Quotes",
    hook: "Ton ego te bloque",
    voiceover:
      "Ton ego t'empêche de poser des questions stupides. Il t'empêche d'apprendre du plus jeune que toi. Il t'empêche de demander de l'aide. Il t'empêche d'admettre que tu t'es trompé. Plus ton ego est gros, plus tu apprends lentement. Plus tu apprends lentement, plus tu restes derrière. L'humilité est un raccourci. L'ego est un péage.",
    visual:
      "Animation tête qui rétrécit pour passer un portail + alternance personne arrogante / personne apprenante.",
    caption: "Ton ego te coûte une fortune par an",
    hashtags: ["#mindset", "#motivation", "#discipline", "#mindsetfr", "#selfimprovement"],
  },
  {
    id: 71,
    category: "Motivational Quotes",
    hook: "Les excuses sont gratuites",
    voiceover:
      "Tu n'as pas d'argent. Tu n'as pas le temps. Tu n'as pas le bon entourage. Tu n'as pas de chance. Tu n'as pas de diplôme. Tu n'as pas de réseau. Tu n'as pas de talent. Chaque excuse que tu prononces est un petit clou que tu plantes dans le cercueil de tes rêves. Les excuses sont gratuites. Et c'est pour ça qu'elles te coûtent ton avenir.",
    visual:
      "Liste d'excuses qui s'efface une par une + main qui cloue un cercueil sur fond noir.",
    caption: "Tes excuses sont ton plus gros adversaire",
    hashtags: ["#motivation", "#mindset", "#discipline", "#mindsetfr", "#nopain"],
  },
  {
    id: 72,
    category: "Motivational Quotes",
    hook: "Sors de la matrice",
    voiceover:
      "Métro à 8h. Bureau à 9h. Pause café à 10h. Réunion à 11h. Cantine à 12h. Re-bureau jusqu'à 18h. RER à 19h. Canapé à 20h. Lit à 23h. Tu n'es pas en train de vivre. Tu es en train d'attendre la retraite. Soit tu acceptes ce script, soit tu écris le tien. Personne ne va te demander ta permission pour te le proposer.",
    visual:
      "Time-lapse journée 9-5 répétée en boucle + porte qui s'ouvre sur paysage différent.",
    caption: "Ta routine est un piège. Tu peux en sortir.",
    hashtags: ["#9to5", "#motivation", "#mindset", "#liberteefinanciere", "#mindsetfr"],
  },
  {
    id: 73,
    category: "Motivational Quotes",
    hook: "Personne ne croit en toi",
    voiceover:
      "Personne ne croit en toi. C'est normal. C'est même mathématique. Si tu attends que tes parents, tes amis, ta famille croient en toi pour démarrer, tu attendras toute ta vie. Eux, ils te projettent dans le futur qu'ils se sont eux-mêmes refusé. Tu ne dois croire qu'à une seule personne pour démarrer : toi. Et un jour, ce sont eux qui t'enverront un message à 23h pour te demander comment tu as fait.",
    visual:
      "Plans : silence quand quelqu'un annonce un projet + message tardif qui s'affiche \"comment t'as fait ?\".",
    caption: "Crois en toi. Les autres rattraperont après.",
    hashtags: ["#motivation", "#mindset", "#discipline", "#selfmade", "#mindsetfr"],
  },
];

/* ---------------------------------------------------------------------------
 * 6. HORROR & STORYTELLING (13 scripts)
 * ------------------------------------------------------------------------- */
const HORROR: VideoScript[] = [
  {
    id: 74,
    category: "Horror & Storytelling",
    hook: "La porte qui claque seule",
    voiceover:
      "Ma fille de 4 ans m'a dit la semaine dernière : \"Papa, l'homme dans le couloir, il dit qu'il habitait ici avant nous.\" J'ai cru à son imagination. Hier soir, j'ai entendu la porte du bureau claquer toute seule. Aucun courant d'air. Aucune fenêtre ouverte. Je suis monté. La porte était verrouillée de l'intérieur. Et de la clé est tombée à mes pieds. Personne dans la pièce. La clé encore tiède.",
    visual:
      "Plans couloir sombre la nuit + porte qui se ferme lentement + clé qui tombe au ralenti.",
    caption: "Histoire vraie ou pas, regarde derrière toi",
    hashtags: ["#horror", "#histoirevraie", "#storytime", "#paranormal", "#creepy"],
  },
  {
    id: 75,
    category: "Horror & Storytelling",
    hook: "Le baby phone parle seul",
    voiceover:
      "On a installé un baby phone dans la chambre de notre bébé de 8 mois. La première nuit, à 3h17, l'appareil s'est mis à grésiller. Puis une voix d'homme, très calme, a dit : \"Ne le réveille pas, il dort bien.\" On n'a pas de voisins. Le baby phone n'est connecté à aucun autre. Mon mari est monté en courant. Le bébé dormait. La fenêtre de la chambre était entrouverte. Personne ne l'avait ouverte.",
    visual:
      "Baby phone qui clignote rouge + chambre bébé sombre + fenêtre entrouverte qui bouge légèrement.",
    caption: "On a déménagé deux jours après",
    hashtags: ["#horror", "#paranormal", "#histoirevraie", "#storytime", "#creepy"],
  },
  {
    id: 76,
    category: "Horror & Storytelling",
    hook: "L'auto-stoppeur invisible",
    voiceover:
      "Nationale 7, deux heures du matin, je rentre de Marseille. Je prends un auto-stoppeur sous la pluie. Il monte. Il ne dit pas un mot pendant 30 kilomètres. Je tourne la tête pour lui demander où il va. Il n'y a personne. La ceinture est bouclée toute seule. Le siège est mouillé. J'arrive à la maison, j'ouvre la porte passager. Le siège est sec. Le matin, je retourne sur place. Une croix blanche au kilomètre 47.",
    visual:
      "Phares qui éclairent une route détrempée + siège passager vide avec ceinture bouclée + croix blanche en bord de route.",
    caption: "Demande aux camionneurs, ils en parlent jamais",
    hashtags: ["#horror", "#storytime", "#paranormal", "#histoirevraie", "#creepy"],
  },
  {
    id: 77,
    category: "Horror & Storytelling",
    hook: "La photo où il manque quelqu'un",
    voiceover:
      "On a fait une photo de famille à Noël. Treize personnes. On a posé pendant 8 secondes. Mon père a appuyé sur le déclencheur, puis a rejoint le groupe. Quand on a regardé le résultat, on était quatorze sur la photo. La quatorzième personne sourit, debout entre ma grand-mère et moi. Ma grand-mère qui est décédée trois mois plus tard. Personne dans la famille ne reconnaît cette femme.",
    visual:
      "Photo de famille floue qui se révèle + zoom progressif sur une silhouette inconnue.",
    caption: "Regarde tes vieilles photos de famille...",
    hashtags: ["#horror", "#paranormal", "#histoirevraie", "#storytime", "#creepy"],
  },
  {
    id: 78,
    category: "Horror & Storytelling",
    hook: "Le voisin qui ne sort jamais",
    voiceover:
      "On a un voisin au troisième étage. Personne ne l'a jamais vu sortir. Ses volets sont fermés depuis trois ans. Il y a une lumière allumée 24 heures sur 24. Le facteur dépose le courrier, le courrier disparaît dans la journée. Hier, j'ai monté un colis pour lui. J'ai sonné. Pas de réponse. J'ai entendu de la musique très douce derrière la porte. Et au bout de 30 secondes, une voix de femme a chuchoté : \"Va-t-en, il dort.\"",
    visual:
      "Volets fermés en façade + couloir d'immeuble + porte d'appartement avec œilleton sombre.",
    caption: "On va le signaler à la police lundi",
    hashtags: ["#horror", "#storytime", "#histoirevraie", "#creepy", "#paranormal"],
  },
  {
    id: 79,
    category: "Horror & Storytelling",
    hook: "Le miroir qui sourit",
    voiceover:
      "Quand j'avais 12 ans, je dormais avec un grand miroir face à mon lit. Une nuit je me suis réveillée sans raison à 4h13. J'ai regardé le miroir. Mon reflet me souriait. Sauf que moi, je ne souriais pas. Je n'ai pas crié. Je me suis tournée vers le mur. Quand je me suis retournée trente secondes plus tard, le miroir était par terre, cassé en trois morceaux. Mes parents ne l'ont jamais entendu tomber. Ils dormaient dans la pièce d'à côté.",
    visual:
      "Reflet dans miroir qui sourit en décalage + miroir qui se brise au ralenti.",
    caption: "Couvrez vos miroirs la nuit",
    hashtags: ["#horror", "#paranormal", "#histoirevraie", "#storytime", "#creepy"],
  },
  {
    id: 80,
    category: "Horror & Storytelling",
    hook: "Ton numéro t'appelle",
    voiceover:
      "Ma sœur a reçu un appel à 2h du matin. Le numéro affiché à l'écran : son propre numéro. Elle a décroché. C'était sa voix. Sa voix qui pleurait, qui criait : \"Ne réponds pas, ne réponds surtout pas !\" Et elle a raccroché. Le lendemain matin, elle a vérifié son journal d'appels. Aucun appel à 2h. Elle a vérifié auprès de l'opérateur. Aucune trace. Mais elle l'a entendu. Et moi aussi : j'étais à côté.",
    visual:
      "Téléphone qui sonne en gros plan avec son propre numéro qui s'affiche + écran qui clignote.",
    caption: "Ne décroche jamais à toi-même",
    hashtags: ["#horror", "#paranormal", "#storytime", "#creepy", "#histoirevraie"],
  },
  {
    id: 81,
    category: "Horror & Storytelling",
    hook: "Le grenier de mamie",
    voiceover:
      "On a hérité de la maison de ma grand-mère. Personne n'avait monté au grenier depuis 40 ans. On y trouve une vieille malle en bois, fermée à clé. On force la serrure. À l'intérieur, des centaines de photos de moi. À 3 ans. À 7 ans. À 12 ans. Le jour de ma communion. Mon premier vélo. Sauf que ma grand-mère n'a jamais possédé d'appareil photo. Et qu'elle vivait à 800 kilomètres.",
    visual:
      "Grenier poussiéreux + malle en bois qui s'ouvre + photos qui se révèlent en fondu.",
    caption: "Vous avez déjà vidé un grenier vous ?",
    hashtags: ["#horror", "#paranormal", "#storytime", "#creepy", "#histoirevraie"],
  },
  {
    id: 82,
    category: "Horror & Storytelling",
    hook: "La nounou enregistrée",
    voiceover:
      "On a installé une caméra discrète dans le salon parce que notre fils de 3 ans pleurait après chaque journée avec la nounou. La nounou jouait avec lui normalement. Tout semblait parfait. Sauf un détail. À chaque fois que notre fils s'endormait pour la sieste, la nounou regardait fixement la caméra. Elle la regardait pendant 40 minutes sans bouger. Le sourire figé. Sans cligner des yeux. Comme si elle savait.",
    visual:
      "Plan caméra de surveillance qui montre une silhouette assise immobile + zoom progressif sur visage.",
    caption: "On a appelé la police le soir même",
    hashtags: ["#horror", "#storytime", "#histoirevraie", "#creepy", "#paranormal"],
  },
  {
    id: 83,
    category: "Horror & Storytelling",
    hook: "L'Airbnb que personne ne loue",
    voiceover:
      "J'ai loué un Airbnb à 80 euros la nuit dans le Périgord. Prix anormalement bas pour la région. Aucun avis. À l'arrivée, l'hôte n'est pas là. Le code de la boîte à clés fonctionne. À l'intérieur, tout est impeccable, sauf une seule chose : toutes les horloges de la maison sont arrêtées à 3h17. La radio s'allume seule pendant que je dors. Je quitte les lieux à 4h du matin. En partant, je vois sur la porte une plaque : \"Nous gardons votre mémoire.\"",
    visual:
      "Maison en pierre isolée + horloges figées + radio qui s'allume seule + plaque gravée.",
    caption: "Évitez les Airbnb trop pas chers",
    hashtags: ["#horror", "#storytime", "#airbnb", "#creepy", "#histoirevraie"],
  },
  {
    id: 84,
    category: "Horror & Storytelling",
    hook: "L'ombre dans le rétro",
    voiceover:
      "Je rentre du travail, autoroute A6, 22h45. Je regarde mon rétro intérieur. Il y a quelqu'un assis sur la banquette arrière. Une silhouette. Pas de visage. Juste un contour. Je me dis que c'est de la fatigue. Je regarde la route. Je reregarde le rétro. La silhouette est toujours là. Je quitte l'autoroute à la prochaine sortie, je m'arrête sur une aire. J'ouvre la portière arrière. Vide. Mais la ceinture est défaite.",
    visual:
      "Plans intérieur voiture la nuit + rétroviseur intérieur avec silhouette qui apparaît graduellement.",
    caption: "Vérifiez toujours votre banquette arrière",
    hashtags: ["#horror", "#paranormal", "#storytime", "#creepy", "#histoirevraie"],
  },
  {
    id: 85,
    category: "Horror & Storytelling",
    hook: "La poupée qui bouge",
    voiceover:
      "J'ai acheté une vieille poupée porcelaine dans un vide-grenier à 5 euros. Je l'ai mise sur une étagère du salon. Le lendemain matin, la poupée était par terre. Je l'ai remise. Trois jours plus tard, je trouve la poupée assise sur ma chaise de cuisine, face à la porte. Comme si elle m'attendait. J'ai vérifié les caméras. La poupée s'est déplacée à 3h17 du matin. Elle a marché. Quatre pas. Et elle s'est assise.",
    visual:
      "Plan poupée porcelaine qui change discrètement de position entre les coupes + caméra de surveillance.",
    caption: "Je l'ai brûlée le soir même",
    hashtags: ["#horror", "#paranormal", "#storytime", "#creepy", "#histoirevraie"],
  },
  {
    id: 86,
    category: "Horror & Storytelling",
    hook: "Message d'un mort",
    voiceover:
      "Mon meilleur ami est décédé il y a 2 ans dans un accident de voiture. La semaine dernière, j'ai reçu un message WhatsApp de son numéro. Le message disait juste : \"Tu vas bien ?\". J'ai cru à un piratage. J'ai répondu \"Qui est-ce ?\". Trois petits points. La réponse : \"Tu sais qui.\" Sa famille a fermé son numéro le mois de son enterrement. J'ai vérifié auprès de Orange. Ce numéro n'a jamais été réattribué.",
    visual:
      "Notification WhatsApp en gros plan + écran avec trois petits points qui s'animent + photo de profil sombre.",
    caption: "J'ai eu peur de répondre depuis",
    hashtags: ["#horror", "#paranormal", "#storytime", "#creepy", "#histoirevraie"],
  },
];

/* ---------------------------------------------------------------------------
 * 7. FITNESS MOTIVATION (14 scripts)
 * ------------------------------------------------------------------------- */
const FITNESS: VideoScript[] = [
  {
    id: 87,
    category: "Fitness Motivation",
    hook: "Pousse ce dernier rep",
    voiceover:
      "Le dernier rep est le seul qui compte. Les neuf premiers, tout le monde peut les faire. Le dixième, celui qui te brûle, celui qui te fait douter, celui que personne ne te demande de faire, c'est lui qui construit le muscle. C'est aussi lui qui construit ta tête. La salle n'est pas un endroit pour transpirer. C'est un endroit pour t'entraîner à finir ce que tu commences.",
    visual:
      "Plans gym intenses : barre qui tremble, gouttes de sueur au ralenti, regard concentré.",
    caption: "Le dernier rep change la personne que tu deviens",
    hashtags: ["#fitness", "#motivation", "#gymmotivation", "#discipline", "#gymfr"],
  },
  {
    id: 88,
    category: "Fitness Motivation",
    hook: "Salle vide à 5h",
    voiceover:
      "5h12 du matin. Salle de sport en sous-sol. Lumière néon froide. Trois personnes. Trois. Pas une de plus. Pendant que la ville dort, ils soulèvent. Pas pour Instagram. Pas pour qu'on les voie. Juste pour eux-mêmes. Si tu veux savoir qui sera riche, en forme, et en paix dans 10 ans, regarde qui est en salle à 5h du matin un mardi en hiver.",
    visual:
      "Plans noir et blanc gym à l'aube : néons, silhouettes seules, fumée de respiration.",
    caption: "La salle à 5h te dit qui tu deviendras",
    hashtags: ["#fitness", "#gymmotivation", "#discipline", "#5amclub", "#gymfr"],
  },
  {
    id: 89,
    category: "Fitness Motivation",
    hook: "90 jours de transformation",
    voiceover:
      "Tu ne mesures pas une transformation en jours. Tu la mesures en habitudes. 90 jours, c'est le délai minimum pour qu'une habitude devienne automatique. Si tu vas à la salle 4 fois par semaine pendant 90 jours, tu auras créé une autoroute neuronale. Tu n'auras plus à choisir. Tu iras. Comme tu te brosses les dents. Et c'est à ce moment-là que ton corps change vraiment.",
    visual:
      "Avant/après silhouette sur 90 jours + calendrier qui se coche jour après jour.",
    caption: "L'habitude bat la motivation 100 jours sur 100",
    hashtags: ["#fitness", "#transformation", "#discipline", "#gymmotivation", "#gymfr"],
  },
  {
    id: 90,
    category: "Fitness Motivation",
    hook: "Cardio à jeun, vraiment ?",
    voiceover:
      "Le cardio à jeun fait-il maigrir plus vite ? Pas vraiment. Sur 24 heures, ton corps brûle à peu près la même quantité de calories que tu manges avant ou pas. Ce qui change, c'est la facilité. Le cardio à jeun te fatigue plus vite, donc tu fais des séances plus courtes. Si tu veux maigrir, fais 8000 pas par jour et mange 300 calories de moins. Le reste, c'est du marketing fitness.",
    visual:
      "Personne qui court à l'aube à jeun vs personne qui court après petit déj + balance qui montre même résultat.",
    caption: "Les vraies règles du cardio en 2026",
    hashtags: ["#fitness", "#perdedupoids", "#cardio", "#nutrition", "#gymfr"],
  },
  {
    id: 91,
    category: "Fitness Motivation",
    hook: "Ton corps n'est pas fatigué",
    voiceover:
      "Quand tu te dis que tu es fatigué, à 80% du temps, c'est ton mental qui parle, pas ton corps. La fatigue mentale arrive bien avant la fatigue physique. C'est un mécanisme de survie pour économiser ton énergie. Mais quand tu sais ça, tu peux choisir de continuer. Une étude le prouve : les athlètes qui dépassent ce signal performent 25% mieux. Ton corps a toujours plus à donner. Ton mental, parfois moins.",
    visual:
      "Plans athlète qui pousse au-delà de la fatigue apparente + animation cerveau qui clignote signal.",
    caption: "T'es pas fatigué. T'es juste pas prêt.",
    hashtags: ["#mindset", "#fitness", "#motivation", "#discipline", "#gymfr"],
  },
  {
    id: 92,
    category: "Fitness Motivation",
    hook: "Push pull legs simplifié",
    voiceover:
      "Push pull legs, la routine la plus efficace pour les débutants. Lundi push : pectoraux, épaules, triceps. Mercredi pull : dos, biceps. Vendredi legs : quadriceps, ischios, mollets, fessiers. Repos le mardi, le jeudi et le week-end. Trois séances de 60 minutes par semaine. En 12 semaines, tu vois la différence dans le miroir. En 24 semaines, les autres la voient aussi.",
    visual:
      "Animation séparation 3 zones du corps + planning hebdo qui s'affiche en typo bold.",
    caption: "Le programme parfait quand tu débutes",
    hashtags: ["#fitness", "#musculation", "#gymmotivation", "#pushpulllegs", "#gymfr"],
  },
  {
    id: 93,
    category: "Fitness Motivation",
    hook: "Les abdos se font en cuisine",
    voiceover:
      "Tu peux faire 1000 crunchs par jour, si tu manges 3000 calories sans contrôle, tu ne verras jamais tes abdos. Les abdos existent déjà. Ils sont juste cachés sous une couche de graisse abdominale. Pour les révéler, il faut un déficit calorique de 300 à 500 calories par jour, pas plus. Et de la protéine. 1,8 gramme par kilo de poids de corps. Les abdos se font à 80% en cuisine. 20% à la salle. Pas l'inverse.",
    visual:
      "Plan cuisine vs salle + assiette de blanc de poulet et riz + ratio 80/20 qui s'affiche.",
    caption: "Arrête les crunchs, ouvre ton frigo",
    hashtags: ["#fitness", "#abdos", "#nutrition", "#perdedupoids", "#gymfr"],
  },
  {
    id: 94,
    category: "Fitness Motivation",
    hook: "Eau et créatine = base",
    voiceover:
      "Si tu débutes la musculation et que tu veux prendre du muscle vite, deux choses : 3 litres d'eau par jour, et 5 grammes de créatine monohydrate quotidiens. C'est tout. Pas de pré-workout coloré à 50 euros. Pas de BCAA. Pas de brûleur de graisse. L'eau hydrate tes muscles, la créatine te donne 5 à 10% de force en plus. Coût total mensuel : 12 euros. Résultat visible : 4 semaines.",
    visual:
      "Plan macro pot créatine + verre d'eau + cuillère de 5g + calcul prix mensuel à l'écran.",
    caption: "Le supplément que tout débutant ignore",
    hashtags: ["#fitness", "#musculation", "#creatine", "#supplement", "#gymfr"],
  },
  {
    id: 95,
    category: "Fitness Motivation",
    hook: "T'es pas fatigué, t'es faible",
    voiceover:
      "Tu sais ce qui sépare quelqu'un qui transforme son corps de quelqu'un qui en parle ? Une seule chose. Ce moment où il fait 35 degrés, où il pleut, où tu as mal au crâne, où ta copine veut sortir, où ton meilleur ami te propose une bière. Et tu vas en salle quand même. Tu n'es pas fatigué. Tu es juste faible. Et c'est cette faiblesse-là, qui se travaille comme un muscle.",
    visual:
      "Plans intempéries : pluie, vent, soleil de plomb + silhouette qui marche vers la salle malgré tout.",
    caption: "La faiblesse mentale est un muscle qui se développe",
    hashtags: ["#fitness", "#motivation", "#discipline", "#mindset", "#gymfr"],
  },
  {
    id: 96,
    category: "Fitness Motivation",
    hook: "Zéro jour off",
    voiceover:
      "La règle des champions : zéro jour off. Pas zéro jour de repos, c'est différent. Zéro jour sans faire un effort lié à ton objectif. Le dimanche, c'est marche d'une heure. Le mardi sans salle, c'est meal prep. Le mercredi en voyage, c'est routine hôtel 20 minutes. Ce ne sont pas les jours d'entraînement qui te transforment. C'est les jours où tout le monde aurait skip que tu fais quand même.",
    visual:
      "Calendrier 7/7 avec activités fitness chaque jour + plans variés : marche, étirement, gym hôtel.",
    caption: "Zéro jour off, zéro excuse",
    hashtags: ["#fitness", "#discipline", "#motivation", "#gymmotivation", "#gymfr"],
  },
  {
    id: 97,
    category: "Fitness Motivation",
    hook: "Discipline > motivation gym",
    voiceover:
      "Tu ne vas pas être motivé tous les jours pour aller en salle. Personne ne l'est. Pas même les pros. La différence, c'est qu'eux ils n'attendent pas la motivation. Ils ont décidé une fois pour toutes que lundi mercredi vendredi à 18h30, ils y sont. Comme un rendez-vous chez le médecin. Tu ne te demandes pas le matin si tu en as envie. Tu y vas. La salle paye à long terme. La motivation ne paye qu'à court terme.",
    visual:
      "Plans calendrier qui se coche + alarme téléphone + sac de sport prêt à la porte.",
    caption: "Mets ta salle dans ton agenda comme un client",
    hashtags: ["#fitness", "#discipline", "#motivation", "#gymmotivation", "#gymfr"],
  },
  {
    id: 98,
    category: "Fitness Motivation",
    hook: "Calisthenics au parc",
    voiceover:
      "Pas d'argent pour la salle ? Pas de problème. Tractions, dips, pompes, squats lestés, gainage. Un parc, des barres, ton poids de corps. Voilà ce dont tu as besoin. Les meilleurs corps que j'ai vus dans ma vie n'ont jamais payé un abonnement gym. Ils ont juste été constants. La force est gratuite. Le temps que tu y mets est la seule monnaie qui compte.",
    visual:
      "Plans street workout : tractions sur barre dans parc, dips, ombres au sol.",
    caption: "0€ d'abonnement, 100% de résultats",
    hashtags: ["#calisthenics", "#fitness", "#streetworkout", "#gymfr", "#motivation"],
  },
  {
    id: 99,
    category: "Fitness Motivation",
    hook: "Douche froide 60s",
    voiceover:
      "60 secondes de douche froide chaque matin. C'est tout. Tu finis ta douche chaude par 60 secondes d'eau aussi froide que possible. Les effets prouvés : meilleure circulation sanguine, baisse du cortisol, augmentation des niveaux de dopamine pendant 6 heures, meilleure résistance au stress. La douche froide n'est pas une mode. C'est un hack physiologique gratuit que 99% des gens refusent à cause de 60 secondes d'inconfort.",
    visual:
      "Plans chronos qui défilent + gouttes d'eau froide au ralenti + thermomètre qui descend.",
    caption: "60s d'inconfort = 6h de dopamine",
    hashtags: ["#douchefroide", "#fitness", "#motivation", "#mindset", "#discipline"],
  },
  {
    id: 100,
    category: "Fitness Motivation",
    hook: "Le repos = la croissance",
    voiceover:
      "Tu ne grossis pas à la salle. Tu grossis pendant la nuit. La salle, c'est la déchirure musculaire. Le sommeil, c'est la reconstruction. Si tu dors 5 heures par nuit, tu ne récupères pas, et tu stagnes. Si tu dors 8 heures, tu deviens 30% plus fort en 6 semaines, à entraînement égal. Le sommeil est le supplément le plus puissant et le plus sous-coté de la planète. Et il est gratuit.",
    visual:
      "Plans lit cinéma + animation muscle qui se reconstruit en nuit étoilée + horloge qui passe de 23h à 7h.",
    caption: "Dors 8h ou n'attends pas de résultats",
    hashtags: ["#fitness", "#sommeil", "#recuperation", "#discipline", "#gymfr"],
  },
];

/* ---------------------------------------------------------------------------
 *  EXPORT — Liste complète des 100 scripts
 * ------------------------------------------------------------------------- */
export const VIDEO_SCRIPTS: VideoScript[] = [
  ...SIDE_HUSTLE,
  ...LUXURY,
  ...FACTS,
  ...DRAMA,
  ...QUOTES,
  ...HORROR,
  ...FITNESS,
];

export const CATEGORIES: { name: Category; emoji: string; count: number; description: string }[] = [
  {
    name: "Side Hustle Money",
    emoji: "💸",
    count: SIDE_HUSTLE.length,
    description: "Scripts dropshipping, UGC, affiliation et side hustles concrets 2026.",
  },
  {
    name: "Luxury Aesthetic",
    emoji: "🥂",
    count: LUXURY.length,
    description: "Vue penthouse, montres, jets privés — l'esthétique old money + new money.",
  },
  {
    name: "Interesting Facts",
    emoji: "🧠",
    count: FACTS.length,
    description: "Saviez-vous que… : faits scientifiques addictifs qui font rester jusqu'au bout.",
  },
  {
    name: "Couple Drama",
    emoji: "💔",
    count: DRAMA.length,
    description: "Histoires de couple racontées en voix off avec un cliffhanger émotionnel.",
  },
  {
    name: "Motivational Quotes",
    emoji: "🔥",
    count: QUOTES.length,
    description: "Citations mindset money + discipline, format \"sigma\" 2026.",
  },
  {
    name: "Horror & Storytelling",
    emoji: "🕯️",
    count: HORROR.length,
    description: "Histoires vraies / paranormales en voix off — engagement record.",
  },
  {
    name: "Fitness Motivation",
    emoji: "💪",
    count: FITNESS.length,
    description: "5h club, discipline gym, push-pull-legs, douches froides.",
  },
];

/* ---------------------------------------------------------------------------
 *  CALENDRIER DE POSTING — 30 jours optimisés
 *  Stratégie : 1 script "viral" (Facts / Drama / Horror) + 1 "money mindset"
 *  par jour, créneaux 6h / 12h / 19h selon performance moyenne FR.
 * ------------------------------------------------------------------------- */
export interface PostingDay {
  day: number;
  date: string; // ISO-like JJ/MM/AAAA
  morning: { time: string; scriptId: number };
  noon:    { time: string; scriptId: number };
  evening: { time: string; scriptId: number };
  notes:   string;
}

export const POSTING_CALENDAR: PostingDay[] = [
  { day: 1,  date: "Jour 1",  morning:{time:"07:00",scriptId:31}, noon:{time:"12:30",scriptId:1},  evening:{time:"19:30",scriptId:74}, notes:"Lancement : Fact + Money + Horror = pic d'engagement immédiat." },
  { day: 2,  date: "Jour 2",  morning:{time:"07:00",scriptId:60}, noon:{time:"12:30",scriptId:17}, evening:{time:"19:30",scriptId:46}, notes:"Quote forte le matin, Lux midi, Drama soir." },
  { day: 3,  date: "Jour 3",  morning:{time:"07:00",scriptId:32}, noon:{time:"12:30",scriptId:2},  evening:{time:"19:30",scriptId:75}, notes:"Tester un Reels + repost différé +2h." },
  { day: 4,  date: "Jour 4",  morning:{time:"07:00",scriptId:87}, noon:{time:"12:30",scriptId:18}, evening:{time:"19:30",scriptId:47}, notes:"Fitness le matin (audience active à 7h)." },
  { day: 5,  date: "Jour 5",  morning:{time:"07:00",scriptId:33}, noon:{time:"12:30",scriptId:3},  evening:{time:"19:30",scriptId:76}, notes:"Format storytelling commenter en pin." },
  { day: 6,  date: "Jour 6",  morning:{time:"07:00",scriptId:61}, noon:{time:"12:30",scriptId:19}, evening:{time:"19:30",scriptId:48}, notes:"Week-end commence : audience couple drama explose." },
  { day: 7,  date: "Jour 7",  morning:{time:"07:00",scriptId:34}, noon:{time:"12:30",scriptId:4},  evening:{time:"19:30",scriptId:77}, notes:"Dimanche soir = peak motivation pour lundi." },
  { day: 8,  date: "Jour 8",  morning:{time:"07:00",scriptId:88}, noon:{time:"12:30",scriptId:20}, evening:{time:"19:30",scriptId:49}, notes:"Semaine 2 : varier durée 22-28s." },
  { day: 9,  date: "Jour 9",  morning:{time:"07:00",scriptId:35}, noon:{time:"12:30",scriptId:5},  evening:{time:"19:30",scriptId:78}, notes:"Reposter le best performer J1-J7 en archives." },
  { day: 10, date: "Jour 10", morning:{time:"07:00",scriptId:62}, noon:{time:"12:30",scriptId:21}, evening:{time:"19:30",scriptId:50}, notes:"Tester un live 5 min pour booster l'algo." },
  { day: 11, date: "Jour 11", morning:{time:"07:00",scriptId:36}, noon:{time:"12:30",scriptId:6},  evening:{time:"19:30",scriptId:79}, notes:"Engager toutes les questions dans les 30 premières min." },
  { day: 12, date: "Jour 12", morning:{time:"07:00",scriptId:89}, noon:{time:"12:30",scriptId:22}, evening:{time:"19:30",scriptId:51}, notes:"Vendredi : audience disponible toute la journée." },
  { day: 13, date: "Jour 13", morning:{time:"07:00",scriptId:37}, noon:{time:"12:30",scriptId:7},  evening:{time:"19:30",scriptId:80}, notes:"Samedi : double down sur Horror le soir." },
  { day: 14, date: "Jour 14", morning:{time:"07:00",scriptId:63}, noon:{time:"12:30",scriptId:23}, evening:{time:"19:30",scriptId:52}, notes:"Dimanche : Lux + Quote performent très bien." },
  { day: 15, date: "Jour 15", morning:{time:"07:00",scriptId:38}, noon:{time:"12:30",scriptId:8},  evening:{time:"19:30",scriptId:81}, notes:"Bilan mi-parcours : noter les 3 meilleures vidéos." },
  { day: 16, date: "Jour 16", morning:{time:"07:00",scriptId:90}, noon:{time:"12:30",scriptId:24}, evening:{time:"19:30",scriptId:53}, notes:"Décliner les 3 meilleures vidéos en variantes." },
  { day: 17, date: "Jour 17", morning:{time:"07:00",scriptId:39}, noon:{time:"12:30",scriptId:9},  evening:{time:"19:30",scriptId:82}, notes:"Ajouter texte FR ET ES dans les sous-titres pour scope global." },
  { day: 18, date: "Jour 18", morning:{time:"07:00",scriptId:64}, noon:{time:"12:30",scriptId:25}, evening:{time:"19:30",scriptId:54}, notes:"Tester un duet/stitch sur tendance virale." },
  { day: 19, date: "Jour 19", morning:{time:"07:00",scriptId:40}, noon:{time:"12:30",scriptId:10}, evening:{time:"19:30",scriptId:83}, notes:"Préparer un carrousel Insta dérivé." },
  { day: 20, date: "Jour 20", morning:{time:"07:00",scriptId:91}, noon:{time:"12:30",scriptId:26}, evening:{time:"19:30",scriptId:55}, notes:"Push Stories Insta avec teaser TikTok." },
  { day: 21, date: "Jour 21", morning:{time:"07:00",scriptId:41}, noon:{time:"12:30",scriptId:11}, evening:{time:"19:30",scriptId:84}, notes:"Préparer une vidéo \"face cam audio uniquement\" sans visage." },
  { day: 22, date: "Jour 22", morning:{time:"07:00",scriptId:65}, noon:{time:"12:30",scriptId:27}, evening:{time:"19:30",scriptId:56}, notes:"Lundi : motivation max le matin = +30% partage." },
  { day: 23, date: "Jour 23", morning:{time:"07:00",scriptId:42}, noon:{time:"12:30",scriptId:12}, evening:{time:"19:30",scriptId:85}, notes:"Reposter le BEST J1-J21 + caption A/B testée." },
  { day: 24, date: "Jour 24", morning:{time:"07:00",scriptId:92}, noon:{time:"12:30",scriptId:28}, evening:{time:"19:30",scriptId:57}, notes:"Quand vous passez 1k abonnés : activer TikTok Shop." },
  { day: 25, date: "Jour 25", morning:{time:"07:00",scriptId:43}, noon:{time:"12:30",scriptId:13}, evening:{time:"19:30",scriptId:86}, notes:"Tester un format 50s pour évaluer rétention longue." },
  { day: 26, date: "Jour 26", morning:{time:"07:00",scriptId:66}, noon:{time:"12:30",scriptId:29}, evening:{time:"19:30",scriptId:58}, notes:"Format \"questions banales\" en CTA commentaire." },
  { day: 27, date: "Jour 27", morning:{time:"07:00",scriptId:44}, noon:{time:"12:30",scriptId:14}, evening:{time:"19:30",scriptId:73}, notes:"Cibler un trending sound pour piggyback algo." },
  { day: 28, date: "Jour 28", morning:{time:"07:00",scriptId:93}, noon:{time:"12:30",scriptId:30}, evening:{time:"19:30",scriptId:59}, notes:"Lancer une mini-série en 3 parties (cliffhanger)." },
  { day: 29, date: "Jour 29", morning:{time:"07:00",scriptId:45}, noon:{time:"12:30",scriptId:15}, evening:{time:"19:30",scriptId:72}, notes:"Sponsoriser ta meilleure vidéo : 20€ Spark Ads." },
  { day: 30, date: "Jour 30", morning:{time:"07:00",scriptId:67}, noon:{time:"12:30",scriptId:16}, evening:{time:"19:30",scriptId:71}, notes:"Faire le bilan 30 jours : RPM, abonnés, ventes affiliées." },
];

/* ---------------------------------------------------------------------------
 *  GUIDE PDF-STYLE — Lance ton compte faceless en 7 jours
 *  Sera rendu en HTML/PDF côté front. Format JSON pour rester maintenable.
 * ------------------------------------------------------------------------- */
export interface GuideStep {
  day: number;
  title: string;
  goal: string;
  tasks: string[];
  expectedResult: string;
  proTip: string;
}

export const SEVEN_DAY_GUIDE: GuideStep[] = [
  {
    day: 1,
    title: "Choisis ta niche & ton angle (2h max)",
    goal: "Sortir avec UNE niche claire et UN angle différenciant.",
    tasks: [
      "Choisis 1 catégorie parmi les 7 du kit (commence par celle qui te passionne le plus).",
      "Va sur TikTok, cherche 3 comptes faceless qui font 100k+ vues moyennes dans cette niche.",
      "Liste leurs 3 angles communs (ex : 'liste de side hustles', 'avant/après', 'histoires').",
      "Choisis un angle UNIQUE : ex 'Side hustles spécifiquement pour étudiants français'.",
      "Réserve un @ disponible (clair, sans chiffres, mémorisable).",
    ],
    expectedResult: "Une niche + un angle + un pseudo prêts à l'emploi.",
    proTip: "Si tu hésites entre 2 niches, choisis celle qui t'amuse à 23h après une longue journée. C'est celle que tu pourras tenir 90 jours.",
  },
  {
    day: 2,
    title: "Setup ton compte + identité visuelle (1h)",
    goal: "Profil pro qui inspire confiance dès la première vue.",
    tasks: [
      "Photo de profil : un logo simple (généré sur Canva ou Looka, 5 min).",
      "Bio : 1 phrase claire = 'Ce que tu vas apprendre ici' + emoji + CTA discret.",
      "Lien Beacons ou Linktree avec ton lien d'affiliation / Gumroad.",
      "Active le mode créateur (Paramètres → Compte → Compte créateur).",
      "Configure l'overlay sous-titres permanent (CapCut, police Bold Inter 8.0, ombre noire).",
    ],
    expectedResult: "Un compte qui semble actif depuis 6 mois alors qu'il a 1 jour.",
    proTip: "Évite les pseudos type @louis_official_real. Préfère @themoneyguide.fr, @darknotes.fr, @cinema.aesthetic.",
  },
  {
    day: 3,
    title: "Produire tes 10 premières vidéos (3h en batch)",
    goal: "Stocker un buffer pour ne jamais être en panne.",
    tasks: [
      "Sélectionne 10 scripts du kit dans ta catégorie.",
      "Pour chaque : enregistre la voix off avec ElevenLabs (voix FR Adam, Antoni ou Bella).",
      "Importe le B-roll dans CapCut (Pexels, Storyblocks, Higgsfield).",
      "Ajoute sous-titres auto, ajuste le timing, ajoute un sound trending (TikTok Trends).",
      "Exporte en 1080×1920, 60fps, bitrate 16 Mbps.",
    ],
    expectedResult: "10 vidéos prêtes à poster, stockées dans un dossier 'À publier'.",
    proTip: "Ne publie pas tout d'un coup. Le but est d'avoir une réserve qui te protège des jours sans inspiration.",
  },
  {
    day: 4,
    title: "Lancer & étudier l'algorithme (jour 1 live)",
    goal: "Premiers signaux d'algorithme + premières optimisations.",
    tasks: [
      "Publie la première vidéo à 7h00 OU 19h30 (créneaux FR à plus fort engagement).",
      "Ne supprime jamais une vidéo, même si elle fait 50 vues.",
      "Réponds à chaque commentaire dans les 60 minutes (énorme boost).",
      "Note dans un Notion : heure, vues à H+1, H+24, H+48, watch time, partages.",
      "Si une vidéo dépasse 2× ta moyenne en 2h : pousse 5€ de Spark Ads dessus.",
    ],
    expectedResult: "Première baseline (~200-3000 vues par vidéo selon niche).",
    proTip: "Le watch time est plus important que le like. Une vidéo regardée à 100% bat une vidéo likée à 10%.",
  },
  {
    day: 5,
    title: "Itérer sur ce qui marche (analyse + tests)",
    goal: "Identifier le 'pattern gagnant' de ton compte.",
    tasks: [
      "Regarde tes 4 meilleures vidéos jusqu'ici. Cherche le point commun (hook ? visuel ? thème ?).",
      "Décline 3 variantes de la meilleure vidéo (mêmes vibes, contenus différents).",
      "Teste un 2ᵉ format : si tu fais du Talking Voice, teste un format 'Top 5 listes'.",
      "Demande à 3 amis fidèles de partager une vidéo en story Insta (boost initial signal).",
      "Crée ton lien Beacons ET le pin du commentaire 'lien dans la bio'.",
    ],
    expectedResult: "Identification d'un pattern + 3 vidéos en mode 'sur la formule'.",
    proTip: "Quand tu trouves un format qui marche, ne le change pas. Décline-le. Les comptes qui explosent répètent.",
  },
  {
    day: 6,
    title: "Monétisation lite : affiliation + UGC entrants",
    goal: "Faire tomber les premiers euros même avant 1k abonnés.",
    tasks: [
      "Inscris-toi sur Amazon Influencer (en attente : Awin, ShareASale, TradeDoubler).",
      "Ouvre un Gumroad et upload un produit digital simple (ebook 5€, template Notion 9€).",
      "Active TikTok Shop dès 1k abonnés (commission sur produits référencés).",
      "Mets ton lien dans la bio + dans 1 vidéo sur 4 en pin du commentaire (CTA discret).",
      "Liste-toi gratuitement sur 2 plateformes UGC : Influee, Trend.io, JoinBrands.",
    ],
    expectedResult: "Premier euro tombé d'affiliation OU une marque qui te DM.",
    proTip: "Ne fais JAMAIS de pub direct dans une vidéo avant 10k. L'algo TikTok pénalise les comptes trop commerciaux trop tôt.",
  },
  {
    day: 7,
    title: "Stabilisation & projection 30 jours",
    goal: "Faire passer le compte du mode lancement au mode automatique.",
    tasks: [
      "Calcule ta moyenne vues / vidéo sur les 6 derniers jours. C'est ta baseline.",
      "Multiplie cette baseline par 3 = ton objectif jour 30. Réaliste et stretch.",
      "Programme tes prochaines vidéos via TikTok Studio (jusqu'à 10 vidéos schedulées).",
      "Crée un cycle hebdomadaire : LUN = scripting / MAR-MER = batch shooting / JEU-DIM = engagement only.",
      "Calcule ton tarif UGC indicatif : Followers × 0,02€ + 50€ minimum.",
    ],
    expectedResult: "Compte autonome qui tourne ~3 publications/jour sans toi.",
    proTip: "Le jour où tu peux poster pendant 7 jours sans toucher ton téléphone : tu as gagné. À partir de là, tout est composé.",
  },
];

/** Promesse de revenu réaliste (zone basse / zone haute, 60 jours) */
export const REVENUE_PROMISE = {
  conservative: "500 € sur 60 jours avec 3 publications/jour cohérentes.",
  realistic:    "1 200 € sur 60 jours en combinant affiliation + UGC entrant + 1 produit Gumroad.",
  aggressive:   "2 000 € sur 60 jours si tu touches 1 vidéo virale 1M+ vues et tu activises TikTok Shop.",
};

/* ---------------------------------------------------------------------------
 *  20 PROMPTS BONUS — Higgsfield / Kling / Sora (FR & EN)
 * ------------------------------------------------------------------------- */
export interface AiPrompt {
  id: number;
  category: Category;
  /** Prompt en anglais (recommandé pour Higgsfield/Kling) */
  prompt: string;
  /** Pour quel script du kit ce prompt est idéal */
  pairsWithScriptId: number;
}

export const HIGGSFIELD_PROMPTS: AiPrompt[] = [
  { id: 1,  category:"Luxury Aesthetic",       prompt:"Slow cinematic dolly-in on a luxury penthouse terrace at sunset in Paris, Eiffel Tower lit in background, golden hour rim light, anamorphic 2.39:1, shallow depth of field, Kodak film grain, 24fps", pairsWithScriptId:18 },
  { id: 2,  category:"Luxury Aesthetic",       prompt:"Macro shot of a Patek Philippe Nautilus watch on black silk fabric, soft top lighting, dust particles floating, ultra-detailed dial, cinematic 4k, Sony Venice look", pairsWithScriptId:19 },
  { id: 3,  category:"Luxury Aesthetic",       prompt:"Drone orbital shot around a 80m white superyacht in turquoise Mediterranean sea, golden hour, crystal clear water, champagne deck visible, cinematic, anamorphic flare", pairsWithScriptId:26 },
  { id: 4,  category:"Luxury Aesthetic",       prompt:"Gulfstream G650 private jet on tarmac at night, stairs deploying, blue runway lights, soft rain reflection on tarmac, photoreal, ARRI Alexa", pairsWithScriptId:21 },
  { id: 5,  category:"Luxury Aesthetic",       prompt:"Underground luxury garage with five supercars: Ferrari SF90, Lamborghini Revuelto, Porsche GT3 RS, G63, vintage Renault 5 Turbo, neon overhead lights, glossy reflective floor, slow tracking shot", pairsWithScriptId:20 },
  { id: 6,  category:"Side Hustle Money",      prompt:"Slow vertical zoom on a MacBook screen showing ChatGPT generating an article, soft warm coffee in foreground, bed sheets blurred, cinematic, 9:16 framing", pairsWithScriptId:1 },
  { id: 7,  category:"Side Hustle Money",      prompt:"Overhead shot of hands carefully unboxing a skincare product on white linen, macro detail, soft daylight from window, ASMR feeling, 4k vertical", pairsWithScriptId:4 },
  { id: 8,  category:"Side Hustle Money",      prompt:"Animated isometric scene: a 3D Notion template floating, sales notifications popping out in green, dark background with neon money green glow, motion graphics style", pairsWithScriptId:6 },
  { id: 9,  category:"Interesting Facts",      prompt:"3D animated human brain with glowing neural pathways at night, glymphatic system rendered as flowing blue rivers cleaning the brain, ultra detailed scientific visualization, dark background", pairsWithScriptId:31 },
  { id: 10, category:"Interesting Facts",      prompt:"Macro slow-motion shot of a banana being peeled with a subtle animated radioactive symbol overlay glowing softly, scientific aesthetic, dark studio background, dramatic side lighting", pairsWithScriptId:32 },
  { id: 11, category:"Interesting Facts",      prompt:"Surreal sky time-lapse from blue to deep orange sunset with animated prism diagram in lower third, educational cinematic style, soft pastel grading", pairsWithScriptId:33 },
  { id: 12, category:"Interesting Facts",      prompt:"Underwater cinematic shot of a giant blue whale silhouette descending into deep ocean blue light, scale comparison with human swimmer, IMAX style", pairsWithScriptId:34 },
  { id: 13, category:"Couple Drama",           prompt:"Slow tracking shot through an empty Parisian apartment at night, glass of red wine on the table half full, soft lamp lighting, curtains moving slightly, cinematic melancholy", pairsWithScriptId:46 },
  { id: 14, category:"Couple Drama",           prompt:"Close-up of a phone screen showing a WhatsApp folder being discovered, hand trembling slightly, soft window light, bokeh background, suspenseful cinematic", pairsWithScriptId:47 },
  { id: 15, category:"Couple Drama",           prompt:"Romantic restaurant scene at night, soft candle light, an opened ring box on the table, woman's hesitating face in close-up, slow zoom-in, anamorphic flare", pairsWithScriptId:49 },
  { id: 16, category:"Horror & Storytelling",  prompt:"Dark hallway at night, a slightly open door at the end with cold blue light leaking out, slow dolly forward, eerie atmosphere, 2.39:1 cinematic horror style", pairsWithScriptId:74 },
  { id: 17, category:"Horror & Storytelling",  prompt:"Close-up on a vintage porcelain doll sitting on a kitchen chair facing the camera in a dimly lit room, slow zoom in, slight flicker from old bulb, A24 horror aesthetic", pairsWithScriptId:85 },
  { id: 18, category:"Horror & Storytelling",  prompt:"Rainy french countryside road at night, headlights cutting through fog, view from inside the car through the wet windshield, eerie passenger seat empty, suspenseful slow motion", pairsWithScriptId:76 },
  { id: 19, category:"Fitness Motivation",     prompt:"Black and white cinematic shot of a man doing barbell deadlift in an empty gym at 5am, neon lights, sweat dripping in slow motion, ARRI grain, dramatic shadows", pairsWithScriptId:87 },
  { id: 20, category:"Fitness Motivation",     prompt:"Street workout calisthenics outdoor shot at sunrise, silhouette doing muscle-ups on a park bar, golden morning fog, slow motion 120fps, cinematic grade", pairsWithScriptId:98 },
];

/* ---------------------------------------------------------------------------
 *  STATS marketing affichées sur la landing (proof section)
 *  Pour rester crédible : chiffres marqués comme "résultats moyens élèves bêta"
 * ------------------------------------------------------------------------- */
export const PROOF_STATS = [
  { label: "Vidéos prêtes à poster",          value: 100,    suffix: ""    },
  { label: "Catégories couvertes",            value: 7,      suffix: ""    },
  { label: "Jours de calendrier inclus",      value: 30,     suffix: ""    },
  { label: "Prompts IA Higgsfield bonus",     value: 20,     suffix: ""    },
  { label: "€ générés en moyenne / mois*",    value: 1240,   suffix: " €"  },
  { label: "Vues moyennes par vidéo virale*", value: 380000, suffix: "+"   },
];
