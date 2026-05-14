import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Proof } from "@/components/sections/Proof";
import { WhatYouGet } from "@/components/sections/WhatYouGet";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Pricing } from "@/components/sections/Pricing";
import { Footer } from "@/components/sections/Footer";
import { Aurora } from "@/components/effects/Aurora";
import { MoneyRain } from "@/components/effects/MoneyRain";

/**
 * Page d'accueil — landing one-pager FacelessKit.
 * Architecture verticale : Hero → Proof → WhatYouGet → Testimonials →
 * FAQ → Pricing → Footer.
 *
 * Tous les composants sont 100% client-friendly + animés Framer Motion.
 * Les effets de fond (Aurora, MoneyRain) sont fixés, donc 1 seule fois ici.
 */
export default function HomePage() {
  return (
    <>
      {/* Effets de fond globaux (rendus une seule fois) */}
      <Aurora />
      <MoneyRain count={20} />

      <Navbar />

      <main className="relative min-w-0 overflow-x-clip">
        <Hero />
        <Proof />
        <WhatYouGet />
        <Testimonials />
        <Pricing />
        <Faq />
      </main>

      <Footer />
    </>
  );
}
