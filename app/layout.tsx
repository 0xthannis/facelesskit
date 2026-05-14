import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { GUMROAD_PRODUCT_URL } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

// Substitut FOSS de Satoshi via Google Fonts (rendu très proche, lisible)
const display = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const SITE_URL = "https://facelesskit.fr";

export const viewport: Viewport = {
  themeColor: "#04060a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FacelessKit — 100 vidéos TikTok prêtes à poster (29 €)",
    template: "%s · FacelessKit",
  },
  description:
    "Le starter kit faceless n°1 en France. 100 scripts TikTok prêts à poster, calendrier 30 jours, guide \"500-2000 € en 60 jours\" et prompts Higgsfield bonus. Sans montrer ta tête.",
  keywords: [
    "tiktok faceless",
    "faceless tiktok",
    "side hustle 2026",
    "tiktok script",
    "tiktok france",
    "argent en ligne",
    "faceless youtube",
    "scripts tiktok prêts",
  ],
  authors: [{ name: "FacelessKit" }],
  creator: "FacelessKit",
  publisher: "FacelessKit",
  applicationName: "FacelessKit",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "FacelessKit",
    url: SITE_URL,
    title: "FacelessKit — 100 vidéos TikTok prêtes à poster",
    description:
      "100 scripts faceless, calendrier 30 jours, guide pas-à-pas, 20 prompts IA — pour 29 € seulement.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "FacelessKit — Faceless TikTok Starter Kit 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@facelesskit",
    creator: "@facelesskit",
    title: "FacelessKit — 100 vidéos TikTok prêtes à poster",
    description:
      "Lance ton compte faceless et gagne 500-2000 € en 60 jours. 100 scripts + calendrier + guide. 29 €.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  category: "business",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${display.variable}`}>
      <head>
        {/* Gumroad Overlay : ouvre le checkout en lightbox au lieu d'une nouvelle page */}
        <Script
          src="https://gumroad.com/js/gumroad.js"
          strategy="afterInteractive"
        />
        {/* JSON-LD Product Schema pour le SEO + rich snippet Google */}
        <Script
          id="ld-product"
          type="application/ld+json"
          strategy="afterInteractive"
          // Données structurées Schema.org Product
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Product",
              name: "Faceless TikTok Starter Kit 2026",
              image: `${SITE_URL}/og.png`,
              description:
                "100 scripts TikTok faceless + calendrier 30 jours + guide \"500-2000 € en 60 jours\" + 20 prompts IA bonus.",
              brand: { "@type": "Brand", name: "FacelessKit" },
              offers: {
                "@type": "Offer",
                url: GUMROAD_PRODUCT_URL,
                priceCurrency: "EUR",
                price: "29",
                availability: "https://schema.org/InStock",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "127",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen min-w-0 overflow-x-clip bg-ink-950 text-white font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
