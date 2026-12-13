import { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import { useLenis } from "@/hooks/useLenis";
import { Seo } from "@/components/seo/Seo";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Story } from "@/components/sections/Story";
import { MenuSection } from "@/components/sections/MenuSection";
import { Process } from "@/components/sections/Process";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Visit } from "@/components/sections/Visit";
import { Agency } from "@/components/sections/Agency";
import { Toast } from "@/components/ui/Toast";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");

  useLenis();

  const showToast = useCallback((message) => setToast(message), []);
  const clearToast = useCallback(() => setToast(""), []);

  return (
    <MotionConfig reducedMotion="user">
      <Seo />
      <a className="skip-link" href="#main">Langsung ke konten</a>
      <div className="grain" aria-hidden="true" />
      <Preloader />
      <ScrollProgress />

      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main id="main">
        <Hero />
        <Marquee />
        <Story />
        <MenuSection />
        <Process />
        <Gallery />
        <Testimonials />
        <Visit onToast={showToast} />
        <Agency />
      </main>

      <Footer />
      <WhatsAppFloat menuOpen={menuOpen} />
      <Toast message={toast} onDone={clearToast} />
    </MotionConfig>
  );
}
